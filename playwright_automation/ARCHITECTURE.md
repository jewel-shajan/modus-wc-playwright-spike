# Playwright automation — architecture

**Audience:** component owners, QA, and anyone deciding whether this becomes a required check.  
**Package:** `playwright_automation/` in the Modus Web Components repository.  
**Where it has been exercised:** the spike repository `jewel-shajan/modus-wc-playwright-spike`. It is not yet a required check on Trimble `main`.

**Source of truth:** The long Google Doc should **link here** for design and workflows—not duplicate them. Use [DECISION-RECORD.md](DECISION-RECORD.md) for owners, thresholds, and revisit triggers; [README.md](README.md) for secrets and local commands.

| Document | Role |
| --- | --- |
| [DECISION-RECORD.md](DECISION-RECORD.md) | One-page decisions and promotion gates |
| **ARCHITECTURE.md** | Full design (this file). Google Doc thread answers: **§18** |
| [README.md](README.md) | Operator setup |
| [ROLLOUT-PLAN.md](ROLLOUT-PLAN.md) | Coverage waves |
| [SWITCH-RUNNER-COMPARISON.md](SWITCH-RUNNER-COMPARISON.md) | Switch runner benchmark |
| [ARCHITECTURE-REVIEW.md](ARCHITECTURE-REVIEW.md) | Pointer into the rows above |

**How to read this:** sections 1–8 are outcomes and open gates before Trimble `main`. Sections 9–14 are the design. Sections 15–18 are trial history, metrics, and the ten architecture-review items.

## 1. Decision of the spike

The spike adopts this suite as the browser check for components that already have tests. A brand-new `src/components/modus-wc-*/` folder with no `tests/components/<name>/` fails the pull request when `PLAYWRIGHT_FAIL_NEW_COMPONENT_TESTS=1` (set on pull-request Chromium). An existing component that changed and still has no suite stays a non-blocking warning until a `ready for QA` run is reviewed.

A green Chromium check means the existing tests for the changed components passed in Chrome against Storybook. It does not mean every component in the library was tested. A brand-new component folder without tests does not pass.

Two follow-ups remain before this is required on Trimble `main`:

1. Switch and Logo started with no Playwright files. Both suites were created with this method and run on Chromium. Navbar heal is the proof that a stale test can be updated (section 15).
2. An existing component that still has no test folder stays a warning until one GitHub `ready for QA` comment run has been read (section 5).

## 2. What this is

Playwright opens each component through its Storybook story and checks what a user can see and do: render, properties, keyboard, events, and accessibility. Jest in merge-gate still checks markup. The accessibility workflow still checks the default render. This package checks behavior in a real browser.

The spike covers Logo, Switch, Navbar, and App menu. Table specs are earlier work and are not part of this spike. Switch and Logo are the suites that were created from an empty folder. The `ready for QA` comment is how a later component is intended to get a suite.

The package has two parts.

| Part | What it is | Who changes it |
| --- | --- | --- |
| Test suite | Page objects, fixtures, and specs under `playwright_automation/` | QA, or the QA automation after review |
| Control plane | Scripts and GitHub workflows that decide what to run, and that may update tests | QA. The workflows run from the default branch |

Cursor is used in two places only, both in GitHub Actions, both on the model Composer 2.5. There is no always-on generator and no laptop run of that sync.

## 3. How a pull request is handled

```text
Pull request opens
        │
        ▼
Chromium tests for the components that changed
(full suite) and UI-only checks for every
runtime parent in reverseImpact
(hosts, stories, a11y)
        │
        ├── new modus-wc-* folder and no tests ──► fail
        │     (npm run agent:scaffold-missing from CEM)
        ├── pass ──────────────────────────────────────► reviewer may merge
        │     (ready-for-qa label + qa-review approval
        │      before a ready for QA comment)
        │
        └── fail
              │
              ▼
        Heal only if same-repo PR and playwright-heal label
              │
              ▼
        Heal reads the failure
              │
              ├── the assertion is out of date
              │     because this pull request changed the product
              │         └── a separate review pull request updates the test
              │
              └── the assertion is still the right behavior
                        └── the test stays red (product bug)
```

A performance check runs after Chromium and is allowed to fail. It only detects a hang (8 seconds to open a story, 1 second to paint an update).

### When tests need to be created or updated

An allowlisted person comments `ready for QA` after QA approval, resolved review threads, and green `merge-gate`, spelling, accessibility, and Chromium checks. Cursor then adds, updates, or removes tests. A second job runs those tests with no permission to push. A third job commits them onto the pull request.

That comment spends tokens. It is the step that creates a suite for a new component.

### When testing is finished

The comment `Testing completed — ready to merge` is a note for the reviewer. It starts nothing. Merge still depends on the required GitHub checks and a person merging.

Do not put both phrases in one comment. The QA job refuses that mix.

| Situation | What to do |
| --- | --- |
| An existing test failed because a label or behavior in this pull request changed on purpose | Add the `playwright-heal` label (same-repo PR). Wait for the heal review pull request, review it, merge it, wait for Chromium to pass |
| An existing test failed because the component is wrong | Fix the component. Leave the test red |
| A brand-new `modus-wc-*` folder has no tests | The pull request fails. Run `npm run agent:scaffold-missing`, then add the suite |
| An existing component changed and has no tests | Warning only. Comment `ready for QA` after the `ready-for-qa` label and `qa-review` approval |
| Chromium is green and no new tests are needed | Comment `Testing completed — ready to merge` |

