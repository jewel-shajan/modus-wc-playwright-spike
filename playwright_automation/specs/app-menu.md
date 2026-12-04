# modus-wc-app-menu

Status: **READY**

## Graph scope
- Changed tag: modus-wc-app-menu
- reverseImpact parents: none
- compose/slot/hosts children: modus-wc-button, modus-wc-icon, modus-wc-logo, modus-wc-menu, modus-wc-menu-item, modus-wc-panel, modus-wc-tooltip, modus-wc-typography

## Scenarios
| id | action | automate | source | title |
| --- | --- | --- | --- | --- |
| APP-MENU-A11Y-1 | keep | yes | existing:a11y.spec.ts | should pass axe on the default list render (test.fail: nested menu roles) |
| APP-MENU-PROPS-1 | keep | yes | existing:props.spec.ts | should emit itemClick when a list row is pressed |
| APP-MENU-PROPS-2 | keep | yes | existing:props.spec.ts | should emit layoutChange when layout is set to grid |
| APP-MENU-STORIES-1 | keep | yes | existing:stories.spec.ts | should render the default list story with app rows and logos |
| APP-MENU-STORIES-2 | keep | yes | existing:stories.spec.ts | should render the grid layout story with one emblem per app |
| APP-MENU-STORIES-3 | keep | yes | existing:stories.spec.ts | should load autodocs for App Menu component |