---
title: Multi-Agent Roadmap
description: Milestone v4.0.0 implementation roadmap for KDM's tool-calling Multi-Agent SRE Architecture (Phases 0–24 and UI Track Phases 1–8).
eyebrow: Specification
order: 4
---

**Goal:** Evolve `kdm analyze` into an auditable, deterministic, tool-using SRE diagnosis and self-healing system backed by canonical evidence, specialist agents, adversarial validation, human-gated remediation, and closed-loop verification.

**Core Stack:** Node.js (`v20+`) + React Ink TUI, Python `3.10+` Multi-Agent Runtime, Ollama Python SDK, Kubernetes (`@kubernetes/client-node` / `kubernetes`), Dockerode, NDJSON IPC.

> **Contributor Rules (Milestone `v4.0.0`, Issues `#271`–`#295`):** Pull requests implementing roadmap phases target branch `v4.0.0` (not `main`), follow Conventional Commits (`feat(agents): ...`), keep Python 3.10+ type hints passing `ruff check` and `python3 -m unittest discover agents/`, and keep strict TypeScript passing `npm run build` and `npm test`.

---

## End-to-End Architecture

```text
                                   KDM CLI
                                      |
                                      v
                             Analysis Orchestrator
                                      |
                                      v
                            Canonical Evidence Collector
                                      |
                                      v
                               EvidenceBundle
                                      |
                     +----------------+----------------+
                     v                                 v
             Deterministic Rules                 Agent Council
             (OOM, CrashLoop,                    (Runtime, Config,
              ImagePull, etc.)                    Resource Agents)
                     |                                 |
                     |                           Bounded Tool Calls
                     |                           (Logs, Metrics, Probes)
                     |                                 |
                     +----------------+----------------+
                                      |
                                      v
                            Auditable Finding Store
                                      |
                                      v
                              Lead SRE Investigator
                              (Hypothesis Generation)
                                      |
                                      v
                               Validator Agent
                             (Evidence Cross-Check)
                                      |
                                      v
                             Consensus Diagnosis
                                      |
                     +----------------+----------------+
                     v                                 v
               Live Ink TUI                   Remediation Planner
             (NDJSON Stream)                           |
                                                       v
                                               Safety Policy Gate
                                                       |
                                                 [y/N] Prompt
                                                       |
                                                       v
                                              Remediation Executor
                                                       |
                                                       v
                                             Post-Fix Verification
```

---

## Production Milestones

| Milestone | Included Phases | User-Facing Capability |
| :--- | :--- | :--- |
| **Milestone 1 (MVP)** | Phases 0–6, 10–13, 18, 23, UI 1–3 | Parallel read-only agent council with live Ink dashboard and deterministic rules. Zero cluster mutation. |
| **Milestone 2 (SRE Council)** | Phases 7–9, 20, UI 4, UI 6 | Multi-turn progressive tool calling, competing hypothesis generation, and adversarial cross-validation. |
| **Milestone 3 (V1 Self-Healing)** | Phases 14–17, UI 5 | Gated remediation with safety policy, interactive `[y/N]` confirmation, and active post-fix verification. |
| **Milestone 4 (Production Polish)** | Phases 19, 21, 22, 24, UI 7–8 | Telemetry export, model customization, CI non-interactive mode, and sub-30s analysis latency. |

---

## Core Architecture Phases (0–24)

### Foundation & Canonical Evidence (Phases 0–3)

| Phase & Issue | Title | Key Deliverables & Contracts |
| :--- | :--- | :--- |
| **Phase 0** (`#271`) | Baseline pipeline mapping & contract freeze | Freeze `AnalysisRequest` and `LegacyAnalysisResult` in `src/analysis/types.ts`; record offline fixtures (OOMKilled, CrashLoopBackOff, ImagePullBackOff, readiness probe failure); gate new engine behind `KDM_MULTI_AGENT`. |
| **Phase 1** (`#272`) | Canonical evidence model & collectors | `agents/core/evidence.py`, `context.py`, `sanitizer.py` — immutable `EvidenceBundle` with `ev.<category>.<field>` IDs, explicit `CollectionStatus` (`available`, `unavailable`, `permission_denied`, `timeout`, `not_found`), 100 KB log cap (`[TRUNCATED_BY_KDM]`), and secret redaction (`[REDACTED_BY_KDM]`). |
| **Phase 2** (`#273`) | Safe typed tool layer & least-privilege registry | `agents/tools/registry.py`, `kubernetes.py`, `docker.py` — `@tool_registry.register` generating Ollama JSON function schemas; strict read-only whitelist (`get_pod_status`, `get_container_logs`, `get_pod_events`, `get_deployment_spec`, `get_docker_container_inspect`, `get_docker_logs`); 10s timeout & RBAC 403 handling. |
| **Phase 3** (`#274`) | Tool audit logging & evidence store | `agents/core/store.py` — `ToolCallRecord` (`call_id`, millisecond `duration_ms`, `status`), `FindingRecord` with mandatory `evidence_refs`, and `EvidenceStore.get_provenance(finding_id)` for post-mortem traceability. |