## 4. What has been proven

| Capability | Evidence | Still to show |
| --- | --- | --- |
| Scoped Chromium on a pull request | Running on the spike | A component with no tests still gets a green Chromium check |
| Heal updates a stale test and opens a review pull request | Spike pull request #16. The Navbar label changed from "Main menu" to "Open menu". Heal pull request #19 made Chromium green. The feature branch was not edited by the bot | A real product bug stays red. A second heal of an already-healed commit is refused |
| A suite written from no test folder | Switch and Logo started with no Playwright files. Both suites were created with this method and passed on Chromium, including a rerun on a static Storybook build | One GitHub `ready for QA` comment run read before that status is required |
| Required merge check for the whole library | — | The rule in section 5, then branch protection |

Heal cannot hide a failure. It is not allowed to add skip, fixme, or an expected-fail marker. It tries once per commit. The update lands on a branch named `playwright-heal/<pull-request>-<commit>`, and `@trimble-oss/modus-wc-qa` reviews it.

## 5. Decisions for this review

These are the choices that change what a green check means. The spike decision is in the third column. Owners and revisit rules: [DECISION-RECORD.md](DECISION-RECORD.md) §2. Google Doc discussion map: **§18**.

| Decision | Options | Spike decision |
| --- | --- | --- |
| A changed component has no tests | Warn, and still pass Chromium. Or fail the pull request. Or require the QA status before merge | Fail when the component folder is new (`PLAYWRIGHT_FAIL_NEW_COMPONENT_TESTS`). Warn when an existing component changed and still has no suite, so a later `ready for QA` comment can still run |
| Who may merge a healed test | Bot pushes to the feature branch. Or a person reviews a separate pull request | Keep the separate review pull request. This is already how heal works |
| Who may accept generated tests | QA sync commits onto the feature branch after the tests pass. Or it also opens a review pull request | Keep the commit on the feature branch for now, and require a person to read the diff. Verify only checks that the run is green. A shallow test can pass. Move to a review pull request if that reading does not happen |
| Where a changed component is used | Run every component in `reverseImpact`, or cap the list | Run UI-only checks (`hosts`, `stories`, `a11y`) for every runtime parent in `reverseImpact`. A parent that the same diff also edits keeps its full suite. Storybook-only edges stay out. `PLAYWRIGHT_PARENT_CAP` can limit the parent list |

## 6. Coverage today

On Chromium the spike suites are Logo, Switch, Navbar, and App menu. Counts are in section 11.

- Logo and Switch: stories, properties, accessibility, CSS, shadow DOM, show code, and performance.
- Navbar: stories, properties, slots, interactions, and accessibility.
- App menu: stories, properties, and accessibility.

Logo also checks that it paints inside Navbar and App menu (`tests/components/logo/hosts.spec.ts`). App menu has its own folder under `tests/components/app-menu/`.

Known product defects use `annotateKnownDefect` / `expectKnownDefect` in `fixtures/known-defect.ts` (issue ref + owner). The AST guard rejects raw `test.skip`, `test.fixme`, or `test.fail` in specs.

- App menu: list layout axe (nested menu roles).
- Table: sorted header axe (`aria-allowed-attr`).

Replace `issue: …#0` placeholders with real GitHub issues before required-check promotion.

This package does not check right-to-left layout, reduced motion, or the React, Angular, and Vue wrappers.

## 7. How automation is kept in bounds

| Control | What it protects |
| --- | --- |
| QA approval before `ready for QA` | `@trimble-oss/modus-wc-qa` approves the `qa-review` environment. PR must carry the `ready-for-qa` label. A new commit asks for approval again |
| Allowlist | Only the logins in `QA_REQUEST_LOGINS` can start test generation |
| Spelling | `spellcheck.yml` runs cspell on changed files incrementally. Playwright sources under `playwright_automation/` are included. Unknown tokens fail the pull request |
| Separate jobs | The job that runs Cursor cannot push. The job that runs the new tests has no secrets. The job that pushes does not run the tests |
| Path limit | Cursor may edit only the Playwright test folders. Anything else is dropped |
| No hidden failures | Heal and QA sync may not add skip, fixme, or expected-fail to make a red test green |
| One heal per commit | A commit that is already a heal is not healed again |
| Heal gate | Same-repo PR with **`playwright-heal`** label (not every Chromium failure) |
| Tokens | Spent on `ready for QA` and on labeled heal only. The merge comment spends none |
| Agent CLI | Workflow writes `cli-config.json`: `Shell(*)` and `WebFetch(*)` denied; writes only the five Playwright folders; `unset GH_TOKEN` before `agent`. Scope, plan, scaffold run in the job shell |

On the spike, the Angular, React, and Vue integration jobs inside merge-gate are skipped. They need Trimble package tokens and are outside this test package.

## 8. What we need from reviewers

Items in **§18** are implemented in the spike. Before required status on Trimble `main`, confirm:

1. PR Chromium is the browser gate; Firefox/WebKit stay nightly or manual.
2. Heal stays a reviewed side PR; maintainers add **`playwright-heal`** when appropriate; product bugs stay red.
3. New component folders must have tests; changed components without suites still warn (section 5)—already enforced in CI.
4. Promotion counts in [DECISION-RECORD.md](DECISION-RECORD.md) §3 and at least one **`ready for QA`** run read by a person.
5. Known defects in section 6 use real GitHub issues, not `#0` placeholders.

