# Switch runner comparison (measured snapshot)

Generated: 2026-12-07 (local workspace). Regenerate: `npm --prefix playwright_automation run test:switch-comparison`.

| Metric | Playwright (Storybook / Chromium) | Vitest + Stencil unit |
| --- | --- | --- |
| **Test cases (listed)** | **37** (`npx playwright test tests/components/switch --list`) | **8** `it()` in `src/components/modus-wc-switch/modus-wc-switch.spec.ts` |
| **Vitest sketch** | — | **1 passed, 4 skipped** (`vitest/switch.stencil.spec.ts`; skips = Playwright-only depth) |
| **Pass rate (Vitest JUnit)** | Run full suite for rate | **20%** (1/5 in sketch; Stencil spec runner is authoritative for markup) |
| **Time to green (Vitest sketch)** | — | **~3 s** |
| **Time to green (Playwright)** | Depends on Storybook (CI static build ~minutes) | Stencil `test --spec` ~minutes (heavy; use comparison script) |
| **Flakes** | 0 in spike baseline | 0 in sketch run |
| **Heal / tokens** | Heal + `ready for QA` = Playwright-only | N/A (no agent) |

## Coverage contrast

| Area | Playwright | Vitest / Stencil unit |
| --- | --- | --- |
| Storybook iframe / Controls | Yes | No |
| Keyboard, real events | Yes | Partial (`newSpecPage` only) |
| axe, six themes, CSS tokens | Yes | No |
| show-code, performance budgets | Yes | No |
| Markup / props / snapshots | Partial | Yes (merge-gate today) |
| `reverseImpact` scoped CI | Yes | No |

## Recommendation

- **Keep Playwright** as the browser check tied to Storybook, graph scope, heal, and component QA automation.
- **Keep Stencil spec / Vitest** for fast markup and prop parity on leaf components (Switch unit file today).
- **Do not add** Stencil Puppeteer `e2e` (deprecated v4.43+, removed v5).

## Maintenance

- Playwright Switch: **6** spec files under `tests/components/switch/`.
- Align new Playwright cases with Vitest skips or Stencil `it()` blocks where behavior is markup-only.