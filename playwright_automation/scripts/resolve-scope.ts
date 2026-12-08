import fs from 'node:fs';
import {
  resolveScope,
  splitMissingTests,
  tagsFromDiffPaths,
} from './lib/component-graph.js';
import {
  loadChangedFilePaths,
  newlyAddedComponentTags,
  sharedPathsTouched,
  unscopedPaths,
} from './lib/git-context.js';
import {
  AGENT_DIR,
  componentDirFromTag,
  slugFromTag,
} from './lib/paths.js';

const includeParents = process.env.PLAYWRIGHT_SCOPE_PARENTS === '1';
const capRaw = process.env.PLAYWRIGHT_PARENT_CAP;
const parsedCap =
  capRaw === undefined || capRaw === '' ? undefined : Number.parseInt(capRaw, 10);
const parentCap =
  parsedCap !== undefined && Number.isFinite(parsedCap) ? parsedCap : undefined;
// Strict mode fails when any component in the run set has no tests. That set
// is the changed components plus every component that uses them. The QA verify
// job sets it after the sync has written tests. Pull request CI does not,
// because "ready for QA" waits for that CI to pass.
const strict =
  process.env.PLAYWRIGHT_REQUIRE_TESTS === '1' ||
  process.argv.includes('--strict');
const failNewComponents =
  process.env.PLAYWRIGHT_FAIL_NEW_COMPONENT_TESTS === '1' ||
  process.argv.includes('--fail-new-components');

const changedPaths = loadChangedFilePaths();
const changedTags = tagsFromDiffPaths(changedPaths);
const sharedPaths = sharedPathsTouched(changedPaths);
const unknownPaths = unscopedPaths(changedPaths);
const scope = resolveScope(changedTags, {
  includeParents,
  ...(parentCap !== undefined ? { parentCap } : {}),
});

const tagged = scope.runTags.map((tag) => ({
  tag,
  slug: slugFromTag(tag),
  hasTests: fs.existsSync(componentDirFromTag(tag)),
}));
const runnableSlugs = tagged.filter((entry) => entry.hasTests);
const missingTestFolders = tagged
  .filter((entry) => !entry.hasTests)
  .map((entry) => entry.tag);
const missing = splitMissingTests(changedPaths, missingTestFolders);
const newlyAddedTags = newlyAddedComponentTags();
const newComponentWithoutTests = newlyAddedTags.filter(
  (tag) => !fs.existsSync(componentDirFromTag(tag))
);

// Shared code can affect any component, so a scoped run would hide failures.
const fullRunReason:
  | 'shared-files'
  | 'unscoped-paths'
  | 'no-component-changes'
  | null =
  sharedPaths.length > 0
    ? 'shared-files'
    : unknownPaths.length > 0
      ? 'unscoped-paths'
      : changedTags.length === 0
        ? 'no-component-changes'
        : null;

const payload = {
  generatedAt: new Date().toISOString(),
  changedPaths,
  ...scope,
  runnableSlugs: runnableSlugs.map((e) => e.slug),
  runnableTags: runnableSlugs.map((e) => e.tag),
  missingTestFolders,
  newlyAddedTags,
  newComponentWithoutTests,
  blockingMissingTests: missing.blocking,
  warningMissingTests: missing.warning,
  sharedPaths,
  unscopedPaths: unknownPaths,
  fullRunReason,
  fallbackAll: fullRunReason !== null,
};

fs.mkdirSync(AGENT_DIR, { recursive: true });
fs.writeFileSync(
  `${AGENT_DIR}/scope.json`,
  `${JSON.stringify(payload, null, 2)}\n`
);