Evidence in this repo: Switch/Logo from empty folders; Navbar heal on PR #16 / heal PR #19.

---

## 9. File structure

```text
playwright_automation/
├── playwright.config.ts
├── global-setup.ts
├── package.json
├── tsconfig.json
├── README.md
├── ARCHITECTURE.md
├── fixtures/
│   ├── test.ts
│   ├── storybook.ts
│   ├── a11y.ts
│   ├── themes.ts
│   └── showCodeFixture.ts
├── pages/
│   ├── base.page.ts
│   ├── logo.page.ts
│   ├── switch.page.ts
│   ├── navbar.page.ts
│   └── app-menu.page.ts
├── assertions/
│   ├── css-token.ts
│   ├── events.ts
│   ├── performance.ts
│   └── svg-geometry.ts
├── tests/components/
│   ├── logo/        stories, props, a11y, css, shadow-dom, show-code, performance, hosts
│   ├── switch/      stories, props, a11y, css, shadow-dom, show-code, performance
│   ├── navbar/      stories, props, slots, interactions, a11y
│   └── app-menu/    stories, props, a11y
├── specs/
│   ├── README.md
│   └── logo.md, switch.md, navbar.md, app-menu.md
├── scripts/
│   ├── resolve-scope.ts
│   ├── build-plan.ts
│   ├── apply-plan.ts
│   ├── coverage-audit.ts
│   ├── run-scoped.ts
│   ├── agent-qa.ts
│   ├── report-ci.mjs
│   ├── list-failed-tests.mjs
│   ├── list-failed-tests.test.mjs
│   └── lib/
│       ├── component-graph.ts
│       ├── git-context.ts
│       ├── master-sheet.ts
│       ├── plan.ts
│       ├── spec-index.ts
│       ├── remove-tests.ts
│       ├── paths.ts
│       ├── playwright-cli.ts
│       └── control-plane.test.ts
└── .agent/          generated at run time, gitignored
```

Files outside the package that this design depends on:

| Path | Role |
| --- | --- |
| Root `package.json` | `test:playwright`, `test:playwright:scoped`, `test:playwright:browsers`, `agent:scope`, `agent:plan`, `agent:audit`, `agent:apply`, `agent:qa`, `report:html`, `storybook:start`, `build:ci`, `build:graph` |
| `docs/component-graph/component-graph.json` | Parents of each component (`reverseImpact`) and edges `composes`, `slot`, `hosts` |
| `.github/workflows/playwright.yml` | Runs the suite |
| `.github/workflows/playwright-heal.yml` | Heal after a pull-request Chromium failure |
| `.github/workflows/qa-playwright-cursor.yml` | `ready for QA` |
| `.github/workflows/qa-approval.yml` | `qa-review` approval |
| `.github/prompts/playwright-heal.md` | Instructions for the heal agent |
| `.github/prompts/qa-playwright-sync.md` | Instructions for the test-sync agent |
| `.github/CODEOWNERS` | Covers `/playwright_automation/` |
| `merge-gate.yml`, `a11y-check.yml`, `spellcheck.yml` | Checks that must be green before `ready for QA` |

### What each file does

| File | Responsibility |
| --- | --- |
| `playwright.config.ts` | Projects, workers, retries, reporters, viewport 1280×720, and the Storybook web server |
| `global-setup.ts` | Before the first test, fetches Storybook `index.json` and fails if any story id in the page objects is missing |
| `package.json` | Package scripts: Chromium, scoped run, performance, typecheck, planner unit tests, scope, plan, audit, apply, QA |
| `fixtures/test.ts` | The `test` and `expect` every spec imports. Adds `logoPage`, `switchPage`, `navbarPage`, and `appMenuPage`, the `tc(id)` annotation, a guard that fails the test on an unexpected page error or console error, and a stand-in for images loaded from outside Storybook (remote CDN avatars and similar) |
| `fixtures/storybook.ts` | Builds the iframe URL, waits until the story and every nested Stencil component are ready, writes a DOM property, sends one value through the Storybook Controls channel, and resets the mouse and viewport |
| `fixtures/a11y.ts` | Runs axe for WCAG 2.0, 2.1, and 2.2 A and AA, attaches `axe.json`, and checks the theme actually applied |
| `fixtures/themes.ts` | The six theme ids: modern and classic, light and dark, plus connect light and dark |
| `fixtures/showCodeFixture.ts` | Opens the docs page, clicks Show code, and compares the docs snippet with the canvas |
| `pages/base.page.ts` | Host locator, shadow host, slot lookup, `gotoStory`, `setProp`, and `setPropViaControls`. Subclasses add locators and typed setters |
| `pages/logo.page.ts` | Logo story ids and logo locators |
| `pages/switch.page.ts` | Switch story ids, the input inside the toggle, and checked / disabled / size setters |
| `pages/navbar.page.ts` | Navbar story ids, each toolbar button by accessible name, the main-menu, notifications, and apps slots, the user card, search, and the condensed menu |
| `pages/app-menu.page.ts` | App menu story ids, app rows, layout setters, and docs story id |
| `assertions/css-token.ts` | Reads a CSS variable from the stylesheet that declares it, and compares computed color and radius to that token |
| `assertions/events.ts` | Arms a listener on the host, runs the action, and returns the event or fails on timeout |
| `assertions/performance.ts` | Times story open in the test process, and times a property update inside the page |
| `assertions/svg-geometry.ts` | Expected Logo viewBoxes |
| `tests/components/<name>/*.spec.ts` | The scenarios. One file per concern, listed in the tree above |
| `specs/<slug>.md` | The plan for that component: keep, add, remove, or manual, plus conflicts |
| `scripts/resolve-scope.ts` | Diff to component tags to folders. Writes `.agent/scope.json` |
| `scripts/build-plan.ts` | Writes `specs/<slug>.md` from the sheet, from tests on disk, or from starter rows |
| `scripts/apply-plan.ts` | Local only. Deletes `remove` rows and writes `test.fixme` stubs for `add` rows. CI does not run it |
| `scripts/coverage-audit.ts` | Plan rows versus tests. A skipped stub does not count as implemented |
| `scripts/run-scoped.ts` | Runs Playwright for the folders in `scope.json`, or the full suite when scope says so |
| `scripts/agent-qa.ts` | Local: scope, then plan, then the scoped run |
| `scripts/report-ci.mjs` | Builds the pull-request comment from JUnit, scope, and sync notes |
| `scripts/list-failed-tests.mjs` | Reads the Chromium JUnit report and lists the functional failures heal may update |
| `scripts/lib/component-graph.ts` | Loads the graph, parents, compose children, and the split between blocking and warning missing tests |
| `scripts/lib/git-context.ts` | Pull-request diff, shared-file list, ignored generated files, linked issue |
| `scripts/lib/master-sheet.ts` | Reads the optional CSV |
| `scripts/lib/plan.ts` | Turns sheet rows and tests on disk into keep / add / remove / manual, and records conflicts |
| `scripts/lib/spec-index.ts` | Asks Playwright for the test list and reads each `tc` id |
| `scripts/lib/remove-tests.ts` | Deletes a test by id using the TypeScript parser, matching the title or the options, not the body |
| `scripts/lib/control-plane.test.ts` | Unit tests for scope, plan, and the missing-test split. No browser |

