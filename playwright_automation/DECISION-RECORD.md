# Playwright automation — decision record

**Status:** Active. Advisory for existing components. Blocking when a brand-new `modus-wc-*` folder has no tests.  
**Scope:** `playwright_automation/` (exercised on `jewel-shajan/modus-wc-playwright-spike`).  
**Technical design:** [ARCHITECTURE.md](ARCHITECTURE.md).

## 1. What a green check means

Chromium on a pull request runs the full suite for components changed in the diff, and UI-only checks (`hosts`, `stories`, `a11y`) for runtime parents in `reverseImpact`. Firefox and WebKit run nightly. A green check means those suites passed and no new `src/components/modus-wc-*/` directory landed without `tests/components/<name>/`. An existing component with no test folder is a warning until `ready for QA` adds a suite.

## 2. Decision chart

| Decision | Options considered | Chosen decision | Owner | Status | Revisit trigger |
| --- | --- | --- | --- | --- | --- |
| Changed component has no Playwright tests | Warn on all. Fail the PR on all. Require `qa-playwright` before merge | **Fail** a brand-new `modus-wc-*` directory with no tests (`PLAYWRIGHT_FAIL_NEW_COMPONENT_TESTS=1`; `npm run agent:scaffold-missing`). **Warn** when an existing component changes and still has no suite | `@trimble-oss/modus-wc-qa` | Agreed | Revisit when target tiers are covered, or if `ready for QA` stalls |
| Who may merge a healed test | Bot pushes the feature branch. A person reviews a separate PR | Separate PR `playwright-heal/<pr>-<sha>`, same-repo only, `playwright-heal` label, verified with no secrets, approved by `@trimble-oss/modus-wc-qa` | `@trimble-oss/modus-wc-qa` | Agreed | After 20 heal PRs, if the unchanged merge rate exceeds 90% |
| Who may accept generated tests | `sync` commits after `verify`. `sync` opens a review PR | Commit on the feature branch after the `ready-for-qa` label, `qa-review` approval, resolved threads, green checks, and secret-free `verify`. A person must read the diff | PR reviewer and `@trimble-oss/modus-wc-qa` | Agreed (provisional) | Separate review PR if diffs merge unread, or rewrite share exceeds 20% |
| `reverseImpact` scope | Run every parent suite. Cap the parent count | Runtime parents (`composes`, `slot`, `hosts`) run UI-only checks. A parent the same diff also edits keeps its full suite. `PLAYWRIGHT_PARENT_CAP` stays available. Storybook-only edges and framework packages stay out | `@trimble-oss/modus-wc-qa` | Agreed | Turn the cap on if p95 PR Chromium exceeds 10 minutes |

## 3. Required-check thresholds

All of these must hold before `chromium` or `qa-playwright` is a required status on Trimble `main`.

| Metric | Threshold | Window |
| --- | --- | --- |
| `ready for QA` runs reviewed | At least 5 runs on distinct component PRs, each diff read by a person | Before promotion |
| Generated-line rewrite share | At most 20% | Those reviewed runs |
| Pass rate | At least 98%, excluding real product defects the PR caught | Last 30 PR and nightly Chromium runs |
| Flake rate | At most 2% (pass only on CI retry) | Same 30 runs |
| Heal precision | At least 5 heal runs; at least 80% merged with no manual fix; zero product bugs masked | Those heal runs |
| Known-defect hygiene | Zero `expectKnownDefect` entries that still use `#0` | Repository check |

Median time-to-green and Cursor tokens per `sync` or `heal` are logged and do not gate promotion.

## 4. Known-defect markers

Raw `test.skip`, `test.fixme`, and `test.fail` are blocked. Each row is a product bug. Issue refs are still `#0`.

| Component | Defect | Spec | Issue | Owner |
| --- | --- | --- | --- | --- |
| `modus-wc-navbar` | Marker still expects the main menu to stay open on an outside click. The latest Chromium run passed that assertion, so the marker fails the job until it is removed | `tests/components/navbar/slots.spec.ts` | `#0` | `@trimble-oss/modus-wc-qa` |
| `modus-wc-app-menu` | List layout fails axe (nested menu roles) | `tests/components/app-menu/a11y.spec.ts` | `#0` | `@trimble-oss/modus-wc-qa` |
| `modus-wc-table` | Sorted header has `role="button"` and `aria-sort` | `tests/components/table/a11y.spec.ts` | `#0` | `@trimble-oss/modus-wc-qa` |

## 5. Pull-request actions

| Situation | Action |
| --- | --- |
| New `modus-wc-*` folder fails | `npm run agent:scaffold-missing`, add the suite, push |
| Existing component changed, no tests | `ready-for-qa` label, `qa-review` approval, green gates, then comment `ready for QA` |
| Test failed because the PR changed the product | `playwright-heal` on a same-repo PR, then review `playwright-heal/*` |
| Test failed because the component is wrong | Fix the component. Do not add skip, fixme, or fail |
| Chromium is green | Comment `Testing completed — ready to merge`. Do not combine that with `ready for QA` |
