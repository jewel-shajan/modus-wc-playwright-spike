# Switch runner comparison

Measured on 14 Dec 2026 on Windows using Node 24.24.0, Chromium, and a fresh
production Stencil and static Storybook build from spike main `4d4e13c43a`.
Application components were unchanged. Builds and server startup are excluded
from the timings.

## Coverage and method

- **A: Playwright:** the existing 37 Switch Storybook tests.
- **B: Playwright + `@stencil/vitest`:** those same 37 tests, plus 22 browser
  component tests using `@stencil/vitest` 1.16.3 and Vitest 3.2.7. The
  component tests use the documented adapter `render` API with the built
  Stencil loader and stylesheet; they drive Chromium through Vitest's
  Playwright provider.

B retains every A test, including Storybook Controls, Show code, CSS tokens,
shadow-host stories, and axe checks on stories. Its 22 extra tests cover
enabled and disabled axe checks on six themes, accessible role and name,
keyboard focus and Space, disabled opacity, properties, and events. They are
not exact substitutes for the Storybook assertions: they mount components
directly, and the disabled-click check uses the DOM `click()` method.
Therefore this measures the cost of **adding** component tests without losing
coverage, not a fully equivalent replacement or a head-to-head per-test speed
comparison.

Ten sequential pairs were run with two Playwright workers and retries disabled.
For each pair, the same Playwright duration is used for A and as the first
part of B; the two measured process durations are summed for B. These are not
independently timed end-to-end B runs. The shared build, static server, and
dependency installation were already complete; the first measured run was not
a controlled cold start. Times include test-process startup and reporting.

| Metric                                      | A: Playwright | B: Playwright + adapter |
| ------------------------------------------- | ------------: | ----------------------: |
| Runs with all tests passing                 |         10/10 |             10/10 pairs |
| Tests per run                               |            37 |                 37 + 22 |
| Failures, skips, or retries observed        |             0 |                       0 |
| First measured pair (ms)                    |        20,742 |                  26,333 |
| Mean of pairs 2–10 (ms)                     |        22,597 |                  27,877 |
| Extra adapter time, mean of pairs 2–10 (ms) |             — |                   5,280 |

| Pair | Playwright (ms) | `@stencil/vitest` (ms) | Sum (ms) |
| ---: | --------------: | ---------------------: | -------: |
|    1 |          20,742 |                  5,591 |   26,333 |
|    2 |          20,960 |                  5,232 |   26,192 |
|    3 |          22,689 |                  5,264 |   27,953 |
|    4 |          22,353 |                  5,226 |   27,579 |
|    5 |          22,653 |                  5,260 |   27,913 |
|    6 |          22,695 |                  5,289 |   27,984 |
|    7 |          23,563 |                  5,246 |   28,809 |
|    8 |          22,348 |                  5,219 |   27,567 |
|    9 |          22,622 |                  5,247 |   27,869 |
|   10 |          23,494 |                  5,537 |   29,031 |

No failures were observed in these ten runs; that is not proof of a zero flake
rate. Heal and Cursor token consumption were not measured.

## Split-run experiment

A separate experiment replaced the 16 Storybook accessibility tests and six
Storybook property/event tests with the 22 component tests above. It retained
15 Playwright Storybook tests: all seven CSS-token checks, three shadow DOM
checks, three story checks, Show code, and the Controls check. Both sides
therefore have 37 tests, but **equal test counts do not mean equal coverage**.
The component tests do not exercise the Storybook-rendered inputs for the
replaced scenarios; their enabled axe state, ARIA snapshot assertion, and
disabled-click interaction also differ from the original Playwright checks.
Do not treat this split as an equivalent replacement.

The split was measured in ten subsequent sequential pairs under the same
server, build, worker, and retry settings. All 15 Playwright and 22 adapter
tests passed in every pair. The first pair took 18,615 ms; pairs 2–10 averaged
16,448 ms, comprising 10,583 ms for Storybook and 5,864 ms for the adapter.
The original 37-test Playwright runs above averaged 22,597 ms in pairs 2–10,
but were measured in a separate series and covered different assertions.