`.agent/` holds `scope.json`, the sheet copy, heal notes, and QA notes. It is gitignored.

## 10. How a run moves

### One test

1. The spec opens `/iframe.html?id=<storyId>`, with optional args and a theme.
2. `waitForStoryReady` waits for Storybook, the custom element, `componentOnReady()` on the host and nested components, images, and fonts.
3. A property is set with `setProp` (a DOM write). `setPropViaControls` is used only when that story's render function passes `args` into the component.
4. The spec clicks, types, or presses a key, then asserts with a web-first matcher or `expectHostEvent`.
5. On failure, Playwright keeps a trace, a screenshot, and a video.

Specs import `test` and `expect` from `fixtures/test.js`. The scenario id is metadata, `tc('switch-props-1')`, not part of the title. Titles read `should <do something> when <condition>`. Every test opens its own story, so the suite runs in parallel. There is no tag filter: every test in the selected project runs.

Playwright pierces open shadow roots. Slotted content is found with `slot(name)`, because light-DOM hosts such as the navbar move those nodes. Closed shadow roots are out of reach.

### On a laptop

| Command | What happens |
| --- | --- |
| `npm run test:playwright` | Chromium, all functional tests. Starts Storybook on port 6006 unless one is already running |
| `npm run test:playwright:scoped` | Only the components in the current diff |
| `npm --prefix playwright_automation run test:perf` | The five performance tests, one worker |
| `npm --prefix playwright_automation run typecheck` | Types only |
| `npm --prefix playwright_automation run test:unit` | Planner tests only. No browser |
| `npm run agent:scope` then `agent:plan` | Writes `.agent/scope.json` and `specs/<slug>.md` |

Local Storybook is the dev server. CI serves the static `storybook-static` build with `http-server`. `STORYBOOK_URL` points at an already-running Storybook and skips the web server.

### In GitHub Actions

**`playwright.yml`**

| Trigger | What runs |
| --- | --- |
| Pull request to `main` | Install, typecheck, `build:ci`, then `build:graph` (setup only, not a status check), `npx storybook build`, Chromium only, 4 workers. Changed components run their full folder. `reverseImpact` runtime parents run `hosts`, `stories`, and `a11y` only. A new `modus-wc-*` folder with no tests fails. An existing component with no suite warns |
| After that Chromium run | `chromium-perf`, one worker, `continue-on-error`. A hang check, not a merge blocker |
| Manual run | Full Chromium suite, no scope filter |

Reports are kept for 7 days: `playwright-report-<browser>` and `playwright-report-chromium-perf`.

**Scope rules used by that job**

- A path under `src/components/modus-wc-<name>/` selects that component.
- Every runtime parent in `reverseImpact` (`composes`, `slot`, `hosts`) is added for UI-only checks: `hosts.spec.ts`, `stories.spec.ts`, and `a11y.spec.ts`. A Logo change runs those files for Navbar and App menu, plus the full Logo folder (including `tests/components/logo/hosts.spec.ts`). Behavioral parent files (`props`, `slots`, `interactions`, `css`, `shadow-dom`, `show-code`, `performance`) are not run. A parent that the same pull request also edits keeps its full folder. A Navbar change does not run Logo, because Logo is inside Navbar. Set `PLAYWRIGHT_PARENT_CAP` only to limit the parent list. Storybook-only edges do not add parents.
- Compose, slot, and hosts children are recorded and not run.
- The full suite runs when the diff touches shared rendering or shared test code: `src/styles/`, `src/providers/`, `src/icons/`, the component-wide modules, Storybook or Stencil config, fixtures, assertions, or `pages/base.page.ts`. It also runs when no component file changed, or when a changed file is tied to no component.
- `src/components.d.ts` and `src/svg-assets/generated/` are ignored, so a build does not expand the run.
- A component with no `tests/components/<name>/` folder is left out of the pull-request run, and the check warns. `ready for QA` plans that component and every runtime parent, writes the missing suites, and verify fails until each of those folders exists. App menu is a `reverseImpact` parent of Logo; a Logo pull request runs App menu `hosts`, `stories`, and `a11y` when that folder exists.

