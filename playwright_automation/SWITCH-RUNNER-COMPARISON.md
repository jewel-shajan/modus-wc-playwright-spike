# Switch runner comparison (measured)

Generated: 2026-12-08. Switch only. `src/` was not changed.

(A) is the existing per-component Playwright + Storybook suite (`--project=chromium components/switch`, 37 tests). Those ten runs were measured earlier the same day against a static Storybook on port 6010.

(B) is Vitest 3.2.7 browser mode (headless Chromium, `@vitest/browser` provider `playwright`) mounting `dist/` plus one global Storybook smoke (`tests/storybook-global.spec.ts`, filter `components-forms-switch`). Ten runs of each layer, then summed per index. Shared setup is `npm run build:ci` (92.2 s) and `npx storybook build` (14.6 s). Smoke reused the already-built `storybook-static` server.

| Metric | (A) Playwright + Storybook | (B) Vitest browser + one Storybook smoke |
| --- | --- | --- |
| Runs | 10/10 | 10/10 (both layers) |
| Cases | 37 | 6 browser + 1 smoke |
| Pass rate | 100% | 100% |
| Flake rate | 0% | 0% |
| First run (ms) | 14479 | 8318 (5337 + 2981) |
| Repeat runs, mean of runs 2–10 (ms) | 13754 | 7328 |
| Time per test on repeat runs | 0.37 s (37 tests) | 1.04 s (7 tests) |
| (B) Vitest walls (ms) | — | 5337, 4346, 4681, 4434, 4332, 4255, 4327, 4308, 4273, 4400 |
| (B) smoke walls (ms) | — | 2981, 3036, 2901, 2945, 2929, 2993, 2919, 2964, 2910, 2996 |
| (A) walls (ms) | 14479, 13625, 13645, 13678, 13715, 13678, 13716, 13923, 13701, 14104 | — |
| LOC | 378 spec + 59 page | 118 browser spec + 47 smoke |
| Simulated heal | JUnit name `Power`; rewrite share 0% | Same method; rewrite share 0% |
| Cursor tokens | `CURSOR_TOKENS_USED` unset | `CURSOR_TOKENS_USED` unset |

(B) covers render, label/`inputId`, light DOM (host `shadowRoot` is null; the checkbox is a child), `size` / `disabled` / `value` / `indeterminate`, `inputChange` `detail.target.checked`, real Space, disabled non-emission, focus outline, axe `wcag2a`+`wcag2aa` on the host, and computed `--rounded-badge` (`32px`) on six themes. The smoke opens each Switch story iframe, expects `body.sb-show-main`, no `.sb-show-errordisplay`, `componentOnReady()`, and no `pageerror`. Static-server `Failed to load resource` 404s (favicon and manager chunks) are ignored.

(B) does not cover Storybook Controls, Show code, or the rest of the per-component Playwright assertions (focus/blur stories, performance project). `modus-wc-switch` is light DOM, so the browser spec asserts that fact rather than piercing a shadow root. Heal was simulated from JUnit text. The Cursor CLI was not invoked.

**Recommendation:** Keep one Playwright harness for CI and heal. Vitest Browser Mode drives Chromium through Playwright, so pairing it with a Storybook smoke check means two browser harnesses, a custom Stencil and theme CSS loader, and synthetic HTML instead of composed Storybook stories (Controls, Show code, and host compositions such as Logo inside Navbar and App menu). Do not replace the Playwright Switch specs with this prototype, and do not roll it out to the other components from this spike.