### Deterministic Rules & Specialist Council (Phases 4–10)

| Phase & Issue | Title | Key Deliverables & Contracts |
| :--- | :--- | :--- |
| **Phase 4** (`#275`) | Deterministic diagnostic rule engine | `agents/rules/` — `OOMKilledRule` (exit code `137`), `ImagePullRule`, `CrashLoopRule`, `ProbeFailureRule`, `SchedulingRule` evaluated in `< 10ms`; high-confidence (`>= 0.99`) matches bypass LLM calls. |
| **Phase 5** (`#276`) | Structured specialist agents | `agents/specialists/` — `RuntimeLogAgent`, `ConfigDependencyAgent`, and `ClusterResourceAgent` running Ollama with strict `format="json"`, `temperature: 0.1`, and `SpecialistReport` fallback recovery. |
| **Phase 6** (`#277`) | Parallel agent orchestrator | `agents/orchestration/orchestrator.py` — `asyncio.Semaphore(max_concurrency=2)`, `loop.run_in_executor`, `asyncio.wait_for(..., timeout=25.0)`, and per-agent failure isolation. |
| **Phase 7** (`#278`) | Bounded progressive tool-calling loop | `agents/orchestration/tool_loop.py` — ReAct loop capped at `max_turns = 3`, feeding dynamic tool results into `turn_history` and `EvidenceStore` before forcing synthesis. |
| **Phase 8** (`#279`) | Lead Investigator hypothesis engine | `agents/synthesis/investigator.py`, `hypotheses.py` — `LeadInvestigatorAgent` ranking 2–3 competing `Hypothesis` candidates with `likelihood` (`0.0–1.0`), `supporting_evidence`, and `contradicting_evidence`. |
| **Phase 9** (`#280`) | Cross-agent validator | `agents/validation/validator.py` — Adversarial `CrossAgentValidator` catching factual contradictions (e.g., claiming `OOMKilled` when `exitCode != 137`) and downgrading confidence. |
| **Phase 10** (`#281`) | Consensus diagnosis schema & generator | `agents/synthesis/consensus.py` — `ConsensusDiagnosis` & `BestSolution` serialized to camelCase (`rootCause`, `confidence`: `high`/`medium`/`low`, `findings`, `bestSolution`, `evidenceCitations`) matching `src/agent/types.ts`. |

### IPC Streaming, UI & Safe Remediation (Phases 11–17)

| Phase & Issue | Title | Key Deliverables & Contracts |
| :--- | :--- | :--- |
| **Phase 11** (`#282`) | Real-time NDJSON streaming protocol | `agents/core/events.py`, `src/agent/event-schema.ts` — Typed `NDJSONEvent` union (`analysis_start`, `evidence_collected`, `rule_matched`, `agent_start`, `agent_tool_call`, `agent_tool_result`, `agent_progress`, `agent_complete`, `agent_failed`, `diagnosis_ready`, `error`) flushed immediately via `sys.stdout.flush()`. |
| **Phase 12** (`#283`) | Robust Node/Python subprocess bridge | `src/agent/python-bridge.ts` — `spawn('python3', ['-u', ...])`, `readline.createInterface` streaming (`< 5ms` dispatch), 45s watchdog (`SIGTERM` -> 1.5s -> `SIGKILL`), `SIGINT` cleanup, and `stderr` diagnostics. |
| **Phase 13** (`#284`) | Live Ink multi-agent dashboard | `src/ui/AnalyzeDashboard.tsx`, `AgentCard.tsx`, `ActiveToolPanel.tsx` — Real-time spinner/status cards and active tool call indicator wired to `runAgentCouncilProcess`. |
| **Phase 14** (`#285`) | Structured remediation planner | `agents/remediation/planner.py`, `types.py` — `RemediationPlan` & `RemediationStep` with conservative memory bumps (e.g. `256Mi -> 512Mi`), diff previews, `risk_level`, and exact `kubectl rollout undo` commands. |
| **Phase 15** (`#286`) | Remediation policy gate & `[y/N]` prompt | `agents/remediation/policy.py`, `src/remediation/safety-prompt.ts` — Blocks destructive patterns (`delete namespace`, `delete node`, `rm -rf`, `--force`, `--grace-period=0`), enforces command prefix whitelist, and aborts on `Enter`/`n` (requires explicit `y`/`Y`). |
| **Phase 16** (`#287`) | Auditable remediation executor | `src/remediation/executor.ts` — Parameterized `node:child_process.execFile` (30s timeout, no raw shell interpolation), captures `stdout`/`stderr`/`durationMs`, and surfaces rollback command on non-zero exit. |
| **Phase 17** (`#288`) | Post-fix closed-loop verification | `agents/remediation/verifier.py` — `WorkloadVerifier` polls readiness every 5s up to 45s to verify `ready == True` and zero post-patch restart regressions. |