**`playwright-heal.yml`** starts from `main` only after Chromium fails on a same-repo pull request that carries the `playwright-heal` label. `build:ci` then `build:graph` run as non-gating setup before scope resolution. See section 12.

**`qa-playwright-cursor.yml`** starts from `main` when an allowlisted user comments `ready for QA`. See section 12.

A change to either comment workflow does nothing until that file is on the default branch.

### Runner settings

| Setting | Value |
| --- | --- |
| Projects | `chromium` skips `performance.spec.ts`. `chromium-perf` runs only that file |
| Workers | 4 in CI for the functional suite. One for performance. Locally, half the CPU cores |
| Retries | One in CI, none locally |
| Reports | Console list, HTML under `reports/`, JUnit at `reports/results.xml` |
| Artifacts | Trace, screenshot, and video on failure |
| Budgets | 8000 ms to open a story, 1000 ms to paint an update. Both live in `chromium-perf` |

## 11. What the tests cover

Accessibility and CSS specs loop the six themes at run time, so one file produces several tests. Counts below are the spike components.

| Component | Stories | Properties | Slots | Interactions | Accessibility | CSS | Shadow DOM | Show code | Performance | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Logo | 4 | 9 | | | 13 | 6 | 2 | 1 | 3 | 41 |
| Switch | 3 | 7 | | | 16 | 7 | 3 | 1 | 2 | 39 |
| Navbar | 1 | 12 | 6 | 9 | 6 | | | | | 34 |
| App menu | 3 | 2 | | | 1 | | | | | 6 |

The Logo total includes three host checks in `logo/hosts.spec.ts` and its performance tests. Switch totals include performance tests. App menu accessibility is one axe test on the default list render, not a six-theme loop.

| Area | What is checked |
| --- | --- |
| Rendering | Logo and Switch render on the canvas, inside a shadow parent, and on the autodocs page. Navbar renders the embedded logo, the main-menu slot, and the profile avatar |
| Properties | Logo: name, emblem, alt text, viewBoxes, and the emblem through Controls. Switch: size `lg`, label, checked, unchecked, indeterminate, disabled, value through Controls. Navbar: logo name, condensed mode, and each visibility flag, with condensed through Controls |
| Slots and events | Navbar menus open and close and emit `mainMenuOpenChange`, `notifications`, and `apps`. An outside click closes the user menu and the main menu and emits `false`. App menu emits `itemClick` and `layoutChange`. Switch emits `inputChange` with the new checked value, including Space, and does not emit when disabled. Focus and blur follow Tab |
| Accessibility | Axe on all six themes for Logo, Switch (enabled and disabled), and Navbar. ARIA snapshots for Logo (`img`) and Switch (`switch`). Focus outline on Switch |
| Theme and shadow | Logo fill tokens. Switch radius token read from the stylesheet that declares it. Theme attribute crosses into the shadow wrapper for Logo and Switch |
| Docs | Show code contains the component tag for Logo and Switch, and matches the canvas |
| Performance | Logo: ready, name change, emblem change. Switch: ready, value change |

Navbar and App menu have no CSS, shadow-DOM, show-code, or performance specs. A new suite is a folder, a page object, a fixture in `fixtures/test.ts`, and the story ids registered in `global-setup.ts`.

### Logo inside Navbar and App menu

The graph records Logo as composed into Navbar and into App menu (`reverseImpact` of Logo is `modus-wc-navbar` and `modus-wc-app-menu`). A Logo change runs the full Logo suite and UI-only checks on Navbar and App menu (`hosts`, `stories`, `a11y`) when those files exist. `tests/components/logo/hosts.spec.ts` opens both hosts from the Logo folder and checks that each logo paints. A Navbar or App menu change does not run the Logo suite. Storybook-only edges and framework wrapper packages stay out of scope.

### Plan rows

| Action | Meaning |
| --- | --- |
| `keep` | The sheet wants the test and it already exists |
| `add` | The sheet wants a test that is missing, or the test is only a skipped stub |
| `remove` | The row is obsolete, or the test id is no longer on the sheet |
| `manual` | Not automated, or the row is in conflict |

A conflict is a row with no id, the same id used with two different meanings, a manual row that already has a test, or more than half of the tests on disk carrying ids the sheet does not list. Those rows are left alone. The spec is marked `NEED CLARIFICATION`.

With no master sheet, the plan follows the tests already on disk. A component with no tests gets three starter rows: stories, properties, and accessibility.

### Adding suites

**Existing folder:** `agent:scope` → `agent:plan` → edit `tests/components/<slug>/` (use `pages/<slug>.page.ts`, `tc('id')` from the sheet) → `agent:audit` → `npm run test:playwright -- tests/components/<slug>`.

