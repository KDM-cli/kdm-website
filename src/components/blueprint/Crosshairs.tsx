import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface CrosshairsProps {
  tone?: "paper" | "cobalt" | "signal";
  corners?: "all" | "top" | "diagonal";
  size?: number;
  strokeWidth?: number;
  delay?: number;
  className?: string;
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export function Crosshairs({
  tone = "paper",
  corners = "all",
  size = 14,
  strokeWidth = 1.1,
  delay = 0.15,
  className = "",
}: CrosshairsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

  const color =
    tone === "cobalt" ? "rgba(255, 255, 255, 0.55)" : tone === "signal" ? "#ffd84a" : "#1e3fe0";

  const half = size / 2;
  const allPositions = [
    { top: 0, left: 0, marginTop: -half, marginLeft: -half },
    { top: 0, right: 0, marginTop: -half, marginRight: -half },
    { bottom: 0, left: 0, marginBottom: -half, marginLeft: -half },
    { bottom: 0, right: 0, marginBottom: -half, marginRight: -half },
  ];

  const items =
    corners === "top"
      ? allPositions.slice(0, 2)
      : corners === "diagonal"
        ? [allPositions[0], allPositions[3]]
        : allPositions;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
    >
      {items.map((pos, index) => (
        <motion.svg
          key={index}
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
          transition={{ duration: 0.45, delay: delay + index * 0.06, ease: EASE_OUT }}
          style={{
            position: "absolute",
            overflow: "visible",
            ...pos,
          }}
        >
          <path
            d={`M${half} 0V${size}M0 ${half}H${size}`}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
          />
        </motion.svg>
      ))}
    </div>
  );
}
