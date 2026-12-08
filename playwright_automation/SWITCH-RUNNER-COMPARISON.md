# Switch runner comparison (measured)

10 consecutive runs on 8 Dec 2026. Playwright is Chromium against static Storybook (`STORYBOOK_URL=http://127.0.0.1:6010`), performance project excluded. Vitest is jsdom against `dist/` from `npm run build:ci`. `@vitest/browser` and `@stencil/vitest` are not installed. Stencil Puppeteer e2e was not run.

| Metric | Playwright (Storybook) | Vitest (jsdom + dist) |
| --- | --- | --- |
| Runs | 10 | 10 |
| Tests per run | 37 | 4 |
| Passed runs | 10 | 10 |
| Failed runs | 0 | 0 |
| Pass rate | 100% | 100% |
| Flake rate | 0% | 0% |
| Setup | `build:ci` 92.2 s + `storybook build` 14615 ms | `build:ci` 92.2 s |
| Cold execution | 14479 ms | 6222 ms |
| Warm execution (mean of runs 2–10) | 13754 ms | 6351 ms |
| Heal JUnit extract | 1 failed case, `Power` vs `Power-changed` | 1 failed case, same string |
| Heal diff if the assertion is updated | 1 line | 1 line |
| Heal outcome (simulated, no Cursor API call) | `merged_unchanged` if that line is the whole patch | `merged_unchanged` if that line is the whole patch |
| LOC for the suite | 378 spec lines + 59 page-object lines | 96 lines in one spec |
| Reviewer rewrite share | 0% on the 1-line assertion fix | 0% on the 1-line assertion fix |
| Estimated sync context | ~6821 tokens (prompt 7263 chars + Switch specs/page/fixture 20024 chars, ÷4) | ~2886 tokens (same prompt + 4279 char spec, ÷4) |
| `CURSOR_TOKENS_USED` | not metered (CLI not invoked) | not metered (CLI not invoked) |
| Coverage | Storybook iframe, Controls, keyboard Space, six-theme axe, CSS tokens, shadow host, Show code | Render, label/`inputId`, size, disabled, checked, indeterminate, `inputChange` payload, disabled click silence |

**Recommendation:** Keep Playwright for browser behavior, graph-scoped CI, heal, and accessibility. Use Vitest only as a fast markup and prop check for leaf components. Do not replace the Playwright Switch suite. Do not add Stencil Puppeteer e2e.

`list-failed-tests.mjs` parsed both JUnit reports. The intentional `Power-changed` assertions were reverted. `npm run build:graph` wrote 62 nodes and is gitignored. It is not a pull-request gate.
