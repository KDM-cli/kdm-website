import { motion } from "motion/react";
import { useProduct } from "@/context/ProductContext";
import { LiquidGradient } from "@/components/blueprint/LiquidGradient";
import { HeroBlueprintDiagram } from "@/components/blueprint/HeroBlueprintDiagram";
import { HeroBlurHeadline } from "@/components/blueprint/BlueprintReveal";
import { RollOverButton } from "@/components/blueprint/RollOverButton";
import { Counter } from "@/components/blueprint/Counter";

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export const Hero = () => {
  const { displayName, heroTitle, tagline, githubUrl, docsBasePath, stats, heroSchematic } =
    useProduct();

  return (
    <section className="relative overflow-hidden border-b border-white/15 bg-[#0c1640] text-white">
      <LiquidGradient />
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
          {/* Sheet 00 Rail */}
          <div aria-hidden="true" className="hidden lg:block relative select-none">
            <div className="absolute top-0 bottom-0 left-[24px] w-[1.2px] bg-white/25" />
            <div className="flex flex-col items-start pl-[10px] pt-32">
              <div className="flex h-7 w-7 items-center justify-center bg-[#ffd84a] font-mono text-[10.5px] font-medium text-[#0c1640]">
                00
              </div>
              <span
                className="mt-4 ml-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/75"
                style={{ writingMode: "vertical-rl" }}
              >
                HERO
              </span>
            </div>
          </div>

          <div className="pt-28 pb-16 md:pt-32 md:pb-24 lg:pt-36 lg:pb-24 lg:pl-6">
            {/* Mobile Sheet Indicator */}
            <div className="mb-6 flex items-center gap-2.5 lg:hidden">
              <span className="inline-flex h-6 w-6 items-center justify-center bg-[#ffd84a] font-mono text-[10px] font-medium text-[#0c1640]">
                00
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/80">
                {displayName}
              </span>
            </div>

            <div className="grid lg:grid-cols-[1.04fr_0.96fr] gap-12 lg:gap-10 items-center">
              <div className="space-y-7">
                <HeroBlurHeadline
                  text={heroTitle}
                  className="font-display text-6xl sm:text-7xl lg:text-[96px] xl:text-[108px] font-medium leading-[0.92] tracking-[-0.045em] text-white"
                />

                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT }}
                  className="text-base sm:text-lg text-white/82 max-w-md leading-relaxed"
                >
                  {tagline}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 0.34, ease: EASE_OUT }}
                  className="flex flex-wrap gap-3 pt-1"
                >
                  <RollOverButton label="See the blueprint" to={docsBasePath} variant="signal" />
                  <RollOverButton label="GitHub" href={githubUrl} variant="outline-cobalt" />
                </motion.div>
              </div>

              <div className="relative pt-2 lg:pt-0">
                <HeroBlueprintDiagram spec={heroSchematic} />
              </div>
            </div>

            {/* Bottom Architectural Title Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45, ease: EASE_OUT }}
              className="mt-14 grid grid-cols-2 sm:grid-cols-5 border border-white/25 bg-white/[0.06] backdrop-blur-md"
              style={{
                boxShadow:
                  "inset 0 1px rgba(255,255,255,0.22), 0 24px 48px -24px rgba(6,12,60,0.55)",
              }}
            >
              <div className="col-span-2 sm:col-span-1 border-b sm:border-b-0 sm:border-r border-white/15 p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                  Project
                </div>
                <div className="mt-1 font-display text-sm font-medium text-white">
                  {displayName} CLI
                </div>
              </div>
              {stats.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`p-4 ${idx < stats.length - 1 ? "border-r border-white/15" : ""} ${idx === 2 ? "sm:border-r border-white/15" : ""}`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                    {stat.label}
                  </div>
                  <div className="mt-1 font-display text-xl font-medium text-white">
                    <Counter value={stat.value} delay={0.2 + idx * 0.1} />
                  </div>
                </div>
              ))}
              <div className="hidden sm:block p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                  Sheet
                </div>
                <div className="mt-1 font-mono text-sm font-medium text-[#ffd84a]">00 / 10</div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
