import { Bot, Cpu, Eye, Shield } from "lucide-react";
import type { ProductConfig } from "./types";
import logoKdm from "@/assets/logo.png";

export const kdmConfig: ProductConfig = {
  slug: "kdm",
  name: "kdm",
  displayName: "KDM",
  heroTitle: "Clusters,\ndrawn to\nspec.",
  tagline:
    "Monitor Docker containers and Kubernetes pods, run 22+ cluster diagnostics, and troubleshoot failures with AI in one CLI.",
  description:
    "Unified Kubernetes and Docker monitor with 22+ analyzers, an interactive AI Copilot, Multi-Agent SRE triage, and safe gated remediation.",
  cliName: "kdm",
  installCommand: "npm install -g kdm-cli",
  githubUrl: "https://github.com/KDM-cli/kdm-cli",
  docsBasePath: "/kdm/docs",
  heroSchematic: {
    triggerLabel: "01 · Trigger",
    triggerTitle: "Pod Crash / OOM",
    engineLabel: "02 · SRE Council",
    engineTitle: "Analyze & verify",
    metricLabel: "Analyzers",
    metricValue: 92,
    metricDisplay: "22+ active",
    outputs: ["Diagnostics", "AI Copilot", "Safety [y/N]"],
    notes: ["Providers · 14", "Ladder · 4-tier", "Gate · [y/N]"],
    timing: "< 5 ms rule",
  },
  problemSection: {
    headline: "Context switching is a hidden tax.",
    subtitle:
      "Every outage splits across docker ps, kubectl get, pod logs, and manual YAML checks. KDM brings inspection, diagnosis, and safe fixes into one terminal.",
    toolColumnLabel: "With KDM",
    rows: [
      {
        ref: "KDM-01",
        task: "Inspect containers, pods & runners",
        manual: "3 tools",
        withTool: "kdm show",
        saved: "1 table",
      },
      {
        ref: "KDM-02",
        task: "Diagnose OOMKills & CrashLoops",
        manual: "Manual events",
        withTool: "kdm analyze",
        saved: "22+ checks",
      },
      {
        ref: "KDM-03",
        task: "Spot JVM & YAML config drift",
        manual: "Grep YAML",
        withTool: "/investigate",
        saved: "Auto diff",
      },
      {
        ref: "KDM-04",
        task: "Apply cluster fixes safely",
        manual: "Raw kubectl",
        withTool: "SafetyPrompt",
        saved: "[y/N] gated",
      },
    ],
    summaryValue: "22+",
    summaryLabel: "Built-in Kubernetes analyzers, rules & integrations ready out of the box",
  },
  featuresHeadline: "Four subsystems, built to spec.",
  featuresDescription:
    "Core capabilities engineered for local Docker and production Kubernetes clusters.",
  features: [
    {
      icon: Eye,
      blueprintIcon: "router",
      code: "KDM-01",
      title: "Live watch & show",
      desc: "Inspect Docker containers, Kubernetes pods, runners, and Minikube from one terminal.",
      cmd: "kdm show / watch",
      inputs: "Docker, K8s",
      output: "Live TUI",
    },
    {
      icon: Cpu,
      blueprintIcon: "knowledge",
      code: "KDM-02",
      title: "22+ cluster analyzers",
      desc: "Scan pods, nodes, storage, networking, and custom CRDs automatically.",
      cmd: "kdm analyze",
      inputs: "Cluster API",
      output: "Diagnostics",
    },
    {
      icon: Bot,
      blueprintIcon: "support",
      code: "KDM-03",
      title: "AI Copilot shell",
      desc: "Debug failures, correlate repo configs, and preview YAML patches interactively.",
      cmd: "kdm copilot",
      inputs: "14 AI providers",
      output: "Root cause + diff",
    },
    {
      icon: Shield,
      blueprintIcon: "shield",
      code: "KDM-04",
      title: "Gated safety & MCP",
      desc: "Require [y/N] approval before cluster mutations or connect via MCP.",
      cmd: "kdm serve --mcp",
      inputs: "MCP / HTTP",
      output: "Audited actions",
    },
  ],
  anatomyHeadline: "Anatomy of KDM.",
  anatomyDescription:
    "Every diagnostic flows through five structured layers — fast offline, AI-assisted when needed, and safe by default.",
  anatomyLayers: [
    {
      num: "01",
      title: "Interface",
      desc: "Interactive terminal dashboards and clean CI output from one CLI.",
      specLabel: "CLI + TUI",
      command: "kdm show runners",
      highlights: [],
    },
    {
      num: "02",
      title: "Discovery",
      desc: "Auto-connects to local Docker, Kubernetes contexts, and Minikube.",
      specLabel: "Runtime probes",
      command: "kdm health all",
      highlights: [],
    },
    {
      num: "03",
      title: "Analyzers",
      desc: "Runs 22+ built-in cluster checks with caching and secret redaction.",
      specLabel: "22+ checks",
      command: "kdm analyze",
      highlights: [],
    },
    {
      num: "04",
      title: "Reasoning",
      desc: "Combines local Multi-Agent SRE analysis, fast rules, and 14 AI providers.",
      specLabel: "4-tier ladder",
      command: "kdm analyze --multi-agent",
      highlights: [],
    },
    {
      num: "05",
      title: "Guardrails",
      desc: "Interactive [y/N] confirmation gates and redacted incident exports.",
      specLabel: "Safety [y/N]",
      command: "kdm copilot",
      highlights: [],
    },
  ],
  commandsHeadline: "Simple syntax. Blueprint output.",
  commandsDescription: "Inspect key KDM commands and their real terminal output.",
  commands: [
    {
      name: "show",
      sig: "kdm show runners",
      desc: "List running Docker containers and Kubernetes pods together.",
      output: `> kdm show runners
RUNTIME      NAME                    NAMESPACE   STATUS    AGE
kubernetes   checkout-api-7d4f8b     production  Running   3d
kubernetes   worker-queue-2c9a1      default     Running   3d
docker       redis-local             -           Up 6h     6h
docker       postgres-dev            -           Up 6h     6h`,
    },
    {
      name: "analyze",
      sig: "kdm analyze --multi-agent",
      desc: "Diagnose failing workloads using specialist AI SRE agents.",
      output: `> kdm analyze deployment/checkout-api --multi-agent
[tier 1] Multi-Agent SRE Council (runtime · config · resource)

✔ Runtime Agent   exitCode=137 (OOMKilled) · 5 restarts
✔ Config Agent    limits.memory=256Mi vs JVM -Xmx512m mismatch
✔ Resource Agent  node healthy · container memory limit exceeded
✔ Fix Ready       Increase limits.memory from 256Mi to 512Mi`,
    },
    {
      name: "copilot",
      sig: "kdm copilot",
      desc: "Investigate issues and review unified YAML diffs in an interactive shell.",
      output: `> kdm copilot checkout-api
[Monitor] [Agents] [Diffs] [Settings]
/investigate -> Matched deployment.yaml (limits.memory: 256Mi)
/diff
- memory: 256Mi
+ memory: 512Mi
SafetyPrompt [LOW]: Apply change to cluster? [y/N]:`,
    },
    {
      name: "health",
      sig: "kdm health all -w",
      desc: "Watch host CPU/RAM alongside live container and pod health.",
      output: `> kdm health all -w -i 2
Host CPU: 28% · Host RAM: 6.4 / 16.0 GB
[ok]    checkout-api-7d4f8b       Running    restarts: 0
[warn]  log-shipper-abc12         Running    restarts: 3
[fail]  batch-runner-99fa1        CrashLoop  exitCode: 137`,
    },
    {
      name: "serve",
      sig: "kdm serve --mcp",
      desc: "Connect cluster diagnostics to Claude Desktop or any MCP editor.",
      output: `> kdm serve --mcp
KDM MCP Server ready on stdio
Available tools:
  - analyze_cluster      Scan workloads with optional AI explanation
  - list_filters         Inspect active analyzer filters
  - get_cluster_health   Check cluster & Docker connectivity
  - get_resource_issues  Filter findings by kind or namespace`,
    },
  ],
  sequenceHeadline: "Zero to verified fix in four stages.",
  sequenceDescription:
    "Every session runs deterministic checks before proposing or applying fixes.",
  sequenceSteps: [
    {
      step: "01",
      phase: "Stage 01",
      title: "Probe",
      desc: "Auto-detect local Docker, Kubernetes contexts, and Minikube health.",
      artifactA: "Context map",
      artifactB: "Connectivity check",
    },
    {
      step: "02",
      phase: "Stage 02",
      title: "Analyze",
      desc: "Run 22+ cluster checks and correlate repository configuration files.",
      artifactA: "22+ checks",
      artifactB: "Config diff",
    },
    {
      step: "03",
      phase: "Stage 03",
      title: "Diagnose",
      desc: "Escalate across local Ollama agents, offline rules, or cloud AI.",
      artifactA: "Root cause",
      artifactB: "Patch preview",
    },
    {
      step: "04",
      phase: "Stage 04",
      title: "Approve",
      desc: "Review diffs, confirm explicitly with [y/N], and keep an audit trail.",
      artifactA: "Safety [y/N]",
      artifactB: "Audit log",
    },
  ],
  metricsHeadline: "Built for fast diagnostics.",
  metricsCards: [
    {
      fig: "FIG. 05a",
      category: "Kubernetes",
      value: "22+",
      desc: "built-in resource analyzers covering workloads, networking, storage, and custom CRDs",
      caption: "Cluster Analyzers",
    },
    {
      fig: "FIG. 05b",
      category: "AI Backends",
      value: "14",
      desc: "supported local and cloud model providers including Ollama, Gemini, OpenAI, and Claude",
      caption: "Flexible Providers",
    },
    {
      fig: "FIG. 05c",
      category: "Fallback",
      value: "4",
      desc: "resilience tiers from multi-agent reasoning down to sub-5ms offline deterministic rules",
      caption: "Always Available",
    },
  ],
  showcaseSlides: [
    {
      figure: "SUBSYSTEM 01",
      subtitle: "",
      quote:
        "Multiple specialist agents analyze runtime logs, resource caps, and config drift in parallel — falling back to deterministic rules in under 5 ms.",
      highlight: "deterministic rules in under 5 ms",
      title: "Multi-Agent SRE Council",
      meta: "Local Ollama or Cloud AI · No silent failures",
      stat1Label: "Agents",
      stat1: "4",
      stat2Label: "Tiers",
      stat2: "4",
      stat3Label: "Rule speed",
      stat3: "< 5ms",
    },
    {
      figure: "SUBSYSTEM 02",
      subtitle: "",
      quote:
        "Switch seamlessly across Monitor, Agents, Diffs, and Settings tabs while checking pods, containers, and proposed YAML fixes in one place.",
      highlight: "Monitor, Agents, Diffs, and Settings tabs",
      title: "4-Tab AI Copilot Shell",
      meta: "Interactive slash commands for live troubleshooting",
      stat1Label: "Tabs",
      stat1: "4",
      stat2Label: "Slash cmds",
      stat2: "10",
      stat3Label: "Tools",
      stat3: "13",
    },
    {
      figure: "SUBSYSTEM 03",
      subtitle: "",
      quote:
        "Correlate live pod crashes directly against your repository manifests — catching JVM heap vs container memory mismatches automatically.",
      highlight: "JVM heap vs container memory mismatches",
      title: "Codebase Root-Cause Diffs",
      meta: "Read-only manifest scanning with exact YAML patches",
      stat1Label: "Scan mode",
      stat1: "Local",
      stat2Label: "Output",
      stat2: "YAML Diff",
      stat3Label: "Safety",
      stat3: "Read-only",
    },
    {
      figure: "SUBSYSTEM 04",
      subtitle: "",
      quote:
        "Expose cluster diagnostics to Claude Desktop, Cursor, or CI pipelines over standard MCP stdio or a local HTTP API.",
      highlight: "standard MCP stdio or a local HTTP API",
      title: "MCP & Editor Integration",
      meta: "Read-only cluster tools with built-in secret masking",
      stat1Label: "MCP tools",
      stat1: "4",
      stat2Label: "Access",
      stat2: "Localhost",
      stat3Label: "Alerts",
      stat3: "Discord/Email",
    },
  ],
  modesHeadline: "Three ways to run.",
  modesDescription:
    "Start with instant terminal monitoring, turn on AI SRE triage, or wire KDM into your editor.",
  modeCards: [
    {
      code: "MD-01",
      title: "Core Monitor",
      badgeValue: "Zero LLM",
      badgeUnit: "Node >= 20",
      desc: "Instant container visibility, health watchdogs, streaming logs, and deterministic cluster checks.",
      bullets: [
        "kdm show, health, watch & logs",
        "22+ built-in Kubernetes analyzers",
        "5 offline failure detection rules",
        "Discord & SMTP webhook alerts",
      ],
      ctaText: "Install via npm",
      ctaCommand: "npm install -g kdm-cli",
    },
    {
      code: "MD-02",
      tag: "Recommended",
      title: "AI Copilot & Council",
      badgeValue: "14",
      badgeUnit: "AI providers",
      desc: "Interactive 4-tab troubleshooting shell, local Multi-Agent Council, and safety-gated YAML fixes.",
      bullets: [
        "kdm copilot & kdm analyze",
        "Works with Ollama, Gemini, OpenAI, Claude",
        "Auto-correlates crashes with repo manifests",
        "Explicit [y/N] confirmation before edits",
      ],
      ctaText: "Explore Commands",
      highlighted: true,
    },
    {
      code: "MD-03",
      title: "MCP & Automation",
      badgeValue: "MCP",
      badgeUnit: "stdio + HTTP",
      desc: "Attach cluster diagnostics directly inside AI coding assistants or CI health pipelines.",
      bullets: [
        "kdm serve --mcp for AI editors",
        "Local HTTP REST endpoint option",
        "JSON output mode for CI workflows",
        "Built-in secret & token redaction",
      ],
      ctaText: "Read Architecture",
    },
  ],
  faqItems: [
    {
      code: "N.01",
      question: "Do I need Python or Ollama to run KDM?",
      answer:
        "No. Core monitoring, all 22+ Kubernetes analyzers, and offline rules run purely on Node.js (>= 20). Python 3 and Ollama are only needed if you opt into the local multi-agent council.",
    },
    {
      code: "N.02",
      question: "How does KDM prevent accidental cluster changes?",
      answer:
        "Mutating actions always stop for explicit interactive [y/N] confirmation and never execute unvalidated shell commands.",
    },
    {
      code: "N.03",
      question: "How are API keys and secrets protected?",
      answer:
        "Use `-a` / `--anonymize` to scrub resource and namespace names before AI calls, and export redacted audit logs with `--export-audit`.",
    },
    {
      code: "N.04",
      question: "Which AI providers are supported?",
      answer:
        "KDM supports 14 providers including Ollama, Google Gemini, OpenAI, Anthropic Claude, Vertex AI, Azure OpenAI, AWS Bedrock, Groq, and Cohere.",
    },
    {
      code: "N.05",
      question: "How do I connect KDM to Claude or my editor?",
      answer:
        "Run `kdm serve --mcp` to start a standard stdio MCP server exposing read-only cluster health and analyzer tools.",
    },
  ],
  ctaHeadline: "Monitor,\ndrawn to spec.",
  ctaDescription:
    "Install KDM in seconds and inspect your containers, pods, and failures from one terminal.",
  ctaButtonText: "Get Started",
  ogImage: logoKdm,
  stats: [
    {
      value: "22+",
      label: "Cluster analyzers",
    },
    {
      value: "14",
      label: "AI providers",
    },
    {
      value: "< 5ms",
      label: "Rule diagnostics",
    },
  ],
  terminalLines: [
    { prompt: "$", text: "kdm" },
    { text: "Docker:      ✔ CONNECTED (3 running)", out: true },
    { text: "Kubernetes:  ✔ CONNECTED (5 running)", out: true },
    { text: "Minikube:    ✔ RUNNING", out: true },
    { prompt: "$", text: "kdm analyze deployment/checkout-api --multi-agent" },
    { text: "[tier 1] Multi-Agent Council · 22+ analyzers", out: true },
    { text: "✔ Runtime   exitCode=137 (OOMKilled)", out: true },
    { text: "✔ Fix       Bump limits.memory 256Mi -> 512Mi", out: true },
    { prompt: "$", text: "kdm copilot", blink: true },
  ],
};
