import { ReactNode, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";

interface SheetSectionProps {
  id?: string;
  number: string;
  label: string;
  tone?: "paper" | "paper-alt" | "cobalt";
  grid?: boolean;
  className?: string;
  children: ReactNode;
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export function SheetSection({
  id,
  number,
  label,
  tone = "paper",
  grid = false,
  className = "",
  children,
}: SheetSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(number === "00");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 68%", "end 32%"],
  });

  const wireScale = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 32,
    mass: 0.4,
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = value > 0.005 || number === "00";
    if (next !== active) setActive(next);
  });

  const isCobalt = tone === "cobalt";
  const surfaceBg = isCobalt
    ? "bg-[#1e3fe0] text-white"
    : tone === "paper-alt"
      ? "bg-[#eaecf6] text-[#111526]"
      : "bg-[#f4f4ee] text-[#111526]";

  const borderClass = isCobalt ? "border-white/15" : "border-[#1e3fe0]/18";
  const gridClass = grid ? (isCobalt ? "blueprint-grid-cobalt" : "blueprint-grid-paper") : "";

  const wireBase = isCobalt ? "rgba(255,255,255,0.18)" : "rgba(30,63,224,0.16)";
  const wireDraw = isCobalt ? "rgba(255,255,255,0.8)" : "rgba(30,63,224,0.72)";
  const labelColor = isCobalt ? "text-white/75" : "text-[#1e3fe0]/75";

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative border-b ${borderClass} ${surfaceBg} ${gridClass} ${className}`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[64px_1fr]">
          {/* Desktop Vertical Architectural SheetRail */}
          <div
            aria-hidden="true"
            className="hidden lg:block relative select-none pointer-events-none"
          >
            <div
              className="absolute top-0 bottom-0 left-[24px] w-[1.2px]"
              style={{ background: wireBase }}
            />
            <motion.div
              className="absolute top-0 bottom-0 left-[24px] w-[1.2px] origin-top"
              style={{ background: wireDraw, scaleY: wireScale }}
            />

            <div className="sticky top-24 flex flex-col items-start pl-[10px] pt-16">
              <motion.div
                animate={{ scale: active ? [1, 1.18, 1] : 1 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
                className="flex h-7 w-7 items-center justify-center border font-mono text-[10.5px] font-medium transition-colors duration-500"
                style={{
                  backgroundColor: active
                    ? "#ffd84a"
                    : isCobalt
                      ? "rgba(255,255,255,0.1)"
                      : "#f4f4ee",
                  borderColor: active ? "#ffd84a" : isCobalt ? "rgba(255,255,255,0.65)" : "#1e3fe0",
                  color: active ? "#0c1640" : isCobalt ? "#ffffff" : "#1e3fe0",
                }}
              >
                {number}
              </motion.div>

              <span
                className={`mt-4 ml-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] ${labelColor}`}
                style={{ writingMode: "vertical-rl" }}
              >
                {label}
              </span>
            </div>
          </div>

          {/* Mobile Compact Sheet Indicator + Section Body */}
          <div className="min-w-0 py-16 md:py-24 lg:py-28 lg:pl-6">
            <div className="mb-6 flex items-center gap-2.5 lg:hidden">
              <span
                className="inline-flex h-6 w-6 items-center justify-center border font-mono text-[10px] font-medium"
                style={{
                  backgroundColor: active ? "#ffd84a" : "transparent",
                  borderColor: active ? "#ffd84a" : isCobalt ? "rgba(255,255,255,0.5)" : "#1e3fe0",
                  color: active ? "#0c1640" : isCobalt ? "#ffffff" : "#1e3fe0",
                }}
              >
                {number}
              </span>
              <span
                className={`font-mono text-[11px] font-medium uppercase tracking-[0.12em] ${labelColor}`}
              >
                {label}
              </span>
            </div>

            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