### Resilience, Observability, Performance & Rollout (Phases 18–24)

| Phase & Issue | Title | Key Deliverables & Contracts |
| :--- | :--- | :--- |
| **Phase 18** (`#289`) | Graceful degradation & fallback ladder | `src/analysis/analysis.ts` — Parallel Python + Ollama preflight probes falling back cleanly through Council -> Deterministic Rules -> Cloud AI -> Raw K8s Summary with zero unhandled rejections. |
| **Phase 19** (`#290`) | Observability, redaction & audit export | `src/utils/audit-exporter.ts` — `--export-audit` exports complete sanitized incident timelines with sensitive tokens matching `(?i)(password|secret|key|token|auth|bearer)` replaced by `[REDACTED]`. |
| **Phase 20** (`#291`) | Offline multi-agent E2E fixtures | `agents/tests/fixtures/{oomkill,crashloop,missing_secret,node_pressure,probe_failure}/bundle.json` and `test_e2e_scenarios.py` running 100% offline in `< 3s`. |
| **Phase 21** (`#292`) | Latency & resource tuning | Head/tail log clipping (first 20 + last 80 lines), 40% prompt minification, and Ollama `num_ctx: 4096` / `num_predict: 512` targeting `< 30s` latency and `< 6GB` RAM. |
| **Phase 22** (`#293`) | Dynamic multi-model strategy | `config/agents.yaml` mapping roles (`runtime`, `config`, `resource`, `synthesizer`) to models (`llama3.1`, `qwen2.5-coder`) with CLI `--model` override. |
| **Phase 23** (`#294`) | Feature flags & rollout modes | `--multi-agent` flag on `kdm analyze` and `multi_agent` setting in config (`kdm config set multi_agent true`). |
| **Phase 24** (`#295`) | Final E2E integration & validation | `src/__tests__/e2e-system.test.ts` validating the full Collect -> Investigate -> Correlate & Validate -> Diagnosis -> Remediation -> Verify lifecycle. |

---

## UI Track — Ink Frontend Phases (1–8)

| UI Phase | Title | Target Files & Scope |
| :--- | :--- | :--- |
| **UI Phase 1** | Immutable analysis state model | `src/ui/state/analysis-types.ts`, `analysis-store.ts` — Event-driven `AnalysisState` (`collecting`, `investigating`, `synthesizing`, `diagnosed`). |
| **UI Phase 2** | Deterministic event reducer | `src/ui/state/analysis-reducer.ts` — Pure `(state, event) => newState` reducer tested without Ink mounts. |
| **UI Phase 3** | Council live dashboard components | `src/ui/components/AgentCouncil.tsx`, `AgentCard.tsx` — Working spinners, completion checks, and failure markers. |
| **UI Phase 4** | Collapsible tool & evidence panels | `src/ui/components/ToolActivity.tsx`, `EvidencePanel.tsx` — Live tool stream with millisecond durations. |
| **UI Phase 5** | Remediation review & verification UI | `src/ui/components/RemediationPanel.tsx`, `VerificationPanel.tsx` — Highlighted CLI proposal, risk badge, and `[y/N]` prompt. |
| **UI Phase 6** | Keyboard navigation & terminal resize | `src/ui/hooks/useKeyboard.ts`, `src/ui/theme/layout.ts` — `[q]` cancel, `[e]` evidence, `[d]` details, `[f]` fix, graceful `80`-column wrapping. |
| **UI Phase 7** | Ink component & snapshot test suite | `src/__tests__/ui-components.test.tsx` — `ink-testing-library` snapshot verification across analysis phases. |
| **UI Phase 8** | Non-interactive fallback & CI mode | `src/ui/AnalyzeDashboard.tsx` — Clean ANSI-free text and JSON output when `process.stdout.isTTY` is false or `--json` is set. |

---

## Pre-PR Verification Checklist

```bash
npm run build
npm test
python3 -m unittest discover agents/
npm run lint 2>/dev/null || true
```
