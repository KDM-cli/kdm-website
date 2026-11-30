---
title: Contributing
description: How to set up the KDM CLI locally, adhere to CodeScene quality rules, and submit pull requests.
eyebrow: Community
order: 7
---

Thank you for contributing to **KDM** (`kdm-cli`). This guide covers local setup, coding standards, testing, and pull request workflow.

## 1. Set Up Your Environment

```bash
git clone https://github.com/KDM-cli/kdm-cli.git
cd kdm-cli
npm install
npm run build
npm test
```

Run the CLI locally or start watch mode during development:

```bash
node bin/kdm.js --help
npm run dev
```

### Prerequisites

- **Node.js `>= 20`** and `npm`
- **Docker** (Docker Desktop or Docker Engine) for container commands
- **Kubernetes context** (`~/.kube/config`, such as Minikube, kind, or Docker Desktop) for cluster commands
- **Python `3.10+`** and **Ollama (`ollama>=0.4.0`)** if working on the local `--multi-agent` council (`agents/`)

---

## 2. Pick an Issue & Target Branch

- Browse open issues on [KDM-cli/kdm-cli](https://github.com/KDM-cli/kdm-cli/issues), including `good first issue` items.
- For **Milestone `v4.0.0` Multi-Agent Architecture** phases (Issues `#271`–`#295`), see the [Multi-Agent Roadmap](/kdm/docs/multi-agent-plan) and note that those PRs target branch `v4.0.0` rather than `main`.
- Keep each PR focused on a single phase or logical deliverable, with unit and integration tests for every new class or function.

---

## 3. Branch & Commit Conventions

- Branch naming: `feat/<short-name>`, `fix/<short-name>`, `docs/<short-name>`, `refactor/<short-name>`, `test/<short-name>`.
- Use Conventional Commits: `feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `test:`.
- Keep commits focused — one logical change per commit.

---

## 4. Coding Style & Quality Gates

All PR deltas must comply with the [Coding Style & CodeScene Compliance](/kdm/docs/coding-style) rules:

- **Cyclomatic Complexity**: Strictly `< 9` per function; mean module complexity `< 4.0`.
- **Nesting Depth**: Strictly `< 4` levels of indentation (max `1` nested conditional block per function).
- **Docstring Coverage**: Strictly `> 80%` JSDoc/TSDoc coverage on exported symbols, parameters, and return types.
- **String-Heavy Arguments**: Keep primitive string parameters `< 39%` of total module parameters by grouping options into typed interfaces.
- **TypeScript & Python**: Strict typing (no `any` without justification); Python `3.10+` type hints passing `ruff check`.
- **No Test Duplication**: Use parameterized Vitest `it.each` blocks instead of repeating test bodies.

---

## 5. Pre-Push Verification

Husky and `lint-staged` validate staged TypeScript (`tsc --noEmit`), targeted Vitest runs, and `python3 -m py_compile` on pre-commit, and enforce full checks on pre-push:

```bash
# TypeScript build & type checks
npm run build
npm run check:types
npm test
npm run check:code

# Python multi-agent checks (when modifying agents/)
ruff check agents/
python3 -m unittest discover agents/
```
