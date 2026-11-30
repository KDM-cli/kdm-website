import { motion } from "motion/react";
import { useProduct } from "@/context/ProductContext";
import { LiquidGradient } from "@/components/blueprint/LiquidGradient";
import { HeroBlurHeadline } from "@/components/blueprint/BlueprintReveal";
import { RollOverButton } from "@/components/blueprint/RollOverButton";

interface CTAProps {
  ctaHref?: string;
}

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];

export const CTA = ({ ctaHref }: CTAProps) => {
  const { slug, ctaHeadline, ctaDescription, ctaButtonText, docsBasePath } = useProduct();
  const installRoute = slug === "kdm" ? "/kdm/docs/$slug" : "/kdc/docs/$slug";
  const isExternal = Boolean(
    ctaHref && (ctaHref.startsWith("http://") || ctaHref.startsWith("https://")),
  );

  return (
    <section className="relative overflow-hidden border-b border-white/15 bg-[#0c1640] text-white">
      <LiquidGradient seed={912} speed={0.28} />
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
          {/* Sheet 09 Rail */}
          <div aria-hidden="true" className="hidden lg:block relative select-none">
            <div className="absolute top-0 bottom-0 left-[24px] w-[1.2px] bg-white/25" />
            <div className="flex flex-col items-start pl-[10px] pt-20">
              <div className="flex h-7 w-7 items-center justify-center bg-[#ffd84a] font-mono text-[10.5px] font-medium text-[#0c1640]">
                09
              </div>
              <span
                className="mt-4 ml-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/75"
                style={{ writingMode: "vertical-rl" }}
              >
                DEPLOY
              </span>
            </div>
          </div>

          {/* Open Asymmetrical Layout matching Operand 04:46–05:10 */}
          <div className="py-24 md:py-32 lg:py-36 lg:pl-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
              <div className="max-w-3xl">
                <HeroBlurHeadline
                  as="h2"
                  trigger="inView"
                  text={ctaHeadline}
                  className="font-display text-5xl sm:text-7xl lg:text-[96px] xl:text-[108px] font-medium leading-[0.92] tracking-[-0.045em] text-white"
                />

                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
                  className="mt-8 text-base sm:text-lg text-white/82 max-w-md leading-relaxed"
                >
                  {ctaDescription}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT }}
                className="relative flex flex-col items-start lg:items-end shrink-0"
              >
                {/* Technical L-Wire Callout Connector */}
                <svg
                  aria-hidden="true"
                  width="220"
                  height="42"
                  viewBox="0 0 220 42"
                  className="hidden lg:block mb-3 overflow-visible"
                >
                  <path
                    d="M0 32H145V8"
                    fill="none"
                    stroke="rgba(255,255,255,0.55)"
                    strokeWidth="1"
                  />
                  <circle cx="145" cy="8" r="2.5" fill="#ffd84a" />
                </svg>

                <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-white/75 mb-3">
                  Output · 01
                </div>

                <div className="flex flex-wrap gap-3">
                  {isExternal && ctaHref ? (
                    <RollOverButton
                      label={ctaButtonText}
                      href={ctaHref}
                      variant="signal"
                      className="px-7 py-4 text-sm"
                    />
                  ) : (
                    <RollOverButton
                      label={ctaButtonText}
                      to={installRoute}
                      params={{ slug: "installation" }}
                      variant="signal"
                      className="px-7 py-4 text-sm"
                    />
                  )}
                  <RollOverButton label="Docs" to={docsBasePath} variant="outline-cobalt" />
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
