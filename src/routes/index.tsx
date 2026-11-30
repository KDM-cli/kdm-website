import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProblemSection } from "@/components/ProblemSection";
import { AnatomySection } from "@/components/AnatomySection";
import { Commands } from "@/components/Commands";
import { MetricsSection } from "@/components/MetricsSection";
import { ShowcaseCarousel } from "@/components/ShowcaseCarousel";
import { FaqSection } from "@/components/FaqSection";
import { LiquidGradient } from "@/components/blueprint/LiquidGradient";
import { HeroBlueprintDiagram } from "@/components/blueprint/HeroBlueprintDiagram";
import { HeroBlurHeadline } from "@/components/blueprint/BlueprintReveal";
import { SheetSection } from "@/components/blueprint/SheetRail";
import { Crosshairs } from "@/components/blueprint/Crosshairs";
import { LineDrawing } from "@/components/blueprint/LineDrawing";
import { Counter } from "@/components/blueprint/Counter";
import { RollOverButton } from "@/components/blueprint/RollOverButton";
import { kdmConfig } from "@/config/products/kdm";
import { kdcConfig } from "@/config/products/kdc";
import type {
  ProblemSectionSpec,
  MetricCard,
  AnatomyLayer,
  ShowcaseSlide,
  FaqItem,
} from "@/config/products/types";
import hubLogo from "@/assets/logo.png";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "KDM Labs — Terminal Infrastructure, Drawn to Spec" },
      {
        name: "description",
        content:
          "KDM Labs builds terminal-first developer tools: KDM for cluster monitoring & AI SRE diagnostics, and KDC for project-centric DevOps workflows.",
      },
      { property: "og:title", content: "KDM Labs — Terminal Infrastructure, Drawn to Spec" },
      {
        property: "og:description",
        content:
          "KDM Labs builds terminal-first developer tools: KDM for cluster monitoring & AI SRE diagnostics, and KDC for project-centric DevOps workflows.",
      },
      { property: "og:image", content: hubLogo },
    ],
  }),
});

const EASE_OUT: [number, number, number, number] = [0.4, 0, 0.2, 1];
const HOVER_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const HUB_SCHEMATIC = {
  triggerLabel: "01 · Terminal",
  triggerTitle: "Local + Cluster Stack",
  engineLabel: "02 · KDM Labs Suite",
  engineTitle: "Monitor & command",
  metricLabel: "Suite",
  metricValue: 100,
  metricDisplay: "KDM + KDC",
  outputs: ["kdm monitor", "kdc deploy", "MCP / CI"],
  notes: ["KDM · Live SRE", "KDC · Repo TUI", "Gate · [y/N]"],
  timing: "2 CLIs",
} as const;

const HUB_PROBLEM: ProblemSectionSpec = {
  headline: "Two terminal problems. Two focused CLIs.",
  subtitle:
    "Cluster monitoring and repository deployment demand dedicated workflows. KDM handles live diagnostics; KDC commands project rollouts.",
  toolColumnLabel: "KDM Labs",
  rows: [
    {
      ref: "LAB-01",
      task: "Monitor pods, containers & diagnose crashes",
      manual: "docker + kubectl",
      withTool: "kdm analyze",
      saved: "22+ checks",
    },
    {
      ref: "LAB-02",
      task: "AI Copilot & root-cause YAML diffs",
      manual: "Copy-paste logs",
      withTool: "kdm copilot",
      saved: "Auto diff",
    },
    {
      ref: "LAB-03",
      task: "Scan repos & launch adaptive TUI menus",
      manual: "Manual scripts",
      withTool: "kdc scan",
      saved: "< 50ms TUI",
    },
    {
      ref: "LAB-04",
      task: "Check tool readiness & deploy safely",
      manual: "Ad-hoc scripts",
      withTool: "kdc deploy",
      saved: "Safe undo",
    },
  ],
  summaryValue: "2 CLIs",
  summaryLabel: "KDM for cluster diagnostics & KDC for project deployments",
};

