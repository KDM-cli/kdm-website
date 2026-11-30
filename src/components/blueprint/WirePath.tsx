import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface WirePathProps {
  mode?: "elbow" | "broken";
  color?: string;
  accent?: string;
  className?: string;
  width?: number;
  height?: number;
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export function WirePath({
  mode = "elbow",
  color = "rgba(255, 255, 255, 0.85)",
  accent = "#ffd84a",
  className = "",
  width = 360,
  height = 84,
}: WirePathProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  if (mode === "broken") {
    const midY = height / 2;
    const midX = width * 0.52;
    return (
      <div ref={ref} aria-hidden="true" className={`relative w-full ${className}`}>
        <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full overflow-visible">
          <motion.path
            d={`M0 ${midY}H${midX - 14}`}
            stroke={color}
            strokeWidth={1.3}
            fill="none"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
            transition={{ duration: 1.3, ease: EASE_OUT }}
          />
          <motion.path
            d={`M${midX + 42} ${midY - 22}L${midX + 20} ${midY}L${midX + 12} ${midY + 22}M${midX + 42} ${midY}H${width - 26}`}
            stroke={color}
            strokeOpacity={0.65}
            strokeDasharray="5 5"
            strokeWidth={1.2}
            fill="none"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.9, delay: 1.0 }}
          />
          <rect
            x={width - 24}
            y={midY - 11}
            width={22}
            height={22}
            fill="none"
            stroke={color}
            strokeOpacity={0.6}
            strokeWidth={1.2}
          />
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={
                i === 0
                  ? `M${midX + 12} ${midY - 12}L${midX + 32} ${midY - 26}`
                  : i === 1
                    ? `M${midX + 18} ${midY - 6}L${midX + 34} ${midY - 10}`
                    : `M${midX + 14} ${midY - 18}L${midX + 22} ${midY - 32}`
              }
              stroke={accent}
              strokeWidth={1.4}
              strokeLinecap="round"
              fill="none"
              animate={inView ? { opacity: [0, 1, 0.25, 1, 0] } : { opacity: 0 }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatDelay: 0.7 + i * 0.25,
                delay: 1.2 + i * 0.2,
              }}
            />
          ))}
          <motion.rect
            x={midX - 11}
            y={midY - 11}
            width={22}
            height={22}
            fill={accent}
            initial={{ scale: 0 }}
            animate={inView ? { scale: 1 } : { scale: 0 }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            transition={{ duration: 0.45, delay: 1.0, ease: EASE_OUT }}
          />
        </svg>
      </div>
    );
  }

  const startY = Math.round(height * 0.24);
  const endY = Math.round(height * 0.76);
  const cornerX = Math.round(width * 0.78);
  const tickX = Math.round(width * 0.28);
  const d = `M0 ${startY}H${cornerX}V${endY}H${width}`;

  return (
    <div ref={ref} aria-hidden="true" className={`relative w-full ${className}`}>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-full w-full overflow-visible">
        <motion.path
          d={d}
          stroke={color}
          strokeWidth={1.2}
          fill="none"
          initial={{ pathLength: 0 }}
          animate={inView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.5, ease: EASE_OUT }}
        />
        <motion.path
          d={`M${tickX} ${startY - 8}V${startY + 8}`}
          stroke={color}
          strokeWidth={1.2}
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          transition={{ duration: 0.4, delay: 0.65, ease: EASE_OUT }}
        />
        <motion.circle
          cx={cornerX}
          cy={startY}
          r={3.2}
          fill={color}
          initial={{ scale: 0 }}
          animate={inView ? { scale: 1 } : { scale: 0 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          transition={{ duration: 0.4, delay: 0.9, ease: EASE_OUT }}
        />
        {inView &&
          [0, 1.5].map((begin) => (
            <g key={begin}>
              <path
                d={d}
                pathLength={100}
                fill="none"
                stroke={accent}
                strokeOpacity={0.7}
                strokeWidth={2}
                strokeLinecap="round"
                strokeDasharray="6 300"
                strokeDashoffset={6}
              >
                <animate
                  attributeName="stroke-dashoffset"
                  values="6;6;-94;-94"
                  keyTimes="0;0.05;0.9;1"
                  dur="3s"
                  begin={`${begin}s`}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0;0;1;1;0;0"
                  keyTimes="0;0.05;0.1;0.85;0.9;1"
                  dur="3s"
                  begin={`${begin}s`}
                  repeatCount="indefinite"
                />
              </path>
              <g opacity={0}>
                <circle r={7} fill={accent} opacity={0.2} />
                <circle r={3} fill={accent} />
                <animateMotion
                  path={d}
                  keyPoints="0;0;1;1"
                  keyTimes="0;0.05;0.9;1"
                  dur="3s"
                  begin={`${begin}s`}
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="opacity"
                  values="0;0;1;1;0;0"
                  keyTimes="0;0.05;0.1;0.85;0.9;1"
                  dur="3s"
                  begin={`${begin}s`}
                  repeatCount="indefinite"
                />
              </g>
            </g>
          ))}
      </svg>
    </div>
  );
}
