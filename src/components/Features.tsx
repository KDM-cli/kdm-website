import { useState } from "react";
import { motion } from "motion/react";
import type { Feature } from "@/config/products/types";
import { useOptionalProduct } from "@/context/ProductContext";
import { SheetSection } from "@/components/blueprint/SheetRail";
import { Crosshairs } from "@/components/blueprint/Crosshairs";
import { LineDrawing } from "@/components/blueprint/LineDrawing";

export interface FeaturesProps {
  features: Feature[];
  productName: string;
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];
const HOVER_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const Features = ({ features }: FeaturesProps) => {
  const product = useOptionalProduct();
  const headline = product?.featuresHeadline ?? "Four components, built to spec.";
  const description =
    product?.featuresDescription ??
    "Standard capabilities configured to your cluster and local environment. Each one ships documented and deterministic.";

  const [hoverCounts, setHoverCounts] = useState<Record<string, number>>({});

  const triggerReplay = (code: string) => {
    setHoverCounts((prev) => ({ ...prev, [code]: (prev[code] ?? 0) + 1 }));
  };

  return (
    <SheetSection id="features" number="02" label="Components" tone="paper" grid>
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 40 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.9, ease: EASE_OUT }}
        className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
      >
        <h2 className="font-display text-4xl sm:text-6xl lg:text-[72px] font-medium tracking-[-0.04em] text-[#1e3fe0] leading-[0.96] max-w-2xl">
          {headline}
        </h2>
        <p className="text-sm sm:text-base text-[#0c1640a6] leading-relaxed max-w-sm">
          {description}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {features.map((f, index) => (
          <motion.div
            key={f.code}
            onMouseEnter={() => triggerReplay(f.code)}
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
            className="group relative flex flex-col justify-between border border-[#1e3fe0]/30 bg-[#f4f4ee] transition-colors hover:border-[#1e3fe0]"
          >
            <Crosshairs tone="paper" corners="all" />

            <div>
              <div className="px-5 pt-4">
                <span className="inline-block font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#1e3fe0]">
                  {f.code}
                </span>
              </div>

              <div className="my-7 flex h-28 items-center justify-center px-5">
                <div className="h-24 w-24">
                  <LineDrawing
                    icon={f.blueprintIcon}
                    color="#1e3fe0"
                    strokeWidth={1.35}
                    replaySeed={hoverCounts[f.code] ?? 0}
                  />
                </div>
              </div>

              <div className="px-5 pb-6">
                <h3 className="font-display text-[24px] font-medium tracking-[-0.025em] leading-[1.15] text-[#111526]">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-sm text-[#0c1640a6] leading-relaxed">{f.desc}</p>
              </div>
            </div>

            <div className="border-t border-[#1e3fe0]/20">
              <div className="flex items-center justify-between gap-3 border-b border-[#1e3fe0]/14 px-5 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#0c164073] shrink-0">
                  Inputs
                </span>
                <span className="font-mono text-[11px] text-[#111526] text-right truncate">
                  {f.inputs}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 border-b border-[#1e3fe0]/14 px-5 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#0c164073] shrink-0">
                  Output
                </span>
                <span className="font-mono text-[11px] text-[#111526] text-right truncate">
                  {f.output}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#0c164073] shrink-0">
                  Command
                </span>
                <span className="font-mono text-[11px] font-medium text-[#1e3fe0] text-right truncate">
                  {f.cmd}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </SheetSection>
  );
};
