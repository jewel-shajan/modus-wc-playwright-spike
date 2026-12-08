# Playwright rollout — all components

Component tags are resolved from `src/custom-elements.json` when `npm run build:ci` then `npm run build:graph` run. `docs/component-graph/component-graph.json` is generated and gitignored. **5** suites exist today (Logo, Switch, Navbar, App menu, Table). A new `modus-wc-*` folder needs tests on the same pull request (`PLAYWRIGHT_FAIL_NEW_COMPONENT_TESTS` and `npm run agent:scaffold-missing`).  
**How to add tests:** [ARCHITECTURE.md](ARCHITECTURE.md) section 11. **Commands:** [README.md](README.md).

## Done when

Every tag has `tests/components/<slug>/`, passes scoped Chromium, and `specs/<slug>.md` is `READY`. Chromium becomes a required check after one reviewed `ready for QA` run on Trimble `main`.

## Coverage tiers

| Tier | Files | Use |
| --- | --- | --- |
| **A** | stories, props, a11y + page, fixture, `global-setup` | Default (~8–15 tests) |
| **B** | + interactions | Menus, modals, events |
| **C** | + CSS, shadow, show-code, perf | Sheet-only; not for every tag |

Table: align to sheet (not greenfield).

## Before scaling

1. Merge spike + workflows to Trimble `main`.  
2. Master sheet → `playwright_automation/.agent/master-sheet.csv`.  
3. One measured `ready for QA` run.  
4. Batch **3–5 tags per PR**; default tier **A**.

## Order (tier A unless noted)

| Wave | Components |
| --- | --- |
| **0** | Harden Logo, Switch, Navbar, App menu, Table |
| **1 — primitives** | icon, input-label, button (B), input-feedback, checkbox (B), avatar, loader, typography |
| **2 — forms** | text-input, textarea, number-input, select, radio, slider, date, time-input, file-dropzone, autocomplete (B/C), rating |
| **3 — menus** | menu, menu-item, dropdown-menu, profile-menu, side-navigation, breadcrumbs, button-group, dock, toolbar |
| **4 — overlays** | modal, bottom-sheet, toast, tooltip (B), utility-panel, panel |
| **5 — data** | tabs, accordion, collapse, pagination, stepper, tree-item, tree-menu, content-tree (B/C) |
| **6 — leaves** | badge, chip, divider, link, skeleton, progress, handle, theme-switcher, card, alert, … |

**Prioritize high `reverseImpact`:** icon (28 parents), input-label (22), button (13), tooltip (12), checkbox (11).

## Each batch

Refresh sheet → `agent:scope` / `agent:plan` → gates green → `ready for QA` → review diff → merge. Cursor only in Actions (Composer 2.5).

## Calendar (rough)

| Approach | ~Time for 52 tags |
| --- | --- |
| Batched `ready for QA`, 4 tags / 2 weeks | **6–8 months** (incl. prerequisites) |
| 1 FTE, Tier A, serial | ~10 months |
| Switch depth on all | Avoid |

## Milestones

M1 spike on `main` + one `ready for QA` reviewed → M2 Wave 1 → M3 forms → M4 menus/overlays → M5 all tags Tier A → M6 required Chromium.