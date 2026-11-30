import { Activity, Cpu, Layers, Sparkles } from "lucide-react";
import type { ProductConfig } from "./types";
import logoUrl from "@/assets/logo.png";

export const kdcConfig: ProductConfig = {
  slug: "kdc",
  name: "kdc",
  displayName: "KDC",
  heroTitle: "Workflows,\ndrawn to\nspec.",
  tagline:
    "A fast Rust terminal UI that scans your repository and unifies Docker, Compose, Kubernetes, and Helm.",
  description:
    "Scans project manifests automatically, checks environment readiness, and gives you a keyboard-first terminal dashboard for every deployment.",
  cliName: "kdc",
  installCommand: "brew install KDM-cli/tap/kdc",
  githubUrl: "https://github.com/KDM-cli/kdc-cli",
  docsBasePath: "/kdc/docs",
  heroSchematic: {
    triggerLabel: "01 · Scanner",
    triggerTitle: "Detect repo stack",
    engineLabel: "02 · Commander",
    engineTitle: "Plan & deploy",
    metricLabel: "Cold start",
    metricValue: 96,
    metricDisplay: "< 50 ms",
    outputs: ["Docker build", "K8s rollout", "Safe undo"],
    notes: ["Engine · Rust", "Stacks · 10+", "Deps · Zero"],
    timing: "< 50 ms",
  },
  problemSection: {
    headline: "Repetitive DevOps commands slow down delivery.",
    subtitle:
      "Every repo mixes Dockerfiles, Compose files, Helm charts, and Kubernetes manifests. KDC reads your project once and surfaces only the commands that fit.",
    toolColumnLabel: "With KDC",
    rows: [
      {
        ref: "KDC-01",
        task: "Discover project stack & infra files",
        manual: "Manual search",
        withTool: "kdc scan",
        saved: "Instant map",
      },
      {
        ref: "KDC-02",
        task: "Verify Docker & Kubernetes readiness",
        manual: "4 CLI checks",
        withTool: "kdc doctor",
        saved: "1 check",
      },
      {
        ref: "KDC-03",
        task: "Preview & run multi-stage deployments",
        manual: "Ad-hoc scripts",
        withTool: "kdc deploy",
        saved: "Validated",
      },
      {
        ref: "KDC-04",
        task: "Manage Docker, Compose, K8s & Helm",
        manual: "Tab sprawl",
        withTool: "kdc TUI",
        saved: "1 keyboard UI",
      },
    ],
    summaryValue: "< 50ms",
    summaryLabel: "Native Rust startup latency with zero external runtime dependencies",
  },
  featuresHeadline: "Four capabilities, built to spec.",
  featuresDescription:
    "Menus and deployment pipelines adapt automatically to the containers and Kubernetes files inside your repository.",
  features: [
    {
      icon: Activity,
      blueprintIcon: "router",
      code: "KDC-01",
      title: "Keyboard-first TUI",
      desc: "Navigate Docker, Compose, Kubernetes, and Helm panels from one fast interface.",
      cmd: "kdc",
      inputs: "Repo + runtime",
      output: "Live dashboard",
    },
    {
      icon: Layers,
      blueprintIcon: "document",
      code: "KDC-02",
      title: "Auto stack scanner",
      desc: "Detects Node, Rust, Go, Python, and Spring projects alongside infra manifests.",
      cmd: "kdc scan",
      inputs: "Project directory",
      output: "Stack summary",
    },
    {
      icon: Cpu,
      blueprintIcon: "compass",
      code: "KDC-03",
      title: "Environment doctor",
      desc: "Checks Docker daemon health, cluster context, and registry reachability.",
      cmd: "kdc doctor",
      inputs: "Docker + kubectl",
      output: "Readiness status",
    },
    {
      icon: Sparkles,
      blueprintIcon: "shield",
      code: "KDC-04",
      title: "Safe deploy pipeline",
      desc: "Dry-runs rollout steps, checks blockers, and supports instant undo across envs.",
      cmd: "kdc deploy",
      inputs: "Manifests + env",
      output: "Verified rollout",
    },
  ],
  anatomyHeadline: "Anatomy of KDC.",
  anatomyDescription:
    "Five clean stages take your repository from local directory detection to verified cluster rollouts.",
  anatomyLayers: [
    {
      num: "01",
      title: "Repo Scanner",
      desc: "Walks your project cleanly to detect Docker, Compose, K8s, and Helm files.",
      specLabel: "kdc scan",
      command: "kdc scan",
      highlights: [],
    },
    {
      num: "02",
      title: "Stack Resolver",
      desc: "Identifies Node.js, Rust, Go, Python, and Java projects automatically.",
      specLabel: "Stack map",
      command: "kdc analysis",
      highlights: [],
    },
    {
      num: "03",
      title: "Adaptive Menus",
      desc: "Builds project-specific keyboard shortcuts and command palette actions.",
      specLabel: "kdc actions",
      command: "kdc actions docker",
      highlights: [],
    },
    {
      num: "04",
      title: "Doctor Checks",
      desc: "Verifies Docker daemon, Kubernetes API access, and registry health.",
      specLabel: "kdc doctor",
      command: "kdc doctor --full",
      highlights: [],
    },
    {
      num: "05",
      title: "Deploy & Rollback",
      desc: "Previews deploy plans per environment with instant rollout undo.",
      specLabel: "kdc deploy",
      command: "kdc deploy --environment staging",
      highlights: [],
    },
  ],
  commandsHeadline: "Project-aware CLI commands.",
  commandsDescription: "Every subcommand adapts automatically to your working repository.",
  commands: [
    {
      name: "scan",
      sig: "kdc scan",
      desc: "Scan your repository and list detected stack and infrastructure capabilities.",
      output: `> kdc scan
Detected Stack: Node.js (package.json)
Capabilities:
  - Docker (Dockerfile)
  - Docker Compose (docker-compose.yml)
  - Kubernetes (k8s/deployment.yaml)`,
    },
    {
      name: "doctor",
      sig: "kdc doctor --full",
      desc: "Verify local Docker daemon, kubectl, and cluster connectivity.",
      output: `> kdc doctor --full
[ok] Docker CLI available
[ok] Docker Daemon running
[ok] kubectl available
[ok] Cluster context: minikube`,
    },
    {
      name: "deploy-plan",
      sig: "kdc deploy-plan",
      desc: "Preview build, push, and Kubernetes rollout steps before applying changes.",
      output: `> kdc deploy-plan --environment staging
Target Namespace: staging
[1] Build application stack (Node.js)
[2] docker build -t app:staging .
[3] kubectl apply -f k8s/ -n staging
[4] kubectl rollout status deployment/app -n staging`,
    },
  ],
  sequenceHeadline: "Four steps from scan to verified rollout.",
  sequenceDescription:
    "Every deployment verifies local tooling and blockers before applying changes.",
  sequenceSteps: [
    {
      step: "01",
      phase: "Stage 01",
      title: "Scan",
      desc: "Detect application language and Docker, Compose, K8s, or Helm assets.",
      artifactA: "Stack profile",
      artifactB: "Infra map",
    },
    {
      step: "02",
      phase: "Stage 02",
      title: "Doctor",
      desc: "Verify Docker daemon, Kubernetes connectivity, and missing prerequisites.",
      artifactA: "Health check",
      artifactB: "JSON export",
    },
    {
      step: "03",
      phase: "Stage 03",
      title: "Plan",
      desc: "Generate adaptive menus and preview a dry-run deployment plan.",
      artifactA: "Command palette",
      artifactB: "Deploy plan",
    },
    {
      step: "04",
      phase: "Stage 04",
      title: "Deploy",
      desc: "Run image builds and cluster rollouts with built-in rollback support.",
      artifactA: "Rollout status",
      artifactB: "Safe undo",
    },
  ],
  metricsHeadline: "Built in Rust for speed.",
  metricsCards: [
    {
      fig: "FIG. 05a",
      category: "Startup",
      value: "< 50ms",
      desc: "cold startup latency directly inside any project workspace",
      caption: "Native Rust Binary",
    },
    {
      fig: "FIG. 05b",
      category: "Stacks",
      value: "10+",
      desc: "supported language ecosystems and container/orchestration toolchains",
      caption: "Auto Discovery",
    },
    {
      fig: "FIG. 05c",
      category: "Dependencies",
      value: "0",
      desc: "external language runtimes needed beyond Docker and kubectl",
      caption: "Single Executable",
    },
  ],
  showcaseSlides: [
    {
      figure: "SUBSYSTEM 01",
      subtitle: "",
      quote:
        "A keyboard-first terminal dashboard that shows only the Docker, Compose, Kubernetes, and Helm panels matching your repository.",
      highlight: "only the Docker, Compose, Kubernetes, and Helm panels",
      title: "Context-Aware TUI",
      meta: "Fast navigation · Zero static tab clutter",
      stat1Label: "Startup",
      stat1: "< 50ms",
      stat2Label: "Deps",
      stat2: "Zero",
      stat3Label: "UI",
      stat3: "Keyboard",
    },
    {
      figure: "SUBSYSTEM 02",
      subtitle: "",
      quote:
        "Detects Node.js, Rust, Go, Python, Spring Boot, Dockerfiles, Compose files, Kustomize, and Helm charts automatically.",
      highlight: "Dockerfiles, Compose files, Kustomize, and Helm charts",
      title: "Project Stack Scanner",
      meta: "Ignores build artifacts and dependency folders",
      stat1Label: "Stacks",
      stat1: "5+",
      stat2Label: "Tools",
      stat2: "7+",
      stat3Label: "Output",
      stat3: "Live TUI",
    },
    {
      figure: "SUBSYSTEM 03",
      subtitle: "",
      quote:
        "Check deployment blockers first, run builds and rollouts across dev, staging, or prod, and roll back cleanly in one command.",
      highlight: "roll back cleanly in one command",
      title: "Unified Deploy Pipeline",
      meta: "Environment namespace mapping · Rollout history",
      stat1Label: "Envs",
      stat1: "3",
      stat2Label: "Dry run",
      stat2: "Built-in",
      stat3Label: "Undo",
      stat3: "1-cmd",
    },
    {
      figure: "SUBSYSTEM 04",
      subtitle: "",
      quote:
        "Check Docker CLI, daemon status, cluster context, and registry access in one command — with JSON export for CI.",
      highlight: "JSON export for CI",
      title: "Environment Doctor",
      meta: "Catches missing tools and setup steps early",
      stat1Label: "Format",
      stat1: "JSON",
      stat2Label: "Config",
      stat2: "YAML",
      stat3Label: "Setup",
      stat3: "Guided",
    },
  ],
  modesHeadline: "Install once. Command every repo.",
  modesDescription:
    "Prebuilt binaries for macOS, Linux, and Windows, or compile from source with Cargo.",
  modeCards: [
    {
      code: "KD-01",
      title: "Homebrew (macOS)",
      badgeValue: "v0.1.0",
      badgeUnit: "macOS tap",
      desc: "Fast installation on Apple Silicon and Intel Macs.",
      bullets: [
        "Single binary added to PATH",
        "No Node or Python required",
        "Works in any repo directory",
        "Full keyboard-first TUI",
      ],
      ctaText: "Install via Brew",
      ctaCommand: "brew install KDM-cli/tap/kdc",
    },
    {
      code: "KD-02",
      tag: "Cross-Platform",
      title: "Release Packages",
      badgeValue: ".deb / .rpm",
      badgeUnit: "Linux & Windows",
      desc: "Signed packages for Debian, Ubuntu, Fedora, RHEL, and Windows.",
      bullets: [
        "Verified checksum releases",
        "amd64 & arm64 Linux packages",
        "Windows x86_64 binary",
        "Per-project local cache",
      ],
      ctaText: "Installation Docs",
      highlighted: true,
    },
    {
      code: "KD-03",
      title: "Build from Source",
      badgeValue: "Cargo",
      badgeUnit: "Rust toolchain",
      desc: "Build directly from source with stable Rust.",
      bullets: [
        "cargo build --release",
        "cargo run -- scan / doctor",
        "Automated test suite",
        "Configurable home directory",
      ],
      ctaText: "Development Docs",
    },
  ],
  faqItems: [
    {
      code: "N.01",
      question: "How is KDC different from KDM?",
      answer:
        "KDC scans a project repository to organize builds and deployments from your code directory, while KDM monitors live containers/pods and diagnoses runtime incidents with AI.",
    },
    {
      code: "N.02",
      question: "Where does KDC store configuration and history?",
      answer:
        "By default KDC stores settings, scan cache, and deployment history locally under `~/.kdc` (overridable via `KDC_HOME`).",
    },
    {
      code: "N.03",
      question: "What happens if Docker is not running?",
      answer:
        "KDC detects daemon status clearly, keeps repository inspection and dry-run planning available, and disables container actions until Docker starts.",
    },
    {
      code: "N.04",
      question: "How do environments map to Kubernetes namespaces?",
      answer:
        "`dev` maps to `default`, `staging` maps to `staging`, and `prod` maps to `production`.",
    },
  ],
  ctaHeadline: "Command,\ndrawn to spec.",
  ctaDescription:
    "Install KDC in seconds and manage Docker, Compose, Kubernetes, and Helm from one terminal.",
  ctaButtonText: "Get Started",
  ogImage: logoUrl,
  stats: [
    {
      value: "< 50ms",
      label: "Cold startup",
    },
    {
      value: "10+",
      label: "Supported stacks",
    },
    {
      value: "0",
      label: "Runtime deps",
    },
  ],
  terminalLines: [
    { prompt: "$", text: "kdc scan" },
    { text: "Capabilities:   Docker, Compose, Kubernetes, Helm", out: true },
    { prompt: "$", text: "kdc doctor" },
    { text: "[ok] docker daemon · [ok] minikube context", out: true },
    { prompt: "$", text: "kdc deploy --environment staging" },
    { text: "Building image -> Applying manifests -> Rollout complete", out: true },
    { prompt: "$", text: "kdc", blink: true },
  ],
};
