---
title: Release Notes
description: Version history and release changelogs for KDM CLI from v1.1.3 through v2.0.1.
eyebrow: Changelog
order: 6
---

Release history for `kdm-cli`, ordered from latest to earliest.

---

## v2.0.1

Published on `2026-06-11`.

### Commits

- `chore: release v2.0.1`
- `fix(watch): add responsive layout and dynamic name truncation to Live Dashboard`
- `test: merge duplicate test structures into a single sequential flow in alerts.test.ts`
- `test: isolate fetch mock using vi.stubGlobal in alerts.test.ts`
- `refactor(health): reduce complexity of fetchHealthRows method`
- `fix(health): force alert notifications on health command runs`
- `Change license badge from AGPL-3.0 to MIT`
- `updating license from gnu to mit`
- `Update .github/ISSUE_TEMPLATE/good-first-issue.md`
- `test: update auth list expectation to verify masked key placeholder`
- `chore: add Good First Issue template and pretest hook, fix license field`
- `chore(deps): bump nodemailer from 8.0.7 to 8.0.10`
- `chore(deps): bump dockerode from 4.0.12 to 5.0.0`
- `Potential fix for code scanning alert no. 2: Clear-text logging of sensitive information`
- `Potential fix for code scanning alert no. 3: Clear-text logging of sensitive information`
- `docs: update docs/what-is-kdm.md with newly implemented features`
- `chore(deps-dev): bump vitest from 4.1.7 to 4.1.8`
- `chore(deps-dev): bump @vitest/coverage-v8 from 4.1.7 to 4.1.8`
- `chore(deps-dev): bump @types/node from 20.19.40 to 25.9.2`
- `chore(deps): bump react and @types/react`
- `chore(deps): bump ink from 4.4.1 to 7.0.5`
- `chore(deps): bump commander from 14.0.3 to 15.0.0`
- `chore(deps): bump step-security/harden-runner from 2.19.2 to 2.19.4`

---

## v2.0.0

Published on `2026-06-07`.

### Commits

- `chore: release v2.0.0`
- `docs: add commands.md reference guide`
- `fix: correct indentation of pre_merge_checks configuration in .coderabbit.yaml`
- `chore: update package-lock.json for React 18 downgrade`
- `refactor: downgrade react to v18 to fix ink runtime compatibility`
- `docs: update README.md to document newly implemented commands`
- `refactor(compliance): resolve Primitive Obsession and String-Heavy arguments in phase8 tests`
- `refactor(compliance): flatten routeRequest, resolve networkpolicy complex checks, remove empty describes`
- `refactor(compliance): simplify complex methods and remove duplication for CodeScene`
- `refactor(compliance): resolve CodeScene violations and complete Codecov patch coverage`
- `fix(types): fix test type check errors in config.test.ts`
- `refactor(style): ensure compliance with coding_style.md and fix config setup test`
- `fix(tests): rewrite phase8 analyzer tests + cleanup tracked .DS_Store`
- `feat(phase6-7-8): AI explain mode, cache system, expanded analyzers, server & MCP`
- `chore: ignore coverage directory in gitignore`
- `refactor: fix CodeScene excess arguments and handleAuthAdd complexity`
- `refactor: resolve CodeScene warnings and elevate code coverage to 100%`
- `feat: implement Phase 4 (Filters) and Phase 5 (AI Auth & Provider System)`
- `docs: add coding_style.md to guide future CodeScene gate compliance`
- `refactor: optimize and simplify deployment, service, and analyze command for CodeScene delta gates`
- `refactor: optimize and simplify code health complexity for CodeScene validation`
- `feat: address PR comments, consolidate replica check, optimize service analyzer, and add JSDocs`
- `Update src/analyzers/pvc.ts`
- `Update src/kubernetes/client.ts`
- `feat: implement Phase 3 kdm analyze command and core analyzers`
- `Enhance email SMTP configuration process`
- `Refactor email setup tests for clarity and structure`
- `Update src/commands/config.ts`
- `Refactor notification service setup logic`
- `Remove duplicate finalValue declaration`
- `chore(deps): bump mikepenz/release-changelog-builder-action`
- `Update changelog configuration with new categories`
- `chore(deps): bump codecov/codecov-action from 5 to 6`
- `Delete .github/workflows/refactoring-agent.yml`
- `ci: add Codecov coverage reporting and CodeScene PR Refactoring Agent`
- `Update src/config/migration.ts`
- `refactor: simplify concurrency limit validation logic in resolveConcurrencyLimit`
- `refactor: modularize analysis orchestration and output formatting logic`
- `refactor: restrict SMTP passwords to environment variables, implement output redaction, and improve configuration migration logic.`
- `Update src/__tests__/config-utils.test.ts`
- `fix changelog.yml`
- `feat(analysis): implement phase 2 analyzer engine and registry`
- `feat(config): add AI CLI phase 1 foundation`

---

## v1.2.5

Published on `2026-05-28`.

- Add automated rollback logic to publish workflow and update TypeScript settings (PR `#109`)

---

## v1.2.3

Published on `2026-05-28`.

