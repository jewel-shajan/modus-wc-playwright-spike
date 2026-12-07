import fs from 'node:fs';
import path from 'node:path';
import {
  AGENT_DIR,
  AUTOMATION_ROOT,
  componentDirFromTag,
  REPO_ROOT,
  slugFromTag,
} from './lib/paths.js';

interface CefDeclaration {
  tagName?: string;
  attributes?: Array<{ name: string }>;
  events?: Array<{ name: string }>;
}

interface CustomElementsManifest {
  modules?: Array<{
    declarations?: CefDeclaration[];
  }>;
}

function manifestForTag(tag: string): CefDeclaration | undefined {
  const manifestPath = path.join(REPO_ROOT, 'src/custom-elements.json');
  if (!fs.existsSync(manifestPath)) {
    console.warn(
      `Missing ${manifestPath} — run npm run build:ci before scaffolding.`
    );
    return undefined;
  }
  const manifest = JSON.parse(
    fs.readFileSync(manifestPath, 'utf8')
  ) as CustomElementsManifest;
  for (const mod of manifest.modules ?? []) {
    for (const decl of mod.declarations ?? []) {
      if (decl.tagName === tag) {
        return decl;
      }
    }
  }
  return undefined;
}

function storyIdPrefix(tag: string): string {
  const storiesPath = path.join(
    REPO_ROOT,
    'src/components',
    tag,
    `${tag}.stories.ts`
  );
  if (fs.existsSync(storiesPath)) {
    const text = fs.readFileSync(storiesPath, 'utf8');
    const titleMatch = /title:\s*['"]([^'"]+)['"]/.exec(text);
    if (titleMatch) {
      return titleMatch[1]
        .toLowerCase()
        .replace(/\//g, '-')
        .replace(/\s+/g, '-')
        .replace(/[^a-z0-9-]/g, '');
    }
  }
  return `components-${slugFromTag(tag)}`;
}

function pascalFromSlug(slug: string): string {
  return slug
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function writeIfMissing(filePath: string, contents: string): boolean {
  if (fs.existsSync(filePath)) {
    return false;
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, contents);
  return true;
}

function scaffoldTag(tag: string): string[] {
  const slug = slugFromTag(tag);
  const className = `${pascalFromSlug(slug)}Page`;
  const constName = `${slug.replace(/-/g, '_').toUpperCase()}_STORY_IDS`;
  const pageVar = `${slug.replace(/-/g, '')}Page`;
  const storyPrefix = storyIdPrefix(tag);
  const defaultStoryId = `${storyPrefix}--default`;
  const manifest = manifestForTag(tag);
  const props =
    manifest?.attributes?.map((a) => `// @${a.name}`).join('\n') ||
    '// Props: see src/custom-elements.json';
  const events =
    manifest?.events?.map((e) => `// ${e.name}`).join('\n') ||
    '// Events: see src/custom-elements.json';

  const created: string[] = [];
  const pagePath = path.join(AUTOMATION_ROOT, 'pages', `${slug}.page.ts`);
  const pageFile = `import { BaseStorybookPage } from './base.page.js';

export const ${constName} = {
  default: '${defaultStoryId}',
} as const;

/** Generated skeleton — confirm story ids against Storybook index.json. */
export class ${className} extends BaseStorybookPage {
  readonly componentTag = '${tag}';
  readonly hostSelector = '${tag}';
  readonly shadowHostSelector = '${slug}-shadow-host';
  readonly storyIds = ${constName};
}
`;

  const testsDir = componentDirFromTag(tag);
  const storiesSpec = `import { expect, tc, test } from '../../../fixtures/test.js';
import { ${className}, ${constName} } from '../../../pages/${slug}.page.js';

${props}

test.describe('${pascalFromSlug(slug)} stories (skeleton)', () => {
  test(
    'should render the default story',
    tc('${slug}-stories-1'),
    async ({ page }) => {
      const ${pageVar} = new ${className}(page);
      await ${pageVar}.gotoStory({ storyId: ${constName}.default });
      await expect(${pageVar}.host).toBeVisible();
    }
  );
});
`;

  const propsSpec = `import { expect, tc, test } from '../../../fixtures/test.js';
import { ${className}, ${constName} } from '../../../pages/${slug}.page.js';

${events}

test.describe('${pascalFromSlug(slug)} props (skeleton)', () => {
  test(
    'should expose the host for follow-up prop tests',
    tc('${slug}-props-1'),
    async ({ page }) => {
      const ${pageVar} = new ${className}(page);
      await ${pageVar}.gotoStory({ storyId: ${constName}.default });
      await expect(${pageVar}.host).toHaveAttribute('class', /.*/);
    }
  );
});
`;

  const readme = `# ${tag} Playwright skeleton

Generated from \`src/custom-elements.json\`. Register \`${className}\` in \`fixtures/test.ts\`, then replace skeleton assertions with real behavior checks.
`;

  if (writeIfMissing(pagePath, pageFile)) created.push(pagePath);
  if (writeIfMissing(path.join(testsDir, 'stories.spec.ts'), storiesSpec)) {
    created.push(path.join(testsDir, 'stories.spec.ts'));
  }
  if (writeIfMissing(path.join(testsDir, 'props.spec.ts'), propsSpec)) {
    created.push(path.join(testsDir, 'props.spec.ts'));
  }
  if (writeIfMissing(path.join(testsDir, 'SCAFFOLD.md'), readme)) {
    created.push(path.join(testsDir, 'SCAFFOLD.md'));
  }

  return created;
}

function tagsFromArgvOrScope(): string[] {
  const argvTags = process.argv.slice(2).filter((a) => a.startsWith('modus-wc-'));
  if (argvTags.length > 0) {
    return argvTags;
  }
  const scopePath = path.join(AGENT_DIR, 'scope.json');
  if (!fs.existsSync(scopePath)) {
    return [];
  }
  const scope = JSON.parse(fs.readFileSync(scopePath, 'utf8')) as {
    newComponentWithoutTests?: string[];
  };
  return scope.newComponentWithoutTests ?? [];
}

const tags = tagsFromArgvOrScope();
if (tags.length === 0) {
  console.log('No tags to scaffold (pass modus-wc-* args or run after agent:scope).');
  process.exit(0);
}

let total = 0;
for (const tag of tags) {
  const created = scaffoldTag(tag);
  if (created.length === 0) {
    console.log(`${tag}: skeleton already present`);
    continue;
  }
  total += created.length;
  console.log(`${tag}: created ${created.length} file(s)`);
  for (const filePath of created) {
    console.log(`  ${path.relative(REPO_ROOT, filePath)}`);
  }
}

if (total === 0) {
  console.log('Nothing created.');
}