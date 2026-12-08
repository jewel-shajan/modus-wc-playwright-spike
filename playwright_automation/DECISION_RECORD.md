# Playwright automation — decision record (one page)

**Status:** Proposed for Trimble `main` — Advisory → Required pending graduation criteria below.

**Owners:** `@trimble-oss/modus-wc-qa` (QA + approvals) · `@trimble-oss/modus-wc-maintainers` (library; GitHub team `@trimble-oss/MWC-Maintainers` in CODEOWNERS)  
**Links:** [ARCHITECTURE.md](ARCHITECTURE.md) · [ROLLOUT-PLAN.md](ROLLOUT-PLAN.md) · [SWITCH-RUNNER-COMPARISON.md](SWITCH-RUNNER-COMPARISON.md)

| Decision | Owner | Status | Promotion criteria |
| --- | --- | --- | --- |
| Chromium on PRs | QA + Maintainers | Spike | ≥95% pass rate over 14 CI days; ≤1 flake per 100 runs (metrics.jsonl) |
| `ready for QA` agent sync | `@trimble-oss/modus-wc-qa` | Pilot | One reviewed run; reviewer rewrite share &lt;40%; tokens/run logged |
| `playwright-heal` | `@trimble-oss/modus-wc-qa` | Pilot | ≥50% heal PRs merged with ≤20% line edits; label `playwright-heal` required. **Revisit** unattended vs label-only once `healOutcome` counts exist in `metrics.jsonl` |
| Required check on `main` | Leadership | Open | Above + every CEM tag at Tier A ([ROLLOUT-PLAN](ROLLOUT-PLAN.md)). Graph generation is non-gating setup (`build:ci` → `build:graph`) |
| Runner: Playwright vs Vitest | QA | **Measured** | [SWITCH-RUNNER-COMPARISON.md](SWITCH-RUNNER-COMPARISON.md) — Playwright stays the CI and heal surface. Vitest browser mode is a faster Switch check (render, Space, axe, theme tokens) plus one Storybook smoke. Not rolled out past Switch |
| Stencil Puppeteer e2e | — | **Excluded** | Deprecated Stencil v4.43+, removed v5 |

## Open decisions & owners

| Decision | Spike choice | Owner |
| --- | --- | --- |
| **Untested components on PRs** | Fail PRs when a brand-new `modus-wc-*` directory lacks tests (`PLAYWRIGHT_FAIL_NEW_COMPONENT_TESTS=1`). Keep a non-blocking warning for existing components without suites until `ready for QA` is validated. | `@trimble-oss/modus-wc-qa` & `@trimble-oss/modus-wc-maintainers` |
| **Merging healed tests** | Heal never pushes to the feature branch; it opens a separate review PR (`playwright-heal/<pr>-<commit>`) gated by the `playwright-heal` label and same-repo check. | `@trimble-oss/modus-wc-qa` |
| **Accepting generated tests (`ready for QA`)** | QA sync commits to the feature branch after read-only `verify` passes; a human reviewer must inspect the generated test diff before PR merge. | `@trimble-oss/modus-wc-qa` (with PR reviewer) |
| **Transitive scope (`reverseImpact`)** | Run every runtime parent component in `reverseImpact` from the in-run `component-graph.json` (`PLAYWRIGHT_SCOPE_PARENTS=1`). | `@trimble-oss/modus-wc-qa` |

## Core technical & governance summary

- **Browser check:** Playwright on Chromium against static Storybook iframes (`/iframe.html?id=...`) alongside Jest (`merge-gate.yml`) and default-state `a11y-check.yml`. Final runner selection is backed by [SWITCH-RUNNER-COMPARISON.md](SWITCH-RUNNER-COMPARISON.md).
- **Component graph:** Dynamic in-run graph (`build:ci` → `src/custom-elements.json` → `build:graph`), gitignored `docs/component-graph/component-graph.json`, no `component-graph` branch publishing.
- **Cursor CLI:** Sandboxed `composer-2.5` in GitHub Actions only (`Shell(*)` denied; edits limited to `playwright_automation/{tests,pages,specs,assertions,fixtures}`; no `GH_TOKEN` on the agent step; spend-capped `CURSOR_API_KEY`).
- **Known defects:** AST guard blocks raw `test.skip`, `test.fixme`, and `test.fail`; use `annotateKnownDefect` / `expectKnownDefect` (`fixtures/known-defect.ts`) with an owner and open GitHub issue.

## Graduation criteria (Advisory → required check on `main`)

| Gate | Criterion |
| --- | --- |
| **Workflow validation** | ≥ 1 end-to-end GitHub `ready for QA` comment run executed, verified, and human-reviewed on a PR. |
| **Suite coverage** | ≥ 4 baseline component suites green on `main` (Logo, Switch, Navbar, App menu) plus 100% of newly added `modus-wc-*` component directories. |
| **Stability & speed (`metrics.jsonl`)** | ≥ 20 consecutive PR runs (over 14 days) with ≥ 95% pass rate, &lt; 1% flake rate, and ≤ 15 min p95 Chromium job duration. |
| **Known-defect hygiene** | 0 placeholder (`#0`) or closed GitHub issue references in `fixtures/known-defect.ts`. |
| **Agent ROI gate** (keep AI sync/heal active) | Across ≥ 5 heal/sync runs: ≥ 50% of heal PRs merged with &lt; 20% of lines edited; &lt; 40% of `ready for QA` generated lines rewritten by reviewers; 100% of runs within the `CURSOR_API_KEY` spend cap. |