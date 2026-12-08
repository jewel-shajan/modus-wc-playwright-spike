# Switch runner comparison (measured)

Generated: 2026-12-08T06:38:04.685Z

| Metric | Playwright (Storybook) | Vitest (newSpecPage) |
| --- | --- | --- |
| Tests (JUnit) | 74 | 10 |
| Pass rate | 0.0% | 60.0% |
| Duration (ms) | 14975 | 69991 |
| Flakes (JUnit) | 0 | 0 |
| Listed Switch specs | 37 | 5 Vitest cases |
| Heal / rewrite / tokens | n/a (baseline) | n/a (baseline) |
| Coverage depth | Storybook + axe + perf | Markup + shadow props (4 parity cases skipped until implemented) |

**Recommendation:** Keep Playwright for Storybook browser behavior, graph-scoped CI, heal, and a11y; use Vitest+newSpecPage for fast markup/prop parity on leaf components. Do not add Stencil Puppeteer e2e (removed in Stencil v5).

Puppeteer Stencil e2e is excluded (deprecated v4.43+, removed v5).