**New folder:** add `tests/components/<slug>/`, `pages/<slug>.page.ts`, a fixture in `fixtures/test.ts`, and that page’s `*_STORY_IDS` in `global-setup.ts`. Copy Switch for simple controls; Navbar for slots/menus. With no sheet, `agent:plan` seeds stories, props, and accessibility.

**At scale:** batch 3–5 tags per PR; `ready for QA` after gates green (section 12). Full-library waves and tiers are in [ROLLOUT-PLAN.md](ROLLOUT-PLAN.md).

### Recorded product defects

These use `expectKnownDefect` so the suite stays green and turns red when the component is fixed. Remove the registry entry when the issue closes.

| Defect | File |
| --- | --- |
| App menu list layout fails axe (nested menu roles) | `app-menu/a11y.spec.ts` |
| Sorted table header has `aria-sort` on `role="button"` | `table/a11y.spec.ts` |

### Outside this package

Right-to-left layout, reduced motion, and React, Angular, and Vue smoke tests. Enum and select values in the story URL are ignored by the stories; string and boolean URL args still arrive. Prop tests write the DOM property. The Navbar avatar is answered with a local image so the test does not download it.

## 12. How Cursor is used

Cursor runs only in GitHub Actions, only as the Cursor CLI, only on the model Composer 2.5. The secret is `CURSOR_API_KEY` from the QA account. Nothing on a laptop calls this. The merge comment does not call it.

The command in both workflows is:

```text
agent -p --force --trust --sandbox disabled --model composer-2.5
```

The prompt is read from the default branch, not from the pull-request branch. The agent must save files. A note that names a file is not an edit until that file is on disk. The agent does not run Playwright, commit, push, or comment. The workflow does those steps after the agent exits.

Each sync/heal job installs CLI permissions before `agent`:

- **Deny:** `Shell(*)`, `WebFetch(*)`, writes outside `playwright_automation/{tests,pages,specs,assertions,fixtures}`.
- **Agent env:** `unset GH_TOKEN GITHUB_TOKEN` (gate/decide steps still use `gh` with `github.token` or `BOT_PAT` on publish).
- **Pre-agent:** `agent:scope`, `agent:plan`, `agent:scaffold-missing` (sync only) run as workflow steps, not via agent shell.
- **Org:** use a spend-capped `CURSOR_API_KEY` in Actions secrets.

### Heal — after Chromium fails

Workflow: `playwright-heal.yml`. Prompt: `.github/prompts/playwright-heal.md`.

| Step | What happens |
| --- | --- |
| Decide | Requires open same-repo PR and **`playwright-heal`** label. Reads Chromium JUnit. Heals once per eligible failure. Stops on missing report, missing label, fork, performance-only failure, or commit titled `test: heal Playwright failures` |
| Heal | Cursor may edit test folders only. It updates a test when this pull request made the old assertion wrong (a renamed label, a renamed story, an intentional behavior change). A test that still describes the correct behavior is left as it is |
| Verify | Applies that patch with no secrets, typechecks, and reruns the changed spec files |
| Publish | Opens a review pull request on `playwright-heal/<pull-request>-<commit>`. It does not push onto the feature branch. `@trimble-oss/modus-wc-qa` reviews it |

The agent must not add `test.skip`, `test.fixme`, or `test.fail`. If it names a file and does not save it, publish fails. If it changes nothing because the failure is a product bug, the heal status is a failure and Chromium stays red.

Proven once: Navbar label "Main menu" changed to "Open menu" on spike pull request #16. Heal pull request #19 updated the test. Chromium went green.

### Ready for QA — create or update tests

Workflow: `qa-playwright-cursor.yml`. Prompt: `.github/prompts/qa-playwright-sync.md`.

It starts only when all of these are true:

- The comment is exactly the QA request, from a login in `QA_REQUEST_LOGINS` (or `QA_GITHUB_LOGINS`).
- `qa-approval` has succeeded on that commit. That is the `qa-review` environment. `@trimble-oss/modus-wc-qa` approves.
- Every review thread is resolved.
- `merge-gate`, `spellcheck`, `a11y-check`, and `chromium` are green.

A red framework build or Storybook preview does not block it. A comment that also says testing is finished does not start it.

| Job | Token | What it does |
| --- | --- | --- |
| `sync` | Read-only, plus `CURSOR_API_KEY` | Runs scope and plan, then Cursor. Cursor may write under `playwright_automation/tests`, `pages`, `specs`, `assertions`, and `fixtures`. Any other edit is rejected. A new skip or fixme is recorded. The patch is uploaded. Cursor does not push |
| `verify` | Read-only, no secrets | Checks out the pull request, applies the patch, typechecks, resolves scope in strict mode, and runs the scoped Chromium suite. A changed component that still has no test folder fails this job |
| `publish` | Write, `BOT_PAT` if set | Checks the paths again, commits onto the pull request, comments, and sets the `qa-playwright` status. It does not install or run the tests |

`publish` accepts only paths under those five folders, with no `..`, and no symlink or submodule. The push token is present only on the push step.

Verify checks that the run is green. It does not judge whether a new test asserts the behavior the plan asked for. A person reads that diff before merge. Switch and Logo are the suites that were created from an empty folder.

The commit `publish` pushes is a new commit, so `qa-approval` is requested again.

### What Cursor is not allowed to do

| Rule | Heal | Ready for QA |
| --- | --- | --- |
| Edit component source under `src/` | No | No |
| Edit workflows | No | No |
| Push or merge | No | No. The workflow pushes after verify |
| Hide a failure with skip, fixme, or expected-fail | No | No |
| Run a second time on a heal commit | No | — |
| Spend tokens on the merge comment | No | No |

