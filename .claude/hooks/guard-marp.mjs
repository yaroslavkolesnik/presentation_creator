#!/usr/bin/env node
/**
 * guard-marp.mjs — PreToolUse (Bash): catch the two marp-cli flags that fail
 * quietly.
 *
 * Both are in the "Known gotchas" table of references/verify.md because both
 * have shipped a broken deck here:
 *
 *   no --html              raw <div class="cols"> and inline SVG print as
 *                          literal text. The deck renders. It just looks wrong.
 *   no --allow-local-files images from ./assets/ are simply absent from the
 *                          PDF, with no error on the way out.
 *
 * Neither produces an error exit code, which is exactly why a human — or an
 * agent — misses them.
 */

let raw = '';
for await (const chunk of process.stdin) raw += chunk;

let cmd;
try {
  cmd = JSON.parse(raw || '{}')?.tool_input?.command;
} catch {
  process.exit(0);
}

if (!cmd || !/marp-cli|\bmarp\b/.test(cmd)) process.exit(0);

// Only when it is actually producing a file. `marp --version`, `--help` and
// `--server` have no business being flagged.
if (!/\s-o\b|--output\b|--pdf\b|--images\b|--pptx\b/.test(cmd)) process.exit(0);

const notes = [];

if (!/--html\b/.test(cmd)) {
  notes.push(
    '--html is missing: <div class="cols">, cards and inline SVG will print as ' +
    'literal text instead of rendering.',
  );
}

const writesPdf = /--pdf\b/.test(cmd) || /-o\s+\S+\.pdf/.test(cmd);
if (writesPdf && !/--allow-local-files\b/.test(cmd)) {
  notes.push(
    '--allow-local-files is missing: ./assets/ images will be absent from the PDF, ' +
    'silently.',
  );
}

if (!notes.length) process.exit(0);

process.stdout.write(JSON.stringify({ systemMessage: notes.join('\n') }));
