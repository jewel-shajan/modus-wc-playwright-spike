# Playwright component tests

**Verdict: Go with limits.**

Local Playwright against Storybook is the V1 path for component UI tests. Switch, Logo, Navbar, and Table are green on Chromium. PRs can **scope** runs and **plan** create/update/delete via graph + issue + master sheet, with QA `READY` before mechanical apply.

The suite size is reported by `npx playwright test --list` (Switch alone lists **37** Chromium tests as of the runner comparison). Five performance tests run in the `chromium-perf` project. Known product defects use `annotateKnownDefect` / `expectKnownDefect` in `fixtures/known-defect.ts` (see `ARCHITECTURE.md` section 6).

## Review packet

Part B (trial, cost, metrics, commands): [ARCHITECTURE.md](ARCHITECTURE.md) sections 15–18. Decisions: [DECISION-RECORD.md](DECISION-RECORD.md). Add tests: section 11; rollout: [ROLLOUT-PLAN.md](ROLLOUT-PLAN.md).

## Limits (why this is not a full Go)

- Creating, updating, and deleting cases happens in GitHub Actions when an allowlisted user comments `ready for QA` after QA Approval has succeeded, every review thread is resolved, and Merge Gate, spelling, accessibility, and Chromium are green. Cursor CLI uses the QA account and Composer 2.5. The workflow runs the graph-scoped suite. The push of those cases is a new commit, so `qa-review` asks for approval again. See [`.github/workflows/qa-playwright-cursor.yml`](../.github/workflows/qa-playwright-cursor.yml).
- Chromium is the pull-request check. Firefox and WebKit run on the nightly schedule and on a manual workflow run. Turn the check into a required status in branch protection after it is green on `main`.
- `a11y-check.yml` stays until every component has a real-state axe test here. Axe failures are not skipped.
- One automatic retry in CI, zero locally. Tests run in parallel (4 workers in CI). Timing tests are in the `chromium-perf` project, which runs on one worker and never blocks a merge.
- Repo path must not contain spaces. Stencil's watch step failed under a spaced path during the Logo spike.

## PR-driven flow (graph + issue + master sheet)

```
git diff / PR files
        ↓
  agent:scope  ← component-graph.json (changed tag, reverseImpact, compose children)
        ↓
  agent:plan   ← PR body/comments, linked issue, optional master-sheet CSV
        ↓
specs/<slug>.md  (DRAFT → QA → READY)
        ↓
  Cursor skill implements `add` rows; agent:apply --write for `remove` stubs
        ↓
  agent:audit / test:playwright:scoped
```

| Command | What it does |
| --- | --- |
| `npm run agent:scope` | Writes `.agent/scope.json`; lists runnable slugs; **fails PR CI** when a newly added component has no test folder |
| `npm run agent:scaffold-missing` | Creates page/spec skeletons from `src/custom-elements.json` for tags in `newComponentWithoutTests` |
| `npm run agent:plan` | Writes `specs/<slug>.md` per changed component. Existing tests become `keep` rows when the master sheet is absent |
| `npm run agent:audit -- modus-wc-switch` | Plan vs existing tests. A test matches a plan row by its `tc` annotation or its exact title. A skipped stub does not count as implemented |
| `npm run agent:apply -- --write modus-wc-switch` | Deletes `remove` ids (matched in the test title or options, never the body, using the TypeScript parser); adds `test.fixme` stubs for `add` |
| `npm run agent:qa` | scope → plan → scoped run (local CI-equivalent) |
| `npm run test:playwright:scoped` | Playwright only for slugs in scope |

Export the master sheet to `playwright_automation/.agent/master-sheet.csv` or set `MASTER_SHEET_CSV`. The Google MCP steps are in the QA Master Sheet section below.

Set `PLAYWRIGHT_SCOPE_PARENTS=1` to include every component that uses a changed one, from `reverseImpact` in the component graph. Pull-request CI and the QA workflow both set it. There is no cap unless `PLAYWRIGHT_PARENT_CAP` is set. Compose children are listed on the scope and are not added to the run.

## Day to day

The same commands are in [ARCHITECTURE.md](ARCHITECTURE.md) section 17.

From the repo root, with the Node version pinned in the root `package.json`:

```powershell
npm run test:playwright
```

`npm --prefix playwright_automation run test:unit` runs the planner checks (removal, plan rows, issue links, sheet matching, missing-test split). Those do not start Storybook.

`npm run test:playwright` runs every functional test on Chromium in parallel. The five performance tests are a separate project: `npm --prefix playwright_automation run test:perf`. Playwright starts `npm run storybook:start` (Stencil watch plus Storybook) unless something already answers on port 6006, and reuses it when it does. First start can take several minutes. `npm run test:playwright:browsers` runs Chromium, Firefox, and WebKit, and does not run the performance project.

Before the run, `global-setup.ts` reads Storybook's `index.json` and fails with the list of missing story IDs if a page object points at a story that no longer exists. That error is clearer than a timeout in the first test.

Check types without running anything (CI runs this too):

```powershell
npm --prefix playwright_automation run typecheck
```

Storybook already running on 6006:

