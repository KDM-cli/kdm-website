---
title: Overview
description: Introduction to KDM (Kubernetes Docker Monitor), core capabilities, internal subsystems, and documentation map.
eyebrow: Overview
order: 0
---

**KDM** (Kubernetes Docker Monitor, CLI command `kdm`) is a terminal-based monitoring and diagnostic CLI for developers and DevOps engineers working with Docker, Kubernetes, and Minikube.

It unifies local Docker containers, Kubernetes pods, workload health, searchable log streaming, interactive AI troubleshooting, and cluster diagnostics into one command-line interface.

> **Note:** The project is named **KDM** and the executable command is `kdm` (`npm install -g kdm-cli`).

## Documentation Map

- **[Installation](/kdm/docs/installation)** — Prerequisites, OS-specific setup (macOS, Linux, Windows, source), first-time config, and troubleshooting.
- **[Commands](/kdm/docs/commands)** — Complete reference for all 12 CLI command groups, Copilot slash commands, interactive TUI shortcuts, HTTP/MCP APIs, and environment variables.
- **[Architecture](/kdm/docs/architecture)** — System internals, 22+ analyzers, 4-tier Graceful Degradation Ladder, Multi-Agent Council, 14 AI providers, and `[y/N]` remediation safety gating.
- **[Multi-Agent Roadmap](/kdm/docs/multi-agent-plan)** — Milestone `v4.0.0` implementation specification (Phases 0–24 and UI Track Phases 1–8).
- **[Coding Style](/kdm/docs/coding-style)** — CodeScene compliance thresholds, complexity limits, docstring rules, and verification checks.
- **[Release Notes](/kdm/docs/releases)** — Version history and commit changelogs (`v1.1.3` through `v2.0.1`).
- **[Contributing](/kdm/docs/contributing)** — Local source setup, quality checks, and pull request workflow.

---

## Why KDM Exists

Daily local development and SRE debugging often span multiple tools and runtimes:

- Docker containers running locally.
- Kubernetes pods across local or remote namespaces.
- Minikube profiles for local cluster testing.
- Scattered `docker ps`, `kubectl get pods`, and `kubectl logs` commands when diagnosing outages.

KDM combines workload visibility, live health watchdogs, log streaming, deterministic diagnostics, and AI-assisted investigation into a single terminal workflow.

## What KDM Can Do

- **Auto-detect runtimes**: Probes Docker, Kubernetes (`~/.kube/config`), and Minikube availability automatically.
- **Interactive 4-tab AI Copilot (`kdm copilot`)**: Live cluster and codebase slash commands (`/pods`, `/containers`, `/analyze`, `/investigate`, `/diff`, `/health`, `/watch`) backed by `CodebaseInvestigatorAgent`.
- **Unified workload inspection (`kdm show`)**: View Docker containers, Kubernetes pods, combined runners, cluster nodes, and Minikube profiles in static tables or an interactive TUI.
- **Health, watch & logs (`kdm health`, `kdm watch`, `kdm logs`)**: Monitor host CPU/RAM and workload health, launch live Ink dashboards with Copilot/AI/restart shortcuts, and stream searchable logs with Docker-to-Kubernetes fallback.
- **Cluster diagnostics (`kdm analyze`)**: Run **22 built-in Kubernetes analyzers** plus `KEDA`, `Kyverno`, and `Prometheus` integrations, single-provider AI explanations (`--explain`), redacted incident audit exports (`--export-audit`), and the autonomous **Multi-Agent SRE Council** (`--multi-agent`) with a 4-tier Graceful Degradation Ladder.
- **14 AI backend providers (`kdm auth`)**: Configure OpenAI, Anthropic, Google Gemini (`@google/genai`), Google Vertex AI, Ollama, Azure OpenAI, Amazon Bedrock, Cohere, Hugging Face, Groq, IBM watsonx, OCI GenAI, Custom REST, or No-op.
- **Caching & custom CRD analyzers (`kdm cache`, `kdm custom-analyzer`)**: Cache AI explanations by SHA-256 problem signature and register custom shell-command or webhook analyzers.
- **Declarative tools & safety gating**: 13 Zod-validated Kubernetes and Docker tools guarded by explicit `[y/N]` `SafetyPrompt` confirmation and parameterized `execFile` execution.
- **HTTP & MCP servers (`kdm serve`)**: Expose diagnostics via a `127.0.0.1` HTTP REST API or JSON-RPC 2.0 Model Context Protocol (MCP) stdio server.
- **Alert notifications (`kdm config setup`)**: Send failure alerts via Discord webhooks or Email SMTP (`KDM_SMTP_PASSWORD`).

