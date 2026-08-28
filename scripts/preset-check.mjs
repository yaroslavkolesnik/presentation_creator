#!/usr/bin/env node
/**
 * preset-check.mjs — enforce the two-file CSS contract.
 *
 *   node scripts/preset-check.mjs
 *
 * The contract used to live as three prose rules: a bash snippet in
 * style-presets.md, a comment at the top of base.css, and a paragraph in
 * CLAUDE.md. Prose does not fail a build. This does.
 *
 * Three invariants, in the order they break things:
 *
 *   1. Every preset declares all 21 variables. A missing one means base.css
 *      resolves it to nothing and the component silently loses its colour.
 *   2. base.css contains no literal colour and no literal font name. The
 *      moment it does, one of the four looks stops being swappable.
 *   3. base.css never sets `background` on `section` itself. Backgrounds
 *      belong to the preset, which is what makes concatenation order safe.
 *   4. No @keyframes animates anything but `opacity` and `transform`, and
 *      every `--deck-transition` names a transition marp-cli understands.
 *      Both are motion rules; see the block comment above the check.
 *
 * Plus one warning, not an error: a font face with no Cyrillic subset. That
 * is disqualifying for this repo (headings fall back to a system font
 * mid-deck in a Ukrainian deck), but the lookup depends on a plugin that may
 * not be installed, so it must never fail the run on its own.
 */

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, resolve, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TRANSITIONS, isValidTransition } from './transitions.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PRESET_DIR = join(ROOT, 'styles', 'presets');
const BASE = join(ROOT, 'styles', 'base.css');

const REQUIRED = [
  'bg', 'surface', 'surface-alt', 'border',
  'ink', 'body', 'label', 'muted',
  'accent', 'accent-2', 'accent-soft',
  'ok', 'warn', 'bad',
  'code-bg', 'code-ink',
  'font-head', 'font-body', 'font-mono', 'w-head', 'w-body',
];

// The ui-ux-pro-max plugin ships a Google Fonts table with a subset column.
// Checked, not recalled — five of the six upstream pairings are Latin-only.
const FONTS_CSV = join(
  process.env.USERPROFILE || process.env.HOME || '',
  '.claude/plugins/cache/ui-ux-pro-max-skill/ui-ux-pro-max/2.13.0',
  '.claude/skills/ui-ux-pro-max/data/google-fonts.csv',
);

const errors = [];
const warnings = [];

/* ── strip comments so a commented-out rule never counts ─────────────── */

// Blank the comment but keep its newlines, so reported line numbers still
// match the file the reader is about to open.
const decomment = (css) =>
  css.replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, ''));

/* ── 1. every preset declares all 21 ─────────────────────────────────── */

const presets = readdirSync(PRESET_DIR).filter((f) => f.endsWith('.css'));

if (!presets.length) errors.push(`${PRESET_DIR}: no presets found`);

for (const file of presets) {
  const css = decomment(readFileSync(join(PRESET_DIR, file), 'utf8'));
  const missing = REQUIRED.filter((v) => !new RegExp(`--${v}\\s*:`).test(css));
  for (const v of missing) errors.push(`styles/presets/${file}: missing --${v}`);
}

/* ── 2. base.css holds no literal colour and no literal font name ────── */

const baseRaw = readFileSync(BASE, 'utf8');
const baseLines = decomment(baseRaw).split('\n');

baseLines.forEach((line, i) => {
  const n = i + 1;
  const colour = line.match(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/);
  if (colour) errors.push(`styles/base.css:${n}: literal colour "${colour[0]}" — use var(--…)`);

  // A font-family that is not a single var() reference names a face.
  const font = line.match(/font-family\s*:\s*([^;}]+)/);
  if (font && !/^var\(--font-(head|body|mono)\)\s*$/.test(font[1].trim())) {
    errors.push(`styles/base.css:${n}: literal font "${font[1].trim()}" — use var(--font-head|body|mono)`);
  }
});

/* ── 3. base.css never sets a background on `section` itself ──────────── */

// Selectors that target the slide element itself: `section`, `section.lead`,
// `section::after`. A descendant selector (`section table`) is a different
// element and may carry a background.
const TARGETS_SECTION = /^section(\.[\w-]+)*(::?[\w-]+)?$/;

