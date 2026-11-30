import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface ExplodedBlueprintProps {
  layers: { num: string; title: string; specLabel: string }[];
  activeIdx: number;
  onSelect: (index: number) => void;
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

// True 30-degree isometric projection centered around CX, CY with upward z-axis
const CX = 322;
const CY = 456;

function iso(x: number, y: number, z: number): [number, number] {
  return [
    Math.round((CX + (x - y) * 0.866) * 10) / 10,
    Math.round((CY + (x + y) * 0.45 - z) * 10) / 10,
  ];
}

function pts(coords: readonly [number, number][]): string {
  return coords.map(([px, py]) => `${px},${py}`).join(" ");
}

interface SlabProps {
  ox?: number;
  oy?: number;
  hw: number;
  hd: number;
  z: number;
  thickness: number;
  topFill: string;
  sideFill: string;
  stroke: string;
  strokeWidth: number;
}

function IsoSlab({
  ox = 0,
  oy = 0,
  hw,
  hd,
  z,
  thickness,
  topFill,
  sideFill,
  stroke,
  strokeWidth,
}: SlabProps) {
  const zTop = z + thickness;
  const tl = iso(ox - hw, oy - hd, zTop);
  const tr = iso(ox + hw, oy - hd, zTop);
  const br = iso(ox + hw, oy + hd, zTop);
  const bl = iso(ox - hw, oy + hd, zTop);

  const blBot = iso(ox - hw, oy + hd, z);
  const brBot = iso(ox + hw, oy + hd, z);
  const trBot = iso(ox + hw, oy - hd, z);

  return (
    <g>
      {/* Left visible extrusion bevel */}
      <polygon
        points={pts([bl, br, brBot, blBot])}
        fill={sideFill}
        stroke={stroke}
        strokeWidth={strokeWidth * 0.9}
        strokeLinejoin="round"
      />
      {/* Right visible extrusion bevel */}
      <polygon
        points={pts([br, tr, trBot, brBot])}
        fill={sideFill}
        stroke={stroke}
        strokeWidth={strokeWidth * 0.9}
        strokeLinejoin="round"
      />
      {/* Top plate plane */}
      <polygon
        points={pts([tl, tr, br, bl])}
        fill={topFill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </g>
  );
}

// Isometric vertical stack elevations matching 5 hardware/software planes (top -> bottom)
const LAYER_ZS = [342, 256, 170, 84, 0] as const;

export function ExplodedBlueprint({ layers, activeIdx, onSelect }: ExplodedBlueprintProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });

  // Isometric corner alignment guide pillars passing cleanly through all 5 layers
  const guideCorners: readonly [number, number][] = [
    [-72, -72],
    [72, -72],
    [72, 72],
    [-72, 72],
  ];

  const badgeSize = 28;
  const calloutXSvg = 68;

  return (
    <div ref={ref} className="relative w-full select-none">
      <motion.div
        animate={inView ? { y: [0, -6, 0] } : undefined}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.6 }}
        className="relative"
      >
        <motion.svg
          viewBox="0 0 540 564"
          className="w-full h-auto overflow-visible"
          initial={{ clipPath: "inset(0% 0% 100% 0%)", opacity: 0.45 }}
          animate={
            inView
              ? { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }
              : { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.45 }
          }
          transition={{ duration: 1.5, ease: EASE_OUT }}
          role="img"
          aria-label="Exploded 5-layer isometric architectural blueprint diagram"
        >
          {/* Central & corner vertical projection axis rails */}
          {guideCorners.map(([gx, gy], idx) => {
            const pTop = iso(gx, gy, 370);
            const pBot = iso(gx, gy, -8);
            return (
              <line
                key={`axis-${idx}`}
                x1={pTop[0]}
                y1={pTop[1]}
                x2={pBot[0]}
                y2={pBot[1]}
                stroke="rgba(255,255,255,0.22)"
                strokeDasharray="3 4"
                strokeWidth="0.9"
              />
            );
          })}

          <line
            x1={CX}
            y1={iso(0, 0, 405)[1]}
            x2={CX}
            y2={iso(0, 0, -18)[1]}
            stroke="rgba(255,255,255,0.34)"
            strokeDasharray="4 4"
            strokeWidth="1"
          />

          {/* Render layers bottom-to-top so occlusion preserves natural 3D perspective */}
          {[4, 3, 2, 1, 0].map((index) => {
            const layer = layers[index];
            if (!layer) return null;
            const z = LAYER_ZS[index] ?? 0;
            const isActive = index === activeIdx;

            const stroke = isActive ? "#ffd84a" : "rgba(255,255,255,0.82)";
            const strokeDetail = isActive ? "rgba(255,216,74,0.88)" : "rgba(255,255,255,0.52)";
            const strokeFaint = isActive ? "rgba(255,216,74,0.45)" : "rgba(255,255,255,0.25)";
            const topFill = isActive ? "rgba(255, 216, 74, 0.14)" : "rgba(10, 22, 82, 0.48)";
            const sideFill = isActive ? "rgba(255, 216, 74, 0.24)" : "rgba(30, 63, 224, 0.36)";
            const sw = isActive ? 1.55 : 1.05;

            // Left edge anchor of this isometric slab for leader wire
            const edgeAnchor = iso(-78, 36, z + 5);

            return (
              <motion.g
                key={layer.num}
                onClick={() => onSelect(index)}
                animate={{ y: isActive ? -3 : 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="cursor-pointer"
              >
                {/* Horizontal leader line from callout badge (calloutXSvg) to slab corner */}
                <polyline
                  points={pts([
                    [calloutXSvg + 14, edgeAnchor[1]],
                    [edgeAnchor[0] - 26, edgeAnchor[1]],
                    edgeAnchor,
                  ])}
                  fill="none"
                  stroke={isActive ? "#ffd84a" : "rgba(255,255,255,0.48)"}
                  strokeDasharray={isActive ? undefined : "3 3"}
                  strokeWidth={isActive ? 1.35 : 0.95}
                />
                <circle
                  cx={edgeAnchor[0]}
                  cy={edgeAnchor[1]}
                  r={isActive ? 3 : 2}
                  fill={isActive ? "#ffd84a" : "rgba(255,255,255,0.85)"}
                />

                {/* LAYER 05 (bottom) — Isometric lattice baseplate & corner mounts */}
                {index === 4 && (
                  <g>
                    <IsoSlab
                      hw={90}
                      hd={90}
                      z={z}
                      thickness={11}
                      topFill={topFill}
                      sideFill={sideFill}
                      stroke={stroke}
                      strokeWidth={sw}
                    />
                    <polygon
                      points={pts([
                        iso(-74, -74, z + 11),
                        iso(74, -74, z + 11),
                        iso(74, 74, z + 11),
                        iso(-74, 74, z + 11),
                      ])}
                      fill="none"
                      stroke={strokeDetail}
                      strokeWidth="0.9"
                    />
                    {[-48, -24, 0, 24, 48].map((step) => {
                      const a = iso(step, -68, z + 11);
                      const b = iso(step, 68, z + 11);
                      const c = iso(-68, step, z + 11);
                      const d = iso(68, step, z + 11);
                      return (
                        <g key={`grid-${step}`}>
                          <line
                            x1={a[0]}
                            y1={a[1]}
                            x2={b[0]}
                            y2={b[1]}
                            stroke={strokeFaint}
                            strokeWidth="0.75"
                          />
                          <line
                            x1={c[0]}
                            y1={c[1]}
                            x2={d[0]}
                            y2={d[1]}
                            stroke={strokeFaint}
                            strokeWidth="0.75"
                          />
                        </g>
                      );
                    })}
                    {[
                      [-66, -66],
                      [66, -66],
                      [66, 66],
                      [-66, 66],
                    ].map(([mx, my], mIdx) => {
                      const pos = iso(mx, my, z + 14);
                      return (
                        <ellipse
                          key={`mount-${mIdx}`}
                          cx={pos[0]}
                          cy={pos[1]}
                          rx="6.5"
                          ry="3.6"
                          fill={sideFill}
                          stroke={stroke}
                          strokeWidth="0.95"
                        />
                      );
                    })}
                  </g>
                )}

                {/* LAYER 04 — Execution adapter plate with side header ports & twin slots */}
                {index === 3 && (
                  <g>
                    <IsoSlab
                      hw={84}
                      hd={84}
                      z={z}
                      thickness={9}
                      topFill={topFill}
                      sideFill={sideFill}
                      stroke={stroke}
                      strokeWidth={sw}
                    />
                    {/* Recessed center slot bay */}
                    <polygon
                      points={pts([
                        iso(-52, -32, z + 9),
                        iso(36, -32, z + 9),
                        iso(36, 32, z + 9),
                        iso(-52, 32, z + 9),
                      ])}
                      fill="none"
                      stroke={strokeDetail}
                      strokeWidth="0.9"
                    />
                    {/* Twin port channels */}
                    {[-14, 14].map((py, pIdx) => (
                      <polygon
                        key={`slot-${pIdx}`}
                        points={pts([
                          iso(-38, py - 7, z + 9),
                          iso(22, py - 7, z + 9),
                          iso(22, py + 7, z + 9),
                          iso(-38, py + 7, z + 9),
                        ])}
                        fill={sideFill}
                        stroke={stroke}
                        strokeWidth="0.85"
                      />
                    ))}
                    {/* Protruding side bus manifold */}
                    <IsoSlab
                      ox={64}
                      oy={-4}
                      hw={16}
                      hd={34}
                      z={z + 9}
                      thickness={6}
                      topFill={sideFill}
                      sideFill={sideFill}
                      stroke={stroke}
                      strokeWidth={0.95}
                    />
                  </g>
                )}

                {/* LAYER 03 — State & aperture matrix with perimeter header pins */}
                {index === 2 && (
                  <g>
                    <IsoSlab
                      hw={82}
                      hd={82}
                      z={z}
                      thickness={8}
                      topFill={topFill}
                      sideFill={sideFill}
                      stroke={stroke}
                      strokeWidth={sw}
                    />
                    {/* Sunken inner cutout square */}
                    <polygon
                      points={pts([
                        iso(-44, -44, z + 8),
                        iso(44, -44, z + 8),
                        iso(44, 44, z + 8),
                        iso(-44, 44, z + 8),
                      ])}
                      fill="rgba(6, 11, 38, 0.55)"
                      stroke={stroke}
                      strokeWidth="1.05"
                    />
                    {/* Perimeter isometric pin header array */}
                    {[-54, -36, -18, 0, 18, 36, 54].map((p, idxPin) => {
                      const topPin = iso(p, -64, z + 8);
                      const botPin = iso(p, 64, z + 8);
                      const leftPin = iso(-64, p, z + 8);
                      const rightPin = iso(64, p, z + 8);
                      return (
                        <g key={`pin-${idxPin}`}>
                          <circle cx={topPin[0]} cy={topPin[1]} r="1.4" fill={strokeDetail} />
                          <circle cx={botPin[0]} cy={botPin[1]} r="1.4" fill={strokeDetail} />
                          <circle cx={leftPin[0]} cy={leftPin[1]} r="1.4" fill={strokeDetail} />
                          <circle cx={rightPin[0]} cy={rightPin[1]} r="1.4" fill={strokeDetail} />
                        </g>
                      );
                    })}
                    {/* Core ring reticle */}
                    <ellipse
                      cx={iso(0, 0, z + 8)[0]}
                      cy={iso(0, 0, z + 8)[1]}
                      rx="26"
                      ry="14"
                      fill="none"
                      stroke={strokeDetail}
                      strokeDasharray="3 2"
                      strokeWidth="0.95"
                    />
                  </g>
                )}

                {/* LAYER 02 — Dual-core IC processor logic board */}
                {index === 1 && (
                  <g>
                    <IsoSlab
                      hw={78}
                      hd={78}
                      z={z}
                      thickness={8}
                      topFill={topFill}
                      sideFill={sideFill}
                      stroke={stroke}
                      strokeWidth={sw}
                    />
                    {/* PCB orthogonal traces */}
                    <polyline
                      points={pts([iso(-58, 0, z + 8), iso(0, 0, z + 8), iso(0, 58, z + 8)])}
                      fill="none"
                      stroke={strokeDetail}
                      strokeWidth="0.95"
                    />
                    <polyline
                      points={pts([
                        iso(-28, -58, z + 8),
                        iso(-28, -28, z + 8),
                        iso(58, -28, z + 8),
                      ])}
                      fill="none"
                      stroke={strokeDetail}
                      strokeWidth="0.95"
                    />
                    {/* Chip A — Left Processor Die */}
                    <polygon
                      points={pts([
                        iso(-44, -18, z + 15),
                        iso(-6, -18, z + 15),
                        iso(-6, 20, z + 15),
                        iso(-44, 20, z + 15),
                      ])}
                      fill={sideFill}
                      stroke={stroke}
                      strokeWidth="1.05"
                    />
                    <polygon
                      points={pts([
                        iso(-44, 20, z + 15),
                        iso(-6, 20, z + 15),
                        iso(-6, 20, z + 8),
                        iso(-44, 20, z + 8),
                      ])}
                      fill={sideFill}
                      stroke={stroke}
                      strokeWidth="0.9"
                    />
                    <polygon
                      points={pts([
                        iso(-6, 20, z + 15),
                        iso(-6, -18, z + 15),
                        iso(-6, -18, z + 8),
                        iso(-6, 20, z + 8),
                      ])}
                      fill={sideFill}
                      stroke={stroke}
                      strokeWidth="0.9"
                    />
                    {/* Chip B — Secondary Co-processor Die */}
                    <polygon
                      points={pts([
                        iso(10, -28, z + 14),
                        iso(44, -28, z + 14),
                        iso(44, 10, z + 14),
                        iso(10, 10, z + 14),
                      ])}
                      fill={sideFill}
                      stroke={stroke}
                      strokeWidth="1.05"
                    />
                    <polygon
                      points={pts([
                        iso(10, 10, z + 14),
                        iso(44, 10, z + 14),
                        iso(44, 10, z + 8),
                        iso(10, 10, z + 8),
                      ])}
                      fill={sideFill}
                      stroke={stroke}
                      strokeWidth="0.9"
                    />
                  </g>
                )}

                {/* LAYER 01 (top) — Concentric transmitter dome & top bezel cap */}
                {index === 0 && (
                  <g>
                    <IsoSlab
                      hw={74}
                      hd={74}
                      z={z}
                      thickness={7}
                      topFill={topFill}
                      sideFill={sideFill}
                      stroke={stroke}
                      strokeWidth={sw}
                    />
                    {/* Stepped cylindrical dome rings */}
                    {[
                      { rx: 46, ry: 25, dz: 9 },
                      { rx: 35, ry: 19, dz: 19 },
                      { rx: 22, ry: 12, dz: 27 },
                    ].map((ring, rIdx) => {
                      const c = iso(0, 0, z + ring.dz);
                      return (
                        <ellipse
                          key={`ring-${rIdx}`}
                          cx={c[0]}
                          cy={c[1]}
                          rx={ring.rx}
                          ry={ring.ry}
                          fill={rIdx === 2 ? sideFill : "rgba(6, 11, 38, 0.32)"}
                          stroke={stroke}
                          strokeWidth={rIdx === 0 ? 1.15 : 1.0}
                        />
                      );
                    })}
                    {/* Dome vertical ribs */}
                    <line
                      x1={iso(-46, 0, z + 9)[0]}
                      y1={iso(-46, 0, z + 9)[1]}
                      x2={iso(-35, 0, z + 19)[0]}
                      y2={iso(-35, 0, z + 19)[1]}
                      stroke={strokeDetail}
                      strokeWidth="0.95"
                    />
                    <line
                      x1={iso(46, 0, z + 9)[0]}
                      y1={iso(46, 0, z + 9)[1]}
                      x2={iso(35, 0, z + 19)[0]}
                      y2={iso(35, 0, z + 19)[1]}
                      stroke={strokeDetail}
                      strokeWidth="0.95"
                    />
                    {/* Center top beacon node */}
                    <circle
                      cx={iso(0, 0, z + 27)[0]}
                      cy={iso(0, 0, z + 27)[1]}
                      r="3.5"
                      fill={isActive ? "#ffd84a" : "#ffffff"}
                    />
                  </g>
                )}
              </motion.g>
            );
          })}
        </motion.svg>

        {/* Left Circular Callout Nodes (01..05) aligned proportionally to SVG slab elevations */}
        {layers.slice(0, 5).map((layer, index) => {
          const z = LAYER_ZS[index] ?? 0;
          const anchorY = iso(-78, 36, z + 5)[1];
          const topPct = (anchorY / 564) * 100;
          const leftPct = (calloutXSvg / 540) * 100;
          const isActive = index === activeIdx;

          return (
            <motion.button
              key={layer.num}
              type="button"
              onClick={() => onSelect(index)}
              initial={{ scale: 0, opacity: 0 }}
              animate={
                inView
                  ? {
                      scale: isActive ? 1.12 : 1,
                      opacity: 1,
                      backgroundColor: isActive ? "#ffd84a" : "#1e3fe0",
                      borderColor: isActive ? "#ffd84a" : "rgba(255,255,255,0.88)",
                    }
                  : { scale: 0, opacity: 0 }
              }
              transition={{ duration: 0.6, ease: EASE_OUT }}
              style={{
                position: "absolute",
                left: `${leftPct}%`,
                top: `${topPct}%`,
                width: badgeSize,
                height: badgeSize,
                marginLeft: -badgeSize / 2,
                marginTop: -badgeSize / 2,
                borderRadius: 999,
                borderWidth: 1.1,
                borderStyle: "solid",
                color: isActive ? "#0c1640" : "#ffffff",
                boxShadow: isActive ? "0 0 0 6px rgba(255, 216, 74, 0.2)" : "none",
              }}
              className="flex items-center justify-center font-mono text-[10px] font-medium cursor-pointer"
              aria-label={`Select layer ${layer.num}: ${layer.title}`}
            >
              {layer.num}
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
