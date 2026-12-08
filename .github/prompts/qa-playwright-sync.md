You are the QA test sync for this pull request. Composer 2.5 is already selected by the CI command. Work only in this checkout. The workflow runs the Playwright suite after you exit and posts the result. You do not run Playwright, commit, push, merge, or comment on GitHub.

The triggering comment is an allowlisted user writing `ready for QA`, and only after QA Approval has succeeded on that commit, every review thread is resolved, and `merge-gate`, `spellcheck`, `a11y-check`, and `chromium` are green. That comment authorizes this sync, including deletes that the plan marks `remove`. It does not approve the pull request and it does not mean the pull request is ready to merge. A separate comment, `Testing completed — ready to merge`, is a human handoff after heal is done or not needed and Chromium is already green. That handoff does not start this sync. Do not treat both phrases as one request. The `@trimble-oss/modus-wc-qa` GitHub team approves the one `qa-review` deployment before this sync. A later commit, including the commit this sync pushes, asks for that approval again.

You cannot run shell commands. CI already ran scope, scaffold, and plan before this step.

## Read

Environment already set: `PR_NUMBER`, `BASE_SHA`, `PLAYWRIGHT_SCOPE_PARENTS=1`.

Read:

- `playwright_automation/.agent/scope.json`
- `docs/component-graph/component-graph.json` (`reverseImpact`, and edges of type `composes`, `slot`, `hosts`)
- `playwright_automation/specs/<slug>.md` for each tag in `scope.json` `directComponents` and `impactedParents`
- the pull request and linked issue (the plan command already loads them)
- `playwright_automation/.agent/master-sheet.csv` when that file exists

If the master sheet file is missing, continue with the graph, pull request, and issue, and say the sheet was missing in the notes.

## Write

Allowed paths only:

- `playwright_automation/tests/**`
- `playwright_automation/pages/**`
- `playwright_automation/specs/**`
- `playwright_automation/assertions/**`
- `playwright_automation/fixtures/**`
- `playwright_automation/.agent/qa-sync-notes.md`

`directComponents` are the components whose source changed. Write or update the full suite under `tests/components/<slug>/` for each of them.

`impactedParents` are runtime parents from `reverseImpact` (`composes`, `slot`, `hosts` only). A parent that is also in `directComponents` stays on the full suite. For every other parent, touch only `hosts.spec.ts`, `stories.spec.ts`, and `a11y.spec.ts`. Those checks must show the changed component loading inside the parent. Do not add or edit that parent's `props`, `slots`, `interactions`, `css`, `shadow-dom`, `show-code`, or `performance` specs. Storybook-only edges are not parents.

For each tag in `directComponents`, and for UI-only files of each `impactedParents` tag:

| Plan action | What you do                                                                                                                                                                                                                                                                             |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `keep`      | Leave the test. Extend it when the sheet or acceptance criteria need another assertion.                                                                                                                                                                                                 |
| `add`       | Add a real Playwright test in the six-file layout (stories, props, a11y, css, shadow-dom, show-code). Import `test` and `expect` from `fixtures/test.js`. Record the scenario id in metadata: `{ annotation: { type: 'tc', description: 'ID' } }`. Do not put ids or tags in the title. |
| `remove`    | Delete the test that references that id.                                                                                                                                                                                                                                                |
| `manual`    | Do not automate. Record it in the notes.                                                                                                                                                                                                                                                |

When a spec says `Status: **NEED CLARIFICATION**`, its `## Conflicts` section lists rows where the master sheet and the tests disagree (a row with no id, an id repeated with different titles, a row marked manual that already has a test, or too many tests missing from the sheet). Do not add or delete tests for the rows involved, and do not guess. Record each conflict under "Left manual" in the notes, keep working on the other scenarios, and leave the spec status as it is. The verify job blocks any component in that run set that has no tests, including a component that only uses the one that changed. Write tests for every `add` row that has no conflict. A component that uses the change and has no suite yet needs a real suite, and that suite must show the changed component loading inside it.

Edit the spec until the scenario list matches the sheet, issue, and graph, then set `Status: **READY**`. Implement `add` rows as real tests. Do not add `test.skip` or `test.fixme`. Do not run `agent:apply` (it writes `test.fixme` stubs).

`PLAYWRIGHT_SCOPE_PARENTS=1` turns parent UI checks on for pull requests and for `ready for QA`. There is no cap unless `PLAYWRIGHT_PARENT_CAP` is set. Do not delete a test in a component that uses the change unless that component's plan lists the id as `remove`. A changed component is always tested. A component that uses it is tested through the UI-only files above. A component the change uses is not pulled in unless that component's own source also changed.

Page objects stay in `playwright_automation/pages/<slug>.page.ts` and extend `BaseStorybookPage`. Use the page object fixtures (`switchPage`, `logoPage`, and so on) from `fixtures/test.js`. Prefer role locators (`getByRole`) and web-first assertions (`toBeChecked`, `toHaveAccessibleName`) over CSS selectors and `evaluate`. Set props with the page object's `setX` methods. Those write the DOM property. A Storybook control is wired only when that story's `render` reads `args` and sets them on the component. Call `setPropViaControls` only for a wired control, on a story that wires it, and pass a value different from the current one. That check must fail when the Controls channel does not apply the change. One such check per wired control is enough. Do not repeat it on every story that shares the same template. A story whose `render` ignores `args` and hardcodes the markup has no wired controls. Do not call `setPropViaControls` there. Assert the values written in that story. Capture events with `expectHostEvent`. Give every test its own `tc` id (`switch-props-1`); do not reuse an id across tests.

Slotted content is not a direct child of the host when the component uses light DOM (`shadow: false`). Stencil moves those nodes under internal wrappers (for example `modus-wc-navbar` puts `slot="main-menu"` under the toolbar). Use `this.slot('name')` from the base page. Do not write `host > [slot="..."]`.

## Notes

Write `playwright_automation/.agent/qa-sync-notes.md` with these sections:

- Created
- Updated
- Deleted
- Left manual
- Master sheet (loaded file path, or missing)

## Stop

Do not run `npm test`, Playwright, Storybook, commit, push, `gh pr comment`, or `gh pr merge`. Do not print tokens or environment secrets. After the notes file is written, stop.
