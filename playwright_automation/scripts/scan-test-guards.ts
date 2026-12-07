import { validateKnownDefectIssues } from './validate-known-defect-issues.js';
import { assertPlaywrightGuards } from './lib/test-guard.js';

assertPlaywrightGuards();
console.log('Playwright AST guards: OK');

if (process.env.VALIDATE_KNOWN_DEFECT_ISSUES === '1') {
  const violations = validateKnownDefectIssues();
  if (violations.length > 0) {
    throw new Error(
      `Known-defect issue validation failed:\n${violations.map((v) => `  ${v}`).join('\n')}`
    );
  }
  console.log('Known-defect issue refs: OK');
}