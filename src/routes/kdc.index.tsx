import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { ProblemSection } from "@/components/ProblemSection";
import { Features } from "@/components/Features";
import { AnatomySection } from "@/components/AnatomySection";
import { Commands } from "@/components/Commands";
import { MetricsSection } from "@/components/MetricsSection";
import { ShowcaseCarousel } from "@/components/ShowcaseCarousel";
import { ModesSection } from "@/components/ModesSection";
import { FaqSection } from "@/components/FaqSection";
import { CTA } from "@/components/CTA";
import { useProduct } from "@/context/ProductContext";
import { kdcConfig } from "@/config/products/kdc";

export const Route = createFileRoute("/kdc/")({
  component: KdcIndex,
  head: () => ({
    meta: [
      { title: `${kdcConfig.displayName} — ${kdcConfig.tagline}` },
      { name: "description", content: kdcConfig.description },
      { property: "og:title", content: `${kdcConfig.displayName} — ${kdcConfig.tagline}` },
      { property: "og:description", content: kdcConfig.description },
      { property: "og:image", content: kdcConfig.ogImage },
    ],
  }),
});

function KdcIndex() {
  const product = useProduct();

  return (
    <>
      <Hero />
      <ProblemSection spec={product.problemSection} />
      <Features features={product.features} productName={product.displayName} />
      <AnatomySection
        headline={product.anatomyHeadline}
        description={product.anatomyDescription}
        layers={product.anatomyLayers}
      />
      <Commands commands={product.commands} sequenceSteps={product.sequenceSteps} />
      <MetricsSection
        headline={product.metricsHeadline}
        cards={product.metricsCards}
        docsHref={product.docsBasePath}
      />
      <ShowcaseCarousel slides={product.showcaseSlides} />
      <ModesSection
        headline={product.modesHeadline}
        description={product.modesDescription}
        cards={product.modeCards}
        docsHref={product.docsBasePath}
      />
      <FaqSection items={product.faqItems} githubUrl={product.githubUrl} />
      <CTA />
    </>
  );
}
