# modus-wc-navbar

Status: **READY**

## Sources
- PR: https://github.com/jewel-shajan/modus-wc-playwright-spike/pull/16 Rename the Navbar main menu label so the existing test fails.
- Issue: n/a
- Master sheet: not loaded (set MASTER_SHEET_CSV or export to .agent/master-sheet.csv)

## Graph scope
- Changed tag: modus-wc-navbar
- reverseImpact parents: none
- compose/slot/hosts children: modus-wc-avatar, modus-wc-button, modus-wc-card, modus-wc-logo, modus-wc-menu, modus-wc-menu-item, modus-wc-text-input, modus-wc-toolbar

## PR context
```
This pull request is the heal proof: Chromium should go red, then playwright-heal should open a review pull request instead of changing this branch.

### :page_facing_up: Summary of Changes

### :thought_balloon: Type of Change

- [ ] Bug fix (fixes an issue)
- [ ] New feature (adds functionality)
- [ ] Configuration change (modifies scaling or properties of existing infrastructure & services)
- [ ] Documentation change
- [ ] Other

### :clipboard: Test Plan

[comment]: # 'How do you know the changes are safe to ship to production?'
[comment]: # 'How do you know the changes will function as expected in future releases?'

### :white_check_mark: Self Code Review Checklist

PR authors and reviewers, please verify that all of these items have been completed.

- [ ] My code is clean and readable
- [ ] I followed standard conventions
- [ ] Component code is WCAG 2.2 compliant (if applicable)
- [ ] I have made theme files changes (if applicable)
- [ ] I have made documentation changes (if applicable)
- [ ] I have made Storybook changes including usage documentation (if applicable)
- [ ] I have tested the component thoroughly in Storybook including RTL rendering (if applicable)

### :link: Work Item

Closes #

```

## Issue context
```

```

## Scenarios
| id | action | automate | source | title |
| --- | --- | --- | --- | --- |
| navbar-a11y-modus-modern-light | keep | yes | existing:a11y.spec.ts | should pass axe on the default render in modus-modern-light |
| navbar-a11y-modus-modern-dark | keep | yes | existing:a11y.spec.ts | should pass axe on the default render in modus-modern-dark |
| navbar-a11y-modus-classic-light | keep | yes | existing:a11y.spec.ts | should pass axe on the default render in modus-classic-light |
| navbar-a11y-modus-classic-dark | keep | yes | existing:a11y.spec.ts | should pass axe on the default render in modus-classic-dark |
| navbar-a11y-connect-light | keep | yes | existing:a11y.spec.ts | should pass axe on the default render in connect-light |
| navbar-a11y-connect-dark | keep | yes | existing:a11y.spec.ts | should pass axe on the default render in connect-dark |
| navbar-interactions-1 | keep | yes | existing:interactions.spec.ts | should open the user card with the name and email when the profile button is pressed |
| navbar-interactions-2 | keep | yes | existing:interactions.spec.ts | should emit signOutClick when Sign out is pressed |
| navbar-interactions-3 | keep | yes | existing:interactions.spec.ts | should emit myTrimbleClick when Access MyTrimble is pressed |
| navbar-interactions-4 | keep | yes | existing:interactions.spec.ts | should close the user card and emit false when the page outside the navbar is clicked |
| navbar-interactions-5 | keep | yes | existing:interactions.spec.ts | should reveal the search input and emit the debounced value when the search button is pressed |
| navbar-interactions-6 | keep | yes | existing:interactions.spec.ts | should hide the search input again when the search button is pressed twice |
| navbar-interactions-7 | keep | yes | existing:interactions.spec.ts | should emit trimbleLogoClick when the logo button is pressed |
| navbar-interactions-8 | keep | yes | existing:interactions.spec.ts | should emit helpClick and aiClick when those buttons are pressed |
| navbar-interactions-9 | keep | yes | existing:interactions.spec.ts | should open the condensed menu and emit helpClick when its Help item is chosen |
| navbar-props-1 | keep | yes | existing:props.spec.ts | should apply logoName and condensed to the embedded logo |
| navbar-props-2 | keep | yes | existing:props.spec.ts | should name the logo button after the logoName prop |
| navbar-visibility-ai | keep | yes | existing:props.spec.ts | should render only the AI assistant button when only visibility.ai is set |
| navbar-visibility-apps | keep | yes | existing:props.spec.ts | should render only the Apps button when only visibility.apps is set |
| navbar-visibility-help | keep | yes | existing:props.spec.ts | should render only the Help button when only visibility.help is set |
| navbar-visibility-mainMenu | keep | yes | existing:props.spec.ts | should render only the Open menu button when only visibility.mainMenu is set |
| navbar-visibility-notifications | keep | yes | existing:props.spec.ts | should render only the Notifications button when only visibility.notifications is set |
| navbar-visibility-search | keep | yes | existing:props.spec.ts | should render only the Search button when only visibility.search is set |
| navbar-visibility-user | keep | yes | existing:props.spec.ts | should render only the User profile button when only visibility.user is set |
| navbar-visibility-logo | keep | yes | existing:props.spec.ts | should show the logo button unless visibility.logo is false |
| navbar-props-3 | keep | yes | existing:props.spec.ts | should replace the search, notifications, help and apps buttons with a more-options button when condensed |
| navbar-props-4 | keep | yes | existing:props.spec.ts | should apply condensed through Storybook controls |
| navbar-slots-1 | keep | yes | existing:slots.spec.ts | should keep the main-menu slot hidden until the main menu button is pressed |
| navbar-slots-2 | keep | yes | existing:slots.spec.ts | should hide the main-menu slot again when the main menu button is pressed twice |
| navbar-slots-3 | keep | yes | existing:slots.spec.ts | should close the main-menu slot and emit mainMenuOpenChange when the page outside the navbar is clicked |
| navbar-slots-4 | keep | yes | existing:slots.spec.ts | should show the notifications slot and emit events when the notifications button is pressed |
| navbar-slots-5 | keep | yes | existing:slots.spec.ts | should show the apps slot and emit events when the apps button is pressed |
| navbar-slots-6 | keep | yes | existing:slots.spec.ts | should not render the main-menu slot content when the main menu button is hidden |
| navbar-stories-1 | keep | yes | existing:stories.spec.ts | should cover default stories for navbar |
| navbar-stories-2 | keep | yes | existing:stories.spec.ts | should size the profile avatar from the sm size token |

## Agent gates
- Set `Status: **READY**` after QA edits scenarios.
- `Status: **NEED CLARIFICATION**` means the sheet and the tests disagree (see Conflicts). Leave the rows marked `manual` untouched, do not add or delete tests for them, and say so in the notes.
- Run `npm run agent:apply` to add stubs / apply removals from `remove` rows.
- Implement `add` rows as real tests. `.github/prompts/qa-playwright-sync.md` describes the conventions.
