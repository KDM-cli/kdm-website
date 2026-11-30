import { motion } from "motion/react";
import { SheetSection } from "@/components/blueprint/SheetRail";
import { Crosshairs } from "@/components/blueprint/Crosshairs";
import { Counter } from "@/components/blueprint/Counter";
import type { ProblemSectionSpec } from "@/config/products/types";

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];
const HOVER_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProblemSection({ spec }: { spec: ProblemSectionSpec }) {
  return (
    <SheetSection id="problem" number="01" label="Problem" tone="paper">
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
      >
        <h2 className="font-display text-4xl sm:text-6xl lg:text-[72px] font-medium tracking-[-0.04em] text-[#111526] leading-[0.96] max-w-2xl">
          {spec.headline}
        </h2>
        <p className="text-sm sm:text-base text-[#0c1640a6] leading-relaxed max-w-sm">
          {spec.subtitle}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 48 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.95, delay: 0.1, ease: EASE_OUT }}
        className="relative border border-[#1e3fe0]/30 bg-[#f4f4ee]"
      >
        <Crosshairs tone="paper" corners="all" />

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#1e3fe0]/22">
                <th className="py-4 px-5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#1e3fe0]">
                  Ref
                </th>
                <th className="py-4 px-5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#1e3fe0]">
                  Task
                </th>
                <th className="py-4 px-5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0c164073]">
                  Manual
                </th>
                <th className="py-4 px-5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#1e3fe0]">
                  {spec.toolColumnLabel}
                </th>
                <th className="py-4 px-5 text-right font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#1e3fe0]">
                  Result
                </th>
              </tr>
            </thead>
            <tbody>
              {spec.rows.map((row, index) => (
                <motion.tr
                  key={row.ref}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{ backgroundColor: "rgba(30, 63, 224, 0.04)" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.07,
                    ease: HOVER_EASE,
                  }}
                  className="border-b border-[#1e3fe0]/18 last:border-b-0"
                >
                  <td className="py-5 px-5 font-mono text-[13px] font-medium text-[#1e3fe0] whitespace-nowrap">
                    {row.ref}
                  </td>
                  <td className="py-5 px-5 text-sm sm:text-base font-medium text-[#111526]">
                    {row.task}
                  </td>
                  <td className="py-5 px-5 font-mono text-xs sm:text-sm text-[#0c164073] whitespace-nowrap">
                    {row.manual}
                  </td>
                  <td className="py-5 px-5 font-mono text-xs sm:text-sm font-medium text-[#1e3fe0] whitespace-nowrap">
                    {row.withTool}
                  </td>
                  <td className="py-5 px-5 text-right font-mono text-xs sm:text-sm font-medium text-[#1e3fe0] whitespace-nowrap">
                    {row.saved}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Summary Cobalt Strip matching Operand's border-left summary cells */}
        <div className="flex flex-col sm:flex-row sm:items-stretch justify-between border-t border-[#1e3fe0] bg-[#1e3fe0] text-white">
          <div className="flex items-center gap-4 px-5 py-4 flex-1">
            <span className="font-mono text-sm font-medium text-[#ffd84a]">∑</span>
            <span className="font-display text-base sm:text-lg font-medium text-white">
              {spec.summaryLabel}
            </span>
          </div>
          <div className="flex items-center justify-end border-t sm:border-t-0 sm:border-l border-white/25 px-6 py-4 min-w-[160px]">
            <div className="font-display text-3xl sm:text-4xl font-medium tracking-[-0.03em] tabular-nums text-white">
              <Counter value={spec.summaryValue} />
            </div>
          </div>
        </div>
      </motion.div>
    </SheetSection>
  );
}