```powershell
$env:PLAYWRIGHT_SKIP_WEBSERVER = '1'
npm run test:playwright -- tests/components/switch
```

Storybook running on another port. Setting `STORYBOOK_URL` also skips the web server:

```powershell
$env:STORYBOOK_URL = 'http://127.0.0.1:6007'
npm run test:playwright
```

Chromium, Firefox, and WebKit:

```powershell
npm run test:playwright:browsers
```

Hosted Storybook (no local server):

```powershell
$env:STORYBOOK_URL = 'https://modus-web-components-v2.trimble.com'
npm run test:playwright -- tests/components/logo
```

HTML report: `npm run report:html`.

## CI

`.github/workflows/playwright.yml` checks out the branch, runs `npm ci`, type-checks this package, runs `npm run build:ci`, and builds Storybook (`npx storybook build`). With `CI` set, Playwright serves that `storybook-static` folder with a pinned `http-server`. A static build is faster per page and does not compile on demand like the dev server. Local runs still use the dev server. It does not deploy, and it does not write tests.

If that Chromium run fails on a same-repo pull request that has the `playwright-heal` label, `.github/workflows/playwright-heal.yml` starts. It updates a test only when the pull request made the old assertion wrong, reruns that test, and opens a review pull request for `@trimble-oss/modus-wc-qa`. It does not change the pull request branch. A test that still describes the correct behavior stays red, and the heal check is a failure. A commit that is already a heal is not healed again. The prompt is `.github/prompts/playwright-heal.md` on the default branch. This workflow, like `ready for QA`, runs from `main`.

Two comments, two jobs. `ready for QA` is the only one that spends Cursor tokens: an allowlisted user comments it after `qa-approval` has succeeded, every review thread is resolved, and `merge-gate`, `spellcheck`, `a11y-check`, and `chromium` are green. `Testing completed — ready to merge` is a reviewer note after heal is done or not needed and Chromium is already green. It does not start a workflow. Do not put both phrases in one comment.

`.github/workflows/qa-playwright-cursor.yml` is the run that writes and runs tests. It starts from that `ready for QA` comment. Cursor CLI (`CURSOR_API_KEY` from the QA account, `--model composer-2.5`) reads the component graph, the pull request, the linked issue, and the master sheet CSV, then creates, updates, or deletes cases for the changed components and for every component that uses them. The work is split across three jobs so the code the agent writes never runs next to a write token: `sync` runs the CLI, `verify` runs the graph-scoped Chromium suite (the changed components and every component that uses them) with a read-only token and no secrets, and `publish` pushes the verified test files and comments `## QA Playwright PASSED` or `## QA Playwright FAILED` with the suite, test name, assertion error, and a link to the HTML report. The Playwright comment is not an approval. [QA Approval](../.github/workflows/qa-approval.yml) is one check on the pull request. `@trimble-oss/modus-wc-qa` approves it after the `ready-for-qa` label is present, and a new commit asks for that approval again. Older waiting approvals are cancelled so only one is pending.

Set Actions variable `QA_REQUEST_LOGINS` (or `QA_GITHUB_LOGINS`) and secret `CURSOR_API_KEY`. Optional secret `MASTER_SHEET_CSV` is the sheet export. Secret `BOT_PAT` is the token `publish` uses to push; without it the push uses the default token, which does not start other workflows. The `qa-review` environment required reviewers are `@trimble-oss/modus-wc-qa`. The pull request also needs the `ready-for-qa` label. Pull-request Chromium sets `PLAYWRIGHT_FAIL_NEW_COMPONENT_TESTS` so a new `modus-wc-*` folder without tests fails, while an existing component without a suite warns. `npm run build:ci` then `npm run build:graph` prepare `reverseImpact` and do not gate the pull request. `npm --prefix playwright_automation run metrics:collect` writes gitignored `.agent/metrics.jsonl` and CI uploads that artifact. The prompt file on the default branch is what the CLI follows. `issue_comment` workflows run from the default branch, so this handoff starts after these workflow files are on `main`.

| Trigger | Browsers |
| --- | --- |
| Pull request to `main` | Chromium |
| Nightly 02:30 UTC, and **Run workflow** | Chromium, Firefox, WebKit |

Each browser is its own job. The Chromium job then runs `chromium-perf` as a non-blocking step. The HTML report and failure traces upload as `playwright-report-<browser>` (and `playwright-report-chromium-perf`) and are kept for 7 days. When a pull request changes a shared file (styles, providers, the base component modules, the Storybook or Stencil config, or the shared test code), scope falls back to the whole suite. A changed component with no tests shows a warning in the job summary. `merge-gate.yml`, `a11y-check.yml`, and the Storybook preview deploy stay as they are. Storybook preview is the deploy path; this workflow only tests.

Install browsers once: `npx --prefix playwright_automation playwright install chromium` (add `firefox webkit` for the matrix).

A new component copies `pages/<name>.page.ts` and the spec files under `tests/components/<name>/`: stories, props, a11y, css, shadow-dom, show-code, performance. Every test runs; there is no tag to add. Run Chromium. Fix the product or delete the case. Do not leave a red test in the suite.