for (const rule of decomment(baseRaw).matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const selectors = rule[1].split(',').map((s) => s.trim()).filter(Boolean);
  if (!selectors.some((s) => TARGETS_SECTION.test(s))) continue;

  const bg = rule[2].match(/(^|[;\s])(background(-color|-image)?)\s*:/);
  if (bg) {
    const line = baseRaw.slice(0, baseRaw.indexOf(rule[0])).split('\n').length;
    errors.push(
      `styles/base.css:~${line}: "${selectors.join(', ')}" sets ${bg[2]} — ` +
      `backgrounds belong to the preset`,
    );
  }
}

/* ── 4a. keyframes may animate opacity and transform only ────────────────

   Not a style preference. Those two properties are the only ones that do not
   affect layout, so they are the only ones the browser can composite without
   a reflow — and the only ones under which `scrollHeight` stays honest, which
   is what verify-deck.mjs relies on to catch clipped slides. Animating
   `height` would break the movement and the overflow probe at once, and
   neither would announce itself. */

const ANIMATABLE = new Set(['opacity', 'transform']);

for (const file of [...presets.map((f) => join(PRESET_DIR, f)), BASE]) {
  const raw = readFileSync(file, 'utf8');
  const rel = file.slice(ROOT.length + 1).replace(/\\/g, '/');

  for (const kf of decomment(raw).matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/g)) {
    const [, name, body] = kf;
    const line = raw.slice(0, raw.indexOf(kf[0])).split('\n').length;

    // One report per offending property, not one per keyframe stop.
    const offenders = new Set();
    for (const decl of body.matchAll(/([a-z-]+)\s*:/g)) {
      const prop = decl[1];
      if (!ANIMATABLE.has(prop) && !prop.startsWith('--')) offenders.add(prop);
    }

    for (const prop of offenders) {
      errors.push(
        `${rel}:~${line}: @keyframes ${name} animates "${prop}" — only ` +
        `opacity and transform are allowed (layout-safe, keeps verify-deck honest)`,
      );
    }
  }
}

/* ── 4b. every --deck-transition names a real transition ─────────────────

   marp-cli ignores an unknown transition in silence: the deck renders, it
   simply never animates. Same class of quiet failure as a clipped slide. */

for (const file of presets) {
  const css = decomment(readFileSync(join(PRESET_DIR, file), 'utf8'));
  const declared = (css.match(/--deck-transition\s*:\s*([^;]+)/) || [])[1]?.trim();

  if (declared === undefined) {
    warnings.push(`styles/presets/${file}: no --deck-transition; decks built with it will be still`);
  } else if (!isValidTransition(declared)) {
    errors.push(
      `styles/presets/${file}: --deck-transition "${declared}" is not a marp ` +
      `transition — marp would ignore it silently. available: none, ${TRANSITIONS.join(', ')}`,
    );
  }
}

/* ── warning: font faces without a Cyrillic subset ───────────────────── */

if (existsSync(FONTS_CSV)) {
  const csv = readFileSync(FONTS_CSV, 'utf8');
  const cyrillic = new Map();
  for (const row of csv.split('\n')) {
    const name = row.slice(0, row.indexOf(',')).trim().replace(/^"|"$/g, '');
    if (name) cyrillic.set(name.toLowerCase(), /cyrillic/i.test(row));
  }

  for (const file of presets) {
    const css = decomment(readFileSync(join(PRESET_DIR, file), 'utf8'));
    for (const decl of css.matchAll(/--font-(?:head|body|mono)\s*:\s*'([^']+)'/g)) {
      const face = decl[1];
      if (cyrillic.get(face.toLowerCase()) === false) {
        warnings.push(
          `styles/presets/${file}: "${face}" has no Cyrillic subset — ` +
          `headings will fall back to a system font in a Ukrainian deck`,
        );
      }
    }
  }
} else {
  warnings.push('font subset check skipped: ui-ux-pro-max google-fonts.csv not found');
}

/* ── report ──────────────────────────────────────────────────────────── */

for (const w of warnings) console.warn(`warn  ${w}`);
for (const e of errors) console.error(`FAIL  ${e}`);

if (errors.length) {
  console.error(`\n${errors.length} contract violation(s) in ${presets.length} preset(s) + base.css`);
  process.exit(1);
}

console.log(
  `ok  ${presets.length} presets × ${REQUIRED.length} vars, base.css clean, motion layout-safe` +
  (warnings.length ? `  (${warnings.length} warning(s))` : ''),
);
