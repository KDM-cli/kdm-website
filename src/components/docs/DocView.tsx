import type { Doc } from "@/lib/docs";
import { Crosshairs } from "@/components/blueprint/Crosshairs";

export function DocView({ doc }: { doc: Doc }) {
  return (
    <article className="relative border border-[#1e3fe0]/22 bg-white p-6 sm:p-10 text-[#111526]">
      <Crosshairs tone="paper" corners="all" />
      {doc.eyebrow && (
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#1e3fe0] mb-3">
          // {doc.eyebrow}
        </p>
      )}
      <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#111526] mb-4">
        {doc.title}
      </h1>
      {doc.description && (
        <p className="text-base sm:text-lg text-[#0c1640a6] leading-relaxed pb-8 mb-8 border-b border-[#1e3fe0]/18">
          {doc.description}
        </p>
      )}
      <div
        className="doc-prose space-y-5 leading-relaxed text-[#111526]"
        dangerouslySetInnerHTML={{ __html: doc.html }}
      />
    </article>
  );
}
