import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LiquidGradient } from "@/components/blueprint/LiquidGradient";
import { Crosshairs } from "@/components/blueprint/Crosshairs";
import { LineDrawing, type BlueprintIconName } from "@/components/blueprint/LineDrawing";
import type { ShowcaseSlide } from "@/config/products/types";

const SLIDE_DURATION_S = 6;
const SLIDE_ICONS: BlueprintIconName[] = ["knowledge", "support", "document", "router"];
const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export function ShowcaseCarousel({ slides }: { slides: ShowcaseSlide[] }) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = slides.length;
  const slide = slides[idx] ?? slides[0];

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % count);
    }, SLIDE_DURATION_S * 1000);
    return () => clearInterval(timer);
  }, [paused, count]);

  if (!slide) return null;

  const step = (delta: number) => {
    setIdx((prev) => (prev + delta + count) % count);
  };

  const renderHighlightedQuote = () => {
    const pos = slide.highlight ? slide.quote.indexOf(slide.highlight) : -1;
    if (pos === -1) return slide.quote;
    return (
      <>
        {slide.quote.slice(0, pos)}
        <span className="text-[#ffd84a]">{slide.highlight}</span>
        {slide.quote.slice(pos + slide.highlight.length)}
      </>
    );
  };

  return (
    <section
      id="subsystems"
      className="relative overflow-hidden border-b border-white/15 bg-[#0c1640] text-white"
    >
      <LiquidGradient seed={812} speed={0.22} />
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
          {/* Sheet 06 Rail */}
          <div aria-hidden="true" className="hidden lg:block relative select-none">
            <div className="absolute top-0 bottom-0 left-[24px] w-[1.2px] bg-white/25" />
            <div className="sticky top-24 flex flex-col items-start pl-[10px] pt-16">
              <div className="flex h-7 w-7 items-center justify-center bg-[#ffd84a] font-mono text-[10.5px] font-medium text-[#0c1640]">
                06
              </div>
              <span
                className="mt-4 ml-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/75"
                style={{ writingMode: "vertical-rl" }}
              >
                SUBSYSTEMS
              </span>
            </div>
          </div>

          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="min-w-0 py-16 md:py-24 lg:py-28 lg:pl-6"
          >
            {/* Mobile Sheet Indicator */}
            <div className="mb-8 flex items-center gap-2.5 lg:hidden">
              <span className="inline-flex h-6 w-6 items-center justify-center bg-[#ffd84a] font-mono text-[10px] font-medium text-[#0c1640]">
                06
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/80">
                06 // Subsystems
              </span>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: EASE_OUT }}
              className="grid lg:grid-cols-[440px_1fr] gap-10 lg:gap-14 items-center"
            >
              {/* Left Tall Blueprint Portrait Panel matching Operand 03:08 */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`panel-${slide.figure}`}
                  initial={{ clipPath: "inset(0 0 100% 0)", opacity: 0.45 }}
                  animate={{ clipPath: "inset(0 0 0% 0)", opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: EASE_OUT }}
                  className="relative flex aspect-[4/5] w-full flex-col justify-between border border-white/40 bg-[#060b26]/38 p-7 backdrop-blur-md"
                >
                  <Crosshairs tone="cobalt" corners="all" />
                  <Crosshairs tone="signal" corners="diagonal" size={14} />

                  <div className="flex items-center font-mono text-[10px] uppercase tracking-[0.1em] text-white/70">
                    <span>{slide.figure}</span>
                  </div>

                  <div className="mx-auto h-36 w-36">
                    <LineDrawing
                      icon={SLIDE_ICONS[idx % SLIDE_ICONS.length]}
                      color="#ffd84a"
                      strokeWidth={1.5}
                      replaySeed={idx}
                    />
                  </div>

                  <div className="inline-flex w-fit items-center border border-white/25 bg-[#060b26]/75 px-3 py-1.5 font-mono text-[11px] text-white/90">
                    {slide.title}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Right Open Quote, Spec Stats & Glass Navigation Buttons */}
              <div className="flex flex-col justify-between space-y-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`copy-${slide.figure}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.35, ease: EASE_OUT }}
                    className="space-y-7"
                  >
                    <blockquote className="font-display text-3xl sm:text-4xl lg:text-[40px] font-medium tracking-[-0.03em] leading-[1.16] text-white">
                      “{renderHighlightedQuote()}”
                    </blockquote>

                    <div>
                      <div className="font-display text-base font-medium text-white">
                        {slide.title}
                      </div>
                      <div className="mt-1 font-mono text-xs text-white/70">{slide.meta}</div>
                    </div>

                    <div className="grid grid-cols-3 border-t border-white/25 pt-5">
                      <div className="border-r border-white/20 pr-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/60">
                          {slide.stat1Label}
                        </div>
                        <div className="mt-1.5 font-display text-3xl font-medium text-white tabular-nums">
                          {slide.stat1}
                        </div>
                      </div>
                      <div className="border-r border-white/20 px-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/60">
                          {slide.stat2Label}
                        </div>
                        <div className="mt-1.5 font-display text-3xl font-medium text-white tabular-nums">
                          {slide.stat2}
                        </div>
                      </div>
                      <div className="pl-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-white/60">
                          {slide.stat3Label}
                        </div>
                        <div className="mt-1.5 font-display text-3xl font-medium text-white tabular-nums">
                          {slide.stat3}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center gap-4">
                  <div className="font-mono text-xs text-white/75 tabular-nums">
                    <span className="font-medium text-white">
                      {String(idx + 1).padStart(2, "0")}
                    </span>{" "}
                    / {String(count).padStart(2, "0")}
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous subsystem"
                      className="flex h-12 w-12 items-center justify-center rounded-[4px] border border-white/50 bg-white/8 text-lg text-white backdrop-blur-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/15 cursor-pointer"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next subsystem"
                      className="flex h-12 w-12 items-center justify-center rounded-[4px] border border-[#ffd84a] bg-[#ffd84a] text-lg font-medium text-[#0c1640] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffe27a] cursor-pointer"
                    >
                      →
                    </button>
                  </div>

                  <div
                    aria-hidden="true"
                    className="hidden sm:block relative h-0.5 w-24 bg-white/25 overflow-hidden ml-2"
                  >
                    <motion.div
                      key={`${idx}-${paused}`}
                      initial={{ width: "0%" }}
                      animate={{ width: paused ? "0%" : "100%" }}
                      transition={{ duration: paused ? 0.1 : SLIDE_DURATION_S, ease: "linear" }}
                      className="h-full bg-[#ffd84a]"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
