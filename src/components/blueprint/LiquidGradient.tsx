import { useEffect, useRef } from "react";

interface LiquidGradientProps {
  colors?: readonly string[];
  seed?: number;
  speed?: number;
  scale?: number;
  waveFreq?: number;
  turbAmp?: number;
  turbFreq?: number;
  className?: string;
}

// Exact Operand LiquidGradient palette: rgb(12,22,64) -> rgb(21,48,200) -> rgb(30,63,224) -> rgb(58,92,255) -> rgb(124,149,255)
const DEFAULT_COLORS = ["#0c1640", "#1530c8", "#1e3fe0", "#3a5cff", "#7c95ff"] as const;

const VERT_SRC = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 fragColor;

uniform vec2 u_resolution;
uniform float u_time;
uniform float u_seed;
uniform float u_speed;
uniform float u_scale;
uniform float u_turbAmp;
uniform float u_turbFreq;
uniform float u_waveFreq;
uniform vec2 u_mouse;
uniform vec3 u_colors[5];

const float GOLDEN_ANGLE = 2.3999632;
const float TAU = 6.28318530;

uvec3 hash3(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  return v;
}

vec3 seedRandom(float seedVal) {
  uvec3 s = uvec3(
    floatBitsToUint(seedVal),
    floatBitsToUint(seedVal * 1.5 + 7.31),
    floatBitsToUint(seedVal * 2.7 + 13.37)
  );
  s = hash3(s);
  return vec3(s) / float(0xFFFFFFFFu);
}

vec3 toLinear(vec3 c) { return pow(max(c, 0.0), vec3(2.2)); }
vec3 toSrgb(vec3 c) { return pow(clamp(c, 0.0, 1.0), vec3(0.4545)); }

vec3 linearToOklab(vec3 c) {
  float l = pow(max(0.4122214708 * c.r + 0.5363325363 * c.g + 0.0514459929 * c.b, 0.0), 1.0 / 3.0);
  float m = pow(max(0.2119034982 * c.r + 0.6806995451 * c.g + 0.1073969566 * c.b, 0.0), 1.0 / 3.0);
  float s = pow(max(0.0883024619 * c.r + 0.2817188376 * c.g + 0.6299787005 * c.b, 0.0), 1.0 / 3.0);
  return vec3(
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
  );
}

vec3 oklabToLinear(vec3 c) {
  float l = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  l = l * l * l;
  m = m * m * m;
  s = s * s * s;
  return vec3(
    +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
  );
}

vec3 mixLch(vec3 lab0, vec3 lab1, float t) {
  vec3 lch0 = vec3(lab0.x, length(lab0.yz), atan(lab0.z, lab0.y));
  vec3 lch1 = vec3(lab1.x, length(lab1.yz), atan(lab1.z, lab1.y));
  if (lch0.y < 0.05) lch0.z = lch1.z;
  if (lch1.y < 0.05) lch1.z = lch0.z;
  float dh = lch1.z - lch0.z;
  if (dh > 3.14159265) dh -= TAU;
  if (dh < -3.14159265) dh += TAU;
  float h = lch0.z + dh * t;
  float c = mix(lch0.y, lch1.y, t);
  return vec3(mix(lch0.x, lch1.x, t), c * cos(h), c * sin(h));
}

vec3 palette5(float t) {
  float seg = 0.25;
  t = clamp(t, 0.0, 1.0);
  int idx = min(int(floor(t / seg)), 3);
  float localT = clamp((t - float(idx) * seg) / seg, 0.0, 1.0);
  vec3 c0 = toLinear(u_colors[idx]);
  vec3 c1 = toLinear(u_colors[idx + 1]);
  return oklabToLinear(mixLch(linearToOklab(c0), linearToOklab(c1), localT));
}

vec3 softGamutMap(vec3 linearRgb) {
  float maxC = max(linearRgb.r, max(linearRgb.g, linearRgb.b));
  float minC = min(linearRgb.r, min(linearRgb.g, linearRgb.b));
  if (minC >= 0.0 && maxC <= 1.0) return linearRgb;
  vec3 lab = linearToOklab(max(linearRgb, 0.0));
  float L = clamp(lab.x, 0.0, 1.0);
  float C = length(lab.yz);
  float h = atan(lab.z, lab.y);
  float maxChroma = 0.4 * (1.0 - pow(abs(2.0 * L - 1.0), 2.0));
  if (C > maxChroma * 0.7) {
    float knee = maxChroma * 0.7;
    C = knee + (maxChroma - knee) * tanh(min((C - knee) / (maxChroma - knee + 0.001), 10.0));
  }
  return clamp(oklabToLinear(vec3(L, C * cos(h), C * sin(h))), 0.0, 1.0);
}

