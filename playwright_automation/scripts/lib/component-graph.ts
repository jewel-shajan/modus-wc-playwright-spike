import fs from 'node:fs';
import { graphPath } from './paths.js';

export interface GraphEdge {
  source: string;
  target: string;
  type: string;
}

export interface ComponentGraph {
  edges?: GraphEdge[];
  reverseImpact?: Record<string, string[]>;
}

export function loadGraph(): ComponentGraph {
  const raw = fs.readFileSync(graphPath(), 'utf8');
  return JSON.parse(raw) as ComponentGraph;
}

const TAG_FROM_PATH =
  /src\/components\/(modus-wc-[a-z0-9-]+)\//;

export function tagsFromDiffPaths(paths: string[]): string[] {
  const tags = new Set<string>();
  for (const filePath of paths) {
    const match = TAG_FROM_PATH.exec(filePath.replace(/\\/g, '/'));
    if (match) {
      tags.add(match[1]);
    }
  }
  return [...tags].sort();
}

export interface MissingTestSplit {
  /** Changed component source or stories, and no Playwright test folder. */
  blocking: string[];
  /** No test folder, but the component's own source was not changed. */
  warning: string[];
}

/**
 * Splits tags that have no test folder into those a PR must not leave that
 * way and those that only deserve a warning.
 *
 * A tag blocks when the diff changes its component (`*.tsx`, not a unit
 * `*.spec.tsx`) or its stories (`*.stories.ts`): behavior or documented usage
 * changed and nothing in Playwright covers it. A tag listed only because the
 * graph pulled it in as a parent or a child has no such change, so it warns.
 */
export function splitMissingTests(
  changedPaths: string[],
  missingTags: string[]
): MissingTestSplit {
  const normalized = changedPaths.map((p) => p.replace(/\\/g, '/'));
  const split: MissingTestSplit = { blocking: [], warning: [] };

  for (const tag of missingTags) {
    const prefix = `src/components/${tag}/`;
    const changesBehavior = normalized.some(
      (p) =>
        p.startsWith(prefix) &&
        ((p.endsWith('.tsx') && !p.endsWith('.spec.tsx')) ||
          p.endsWith('.stories.ts'))
    );
    (changesBehavior ? split.blocking : split.warning).push(tag);
  }
  return split;
}

export function composeChildren(graph: ComponentGraph, tag: string): string[] {
  const edges = graph.edges ?? [];
  const children = new Set<string>();
  for (const edge of edges) {
    if (
      edge.source === tag &&
      (edge.type === 'composes' || edge.type === 'slot' || edge.type === 'hosts')
    ) {
      children.add(edge.target);
    }
  }
  return [...children].sort();
}

export function parentDependents(
  graph: ComponentGraph,
  tag: string
): string[] {
  return [...(graph.reverseImpact?.[tag] ?? [])].sort();
}

/** Specs that check whether a runtime parent's UI still renders. */
export const UI_IMPACT_SPEC_NAMES = [
  'hosts.spec.ts',
  'stories.spec.ts',
  'a11y.spec.ts',
] as const;

export function uiImpactSpecNames(present: readonly string[]): string[] {
  return UI_IMPACT_SPEC_NAMES.filter((name) => present.includes(name));
}

export interface ResolvedScope {
  changedTags: string[];
  /** Changed components. Each runs its full `tests/components/<slug>/` folder. */
  directComponents: string[];
  parentTags: string[];
  /**
   * Runtime parents from `reverseImpact` that were not also edited in the diff.
   * These run only `hosts`, `stories`, and `a11y` specs.
   */
  impactedParents: string[];
  composeChildTags: string[];
  /** Tags to run Playwright folders for (slugs derived separately). */
  runTags: string[];
}

export function resolveScope(
  changedTags: string[],
  options: { includeParents?: boolean; parentCap?: number } = {}
): ResolvedScope {
  const graph = loadGraph();
  const parentSet = new Set<string>();
  const childSet = new Set<string>();

  for (const tag of changedTags) {
    for (const child of composeChildren(graph, tag)) {
      childSet.add(child);
    }
    if (options.includeParents) {
      for (const parent of parentDependents(graph, tag)) {
        parentSet.add(parent);
      }
    }
  }

  const sortedParents = [...parentSet].sort();
  const parentCap = options.parentCap;
  const parentTags =
    parentCap !== undefined && parentCap >= 0
      ? sortedParents.slice(0, parentCap)
      : sortedParents;
  const composeChildTags = [...childSet].sort();
  const directComponents = [...changedTags].sort();
  const directSet = new Set(directComponents);
  const impactedParents = parentTags.filter((tag) => !directSet.has(tag));
  const runSet = new Set<string>(directComponents);
  if (options.includeParents) {
    for (const parent of parentTags) {
      runSet.add(parent);
    }
  }

  return {
    changedTags,
    directComponents,
    parentTags,
    impactedParents,
    composeChildTags,
    runTags: [...runSet].sort(),
  };
}
