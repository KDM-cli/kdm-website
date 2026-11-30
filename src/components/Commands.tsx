import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SheetSection } from "@/components/blueprint/SheetRail";
import { Crosshairs } from "@/components/blueprint/Crosshairs";
import { SequenceTrack } from "@/components/blueprint/SequenceTrack";
import { useOptionalProduct } from "@/context/ProductContext";
import type { CommandExample, SequenceStep } from "@/config/products/types";

export interface CommandsProps {
  commands: CommandExample[];
  sequenceSteps?: SequenceStep[];
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export const Commands = ({ commands, sequenceSteps }: CommandsProps) => {
  const product = useOptionalProduct();
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);

  const cmd = commands[active] ?? { name: "", sig: "", desc: "", output: "" };
  const steps = sequenceSteps ?? product?.sequenceSteps ?? [];
  const seqHeadline = product?.sequenceHeadline ?? "Four stages from probe to verification.";
  const seqDescription =
    product?.sequenceDescription ??
    "Every execution step runs against deterministic checks before escalating or mutating state.";

  const copyCommand = () => {
    if (typeof navigator === "undefined" || !navigator.clipboard || !cmd.sig) return;
    navigator.clipboard
      .writeText(cmd.sig)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      })
      .catch(() => {});
  };

  return (
    <SheetSection id="commands" number="04" label="Sequence" tone="paper">
      {/* Part A: Split Header + Scroll-Driven Track + Open Architectural Columns */}
      {steps.length > 0 && (
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 40 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
          >
            <h2 className="font-display text-4xl sm:text-6xl lg:text-[72px] font-medium tracking-[-0.04em] text-[#111526] leading-[0.96] max-w-2xl">
              {seqHeadline}
            </h2>
            <p className="text-sm sm:text-base text-[#0c1640a6] leading-relaxed max-w-sm">
              {seqDescription}
            </p>
          </motion.div>

          <SequenceTrack steps={steps.length} gap={32} />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, scale: 0.98, y: 40 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, delay: index * 0.08, ease: EASE_OUT }}
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#1e3fe0] mb-2">
                    {step.phase}
                  </div>
                  <h3 className="font-display text-[26px] font-medium tracking-[-0.025em] leading-[1.15] text-[#111526] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#0c1640a6] leading-relaxed mb-5">{step.desc}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <span className="border border-[#1e3fe0]/22 bg-[#f4f4ee] px-2.5 py-1 font-mono text-[11px] text-[#0c1640a6]">
                    {step.artifactA}
                  </span>
                  <span className="border border-[#1e3fe0]/22 bg-[#f4f4ee] px-2.5 py-1 font-mono text-[11px] text-[#0c1640a6]">
                    {step.artifactB}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Part B: Panoramic Cyanotype CLI Specimen Card matching Operand FIG. 04 */}
      {commands.length > 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 48 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
          className="relative border border-[#1e3fe0]/30 bg-white"
        >
          <Crosshairs tone="paper" corners="all" />

          {/* Cyanotype Terminal Workspace */}
          <div
            className="relative overflow-hidden text-white"
            style={{
              background:
                "radial-gradient(circle at 80% 20%, rgba(143,166,255,0.28), transparent 55%), linear-gradient(135deg, #061b4d 0%, #0d3b7d 52%, #07225c 100%)",
            }}
          >
            <div className="pointer-events-none absolute inset-0 blueprint-grid-cobalt opacity-35" />

            {/* Command selector tabs inside specimen header */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/20 bg-[#060b26]/45 px-5 py-3 backdrop-blur-md">
              <div className="flex flex-wrap items-center gap-2">
                {commands.map((c, i) => {
                  const isSelected = active === i;
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setActive(i)}
                      className={`rounded-[3px] px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#ffd84a] text-[#0c1640] font-medium"
                          : "border border-white/20 bg-white/5 text-white/80 hover:border-white/50 hover:text-white"
                      }`}
                    >
                      {c.sig}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={copyCommand}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-white/80 hover:text-[#ffd84a] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#ffd84a]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="relative z-10 px-6 py-6 sm:px-8 sm:py-8">
              <AnimatePresence mode="wait">
                <motion.pre
                  key={cmd.name}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="font-mono text-xs sm:text-sm leading-relaxed text-white/95 overflow-x-auto whitespace-pre"
                >
                  {cmd.output}
                </motion.pre>
              </AnimatePresence>
            </div>
          </div>

          {/* Paper Caption Footer Strip */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[#1e3fe0]/22 bg-[#f4f4ee] px-5 py-3">
            <div className="font-mono text-xs text-[#0c1640a6]">
              <span className="font-medium uppercase text-[#1e3fe0] mr-2">FIG. 04</span>
              {cmd.desc}
            </div>
            <div className="font-mono text-[11px] font-medium text-[#1e3fe0] shrink-0">
              $ {cmd.sig}
            </div>
          </div>
        </motion.div>
      )}
    </SheetSection>
  );
};