- `fix: add auth checks and trust workspace in gemini workflows` (PR `#48`)
- `feat: add dependabot configuration for automated updates` (PR `#49`)
- `fix(tests): ensure logger mock isolation in version-check tests` (PR `#71`)
- `chore(deps): bump qs and @kubernetes/client-node` (PR `#69`)
- `chore(deps): bump vite and vitest` (PR `#70`)
- `Potential fix for code scanning alert no. 1: Workflow does not contain permissions` (PR `#73`)
- `chore(deps): bump tar-fs and dockerode` (PR `#68`)
- `chore(ci): optimize gemini workflows and remove automatic triage` (PR `#76`)
- `feat(ci): implement flat-file automated documentation architecture` (PR `#77`)
- `Issue #78 solved` (PR `#81`)
- `Flat line CI/CD integration for Release Documentation` (PR `#82`)
- `chore(deps): bump commander from 12.1.0 to 14.0.3` (PR `#61`)
- `chore(deps-dev): bump typescript from 5.9.3 to 6.0.3` (PR `#60`)
- `chore(deps): bump ws from 8.20.0 to 8.20.1` (PR `#83`)
- `chore(deps): bump react and @types/react` (PR `#59`)
- `chore(deps-dev): bump eslint from 9.39.4 to 10.4.0 in /.github/scripts` (PR `#57`)
- `feat: add live watch mode for kdm health` (PR `#87`)
- `fix: resolve package.json path correctly in bundled build` (PR `#88`)
- `test: normalize mocked package path suffixes` (PR `#90`)
- `chore(deps): bump actions/setup-node from 4 to 6` (PR `#50`)
- `chore(deps): bump actions/create-github-app-token from 2.2.1 to 3.2.0` (PR `#52`)
- `chore(deps): bump softprops/action-gh-release from 1 to 3` (PR `#53`)
- `chore(deps): bump actions/github-script from 7 to 9` (PR `#54`)
- `chore(deps): bump actions/checkout from 4 to 6` (PR `#55`)
- `feat: implement optional SMTP password support` (PR `#91`)
- `feat: setup allcontributors configuration, badge, and documentation` (PR `#97`)
- `Allcontibutors` (PR `#98`)
- `docs: add Yuvraj-Sarathe as a contributor for infra` (PR `#99`)
- `License readme update` (PR `#101`)
- `Solves Issue #102` (PR `#103`)

---

## v1.2.2

### What's Changed

- `feat: add credential setup guidance` by `@fizyxbt` (PR `#23`)
- `docs: add versioned command documentation structure` by `@blut-agent` (PR `#28`)
- `feat: add auto-labeling and issue templates` by `@utkarsh232005` (PR `#31`)
- `feat: use custom JS script for PR labeling` by `@utkarsh232005` (PR `#32`)
- `feat: Migrate and Adapt KDM Bot Automation Scripts` by `@utkarsh232005` (PR `#33`)
- `ci: bot automation migration` by `@utkarsh232005` (PR `#35`)
- `ci: fix issue labeler and duplicate CodeRabbit findings` by `@utkarsh232005` (PR `#37`)
- `docs: add contributing and security guidelines` by `@utkarsh232005` (PR `#39`)
- `feat(cli): add auto version checking and update prompt` by `@blut-agent` (PR `#29`)
- `fix: version check logic and validation` by `@utkarsh232005` (PR `#41`)
- `fix: implement real functionality for kdm logs and kdm health commands (#1)` by `@Rishiraj-Pathak-27` (PR `#40`)
- `feat: automate versioned CLI command documentation scaffolding and changelog engine` by `@Yuvraj-Sarathe` (PR `#43`)
- `fix: refactor publish workflow and remove obsolete bots` by `@utkarsh232005` (PR `#45`)

**Full Changelog:** `https://github.com/KDM-cli/kdm-cli/compare/v1.2.1...v1.2.2`

---

## v1.2.1

### What's Changed

- `added codeowners` by `@utkarsh232005` (PR `#11`)
- `Fix: handle connection errors gracefully and add comprehensive tests` by `@utkarsh232005` (PR `#13`)
- `Feat: interactive notification setup` by `@utkarsh232005` (PR `#14`)
- `Fix: bypass branch protection in publish workflow` by `@utkarsh232005` (PR `#15`)
- `Feat: transition to @vr_patel/tui Spinner` by `@utkarsh232005` (PR `#17`)
- `fix: include kdm binary wrapper` by `@fizyxbt` (PR `#20`)
- `feat: improve TUI spinner and fix publish workflow` by `@utkarsh232005` (PR `#21`)

**Full Changelog:** `https://github.com/KDM-cli/kdm-cli/compare/v1.1.3...v1.2.1`

---

## v1.2.0

### What's Changed

- `added codeowners` by `@utkarsh232005` (PR `#11`)
- `Fix: handle connection errors gracefully and add comprehensive tests` by `@utkarsh232005` (PR `#13`)
- `Feat: interactive notification setup` by `@utkarsh232005` (PR `#14`)

**Full Changelog:** `https://github.com/KDM-cli/kdm-cli/compare/v1.1.3...v1.2.0`

---

## v1.1.3

### What's Changed

- `Fix/esm compatibility and workflow` by `@utkarsh232005` (PR `#8`, `#9`, `#10`)

**Full Changelog:** `https://github.com/KDM-cli/kdm-cli/compare/v1.1.2...v1.1.3`
