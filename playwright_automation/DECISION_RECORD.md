# Playwright automation — decision record (one page)

**Owners:** `@trimble-oss/modus-wc-qa` (QA + approvals) · `@trimble-oss/modus-wc-maintainers` (library; GitHub team `@trimble-oss/MWC-Maintainers` in CODEOWNERS)  
**Detail:** [ARCHITECTURE.md](ARCHITECTURE.md) · **Rollout:** [ROLLOUT-PLAN.md](ROLLOUT-PLAN.md)

| Decision | Owner | Status | Promotion criteria |
| --- | --- | --- | --- |
| Chromium on PRs | QA + Maintainers | Spike | ≥95% pass rate over 14 CI days; ≤1 flake per 100 runs (metrics.jsonl) |
| `ready for QA` agent sync | `@trimble-oss/modus-wc-qa` | Pilot | One reviewed run; reviewer rewrite share &lt;40%; tokens/run logged |
| `playwright-heal` | `@trimble-oss/modus-wc-qa` | Pilot | ≥50% heal PRs merged with ≤20% line edits; label `playwright-heal` required. **Revisit** unattended vs label-only once `healOutcome` counts exist in `metrics.jsonl` |
| Required check on `main` | Leadership | Open | Above + every CEM tag at Tier A ([ROLLOUT-PLAN](ROLLOUT-PLAN.md)). Graph generation is non-gating setup (`build:ci` → `build:graph`) |
| Runner: Playwright vs Vitest | QA | **Measured** | [SWITCH-RUNNER-COMPARISON.md](SWITCH-RUNNER-COMPARISON.md) — Playwright for Storybook browser scope; Vitest for markup parity only |
| Stencil Puppeteer e2e | — | **Excluded** | Deprecated Stencil v4.43+, removed v5 |

## Sequencing (runner-independent first)

1. CI `build:ci` → `build:graph` before scope; metrics collector; AST guards; known-defect registry.  
2. Label gates: `ready-for-qa`, `playwright-heal`. Team-based `qa-review` + CODEOWNERS.  
3. Agent permission/spend hardening (no shell on agent; no `GH_TOKEN` on agent step; deny `WebFetch`; spend-capped `CURSOR_API_KEY`).  
4. Runner choice per component depth (see Switch comparison) — does not block steps 1–3.

## Open actions

- Replace `trimble-oss/modus-wc-2.0#0` placeholders in `fixtures/known-defect.ts` with real issue numbers.  
- Configure GitHub Environment `qa-review` reviewers = `@trimble-oss/modus-wc-qa`.