## 13. Dependencies

| Dependency | Why it is required |
| --- | --- |
| `@playwright/test` 1.51 or newer (package declares `^1.51.0`) | The runner |
| `@axe-core/playwright` (`^4.10.2`) | Accessibility checks inside the specs |
| `tsx` and `typescript` | Run the control-plane scripts and `typecheck` |
| Node 24 | Development and CI use the version pinned in the root `package.json` |
| Storybook 8.6 at the repo root | Every test opens an iframe story. Local runs use the dev server. CI uses the static build |
| `npm run build:ci` | Stencil build before Storybook can render |
| `gh` and `GH_TOKEN` | Workflow gate, decide, scope/plan, and publish—not available to the Cursor agent step |
| `docs/component-graph/component-graph.json` | Which parents to run. Generated in the job by `npm run build:ci` (producing `src/custom-elements.json`) then `npm run build:graph` and gitignored. Automations read the in-run file; there is no `component-graph` branch or graph status check |
| `CURSOR_API_KEY` | Heal and `ready for QA` |
| `QA_REQUEST_LOGINS` | Who may comment `ready for QA` |
| `BOT_PAT` | Optional. Push token for healed tests and for QA sync. Without it the default token is used, and that push does not start other workflows |
| `MASTER_SHEET_CSV` | Optional. QA master sheet. Gitignored. Without it the plan uses tests on disk or the three starter rows |
| `qa-review` environment | Approval from `@trimble-oss/modus-wc-qa` before test generation |

QA and heal jobs that check out a pull request head use the base branch's Node pin, including for branches created before a Node upgrade.

Jest, the root accessibility workflow, and the framework integration builds stay where they are. This package does not replace them. On the spike, the Angular, React, and Vue jobs inside merge-gate are skipped because they need Trimble package tokens.

## 14. Environment variables

| Variable | Effect |
| --- | --- |
| `STORYBOOK_URL` | Use this Storybook and do not start a server |
| `PLAYWRIGHT_SKIP_WEBSERVER` | `1` disables the web server |
| `CI` | Four workers, one retry, static Storybook |
| `PLAYWRIGHT_SCOPE_PARENTS` | `1` adds every runtime parent from `reverseImpact` for UI-only checks (`hosts`, `stories`, `a11y`). A parent also edited in the diff keeps its full suite. Pull requests and QA set this |
| `PLAYWRIGHT_PARENT_CAP` | Optional maximum for that list. Unset means every component that uses the change |
| `PLAYWRIGHT_REQUIRE_TESTS` | `1` fails scope when a changed component has no tests. QA verify sets this |
| `PLAYWRIGHT_FAIL_NEW_COMPONENT_TESTS` | `1` on pull-request Chromium. Fails when a new `modus-wc-*` folder has no tests. Existing components without suites still warn |
| `PR_NUMBER` | Use `gh pr diff` for the file list |
| `BASE_SHA` | Diff base when there is no pull-request number. Default `origin/main` |
| `MASTER_SHEET_CSV` | Path to the sheet |
| `PLAYWRIGHT_STORY_BUDGET_MS` | Story-open budget. Default 8000 |
| `PLAYWRIGHT_UPDATE_BUDGET_MS` | Update budget. Default 1000 |
| `PLAYWRIGHT_REPORT_DIR` / `PLAYWRIGHT_OUTPUT_DIR` | Report and artifact folders. The performance step uses its own |

---

# Part B — Trial order, cost, and commands

Read this after sections 1–8. Counts for the current suites are in section 11. The November log is `SPIKE-REPORT-1449.md`.

## 15. What was tried

| Step | What happened | What we kept |
| --- | --- | --- |
| Comparison | Jest, the default-state accessibility check, the QA sheet, Storybook `play`, and Playwright | Jest and `a11y-check.yml`. Storybook `play` was dropped so public docs stay free of test code |
| Switch | No Playwright files. The suite was written and run on the Storybook iframe | A suite can start from an empty folder. Playwright against Storybook is the browser check |
| Logo, issue #1449 | No Playwright files. The same method, recorded in `SPIKE-REPORT-1449.md` | The same method on a second component |
| Static build | Switch and Logo were run again on the dev server and on a static Storybook build. A Navbar axe flake from a remote avatar was fixed with a local image | Chromium on a static build is the CI path |
| Navbar heal | Pull request #16 renamed "Main menu" to "Open menu". Chromium failed. Heal pull request #19 updated the test. Chromium passed. The feature branch was not edited | Heal is a reviewed side pull request. It tries once and cannot hide a failure |
| App menu | App menu gained its own suite. An always-on generator was never run on a real pull request | The generator is removed. Cursor CLI runs only in GitHub Actions, on Composer 2.5 |
| Still open | One `ready for QA` comment run still needs to be read | A missing suite stays a warning. See section 5 |

Public `*.stories.ts` files stay documentation. Tests live in this package and open the iframe URL (`/iframe.html?id=...`).

## 16. Cost, metrics, and agent spend

