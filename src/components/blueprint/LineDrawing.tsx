import { useRef } from "react";
import { motion, useInView } from "motion/react";

export type BlueprintIconName =
  | "router"
  | "support"
  | "document"
  | "knowledge"
  | "clock"
  | "ruler"
  | "compass"
  | "shield";

interface LineDrawingProps {
  icon: BlueprintIconName;
  color?: string;
  strokeWidth?: number;
  duration?: number;
  replaySeed?: number;
  className?: string;
}

interface PathDef {
  d: string;
  dash?: string;
}

const ICONS: Record<BlueprintIconName, { vb: string; paths: PathDef[] }> = {
  router: {
    vb: "0 0 120 120",
    paths: [
      { d: "M60 90L100 70V30L60 10L20 30V70L60 90ZM20 30L60 50M100 30L60 50M60 50V90" },
      { d: "M60 50V110M45 100L60 115L75 100" },
    ],
  },
  support: {
    vb: "0 0 120 120",
    paths: [
      {
        d: "M25 60C25 50.7174 28.6875 41.815 35.2513 35.2513C41.815 28.6875 50.7174 25 60 25C69.2826 25 78.185 28.6875 84.7487 35.2513C91.3125 41.815 95 50.7174 95 60",
      },
      {
        d: "M29 58H19C16.7909 58 15 59.7909 15 62V84C15 86.2091 16.7909 88 19 88H29C31.2091 88 33 86.2091 33 84V62C33 59.7909 31.2091 58 29 58Z",
      },
      {
        d: "M101 58H91C88.7909 58 87 59.7909 87 62V84C87 86.2091 88.7909 88 91 88H101C103.209 88 105 86.2091 105 84V62C105 59.7909 103.209 58 101 58Z",
      },
      { d: "M96 88C96 100 88 106 72 106H62" },
    ],
  },
  document: {
    vb: "0 0 120 120",
    paths: [
      { d: "M90 40L70 20H30V110H90V40ZM70 20V40H90" },
      { d: "M40 60H80M40 72H80M40 84H66" },
      { d: "M20 30V120H80", dash: "4 4" },
    ],
  },
  knowledge: {
    vb: "0 0 120 120",
    paths: [
      {
        d: "M60 96C79.8823 96 96 79.8823 96 60C96 40.1177 79.8823 24 60 24C40.1177 24 24 40.1177 24 60C24 79.8823 40.1177 96 60 96Z",
      },
      {
        d: "M60 96C67.732 96 74 79.8823 74 60C74 40.1177 67.732 24 60 24C52.268 24 46 40.1177 46 60C46 79.8823 52.268 96 60 96Z",
      },
      { d: "M24 60H96M30 42H90M30 78H90" },
      {
        d: "M96 106C101.523 106 106 101.523 106 96C106 90.4772 101.523 86 96 86C90.4772 86 86 90.4772 86 96C86 101.523 90.4772 106 96 106Z",
      },
      { d: "M103 103L115 115" },
    ],
  },
  clock: {
    vb: "0 0 64 64",
    paths: [
      {
        d: "M32 58C46.3594 58 58 46.3594 58 32C58 17.6406 46.3594 6 32 6C17.6406 6 6 17.6406 6 32C6 46.3594 17.6406 58 32 58Z",
      },
      { d: "M32 14V32L44 40" },
      { d: "M32 0V6M32 58V64M0 32H6M58 32H64" },
    ],
  },
  ruler: {
    vb: "0 0 65.4 52.7",
    paths: [
      { d: "M0.7 36H64.7V52H0.7V36Z" },
      { d: "M8.7 36V44M16.7 36V42M24.7 36V44M32.7 36V42M40.7 36V44M48.7 36V42M56.7 36V44" },
      { d: "M32.7 0V26M40.7 18L32.7 26L24.7 18" },
    ],
  },
  compass: {
    vb: "0 0 56 56.4",
    paths: [
      {
        d: "M28 10.7C30.7614 10.7 33 8.46142 33 5.7C33 2.93858 30.7614 0.7 28 0.7C25.2386 0.7 23 2.93858 23 5.7C23 8.46142 25.2386 10.7 28 10.7Z",
      },
      { d: "M25 9.7L6 55.7M31 9.7L50 55.7M12 39.7H44" },
      { d: "M0 55.7H56", dash: "3 3" },
    ],
  },
  shield: {
    vb: "0 0 53.4 63.5",
    paths: [
      {
        d: "M26.7 0.75L52.7 10.75V30.75C52.7 46.75 40.7 56.75 26.7 62.75C12.7 56.75 0.7 46.75 0.7 30.75V10.75L26.7 0.75Z",
      },
      { d: "M14.7 30.75L22.7 38.75L38.7 22.75" },
    ],
  },
};

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export function LineDrawing({
  icon,
  color = "#1e3fe0",
  strokeWidth = 1.6,
  duration = 1.35,
  replaySeed = 0,
  className = "",
}: LineDrawingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const spec = ICONS[icon] ?? ICONS.router;

  return (
    <div ref={ref} aria-hidden="true" className={`flex items-center justify-center ${className}`}>
      <svg
        viewBox={spec.vb}
        className="h-full w-full overflow-visible"
        preserveAspectRatio="xMidYMid meet"
      >
        {spec.paths.map((path, index) => (
          <motion.path
            key={`${replaySeed}-${index}`}
            d={path.d}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            strokeDasharray={path.dash}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={inView ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{
              pathLength: { duration, delay: index * 0.12, ease: EASE_OUT },
              opacity: { duration: 0.05, delay: index * 0.12 },
            }}
          />
        ))}
      </svg>
    </div>
  );
}
