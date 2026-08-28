#!/usr/bin/env node
/**
 * session-start.mjs — SessionStart: put the repo's actual state in context.
 *
 * This is "Step 0 — Scan" from references/intake.md, done before the user has
 * to wait for it. The point of that step is that "I see six diagrams, which
 * ones matter?" is a far better first question than "do you have any images?",
 * and asking the worse one is the most annoying thing this repo can do.
 *
 * Hard budget: eight lines. This text is paid for on every single session,
 * so anything that is merely nice to know does not belong here.
 */

import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

const list = (p) => {
  try {
    return readdirSync(join(ROOT, p)).filter((f) => !f.startsWith('.'));
  } catch {
    return [];
  }
};

const content = list('input/content');
const images = list('input/images');
const decks = list('output').filter((d) => {
  try { return statSync(join(ROOT, 'output', d)).isDirectory(); } catch { return false; }
});

const lines = [];

lines.push(
  content.length
    ? `input/content: ${content.length} file(s) — ${content.slice(0, 4).join(', ')}` +
      (content.length > 4 ? ', …' : '')
    : 'input/content: empty',
);

if (images.length) {
  let unseen = images.length;
  const idx = join(ROOT, 'input', 'assets.json');
  if (existsSync(idx)) {
    try {
      const entries = JSON.parse(readFileSync(idx, 'utf8'));
      const arr = Array.isArray(entries) ? entries : entries.images || [];
      unseen = arr.filter((e) => !e.description).length + (images.length - arr.length);
    } catch { /* malformed index: treat every image as unseen */ }
  }
  lines.push(
    `input/images: ${images.length} file(s)` +
    (unseen > 0
      ? ` — ${unseen} not yet described. Run: node scripts/index-assets.mjs, then OPEN each one (filenames lie here).`
      : ' — all described in assets.json'),
  );
} else {
  lines.push('input/images: empty — the no-images branch is a valid deck, not a problem. Ask before assuming.');
}

lines.push(decks.length ? `output/: ${decks.join(', ')}` : 'output/: no decks yet');

// additionalContext is the documented way to put text in front of the model;
// relying on bare stdout being picked up as context is not.
process.stdout.write(JSON.stringify({
  hookSpecificOutput: {
    hookEventName: 'SessionStart',
    additionalContext: lines.slice(0, 8).join('\n'),
  },
}));
