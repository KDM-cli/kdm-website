import { useState } from "react";
import { motion } from "motion/react";
import { SheetSection } from "@/components/blueprint/SheetRail";
import { Crosshairs } from "@/components/blueprint/Crosshairs";
import { RollOverButton } from "@/components/blueprint/RollOverButton";
import type { ModeCard } from "@/config/products/types";

interface ModesSectionProps {
  headline: string;
  description: string;
  cards: ModeCard[];
  docsHref: "/kdm/docs" | "/kdc/docs";
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];
const HOVER_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ModesSection({ headline, description, cards, docsHref }: ModesSectionProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string, command: string) => {
    if (typeof navigator === "undefined" || !navigator.clipboard) return;
    navigator.clipboard
      .writeText(command)
      .then(() => {
        setCopiedCode(code);
        setTimeout(() => setCopiedCode(null), 1500);
      })
      .catch(() => {});
  };

  return (
    <SheetSection id="modes" number="07" label="Modes" tone="paper" grid>
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
      >
        <h2 className="font-display text-4xl sm:text-6xl lg:text-[72px] font-medium tracking-[-0.04em] text-[#111526] leading-[0.96] max-w-2xl">
          {headline}
        </h2>
        <p className="text-sm sm:text-base text-[#0c1640a6] leading-relaxed max-w-sm">
          {description}
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6 items-stretch">
        {cards.map((card, index) => {
          const isHighlight = Boolean(card.highlighted);
          return (
            <motion.div
              key={card.code}
              initial={{ opacity: 0, scale: 0.98, y: 48 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              transition={{
                duration: 0.85,
                delay: index * 0.08,
                ease: EASE_OUT,
                y: { duration: 0.55, ease: HOVER_EASE },
              }}
              className={`relative flex flex-col justify-between border p-7 sm:p-8 transition-colors ${
                isHighlight
                  ? "border-[#1e3fe0] bg-[#1e3fe0] text-white"
                  : "border-[#1e3fe0]/30 bg-[#f4f4ee] text-[#111526] hover:border-[#1e3fe0]"
              }`}
            >
              <Crosshairs tone={isHighlight ? "signal" : "paper"} corners="all" />

              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className={`font-mono text-[11px] font-medium uppercase tracking-[0.08em] ${
                      isHighlight ? "text-[#ffd84a]" : "text-[#1e3fe0]"
                    }`}
                  >
                    {card.code}
                  </span>
                  {card.tag && (
                    <span className="bg-[#ffd84a] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0c1640]">
                      {card.tag}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-medium tracking-[-0.02em]">
                  {card.title}
                </h3>

                <div className="mt-4 pb-5 border-b border-current/20 flex items-baseline gap-2.5 flex-wrap">
                  <div
                    className={`font-display text-4xl sm:text-5xl font-medium tracking-[-0.03em] ${
                      isHighlight ? "text-white" : "text-[#111526]"
                    }`}
                  >
                    {card.badgeValue}
                  </div>
                  <div
                    className={`font-mono text-[11px] ${
                      isHighlight ? "text-white/75" : "text-[#0c164073]"
                    }`}
                  >
                    / {card.badgeUnit}
                  </div>
                </div>

                <p
                  className={`mt-5 text-sm leading-relaxed ${
                    isHighlight ? "text-white/85" : "text-[#0c1640a6]"
                  }`}
                >
                  {card.desc}
                </p>

                <ul className="mt-6 mb-8 space-y-2.5">
                  {card.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isHighlight ? "text-[#ffd84a]" : "text-[#1e3fe0]"
                        }`}
                      >
                        +
                      </span>
                      <span className={isHighlight ? "text-white/90" : "text-[#111526]"}>
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {card.ctaCommand ? (
                <RollOverButton
                  label={copiedCode === card.code ? "Copied command" : card.ctaText}
                  arrow={copiedCode === card.code ? "✓" : "→"}
                  variant={isHighlight ? "signal" : "outline-paper"}
                  onClick={() => handleCopy(card.code, card.ctaCommand!)}
                  className="w-full"
                />
              ) : (
                <RollOverButton
                  label={card.ctaText}
                  arrow="→"
                  variant={isHighlight ? "signal" : "outline-paper"}
                  to={docsHref}
                  className="w-full"
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </SheetSection>
  );
}