void main() {
  vec2 fragCoord = v_uv * u_resolution;
  vec2 p = (fragCoord * 2.0 - u_resolution) / max(u_resolution.y, 1.0);

  vec3 seedOffset = seedRandom(u_seed);
  vec3 seedOffset2 = seedRandom(u_seed + 100.0);
  float seedAngle = u_seed * GOLDEN_ANGLE;
  vec2 seedPhase = (seedOffset2.xy - 0.5) * TAU;

  float cs = cos(seedAngle);
  float sn = sin(seedAngle);
  mat2 rot = mat2(cs, -sn, sn, cs);
  p = rot * p;

  vec2 toMouse = v_uv - u_mouse;
  float mouseDist = dot(toMouse, toMouse);
  p -= rot * (toMouse * exp(-mouseDist * 4.0) * 0.14);

  float t = u_time * 0.3 * u_speed;
  float freq = 1.0 / max(u_turbFreq, 0.01);
  float totalVal = 0.0;
  float totalWeight = 0.0;

  for (float i = 0.0; i < 4.0; i++) {
    float eph = i / 4.0;
    vec2 q = p * u_scale;
    float a = seedPhase.x;
    float d = seedPhase.y;

    for (int j = 2; j < 7; j++) {
      float fj = float(j);
      q += u_turbAmp * sin(q.yx / freq * fj + t + vec2(a, d) + seedOffset.xy * fj) / fj;
      a += cos(fj + d * 1.2 + q.x * 2.0 - t + seedOffset2.z);
      d += sin(fj * q.y + a + seedOffset.z + t + seedOffset2.y);
    }

    float v = 0.5 + 0.5 * sin(length(q.yx + vec2(a, d) * 0.2) * u_waveFreq + i * i + seedOffset.x);
    float weight = smoothstep(0.0, 0.5, eph) * smoothstep(1.0, 0.5, eph);
    totalVal += v * weight;
    totalWeight += weight;
  }

  float val = clamp((totalVal / max(totalWeight, 0.001) - 0.3) / 0.4, 0.0, 1.0);
  float dither = fract(sin(dot(fragCoord, vec2(12.9898, 78.233))) * 43758.5453);
  val = clamp(val + (dither - 0.5) * 0.03, 0.0, 1.0);

  vec3 col = softGamutMap(palette5(val));
  fragColor = vec4(toSrgb(col), 1.0);
}`;

function hexToRgbTuple(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return [0.12, 0.25, 0.88];
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export function LiquidGradient({
  colors = DEFAULT_COLORS,
  seed = 648,
  speed = 0.28,
  scale = 0.6,
  turbAmp = 0.45,
  turbFreq = 0.1,
  waveFreq = 2.4,
  className = "",
}: LiquidGradientProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      powerPreference: "low-power",
    });
    if (!gl) return;

    const compileShader = (type: number, source: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW,
    );

    const posLoc = gl.getAttribLocation(program, "a_pos");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uSeed = gl.getUniformLocation(program, "u_seed");
    const uSpeed = gl.getUniformLocation(program, "u_speed");
    const uScale = gl.getUniformLocation(program, "u_scale");
    const uTurbAmp = gl.getUniformLocation(program, "u_turbAmp");
    const uTurbFreq = gl.getUniformLocation(program, "u_turbFreq");
    const uWaveFreq = gl.getUniformLocation(program, "u_waveFreq");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uColors = gl.getUniformLocation(program, "u_colors");

    const flatColors = new Float32Array(15);
    for (let i = 0; i < 5; i++) {
      const rgb = hexToRgbTuple(colors[i] ?? colors[colors.length - 1] ?? "#1e3fe0");
      flatColors[i * 3] = rgb[0];
      flatColors[i * 3 + 1] = rgb[1];
      flatColors[i * 3 + 2] = rgb[2];
    }

    let width = 1;
    let height = 1;
    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, Math.floor(parent.clientWidth * dpr * 0.75));
      height = Math.max(1, Math.floor(parent.clientHeight * dpr * 0.75));
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    };

    resize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onPointerMove = (ev: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouse.tx = (ev.clientX - rect.left) / rect.width;
      mouse.ty = 1 - (ev.clientY - rect.top) / rect.height;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const elapsed = reducedMotion ? 2.0 : (now - start) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      gl.useProgram(program);
      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uSeed, seed);
      gl.uniform1f(uSpeed, speed);
      gl.uniform1f(uScale, scale);
      gl.uniform1f(uTurbAmp, turbAmp);
      gl.uniform1f(uTurbFreq, turbFreq);
      gl.uniform1f(uWaveFreq, waveFreq);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform3fv(uColors, flatColors);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [colors, seed, speed, scale, turbAmp, turbFreq, waveFreq]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        background:
          "linear-gradient(125deg, #0c1640 0%, #1530c8 28%, #3a5cff 52%, #1e3fe0 72%, #7c95ff 100%)",
      }}
    >
      <canvas ref={canvasRef} className="h-full w-full block" />
    </div>
  );
}
