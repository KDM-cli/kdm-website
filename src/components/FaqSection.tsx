import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SheetSection } from "@/components/blueprint/SheetRail";
import type { FaqItem } from "@/config/products/types";

interface FaqSectionProps {
  items: FaqItem[];
  githubUrl: string;
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export function FaqSection({ items, githubUrl }: FaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <SheetSection id="notes" number="08" label="Notes" tone="paper">
      <div className="grid lg:grid-cols-[0.72fr_1.28fr] gap-10 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
          className="lg:sticky lg:top-28"
        >
          <h2 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-medium tracking-[-0.04em] text-[#1e3fe0] leading-[0.96]">
            Spec
            <br />
            notes.
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#0c1640a6] leading-relaxed max-w-xs">
            Questions about dependencies, security boundaries, or automation? Check the technical
            notes or open an issue on{" "}
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#1e3fe0] underline underline-offset-3 hover:text-[#111526]"
            >
              GitHub
            </a>
            .
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.08, ease: EASE_OUT }}
          className="border-b border-[#1e3fe0]/25"
        >
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.code} className="border-t border-[#1e3fe0]/25">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[#1e3fe0] cursor-pointer"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-mono text-xs font-medium text-[#1e3fe0] shrink-0">
                      {item.code}
                    </span>
                    <span className="font-display text-lg sm:text-[22px] font-medium tracking-[-0.02em] text-[#111526]">
                      {item.question}
                    </span>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: EASE_OUT }}
                    className="flex h-6 w-6 shrink-0 items-center justify-center font-mono text-lg text-[#1e3fe0]"
                  >
                    +
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-12 pr-6 text-sm sm:text-base text-[#0c1640a6] leading-relaxed">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </SheetSection>
  );
}
