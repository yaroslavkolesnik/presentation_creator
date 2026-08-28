#!/usr/bin/env node
/**
 * guard-paths.mjs — PreToolUse (Write|Edit): warn about writes that should
 * have gone somewhere else.
 *
 * These four rules used to be a fifteen-line table in CLAUDE.md, competing
 * for attention with everything else in the file for the whole session. Here
 * they cost nothing until the moment they apply, and then they say exactly
 * what to do instead.
 *
 * Warn, not block: prints and lets the write through. Every message names the
 * replacement, because "don't" without "do this instead" leaves the door open.
 */

import { resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

const RULES = [
  {
    match: /^examples\//,
    say:
      'examples/ is the hand-curated quality bar, not an output directory. If the ' +
      'agent\'s output becomes its own reference, quality drifts. Build in ' +
      'output/<slug>/ and promote only once the user says the deck is good:\n' +
      '  cp -r output/<slug> examples/<slug>',
  },
  {
    match: /^marp-slides\//,
    say:
      'marp-slides/ is vendored upstream — read it, never edit it. Copy what you ' +
      'need into styles/ (as var(--…), not hardcoded colour) or into output/<slug>/.',
  },
  {
    match: /^presentation\//,
    say:
      'presentation/ holds the only live specimen of the deck light-blueprint was ' +
      'lifted from; overwriting it destroys the reference for that preset. Build in ' +
      'output/<slug>/ instead.',
  },
  {
    match: /^output\/[^/]+\/deck\.md$/,
    say: (p) => {
      const slug = p.split('/')[1];
      return (
        'deck.md is generated — the next assemble run overwrites it. Edit the body ' +
        `and rebuild:\n  output/${slug}/body.md\n` +
        `  node scripts/assemble.mjs <preset> output/${slug}/body.md output/${slug}/deck.md`
      );
    },
  },
];

let raw = '';
for await (const chunk of process.stdin) raw += chunk;

let input;
try {
  input = JSON.parse(raw || '{}');
} catch {
  process.exit(0); // never let a malformed payload get in the user's way
}

const file = input?.tool_input?.file_path;
if (!file) process.exit(0);

const rel = relative(ROOT, resolve(file)).replace(/\\/g, '/');
if (rel.startsWith('..')) process.exit(0); // outside the repo, not ours to police

const hit = RULES.find((r) => r.match.test(rel));
if (!hit) process.exit(0);

const say = typeof hit.say === 'function' ? hit.say(rel) : hit.say;
process.stdout.write(JSON.stringify({ systemMessage: `${rel}\n${say}` }));
