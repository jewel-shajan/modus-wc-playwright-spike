import { test } from '@playwright/test';

/** Registered product defects: expected to fail until the linked issue is fixed. */
export const KNOWN_DEFECTS = {
  'navbar-main-menu-outside-dismiss': {
    issue: 'trimble-oss/modus-wc-2.0#0',
    owner: '@trimble-oss/modus-wc-qa',
    summary:
      'Outside click does not emit mainMenuOpenChange while the main-menu drawer is open',
  },
  'app-menu-list-axe': {
    issue: 'trimble-oss/modus-wc-2.0#0',
    owner: '@trimble-oss/modus-wc-qa',
    summary:
      'App menu list nests listitem rows around modus-wc-menu menuitemradio items',
  },
  'table-sorted-header-axe': {
    issue: 'trimble-oss/modus-wc-2.0#0',
    owner: '@trimble-oss/modus-wc-qa',
    summary:
      'Sorted header has aria-sort on role="button" (axe aria-allowed-attr)',
  },
} as const;

export type KnownDefectId = keyof typeof KNOWN_DEFECTS;

const ISSUE_RE = /^[\w.-]+\/[\w.-]+#\d+$/;

export function knownDefectMeta(id: KnownDefectId): (typeof KNOWN_DEFECTS)[KnownDefectId] {
  return KNOWN_DEFECTS[id];
}

/** Attach structured metadata for guards and reports. */
export function annotateKnownDefect(id: KnownDefectId): {
  annotation: Array<{ type: string; description: string }>;
} {
  const meta = knownDefectMeta(id);
  if (!ISSUE_RE.test(meta.issue)) {
    throw new Error(`Invalid known-defect issue ref for ${id}: ${meta.issue}`);
  }
  return {
    annotation: [
      { type: 'known-defect', description: JSON.stringify({ id, ...meta }) },
    ],
  };
}

/** Call at the start of a test body so the suite stays green until the fix lands. */
export function expectKnownDefect(id: KnownDefectId): void {
  const meta = knownDefectMeta(id);
  test.fail(true, meta.summary);
}