---

## How KDM Works

KDM combines a **TypeScript / Node.js CLI and React Ink TUI** with a **Python + Ollama multi-agent council**, **deterministic rule engine**, **declarative cluster tools**, and **local codebase investigation**.

```text
User runs `kdm` (TTY dashboard, `copilot`, `analyze`, `watch`, `serve`, ...)
        |
        v
Commander parses command & flags -> Probes Docker / Kubernetes / Minikube
        |
        +--> Live TUI Dashboards / CopilotShell (Ink + React)
        |        - Slash commands, log streaming, declarative tools & SafetyPrompt [y/N]
        |
        +--> Analysis Engine (22 K8s Analyzers + Integrations + Custom Analyzers)
                 |
                 v
        4-Tier Degradation Ladder (`--multi-agent`) or Single AI Provider
          1. Python Multi-Agent Council (agents/council.py -> Ollama)
          2. Deterministic Rule Engine (OOMKilled, ImagePull, CrashLoop, Probe, Scheduling)
          3. Configured Cloud AI Client (OpenAI, Gemini @google/genai, Anthropic, ...)
          4. Raw Kubernetes Event/Log Summary -> Optional Audit Export & Alerts
```

## Main Internal Components

| Layer | Responsibility | Key Technology / Location |
| --- | --- | --- |
| **CLI Layer** | Registers 12 command groups (`show`, `health`, `watch`, `logs`, `config`, `analyze`, `filters`, `auth`, `cache`, `serve`, `custom-analyzer`, `copilot`) | Commander.js (`src/commands/root.ts`) |
| **Docker Layer** | Checks Docker connectivity, lists containers, detects restarts/non-zero exits, streams logs | `dockerode` |
| **Kubernetes Layer** | Loads `~/.kube/config`, lists pods/nodes, detects `CrashLoopBackOff`, `ImagePullBackOff`, `CreateContainerConfigError` | `@kubernetes/client-node` |
| **Minikube Layer** | Checks whether Minikube is installed and whether profiles are running | `minikube` CLI integration |
| **UI Layer** | Interactive dashboards, tables, and terminal formatting | `Ink`, `React`, `chalk`, `cli-table3` |
| **Config Layer** | Persists settings, active filters, custom analyzers, and AI backends | `conf` (`kdm-cli`) |
| **AI & Agents** | 14 AI providers, `GeminiSession`, `AgentRegistry`, `CodebaseInvestigatorAgent`, Python council bridge | `@google/genai`, `src/ai/`, `src/agent/` |
| **Cache Layer** | SHA-256 filesystem cache for diagnostic AI explanations | `FileCacheProvider` (`src/cache/`) |
| **Server & MCP** | `127.0.0.1` HTTP REST server and JSON-RPC 2.0 stdio MCP daemon | `src/server/` |
| **Alert Layer** | Dispatches failure alerts to Discord webhooks or Email SMTP (`KDM_SMTP_PASSWORD`) | `nodemailer` / webhook dispatcher |

### Local Configuration Locations

| OS | Location |
| --- | --- |
| macOS | `~/Library/Application Support/kdm-cli` |
| Linux | `~/.config/kdm-cli` |
| Windows | `%APPDATA%\kdm-cli` |

---

## Recommended Daily Workflow

```bash
kdm                          # Quick connection & status dashboard
kdm show runners             # Inspect pods and containers together
kdm health all               # Check host, pod, and container health
kdm watch                    # Monitor live workloads in Ink TUI
kdm logs <name>              # Stream and search workload logs
kdm analyze --multi-agent    # Run cluster analyzers & SRE diagnosis
kdm copilot                  # Open interactive 4-tab AI Copilot
```

## Latest Release (`v2.0.1`)

Published on `2026-06-11`. Highlights include responsive Live Dashboard layout with dynamic name truncation in `kdm watch`, forced alert notifications during `kdm health` runs, health row complexity refactoring, dependency updates (`dockerode` 5.0.0, `commander` 15.0.0, `ink` 7.0.5, `nodemailer` 8.0.10), and updated documentation. See the full changelog in [Release Notes](/kdm/docs/releases).

## Future Direction

Planned areas of exploration include:

- Deeper automated post-remediation rollout verification loops.
- Expanded integration analyzers for additional ecosystem CRDs.
- Multi-cluster context aggregation views.
