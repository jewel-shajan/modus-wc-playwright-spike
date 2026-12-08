import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { UI_IMPACT_SPEC_NAMES } from './lib/component-graph.js';
import { AGENT_DIR, TESTS_DIR, slugFromTag } from './lib/paths.js';
import { PLAYWRIGHT_CLI } from './lib/playwright-cli.js';

const scopePath = path.join(AGENT_DIR, 'scope.json');
const extra = process.argv.slice(2);

// An explicit --project on the command line wins. Adding the default as well
// would run two projects.
const hasProjectArg = extra.some(
  (a) => a === '-p' || a === '--project' || a.startsWith('--project=')
);
const project = process.env.PLAYWRIGHT_PROJECT ?? 'chromium';

let args = ['test', ...(hasProjectArg ? [] : [`--project=${project}`])];

function posixSpec(slug: string, file?: string): string {
  return ['tests', 'components', slug, file].filter(Boolean).join('/');
}

if (fs.existsSync(scopePath)) {
  const scope = JSON.parse(fs.readFileSync(scopePath, 'utf8')) as {
    fallbackAll?: boolean;
    runnableSlugs?: string[];
    directComponents?: string[];
    impactedParents?: string[];
    missingTestFolders?: unknown;
  };

  const missing = Array.isArray(scope.missingTestFolders)
    ? scope.missingTestFolders.filter((tag) => typeof tag === 'string')
    : [];

  const hasTierLists = Array.isArray(scope.directComponents);
  if (!scope.fallbackAll && hasTierLists) {
    const directSlugs = scope.directComponents!.map((tag) => slugFromTag(tag));
    const parentSlugs = (scope.impactedParents ?? [])
      .map((tag) => slugFromTag(tag))
      .filter((slug) => !directSlugs.includes(slug));
    for (const slug of directSlugs) {
      if (!fs.existsSync(path.join(TESTS_DIR, slug))) continue;
      args.push(posixSpec(slug));
    }
    const uiFiles: string[] = [];
    for (const slug of parentSlugs) {
      for (const name of UI_IMPACT_SPEC_NAMES) {
        if (!fs.existsSync(path.join(TESTS_DIR, slug, name))) continue;
        const spec = posixSpec(slug, name);
        uiFiles.push(spec);
        args.push(spec);
      }
    }
    for (const slug of directSlugs) {
      const hosts = posixSpec(slug, 'hosts.spec.ts');
      if (
        fs.existsSync(path.join(TESTS_DIR, slug, 'hosts.spec.ts')) &&
        !args.includes(posixSpec(slug))
      ) {
        args.push(hosts);
      }
    }
    console.log(
      `Full suite: ${directSlugs.join(', ') || '(none)'}. UI-only parents: ${parentSlugs.join(', ') || '(none)'} (${uiFiles.join(', ') || 'no UI specs'})`
    );
    if (missing.length > 0) {
      console.log(`Omitted (no test folder): ${missing.join(', ')}`);
    }
  } else if (!scope.fallbackAll && missing.length > 0) {
    console.log(
      `No runnable suite. No test folder: ${missing.join(', ')}. Full suite.`
    );
  } else {
    console.log('Full suite (no component-scoped diff).');
  }
} else {
  console.log('No scope file — full suite.');
}

args = args.concat(extra);

// No shell: arguments are passed as an array, so nothing is re-parsed.
const result = spawnSync(process.execPath, [PLAYWRIGHT_CLI, ...args], {
  stdio: 'inherit',
  cwd: path.dirname(AGENT_DIR),
});

process.exit(result.status ?? 1);
