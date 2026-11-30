import { motion } from "motion/react";
import { SheetSection } from "@/components/blueprint/SheetRail";
import { Counter } from "@/components/blueprint/Counter";
import { RollOverButton } from "@/components/blueprint/RollOverButton";
import type { MetricCard } from "@/config/products/types";

interface MetricsSectionProps {
  headline: string;
  cards: MetricCard[];
  docsHref: "/kdm/docs" | "/kdc/docs";
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];
const HOVER_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function MetricsSection({ headline, cards, docsHref }: MetricsSectionProps) {
  // Split headline on last two words so the secondary phrase renders in Signal Cobalt (#1e3fe0)
  const words = headline.trim().split(/\s+/);
  const tailPhrase = words.length > 2 ? words.slice(-2).join(" ") : (words.pop() ?? "");
  const leadPhrase = words.length > 2 ? words.slice(0, -2).join(" ") : words.join(" ");

  return (
    <SheetSection id="metrics" number="05" label="Telemetry" tone="paper-alt">
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
      >
        <h2 className="font-display text-4xl sm:text-6xl lg:text-[72px] font-medium tracking-[-0.04em] leading-[0.96] max-w-2xl">
          <span className="block text-[#111526]">{leadPhrase || headline}</span>
          {tailPhrase && leadPhrase && <span className="block text-[#1e3fe0]">{tailPhrase}</span>}
        </h2>
        <RollOverButton
          label="All Architecture Docs"
          to={docsHref}
          variant="outline-paper"
          arrow="→"
        />
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6">
        {cards.map((card, index) => (
          <motion.div
            key={card.fig}
            initial={{ opacity: 0, scale: 0.98, y: 48 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6 }}
            transition={{
              duration: 0.85,
              delay: index * 0.1,
              ease: EASE_OUT,
              y: { duration: 0.55, ease: HOVER_EASE },
            }}
            className="group flex flex-col"
          >
            {/* Top Category Eyebrow outside frame */}
            <div className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#1e3fe0]">
              {card.category}
            </div>

            {/* Cyanotype Portrait Card with Overlaid Counter */}
            <div className="relative h-80 sm:h-[380px] overflow-hidden border border-[#1e3fe0]/25 bg-[#012d73]">
              <div
                className="absolute inset-0 transition-transform duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 75% 25%, rgba(143,166,255,0.48), transparent 62%), linear-gradient(155deg, #061b4d 0%, #154ca3 55%, #0a2d6b 100%)",
                }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />

              {/* Subtle architectural reticle overlay */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 380"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              >
                <circle
                  cx="230"
                  cy="110"
                  r="76"
                  fill="none"
                  stroke="#ffffff"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                <path
                  d="M230 18V202M138 110H310M24 24H38M24 24V38"
                  stroke="#ffffff"
                  strokeWidth="1"
                  fill="none"
                />
              </svg>

              <div className="relative z-10 flex h-full flex-col justify-end bg-gradient-to-t from-[#060b26]/90 via-[#060b26]/35 to-transparent p-6 sm:p-7 text-white">
                <div className="font-display text-5xl sm:text-6xl font-medium tracking-[-0.035em] text-white">
                  <Counter value={card.value} delay={0.1 + index * 0.1} />
                </div>
                <p className="mt-2.5 text-sm text-white/85 leading-relaxed">{card.desc}</p>
              </div>
            </div>

            {/* Clean Footer Caption Line beneath card */}
            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="min-w-0 flex items-baseline gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#1e3fe0] shrink-0">
                  {card.fig}
                </span>
                <span className="font-display text-lg font-medium text-[#111526] truncate">
                  {card.caption}
                </span>
              </div>
              <span className="font-mono text-sm text-[#1e3fe0] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </SheetSection>
  );
}
