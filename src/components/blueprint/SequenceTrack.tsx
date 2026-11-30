import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";

interface SequenceTrackProps {
  steps?: number;
  gap?: number;
  className?: string;
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export function SequenceTrack({ steps = 4, gap = 16, className = "" }: SequenceTrackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "start 35%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 28,
    mass: 0.4,
  });

  const [progress, setProgress] = useState(0);
  useMotionValueEvent(smooth, "change", (latest) => {
    setProgress(latest);
  });

  const fillWidth = useTransform(smooth, (val) => `${Math.max(0, Math.min(1, val)) * 100}%`);
  const count = Math.max(2, Math.min(8, Math.round(steps)));

  let currentIndex = 0;
  for (let i = 0; i < count; i++) {
    const threshold = (i / (count - 1)) * 0.92;
    if (progress >= threshold - 0.001) currentIndex = i;
  }

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`relative hidden lg:block w-full h-10 mb-6 select-none ${className}`}
    >
      {/* Base horizontal wire + right end tick */}
      <div className="absolute left-0 right-0 top-[19.5px] h-[1px] bg-[#1e3fe0]/40" />
      <div className="absolute right-0 top-[13px] w-[1px] h-[14px] bg-[#1e3fe0]" />

      {/* Scroll-driven solid cobalt progress wire */}
      <motion.div
        className="absolute left-0 top-[18px] h-[4px] bg-[#1e3fe0]"
        style={{ width: fillWidth }}
      />

      {/* Circular milestone nodes */}
      {Array.from({ length: count }).map((_, index) => {
        const state =
          index < currentIndex
            ? "done"
            : index === currentIndex && progress > 0.02
              ? "current"
              : "next";

        const bg = state === "done" ? "#1e3fe0" : state === "current" ? "#ffd84a" : "#f4f4ee";
        const border = state === "current" ? "#0c1640" : "#1e3fe0";
        const ink = state === "done" ? "#ffffff" : "#0c1640";
        const leftExpr = `calc((100% - ${(count - 1) * gap}px) / ${count} * ${index} + ${index * gap}px)`;

        return (
          <motion.div
            key={index}
            initial={false}
            animate={{
              backgroundColor: bg,
              borderColor: border,
              scale: state === "current" ? 1.08 : 1,
            }}
            transition={{ duration: 0.66, ease: EASE_OUT }}
            style={{
              position: "absolute",
              left: leftExpr,
              top: 0,
              width: 40,
              height: 40,
              borderRadius: 999,
              borderWidth: 1.4,
              borderStyle: "solid",
              color: ink,
            }}
            className="flex items-center justify-center font-mono text-xs font-medium"
          >
            {String(index + 1).padStart(2, "0")}
          </motion.div>
        );
      })}
    </div>
  );
}