const HUB_ANATOMY: AnatomyLayer[] = [
  {
    num: "01",
    title: "Live Monitoring",
    desc: "Inspect running Docker containers, Kubernetes pods, runners, and host health.",
    specLabel: "kdm show",
    command: "kdm show runners",
    highlights: [],
  },
  {
    num: "02",
    title: "Cluster Analyzers",
    desc: "22+ Kubernetes checks plus AI SRE reasoning with sub-5ms offline fallback.",
    specLabel: "kdm analyze",
    command: "kdm analyze --multi-agent",
    highlights: [],
  },
  {
    num: "03",
    title: "Copilot & Safety",
    desc: "Interactive 4-tab debugging shell with explicit [y/N] confirmation gates.",
    specLabel: "kdm copilot",
    command: "kdm copilot",
    highlights: [],
  },
  {
    num: "04",
    title: "Project Scanner",
    desc: "Fast Rust TUI scanning repos for Docker, Compose, K8s, and Helm files.",
    specLabel: "kdc scan",
    command: "kdc scan",
    highlights: [],
  },
  {
    num: "05",
    title: "Deploy & Doctor",
    desc: "Verify prerequisites, preview plans, deploy across environments, and undo cleanly.",
    specLabel: "kdc deploy",
    command: "kdc doctor --full",
    highlights: [],
  },
];

const HUB_METRICS: MetricCard[] = [
  {
    fig: "FIG. 01a",
    category: "KDM Monitor",
    value: "22+",
    desc: "built-in Kubernetes analyzers catching pod crashes, OOMs, and network issues",
    caption: "Cluster Diagnostics",
  },
  {
    fig: "FIG. 01b",
    category: "KDM Council",
    value: "4",
    desc: "resilience tiers from multi-agent reasoning down to instant offline rules",
    caption: "Graceful Fallback",
  },
  {
    fig: "FIG. 01c",
    category: "KDC Commander",
    value: "< 50ms",
    desc: "cold Rust startup directly inside any project directory with zero runtime deps",
    caption: "Instant TUI",
  },
];

const HUB_SLIDES: ShowcaseSlide[] = [
  kdmConfig.showcaseSlides[0],
  kdmConfig.showcaseSlides[1],
  kdcConfig.showcaseSlides[0],
  kdmConfig.showcaseSlides[2],
];

const HUB_FAQS: FaqItem[] = [
  {
    code: "N.01",
    question: "Should I start with KDM or KDC?",
    answer:
      "Use KDM when monitoring live Docker/Kubernetes workloads and diagnosing failures with AI or cluster checks. Use KDC inside a repository to scan manifests and orchestrate builds and rollouts.",
  },
  {
    code: "N.02",
    question: "Can I use both KDM and KDC together?",
    answer:
      "Yes. Deploy your service from the repo with KDC (`kdc scan`, `kdc doctor`, `kdc deploy`), then monitor runtime health and investigate pod failures with KDM (`kdm watch`, `kdm analyze`).",
  },
  { ...kdmConfig.faqItems[0], code: "N.03" },
  { ...kdmConfig.faqItems[1], code: "N.04" },
];

