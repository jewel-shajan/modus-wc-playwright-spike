# Switch runner comparison (measured)

Generated: 2026-12-07 (local verification on spike snapshot)

**Scope:** `modus-wc-switch` only. Playwright opens Storybook in Chromium. Vitest uses jsdom + Stencil `newSpecPage`; Stencil `test --spec` runs `modus-wc-switch.spec.ts`. Stencil Puppeteer `test --e2e` is **excluded** (deprecated v4.43+, removed in v5).

| # | Metric | Playwright (Storybook) | Vitest + Stencil unit |
| --- | --- | --- | --- |
| 1 | **Coverage (real cases)** | **37** listed specs across stories, props, a11y (6 themes), CSS, shadow, show-code, performance | **1** passing Vitest case + **4** parity cases skipped pending implementation; **8** `it()` in `modus-wc-switch.spec.ts` (newSpecPage) |
| 2 | **Pass / flake (this run)** | Requires static Storybook (`npx storybook build`) — same path as CI `playwright.yml` | Vitest: **1 passed / 4 skipped**; Stencil spec: **green** (~85s locally) |
| 3 | **Time to green** | CI: build + static serve + parallel workers (target ≤15 min p95 for scoped PR) | Vitest slice ~2s; Stencil spec dominates (~85s) — faster for markup-only, not for full browser |
| 4 | **Maintenance / heal** | Fits graph-scoped PR + `playwright-heal` label flow | No Storybook URL / axe / heal integration today |
| 5 | **Reviewer rewrite / tokens** | Baseline for agent sync/heal (tracked in `metrics.jsonl`) | No agent path — near-zero tokens |

## Findings

- **Keep Playwright** for component behavior in a real browser: Storybook args, Controls channel, axe, themes, performance budgets, and CI scope/heal.
- **Use Vitest + `newSpecPage`** for fast shadow-DOM/prop parity on leaf components; finish the four skipped parity cases before relying on it for Switch.
- **Do not** add Stencil Puppeteer e2e tests.

## Commands

```bash
# From repo root (Playwright path matches CI)
npx storybook build
npm --prefix playwright_automation run test:switch-comparison

# Vitest slice only
npm --prefix playwright_automation run test:vitest:switch

# List Playwright Switch tests
cd playwright_automation && npx playwright test tests/components/switch --list
```