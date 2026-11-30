import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Crosshairs } from "@/components/blueprint/Crosshairs";
import { LiquidGradient } from "@/components/blueprint/LiquidGradient";
import { ExplodedBlueprint } from "@/components/blueprint/ExplodedBlueprint";
import type { AnatomyLayer } from "@/config/products/types";

interface AnatomySectionProps {
  headline: string;
  description: string;
  layers: AnatomyLayer[];
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export function AnatomySection({ headline, description, layers }: AnatomySectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || layers.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % layers.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [paused, layers.length]);

  if (layers.length === 0) return null;

  const words = headline.trim().split(/\s+/);
  const tailPhrase = words.length > 2 ? words.slice(-2).join(" ") : (words.pop() ?? headline);
  const leadPhrase =
    words.length > 2 ? words.slice(0, -2).join(" ") : words.join(" ") || "Anatomy of";

  return (
    <section
      id="anatomy"
      className="relative overflow-hidden border-b border-white/15 bg-[#0c1640] text-white"
    >
      <LiquidGradient seed={310} speed={0.22} />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[64px_1fr]">
          {/* Sheet 03 Rail */}
          <div aria-hidden="true" className="hidden lg:block relative select-none">
            <div className="absolute top-0 bottom-0 left-[24px] w-[1.2px] bg-white/25" />
            <div className="sticky top-24 flex flex-col items-start pl-[10px] pt-16">
              <div className="flex h-7 w-7 items-center justify-center bg-[#ffd84a] font-mono text-[10.5px] font-medium text-[#0c1640]">
                03
              </div>
              <span
                className="mt-4 ml-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/75"
                style={{ writingMode: "vertical-rl" }}
              >
                ANATOMY
              </span>
            </div>
          </div>

          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="min-w-0 py-16 md:py-24 lg:py-28 lg:pl-6"
          >
            {/* Mobile Sheet Indicator */}
            <div className="mb-6 flex items-center gap-2.5 lg:hidden">
              <span className="inline-flex h-6 w-6 items-center justify-center bg-[#ffd84a] font-mono text-[10px] font-medium text-[#0c1640]">
                03
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/80">
                03 // Anatomy
              </span>
            </div>

            <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-14 items-start">
              {/* Left: Display Heading + Unboxed 3D Isometric Blueprint */}
              <div>
                <motion.h2
                  initial={{ opacity: 0, scale: 0.98, y: 40 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, ease: EASE_OUT }}
                  className="font-display text-5xl sm:text-6xl lg:text-[74px] font-medium leading-[0.95] tracking-[-0.04em] text-white mb-6"
                >
                  <span className="block">{leadPhrase}</span>
                  <span className="block text-[#ffd84a]">{tailPhrase}</span>
                </motion.h2>

                <ExplodedBlueprint
                  layers={layers}
                  activeIdx={activeIdx}
                  onSelect={(idx) => {
                    setPaused(true);
                    setActiveIdx(idx);
                  }}
                />
              </div>

              {/* Right: Operand Frosted-Glass Single Frame with 5 Hairline Rows */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 48 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, delay: 0.1, ease: EASE_OUT }}
                className="relative border border-white/25 bg-white/[0.08] p-7 sm:p-8 backdrop-blur-[18px] lg:mt-6"
                style={{
                  boxShadow:
                    "inset 0 1px rgba(255,255,255,0.22), 0 24px 48px -24px rgba(6,12,60,0.55)",
                }}
              >
                <Crosshairs tone="cobalt" corners="all" />

                <p className="text-base sm:text-[17px] text-white/92 leading-relaxed pb-6">
                  {description}
                </p>

                <div>
                  {layers.map((layer, index) => {
                    const isSelected = index === activeIdx;
                    return (
                      <button
                        key={layer.num}
                        type="button"
                        onClick={() => {
                          setPaused(true);
                          setActiveIdx(index);
                        }}
                        className="group w-full text-left border-t border-white/28 py-4 flex items-start gap-4 transition-colors hover:bg-white/[0.04] cursor-pointer"
                      >
                        <span
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border font-mono text-[11px] font-medium transition-colors ${
                            isSelected
                              ? "border-[#ffd84a] bg-[#ffd84a] text-[#0c1640]"
                              : "border-white/75 text-white group-hover:border-white"
                          }`}
                        >
                          {layer.num}
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="font-display text-lg font-medium text-white tracking-[-0.015em]">
                            {layer.title}
                          </div>
                          <p className="mt-1 text-sm text-white/75 leading-relaxed">{layer.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
