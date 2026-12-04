#!/usr/bin/env node
/**
 * Claude Code PreToolUse hook (see .claude/settings.json).
 *
 * Before Claude runs `git commit`, `git push` or `gh pr create` in this repo,
 * run `network-icons verify`, which CI also runs (through `yarn test`). If one fails, exit with code 2: Claude Code
 * then blocks the command and shows stderr to Claude, which has to fix the
 * network icons before trying again.
 */
const { spawnSync } = require('child_process');
const path = require('path');

const CHECKS = [['Network icons', ['scripts/network-icons.js', 'verify']]];
const GUARDED = /\b(git\s+(commit|push)|gh\s+pr\s+create)\b/;

let input = '';
process.stdin.on('data', (chunk) => (input += chunk));
process.stdin.on('end', () => {
  let command = '';
  try {
    command = JSON.parse(input).tool_input?.command ?? '';
  } catch {
    process.exit(0); // not something we understand: don't get in the way
  }
  if (!GUARDED.test(command)) process.exit(0);

  const root = process.env.CLAUDE_PROJECT_DIR || path.join(__dirname, '..', '..');
  const failures = [];
  for (const [label, args] of CHECKS) {
    const res = spawnSync(process.execPath, args, { cwd: root, encoding: 'utf8' });
    if (res.status !== 0) {
      failures.push(`## ${label} (node ${args.join(' ')})\n${(res.stderr || res.stdout).trim()}`);
    }
  }
  if (!failures.length) process.exit(0);

  process.stderr.write(
    `Blocked: icon checks failed. CI runs the same checks and would fail this PR.\n` +
      `Fix the icons first (STYLEGUIDE.md has the rules), then run \`yarn test\` and retry.\n\n` +
      failures.join('\n\n') +
      '\n',
  );
  process.exit(2);
});