| Option | Cost | Covers | Does not cover |
| --- | --- | --- | --- |
| Jest `newSpecPage` (already in `merge-gate.yml`) | CI minutes already paid | Markup and prop render | Click, keyboard, real events |
| Vitest browser mode (Switch prototype) | Local/CI minutes | Chromium render, Space, axe, theme tokens on `dist/` | Storybook Controls, Show code, heal |
| `a11y-check.yml` | CI minutes already paid | Axe on the default render | Open, focused, or expanded states |
| This package (Playwright) | $0 license; Actions minutes | Browser behavior, keyboard, events, axe on a real state, token color, SVG geometry | RTL, reduced motion, framework wrappers |
| Cursor CLI (Composer 2.5) | Spend-capped `CURSOR_API_KEY`; tokens on label + comment gates | `ready for QA` sync and labeled heal | Laptop runs; WebFetch denied in CLI config |

**Metrics collector:** `npm --prefix playwright_automation run metrics:collect` appends one JSON line to `playwright_automation/.agent/metrics.jsonl` (gitignored). It records pass rate, flakes, duration (time to green), heal outcome, reviewer rewrite share, and tokens when env vars are set.

| Metric | Source | Keep agent sync / heal when |
| --- | --- | --- |
| Pass & flake rates | JUnit `reports/results.xml` | Pass rate ≥95% over 14 days; flakes &lt;1% |
| Time to green | `METRICS_DURATION_MS` / CI step | PR Chromium ≤15 min p95 |
| Heal PR outcomes | `HEAL_OUTCOME` env | ≥50% merged; edits &lt;20% lines |
| Reviewer rewrite share | `QA_LINES_*` on publish | &lt;40% rewritten |
| Tokens per run | `CURSOR_TOKENS_USED` | Under org spend cap |

Empirical Switch comparison: [SWITCH-RUNNER-COMPARISON.md](SWITCH-RUNNER-COMPARISON.md). On 8 Dec 2026, ten Playwright Switch runs (37 cases) were 100% pass / 0% flake. The first run took 14.5 s and repeat runs averaged 13.8 s (0.37 s per test). Six Vitest browser cases plus one Storybook smoke test were also 100% / 0%. The first run took 8.3 s and repeat runs averaged 7.3 s (1.04 s per test). Simulated heal rewrite share was 0% on both sides. Cursor tokens were not metered. Vitest Browser Mode still drives Chromium through Playwright, so pairing it with a Storybook smoke check means two browser harnesses, a custom Stencil and theme CSS loader, and synthetic HTML instead of composed Storybook stories (Controls, Show code, and host compositions such as Logo inside Navbar and App menu). Keep one Playwright harness for CI and heal. `npm run test:switch-comparison` writes a single-run JSON snapshot and does not replace that 10-run scorecard.

`@trimble-oss/modus-wc-qa` approves `qa-review` before `ready for QA`.

## 17. Day to day

From the repo root, with the Node version pinned in the root `package.json`:

```powershell
npm run test:playwright
```

`npm --prefix playwright_automation run test:unit` runs the planner checks. Those do not start Storybook.

`npm run test:playwright` runs every functional test on Chromium in parallel. The five performance tests are a separate project: `npm --prefix playwright_automation run test:perf`. Playwright starts `npm run storybook:start` unless something already answers on port 6006, and reuses it when it does. `npm run test:playwright:browsers` runs Chromium, Firefox, and WebKit, and does not run the performance project.

Check types without running anything:

```powershell
npm --prefix playwright_automation run typecheck
```

Storybook already running on port 6006:

```powershell
$env:PLAYWRIGHT_SKIP_WEBSERVER = '1'
npm run test:playwright -- tests/components/switch
```

Storybook on another port. `STORYBOOK_URL` also skips the web server:

```powershell
$env:STORYBOOK_URL = 'http://127.0.0.1:6007'
npm run test:playwright
```

Jest (`npm test`) and `a11y-check.yml` stay as they are. The run flow for a pull request is in section 10.

## 18. Architecture review outcomes (10 items)

Short answers for the Google Doc threads. Detail is in the sections listed.

| # | Topic | Spike answer | See |
| --- | --- | --- | --- |
| 1 | Agent permissions | Path-only writes; `Shell(*)` / `WebFetch` denied; no `GH_TOKEN` on agent; capped API key (org secret) | §7, §12 |
| 2 | Heal trigger | **`playwright-heal`** label + same-repo only | §3, §12 |
| 3 | New components | Fail new `modus-wc-*` without tests; warn on changed existing; CEM scaffold | §1, §3, §11 |
| 4 | Dynamic graph | `build:ci` → `build:graph` in job; JSON gitignored; no graph branch | §13 |
| 5 | Runner choice | Keep Playwright; Switch benchmark in companion doc | §16, [SWITCH-RUNNER-COMPARISON.md](SWITCH-RUNNER-COMPARISON.md) |
| 6 | Known defects | Registry + AST guard; **open:** real issues instead of `#0` | §6 |
| 7 | Governance | `qa-review` team + CODEOWNERS on QA paths | §7 |
| 8 | Metrics | `metrics.jsonl` + artifact; gates in decision record | §16, [DECISION-RECORD.md](DECISION-RECORD.md) §3 |
| 9 | Documentation | **Long doc links here** + decision record | Top of file |
| 10 | Sequencing | Hardening and graph before runner migration | Row 5 |

**Test target boundaries.** `reverseImpact` lists runtime parents (`composes`, `slot`, `hosts`). Directly changed components run their full suite. Those parents run UI-only checks (`hosts`, `stories`, `a11y`) unless the same diff also edits the parent. Storybook-only edges do not expand CI scope. Framework integration packages are out of scope for this suite.