| Pair | Storybook subset (ms) | `@stencil/vitest` (ms) | Sum (ms) |
| ---: | --------------------: | ---------------------: | -------: |
|    1 |                11,925 |                  6,690 |   18,615 |
|    2 |                11,032 |                  6,372 |   17,404 |
|    3 |                10,592 |                  6,077 |   16,669 |
|    4 |                11,436 |                  5,593 |   17,029 |
|    5 |                10,781 |                  5,840 |   16,621 |
|    6 |                10,955 |                  6,159 |   17,114 |
|    7 |                10,081 |                  5,701 |   15,782 |
|    8 |                10,484 |                  5,970 |   16,454 |
|    9 |                10,198 |                  5,649 |   15,847 |
|   10 |                 9,692 |                  5,416 |   15,108 |

## `@stencil/playwright` compatibility

In an isolated copy, `@stencil/playwright` 0.6.2's `test` fixture replaced the
`@playwright/test` base fixture in `fixtures/test.ts` and the direct `test`
import in `tests/storybook-global.spec.ts`. The existing Playwright config,
Storybook server, assertions, and test files otherwise remained unchanged.
All **134 Chromium tests passed once**, with two workers and retries disabled;
the global smoke used its default Switch filter. This includes the 37 Switch
tests. Firefox, WebKit, the performance project, adapter `createConfig()`,
and the complete Storybook story catalog were not tested.

The adapter loaded the Stencil config when Playwright was launched from the
repository root. Launching from `playwright_automation` emitted a warning and
fell back to adapter defaults because the Stencil Tailwind plugin resolves
paths from the working directory. A passing run with that warning must not be
treated as proof that the Stencil config loaded. The adapter is
[experimental](https://stenciljs.com/docs/testing/playwright/overview), and
this compatibility run does not establish a need to adopt it.

## Reproduction

Use an isolated copy because the build regenerates tracked outputs. Install
the root and `playwright_automation` dependencies from their lockfiles with
Node 24, then from the repository root run:

```text
npm run build:ci
npx storybook build --quiet
```

Serve `storybook-static` locally, set `CI=1` and `STORYBOOK_URL` to that server,
then run these commands sequentially for each pair:

```text
# From playwright_automation (the measured Playwright invocation)
node node_modules/@playwright/test/cli.js test --project=chromium components/switch --workers=2 --retries=0 --reporter=json

# From the repository root
node playwright_automation/node_modules/vitest/vitest.mjs run --root playwright_automation --config vitest.stencil.config.ts --reporter=json
```

For the split experiment, add this argument to the Playwright command:

```text
--grep "Switch CSS tokens|Switch shadow DOM|Switch show code|Switch stories|should apply value through Storybook controls"
```

For the adapter compatibility check, temporarily change the two `test` imports
described above in an isolated copy, and from the repository root run:

```text
node playwright_automation/node_modules/@playwright/test/cli.js test --config playwright_automation/playwright.config.ts --project=chromium --workers=2 --retries=0 --reporter=json
```

The production build used root `@stencil/core` 4.35.3; the automation
package resolved `@stencil/core` 4.45.6 for the adapters. This comparison does
not isolate compiler-version effects. `npm run test:stencil-vitest:switch`
also runs the adapter tests from the correct working directory.

## Verdict

Keep the existing Playwright harness for Storybook and CI for now. The Stencil
Playwright fixture is compatible with the measured Chromium suite, but its
additional utilities and other browsers need separate evaluation before
adoption. The Stencil Vitest prototype works and adds component tests, but
the split experiment sacrifices Storybook-context assertions. The current
evidence does not establish the performance of an equivalent-coverage split
or a need to add a second test runner.

The older 8 Dec comparison used six custom Vitest cases plus one Storybook
smoke against 37 Playwright cases. Its coverage and timings are not comparable
to this scorecard. `npm run test:switch-comparison` still runs that legacy
single-run prototype, not this adapter comparison.