function Index() {
  const [hoveredProduct, setHoveredProduct] = useState<Record<string, number>>({});

  const bumpHover = (key: string) => {
    setHoveredProduct((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f4ee] text-[#111526]">
      <Navbar />

      {/* 00 // HUB HERO */}
      <section className="relative overflow-hidden border-b border-white/15 bg-[#0c1640] text-white">
        <LiquidGradient />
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
            <div aria-hidden="true" className="hidden lg:block relative select-none">
              <div className="absolute top-0 bottom-0 left-[24px] w-[1.2px] bg-white/25" />
              <div className="flex flex-col items-start pl-[10px] pt-32">
                <div className="flex h-7 w-7 items-center justify-center bg-[#ffd84a] font-mono text-[10.5px] font-medium text-[#0c1640]">
                  00
                </div>
                <span
                  className="mt-4 ml-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-white/75"
                  style={{ writingMode: "vertical-rl" }}
                >
                  SUITE
                </span>
              </div>
            </div>

            <div className="pt-28 pb-16 md:pt-32 md:pb-24 lg:pt-36 lg:pb-24 lg:pl-6">
              <div className="mb-6 flex items-center gap-2.5 lg:hidden">
                <span className="inline-flex h-6 w-6 items-center justify-center bg-[#ffd84a] font-mono text-[10px] font-medium text-[#0c1640]">
                  00
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-white/80">
                  KDM Labs
                </span>
              </div>

              <div className="grid lg:grid-cols-[1.04fr_0.96fr] gap-12 lg:gap-10 items-center">
                <div className="space-y-7">
                  <HeroBlurHeadline
                    text={"Terminals,\ndrawn to\nspec."}
                    className="font-display text-6xl sm:text-7xl lg:text-[96px] xl:text-[108px] font-medium leading-[0.92] tracking-[-0.045em] text-white"
                  />

                  <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT }}
                    className="text-base sm:text-lg text-white/82 max-w-md leading-relaxed"
                  >
                    Two terminal-native CLIs: KDM for cluster diagnostics &amp; AI SRE; KDC for repo
                    scanning &amp; project deployments.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.9, delay: 0.34, ease: EASE_OUT }}
                    className="flex flex-wrap gap-3 pt-1"
                  >
                    <RollOverButton label="Explore KDM Monitor" to="/kdm" variant="signal" />
                    <RollOverButton
                      label="Explore KDC Commander"
                      to="/kdc"
                      variant="outline-cobalt"
                    />
                  </motion.div>
                </div>

                <div className="relative pt-2 lg:pt-0">
                  <HeroBlueprintDiagram spec={HUB_SCHEMATIC} />
                </div>
              </div>

              {/* Suite Summary Title Block */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.45, ease: EASE_OUT }}
                className="mt-14 grid grid-cols-2 sm:grid-cols-5 border border-white/25 bg-white/[0.06] backdrop-blur-md"
                style={{
                  boxShadow:
                    "inset 0 1px rgba(255,255,255,0.22), 0 24px 48px -24px rgba(6,12,60,0.55)",
                }}
              >
                <div className="col-span-2 sm:col-span-1 border-b sm:border-b-0 sm:border-r border-white/15 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                    Suite
                  </div>
                  <div className="mt-1 font-display text-sm font-medium text-white">KDM Labs</div>
                </div>
                <div className="border-r border-white/15 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                    K8s Analyzers
                  </div>
                  <div className="mt-1 font-display text-xl font-medium text-white">
                    <Counter value="22+" delay={0.15} />
                  </div>
                </div>
                <div className="border-r border-white/15 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                    AI Providers
                  </div>
                  <div className="mt-1 font-display text-xl font-medium text-white">
                    <Counter value="14" delay={0.25} />
                  </div>
                </div>
                <div className="border-r border-white/15 p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                    KDC Startup
                  </div>
                  <div className="mt-1 font-display text-xl font-medium text-white">
                    <Counter value="< 50ms" delay={0.35} />
                  </div>
                </div>
                <div className="hidden sm:block p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                    Sheet
                  </div>
                  <div className="mt-1 font-mono text-sm font-medium text-[#ffd84a]">00 / 10</div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 01 // SUITE COMPARISON */}
      <ProblemSection spec={HUB_PROBLEM} />

      {/* 02 // PRODUCT BLUEPRINT CARDS */}
      <SheetSection id="products" number="02" label="Products" tone="paper" grid>
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
        >
          <h2 className="font-display text-4xl sm:text-6xl lg:text-[72px] font-medium tracking-[-0.04em] text-[#1e3fe0] leading-[0.96] max-w-2xl">
            Two products, built to spec.
          </h2>
          <p className="text-sm sm:text-base text-[#0c1640a6] leading-relaxed max-w-sm">
            Choose cluster observability &amp; AI SRE diagnostics with KDM, project-centric DevOps
            command with KDC, or pair both across your workflow.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* KDM Blueprint Card */}
          <motion.div
            onMouseEnter={() => bumpHover("kdm")}
            initial={{ opacity: 0, scale: 0.98, y: 48 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6 }}
            transition={{
              duration: 0.85,
              ease: EASE_OUT,
              y: { duration: 0.55, ease: HOVER_EASE },
            }}
            className="group relative flex flex-col justify-between border border-[#1e3fe0] bg-[#1e3fe0] text-white p-8 sm:p-10"
          >
            <Crosshairs tone="signal" corners="all" />

            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="inline-block bg-[#ffd84a] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0c1640] mb-3">
                    KDM Monitor
                  </span>
                  <h3 className="font-display text-4xl font-medium tracking-[-0.03em] text-white">
                    kdm.
                  </h3>
                </div>
                <div className="h-14 w-14 shrink-0">
                  <LineDrawing
                    icon="knowledge"
                    color="#ffd84a"
                    replaySeed={hoveredProduct.kdm ?? 0}
                  />
                </div>
              </div>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-6">
                {kdmConfig.description}
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm font-mono text-white/90 mb-8">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 bg-[#ffd84a]" />
                  22+ Kubernetes analyzers &amp; Multi-Agent Council
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 bg-[#ffd84a]" />
                  4-tab AI Copilot &amp; [y/N] safety gating
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 bg-[#ffd84a]" />
                  14 AI providers &amp; editor MCP integration
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-white/20 grid sm:grid-cols-2 gap-3">
              <RollOverButton label="Explore KDM" to="/kdm" variant="signal" className="w-full" />
              <RollOverButton
                label="KDM Docs"
                to="/kdm/docs"
                variant="outline-cobalt"
                className="w-full"
              />
            </div>
          </motion.div>

          {/* KDC Blueprint Card */}
          <motion.div
            onMouseEnter={() => bumpHover("kdc")}
            initial={{ opacity: 0, scale: 0.98, y: 48 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={{ y: -6 }}
            transition={{
              duration: 0.85,
              delay: 0.1,
              ease: EASE_OUT,
              y: { duration: 0.55, ease: HOVER_EASE },
            }}
            className="group relative flex flex-col justify-between border border-[#1e3fe0]/30 bg-[#f4f4ee] text-[#111526] p-8 sm:p-10 hover:border-[#1e3fe0]"
          >
            <Crosshairs tone="paper" corners="all" />

            <div>
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <span className="inline-block border border-[#1e3fe0]/30 bg-[#eaecf6] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#1e3fe0] mb-3">
                    KDC Commander
                  </span>
                  <h3 className="font-display text-4xl font-medium tracking-[-0.03em] text-[#111526]">
                    kdc.
                  </h3>
                </div>
                <div className="h-14 w-14 shrink-0">
                  <LineDrawing icon="router" color="#1e3fe0" replaySeed={hoveredProduct.kdc ?? 0} />
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#0c1640a6] leading-relaxed mb-6">
                {kdcConfig.description}
              </p>

              <ul className="space-y-2.5 text-xs sm:text-sm font-mono text-[#111526] mb-8">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 bg-[#1e3fe0]" />
                  Fast Rust TUI built for repositories
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 bg-[#1e3fe0]" />
                  Auto stack &amp; manifest discovery
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 bg-[#1e3fe0]" />
                  Unified deployments &amp; doctor checks
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-[#1e3fe0]/18 grid sm:grid-cols-2 gap-3">
              <RollOverButton label="Explore KDC" to="/kdc" variant="cobalt" className="w-full" />
              <RollOverButton
                label="KDC Docs"
                to="/kdc/docs"
                variant="outline-paper"
                className="w-full"
              />
            </div>
          </motion.div>
        </div>
      </SheetSection>

      {/* 03 // UNIFIED ARCHITECTURE ANATOMY */}
      <AnatomySection
        headline="Anatomy of the suite."
        description="Explore the five core layers spanning KDM cluster diagnostics and KDC project orchestration."
        layers={HUB_ANATOMY}
      />

      {/* 04 // INTERACTIVE CLI PREVIEW */}
      <Commands
        commands={[
          kdmConfig.commands[1],
          kdmConfig.commands[2],
          kdcConfig.commands[0],
          kdcConfig.commands[1],
        ]}
        sequenceSteps={kdmConfig.sequenceSteps}
      />

      {/* 05 // SUITE TELEMETRY */}
      <MetricsSection
        headline="Engineered for deterministic speed."
        cards={HUB_METRICS}
        docsHref="/kdm/docs"
      />

      {/* 06 // SUBSYSTEM CAROUSEL */}
      <ShowcaseCarousel slides={HUB_SLIDES} />

      {/* 08 // SPEC NOTES */}
      <FaqSection items={HUB_FAQS} githubUrl="https://github.com/KDM-cli/kdm-cli" />

      {/* 09 // CLOSING CTA */}
      <section className="relative overflow-hidden border-b border-white/15 bg-[#0c1640] text-white">
        <LiquidGradient seed={777} speed={0.28} />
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

            <div className="py-24 md:py-32 lg:py-36 lg:pl-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
                <div className="max-w-3xl">
                  <HeroBlurHeadline
                    as="h2"
                    trigger="inView"
                    text={"Start with one\ncommand."}
                    className="font-display text-5xl sm:text-7xl lg:text-[96px] xl:text-[108px] font-medium leading-[0.92] tracking-[-0.045em] text-white"
                  />
                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
                    className="mt-8 text-base sm:text-lg text-white/82 max-w-md leading-relaxed"
                  >
                    Install KDM via npm or KDC via Homebrew and replace scattered container, pod,
                    and deployment dashboards from your terminal.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: EASE_OUT }}
                  className="relative flex flex-col items-start lg:items-end shrink-0"
                >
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
                    <RollOverButton
                      label="KDM Docs"
                      to="/kdm/docs"
                      variant="signal"
                      className="px-7 py-4 text-sm"
                    />
                    <RollOverButton label="KDC Docs" to="/kdc/docs" variant="outline-cobalt" />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