/** Writes the Markdown that GitHub shows on the workflow run page. */
function writeStepSummary(): void {
  const summaryFile = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryFile) {
    return;
  }
  const lines: string[] = ['### Playwright scope', ''];
  if (fullRunReason === 'shared-files') {
    lines.push(
      'Full suite: the diff touches shared files.',
      '',
      ...sharedPaths.slice(0, 20).map((p) => `- \`${p}\``),
      ''
    );
  } else if (fullRunReason === 'unscoped-paths') {
    lines.push(
      'Full suite: the diff has files that are not tied to one component.',
      '',
      ...unknownPaths.slice(0, 20).map((p) => `- \`${p}\``),
      ''
    );
  } else if (fullRunReason === 'no-component-changes') {
    lines.push('Full suite: no component source changed.', '');
  } else {
    lines.push(
      `Full suite: ${scope.directComponents.map((tag) => `\`${slugFromTag(tag)}\``).join(', ') || 'none'}`,
      `UI-only reverseImpact parents (hosts, stories, a11y): ${scope.impactedParents.map((tag) => `\`${slugFromTag(tag)}\``).join(', ') || 'none'}`,
      ''
    );
  }
  if (newComponentWithoutTests.length > 0) {
    lines.push('#### New components without Playwright tests', '');
    for (const tag of newComponentWithoutTests) {
      lines.push(`- \`${tag}\`: **new directory — add tests or run scaffold**`);
    }
    lines.push('');
  }
  if (missingTestFolders.length > 0) {
    lines.push('#### Components without Playwright tests', '');
    for (const tag of missing.blocking) {
      lines.push(`- \`${tag}\`: **changed, no tests**`);
    }
    for (const tag of missing.warning) {
      lines.push(`- \`${tag}\`: no tests (not changed, in scope through the graph)`);
    }
    lines.push('');
  }
  fs.appendFileSync(summaryFile, `${lines.join('\n')}\n`);
}

/** Workflow annotations show up on the pull request checks page. */
function annotate(): void {
  if (process.env.GITHUB_ACTIONS !== 'true') {
    return;
  }
  for (const tag of newComponentWithoutTests) {
    const level = failNewComponents || strict ? 'error' : 'warning';
    console.log(
      `::${level} title=New component needs tests::${tag} was added under src/components but playwright_automation/tests/components/${slugFromTag(tag)}/ is missing. Run npm run agent:scaffold-missing.`
    );
  }
  const blockingLevel = strict ? 'error' : 'warning';
  for (const tag of missing.blocking) {
    console.log(
      `::${blockingLevel} title=No Playwright tests::${tag} changed but has no folder under playwright_automation/tests/components.`
    );
  }
  for (const tag of missing.warning) {
    console.log(
      `::notice title=No Playwright tests::${tag} is in scope through the component graph and has no test folder.`
    );
  }
}

writeStepSummary();
annotate();

if (process.argv.includes('--json')) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
} else {
  console.log('Playwright scope');
  console.log(`Changed tags: ${scope.changedTags.join(', ') || '(none)'}`);
  console.log(
    `Direct components (full suite): ${scope.directComponents.join(', ') || '(none)'}`
  );
  console.log(
    `reverseImpact parents, UI-only (hosts, stories, a11y)${parentCap !== undefined ? `, cap ${parentCap}` : ''}: ${scope.impactedParents.join(', ') || '(none)'}`
  );
  console.log(
    `Compose children: ${scope.composeChildTags.join(', ') || '(none)'}`
  );
  console.log(
    `Runnable suites: ${runnableSlugs.map((e) => e.slug).join(', ') || '(none — run full suite or add specs)'}`
  );
  if (missingTestFolders.length > 0) {
    console.log('No test folder (omitted from the scoped run):');
    for (const tag of missing.blocking) {
      console.log(`  ${tag}  (changed: needs tests)`);
    }
    for (const tag of missing.warning) {
      console.log(`  ${tag}  (not changed)`);
    }
  }
  if (fullRunReason === 'shared-files') {
    console.log('Shared files changed, so the full suite runs:');
    for (const filePath of sharedPaths.slice(0, 20)) {
      console.log(`  ${filePath}`);
    }
  } else if (fullRunReason === 'unscoped-paths') {
    console.log('Files outside component scope changed, so the full suite runs:');
    for (const filePath of unknownPaths.slice(0, 20)) {
      console.log(`  ${filePath}`);
    }
  } else if (fullRunReason === 'no-component-changes') {
    console.log('No component src changes detected — default is the full suite.');
  }
}

if (failNewComponents && newComponentWithoutTests.length > 0) {
  console.error(
    `New components must include Playwright tests before merge: ${newComponentWithoutTests.join(', ')}. Run: npm --prefix playwright_automation run agent:scaffold-missing`
  );
  process.exit(1);
}

if (strict && missing.blocking.length > 0) {
  console.error(
    `Changed components in scope without Playwright tests: ${missing.blocking.join(', ')}. Comment \`ready for QA\` after adding suites.`
  );
  process.exit(1);
}

if (strict && newComponentWithoutTests.length > 0) {
  console.error(
    `New components without Playwright tests: ${newComponentWithoutTests.join(', ')}.`
  );
  process.exit(1);
}