`name` on Logo is a Storybook select. The iframe ignores enum and select URL args. Page-object `setX` methods write the DOM property. `setPropViaControls` runs only for a control the story wires from `args`. A story that hardcodes its markup is asserted from that story, not through Controls.

## Conventions

- Import `test` and `expect` from `fixtures/test.js`, not from `@playwright/test`. That file adds the page object fixtures (`switchPage`, `logoPage`, `navbarPage`, `tablePage`), an automatic guard that fails a test on any uncaught page error or console error, and a stand-in for images hosted outside Storybook. The navbar story loads its avatar from a remote host. Without the stand-in, layout depended on network speed and an axe `target-size` check failed about one run in six.
- The one console error the guard ignores is the dev server's 404 for `/public/output.css`. It is matched by URL, so a different broken resource still fails.
- Prefer role locators (`getByRole`) and web-first assertions (`toBeChecked`, `toHaveAccessibleName`, `toMatchAriaSnapshot`) over CSS selectors and `evaluate`. A CSS selector is fine when the class is the thing under test.
- Record a scenario id in test metadata, not the title: `{ annotation: { type: 'tc', description: 'LOGO-PROPS-8' } }`. `agent:plan` and `agent:audit` read it.
- Axe runs with the WCAG 2.0, 2.1, and 2.2 A and AA tags (`WCAG` in `fixtures/a11y.ts`) on all six themes (`MODUS_THEMES` in `fixtures/themes.ts`).
- A test that has to fail until a product fix lands registers in `fixtures/known-defect.ts` and uses `annotateKnownDefect` + `expectKnownDefect`. The suite stays green and turns red when the fix arrives. See `ARCHITECTURE.md` section 6.

## What the suite checks

Switch: default and shadow-host stories, docs page, label/`input-id` association, checked / unchecked / mixed, `inputChange` on click, `inputFocus` and `inputBlur`, Space, axe on enabled and disabled, focus outline, disabled opacity, `--rounded-badge` read from the host (not the document root) on six themes, shadow-host theme and keyboard toggle. Performance: default story ready within 8s, and a `value` change rendered within 1s.

Logo: default, custom size classes, shadow host, docs page, `name` / `emblem` / `alt`, Trimble emblem `0 0 32 32` versus wordmark `0 0 106 32`, Connect emblem `0 0 32 32` versus wordmark `0 0 67 30` (the check that failed when the emblem SVG was swapped), accent fill equals `--modus-wc-color-primary` on six themes (the check that failed when dark themes used the error color), axe, shadow theme. Performance: default story ready within 8s, and a `name` or `emblem` change rendered within 1s.

Navbar: the embedded logo, each button visibility flag, condensed mode, the `main-menu`, `notifications` and `apps` slots (opening, closing, and the events they emit), the user card with sign-out and My Trimble, search, the Help and AI buttons, and axe on six themes. Table: density, hover and `selectable`, sorting with `aria-sort`, row selection, pagination, sub-row expansion, and axe on six themes. Neither has CSS, shadow-DOM, show-code or performance specs yet.

Known issue: a sorted Table header (`<th role="button" aria-sort>`) fails axe with `aria-allowed-attr`. It is recorded as `table-sorted-header-axe` in the known-defect registry.

## Layout

```text
playwright_automation/
  playwright.config.ts
  global-setup.ts      fails fast when a story ID is not in Storybook's index
  assertions/          css tokens, host events, svg viewBox, performance budgets
  fixtures/            test.ts (page objects, guards), iframe URL, themes, axe, show-code
  pages/               one page object per component
  scripts/             scope, plan, audit, apply, scoped run, CI report
  tests/components/    stories, props, a11y, css, shadow-dom, show-code, performance
```

Shared navigation and event listeners stay in fixtures and assertions. `expectHostEvent` arms its listener before the action runs, then rejects with a clear message if the event does not arrive in time. Starting the action first drops the event.

Slotted nodes on light-DOM hosts (`shadow: false`) are not direct children of the custom element. Page objects use `BaseStorybookPage.slot(name)`, which looks for `[slot="name"]` anywhere under the host. A `>` combinator (`modus-wc-navbar > [slot="main-menu"]`) misses content that Stencil moves under an internal wrapper such as the navbar toolbar.

## QA Master Sheet (Google)

Manual cases live in the [QA Master Sheet](https://docs.google.com/spreadsheets/d/1MrnDnYSQWsIj45IMZK_1R0caCjHyu4PyO-P-3m06xjI/edit?gid=935899082). The QA workflow reads a CSV export from the `MASTER_SHEET_CSV` secret. Locally, put the same export at `playwright_automation/.agent/master-sheet.csv` before `npm run agent:plan`.

To pull rows from Cursor, add a Google Drive MCP server in Cursor settings and complete its OAuth sign-in. Then use **google-drive** → `sheets_read_range` on spreadsheet `1MrnDnYSQWsIj45IMZK_1R0caCjHyu4PyO-P-3m06xjI`.

## Out of this package

Jest merge gate, bare `a11y-check.yml`, public Storybook stories, and Angular / React / Vue wrapper smoke.
