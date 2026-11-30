import type { ComponentType } from "react";
import type { BlueprintIconName } from "@/components/blueprint/LineDrawing";
import type { HeroSchematicSpec } from "@/components/blueprint/HeroBlueprintDiagram";

export type ProductSlug = "kdm" | "kdc";

export interface Feature {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  blueprintIcon: BlueprintIconName;
  code: string;
  title: string;
  desc: string;
  cmd: string;
  inputs: string;
  output: string;
}

export interface CommandExample {
  name: string;
  sig: string;
  desc: string;
  output: string;
}

export interface StatCounter {
  value: string;
  label: string;
}

export interface TerminalLine {
  prompt?: string;
  text: string;
  out?: boolean;
  blink?: boolean;
}

export interface ProblemRow {
  ref: string;
  task: string;
  manual: string;
  withTool: string;
  saved: string;
}

export interface ProblemSectionSpec {
  headline: string;
  subtitle: string;
  toolColumnLabel: string;
  rows: ProblemRow[];
  summaryValue: string;
  summaryLabel: string;
}

export interface AnatomyLayer {
  num: string;
  title: string;
  desc: string;
  specLabel: string;
  command: string;
  highlights: string[];
}

export interface SequenceStep {
  step: string;
  phase: string;
  title: string;
  desc: string;
  artifactA: string;
  artifactB: string;
}

export interface MetricCard {
  fig: string;
  category: string;
  value: string;
  desc: string;
  caption: string;
}

export interface ShowcaseSlide {
  figure: string;
  subtitle: string;
  quote: string;
  highlight: string;
  title: string;
  meta: string;
  stat1Label: string;
  stat1: string;
  stat2Label: string;
  stat2: string;
  stat3Label: string;
  stat3: string;
}

export interface ModeCard {
  code: string;
  tag?: string;
  title: string;
  badgeValue: string;
  badgeUnit: string;
  desc: string;
  bullets: string[];
  ctaText: string;
  ctaCommand?: string;
  highlighted?: boolean;
}

export interface FaqItem {
  code: string;
  question: string;
  answer: string;
}

export interface ProductConfig {
  slug: ProductSlug;
  name: string;
  displayName: string;
  versionBadge?: string;
  heroTitle: string;
  tagline: string;
  description: string;
  cliName: string;
  installCommand: string;
  githubUrl: string;
  docsBasePath: "/kdm/docs" | "/kdc/docs";
  heroSchematic: HeroSchematicSpec;
  problemSection: ProblemSectionSpec;
  featuresHeadline: string;
  featuresDescription: string;
  features: Feature[];
  anatomyHeadline: string;
  anatomyDescription: string;
  anatomyLayers: AnatomyLayer[];
  commandsHeadline: string;
  commandsDescription: string;
  commands: CommandExample[];
  sequenceHeadline: string;
  sequenceDescription: string;
  sequenceSteps: SequenceStep[];
  metricsHeadline: string;
  metricsCards: MetricCard[];
  showcaseSlides: ShowcaseSlide[];
  modesHeadline: string;
  modesDescription: string;
  modeCards: ModeCard[];
  faqItems: FaqItem[];
  ctaHeadline: string;
  ctaDescription: string;
  ctaButtonText: string;
  ogImage: string;
  stats: StatCounter[];
  terminalLines: TerminalLine[];
}
