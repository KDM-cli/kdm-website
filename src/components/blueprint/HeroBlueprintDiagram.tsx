import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";

export interface HeroSchematicSpec {
  triggerLabel: string;
  triggerTitle: string;
  engineLabel: string;
  engineTitle: string;
  metricLabel: string;
  metricValue: number;
  metricDisplay: string;
  outputs: readonly [string, string, string];
  notes: readonly [string, string, string];
  timing: string;
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export function HeroBlueprintDiagram({ spec }: { spec: HeroSchematicSpec }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, margin: "0px 0px -10% 0px" });
  const [scale, setScale] = useState(1);

  const W = 540;
  const H = 536;
  const trigger = { x: 30, y: 4, w: 196, h: 72 };
  const agent = { x: 50, y: 168, w: 300, h: 138 };
  const outs = [10, 198, 386].map((x) => ({ x, y: 410, w: 142, h: 66 }));

  const trigCx = trigger.x + trigger.w / 2;
  const agentCx = agent.x + agent.w / 2;
  const outCxs = outs.map((o) => o.x + o.w / 2);
  const junctionY = 132;
  const busY = 360;
  const notesX = 378;
  const notesY = [202, 236, 270];
  const dimX = 18;

  const wires = [
    `M${trigCx} ${trigger.y + trigger.h}V${junctionY}H${agentCx}V${agent.y}`,
    `M${agentCx} ${agent.y + agent.h}V${busY}`,
    `M${outCxs[0]} ${busY}H${outCxs[2]}`,
    ...outCxs.map((cx) => `M${cx} ${busY}V${outs[0].y}`),
  ];

  const flows = [
    {
      d: `M${trigCx} ${trigger.y + trigger.h}V${junctionY}H${agentCx}V${agent.y}`,
      from: 0.02,
      to: 0.42,
    },
    ...outCxs.map((cx) => ({
      d: `M${agentCx} ${agent.y + agent.h}V${busY}H${cx}V${outs[0].y}`,
      from: 0.48,
      to: 0.94,
    })),
  ];

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof window === "undefined") return;
    const update = () => {
      if (el.offsetWidth > 0) {
        setScale(Math.min(1, el.offsetWidth / W));
      }
    };
    update();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const renderCross = (cx: number, cy: number, key: string, delay: number, color: string) => (
    <motion.path
      key={key}
      d={`M${cx - 7} ${cy}H${cx + 7}M${cx} ${cy - 7}V${cy + 7}`}
      stroke={color}
      strokeWidth={1}
      fill="none"
      style={{ transformBox: "fill-box", transformOrigin: "center" }}
      initial={{ scale: 0 }}
      animate={inView ? { scale: 1 } : { scale: 0 }}
      transition={{ duration: 0.45, delay, ease: EASE_OUT }}
    />
  );

  const boxCorners = (
    box: { x: number; y: number; w: number; h: number },
    prefix: string,
    baseDelay: number,
    color: string,
  ) => [
    renderCross(box.x, box.y, `${prefix}-tl`, baseDelay, color),
    renderCross(box.x + box.w, box.y, `${prefix}-tr`, baseDelay + 0.03, color),
    renderCross(box.x, box.y + box.h, `${prefix}-bl`, baseDelay + 0.06, color),
    renderCross(box.x + box.w, box.y + box.h, `${prefix}-br`, baseDelay + 0.09, color),
  ];

  const cardStyle = (
    box: { x: number; y: number; w: number; h: number },
    highlighted = false,
  ): React.CSSProperties => ({
    position: "absolute",
    left: box.x,
    top: box.y,
    width: box.w,
    height: box.h,
    border: highlighted ? "1.5px solid #ffd84a" : "1px solid rgba(255, 255, 255, 0.72)",
    background: highlighted ? "rgba(30, 63, 224, 0.54)" : "rgba(12, 24, 96, 0.44)",
    backdropFilter: "blur(18px) saturate(150%)",
    WebkitBackdropFilter: "blur(18px) saturate(150%)",
    boxShadow: highlighted
      ? "inset 0 1px 0 rgba(255,255,255,0.28), 0 20px 44px -18px rgba(6,12,60,0.6)"
      : "inset 0 1px 0 rgba(255,255,255,0.22), 0 16px 36px -18px rgba(6,12,60,0.55)",
  });

  const metricPct = Math.max(0, Math.min(100, spec.metricValue));

  return (
    <div
      ref={containerRef}
      className="relative w-full select-none"
      style={{ height: Math.round(H * scale) }}
      role="img"
      aria-label={`${spec.triggerTitle} -> ${spec.engineTitle} -> ${spec.outputs.join(", ")}`}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: W,
          height: H,
          transform: `scale(${scale})`,
          transformOrigin: "0 0",
        }}
      >
        <svg
          width={W}
          height={H}
          viewBox={`0 0 ${W} ${H}`}
          className="absolute inset-0 overflow-visible"
          aria-hidden="true"
        >
          {/* Left architectural dimension ruler */}
          <motion.g
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 1.1, delay: 1.3 }}
          >
            <path
              d={`M${dimX} 4V205M${dimX} 265V468M${dimX - 7} 4H${dimX + 7}M${dimX - 7} 468H${dimX + 7}`}
              stroke="rgba(255,255,255,0.6)"
              strokeWidth={1}
              fill="none"
            />
          </motion.g>

          {/* Main orthogonal wires */}
          {wires.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              stroke="rgba(255,255,255,0.72)"
              strokeWidth={1.2}
              fill="none"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 1.14, delay: 0.24 + i * 0.13, ease: EASE_OUT }}
            />
          ))}

          {/* Dashed spec callout connectors */}
          {notesY.map((ny, i) => (
            <motion.path
              key={`note-wire-${i}`}
              d={`M${agent.x + agent.w} ${ny - 5}H${notesX - 8}`}
              stroke="rgba(255,255,255,0.55)"
              strokeDasharray="3 3"
              strokeWidth={1}
              fill="none"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
              transition={{ duration: 0.95, delay: 1.44 + i * 0.19, ease: EASE_OUT }}
            />
          ))}

          {/* Bus & junction nodes */}
          {outCxs.map((cx, i) => (
            <circle key={`j-${i}`} cx={cx} cy={busY} r={2} fill="rgba(255,255,255,0.8)" />
          ))}
          <circle cx={agentCx} cy={busY} r={3} fill="rgba(255,255,255,0.85)" />
          <circle cx={agentCx} cy={junctionY} r={2.5} fill="rgba(255,255,255,0.85)" />

          {/* Corner crosshairs: yellow on highlighted 02 engine card, white on others */}
          {boxCorners(trigger, "trig", 0.88, "rgba(255,255,255,0.75)")}
          {boxCorners(agent, "eng", 1.07, "#ffd84a")}
          {outs.flatMap((o, idx) =>
            boxCorners(o, `out-${idx}`, 1.26 + idx * 0.19, "rgba(255,255,255,0.75)"),
          )}

          {/* Continuous animated yellow signal pulses */}
          {inView &&
            flows.map((flow, idx) => {
              const dur = "2.4s";
              const keyTimes = `0;${flow.from};${flow.to};1`;
              const midA = flow.from + 0.04;
              const midB = flow.to - 0.04;
              return (
                <g key={`flow-${idx}`}>
                  <path
                    d={flow.d}
                    pathLength={100}
                    fill="none"
                    stroke="#ffd84a"
                    strokeOpacity={0.7}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeDasharray="10 300"
                    strokeDashoffset={10}
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      values="10;10;-90;-90"
                      keyTimes={keyTimes}
                      dur={dur}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0;0;1;1;0;0"
                      keyTimes={`0;${flow.from};${midA};${midB};${flow.to};1`}
                      dur={dur}
                      repeatCount="indefinite"
                    />
                  </path>
                  <g opacity={0}>
                    <circle r={8} fill="#ffd84a" opacity={0.18} />
                    <circle r={5} fill="#ffd84a" opacity={0.32} />
                    <circle r={3} fill="#ffd84a" />
                    <animateMotion
                      path={flow.d}
                      keyPoints="0;0;1;1"
                      keyTimes={keyTimes}
                      dur={dur}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0;0;1;1;0;0"
                      keyTimes={`0;${flow.from};${midA};${midB};${flow.to};1`}
                      dur={dur}
                      repeatCount="indefinite"
                    />
                  </g>
                </g>
              );
            })}
        </svg>

        {/* Junction Yellow Pulsing Ring (matching Operand Hero node) */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: [1, 1.15, 1], opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 2.2, repeat: Infinity, delay: 1.0, ease: EASE_OUT }}
          style={{
            position: "absolute",
            left: agentCx - 11,
            top: junctionY - 11,
            width: 22,
            height: 22,
            borderRadius: 999,
            background: "rgba(255, 216, 74, 0.22)",
            display: "grid",
            placeItems: "center",
          }}
        >
          <div style={{ width: 9, height: 9, borderRadius: 999, background: "#ffd84a" }} />
        </motion.div>

        {/* Left Rotated Dimension Timing Label */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 1.35 }}
          className="font-mono text-[11px] tracking-[0.04em] text-white/92 whitespace-nowrap drop-shadow-[0_1px_4px_rgba(6,11,38,0.65)]"
          style={{
            position: "absolute",
            left: dimX - 30,
            top: 228,
            width: 60,
            textAlign: "center",
            transform: "rotate(-90deg)",
          }}
        >
          {spec.timing}
        </motion.span>

        {/* 01 Trigger Card */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.95, delay: 0.56, ease: EASE_OUT }}
          style={cardStyle(trigger)}
          className="flex flex-col justify-between p-3"
        >
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-white/60">
            {spec.triggerLabel}
          </span>
          <span className="font-sans text-[15px] font-medium tracking-tight text-white">
            {spec.triggerTitle}
          </span>
        </motion.div>

        {/* 02 Highlighted Engine Card (Yellow Border + Cobalt Glass) */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
          transition={{ duration: 0.95, delay: 0.75, ease: EASE_OUT }}
          style={cardStyle(agent, true)}
          className="flex flex-col justify-between p-4"
        >
          <div>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#ffd84a]">
              {spec.engineLabel}
            </span>
            <div className="mt-1 font-sans text-[19px] font-medium tracking-tight text-white">
              {spec.engineTitle}
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2 font-mono text-[11px] tracking-[0.02em] text-white/80">
              <span>{spec.metricLabel}</span>
              <span className="font-semibold text-white tabular-nums">{spec.metricDisplay}</span>
            </div>
            <div className="h-1 w-full bg-white/18 overflow-hidden">
              <motion.div
                className="h-full bg-[#ffd84a]"
                initial={{ width: "0%" }}
                animate={inView ? { width: `${metricPct}%` } : { width: "0%" }}
                transition={{ duration: 1.71, delay: 1.28, ease: EASE_OUT }}
              />
            </div>
          </div>
        </motion.div>

        {/* Right Side Dashed Spec Annotations */}
        {spec.notes.map((note, i) => (
          <motion.span
            key={note}
            initial={{ opacity: 0, x: -6 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -6 }}
            transition={{ duration: 0.76, delay: 1.76 + i * 0.19, ease: EASE_OUT }}
            className="font-mono text-[11px] tracking-[0.02em] text-white/92 whitespace-nowrap drop-shadow-[0_1px_4px_rgba(6,11,38,0.65)]"
            style={{ position: "absolute", left: notesX, top: notesY[i] - 12 }}
          >
            {note}
          </motion.span>
        ))}

        {/* 03a / 03b / 03c Outputs */}
        {outs.map((box, i) => (
          <motion.div
            key={spec.outputs[i]}
            initial={{ opacity: 0, y: 8 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.95, delay: 0.94 + i * 0.19, ease: EASE_OUT }}
            style={cardStyle(box)}
            className="flex flex-col justify-between p-3"
          >
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-white/60">
              03{String.fromCharCode(97 + i)}
            </span>
            <span className="font-sans text-[14px] font-medium leading-tight text-white">
              {spec.outputs[i]}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
