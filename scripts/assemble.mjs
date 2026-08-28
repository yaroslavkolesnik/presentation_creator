#!/usr/bin/env node
/**
 * assemble.mjs — build a Marp deck from a body file + a style preset.
 *
 *   node scripts/assemble.mjs <preset> <body.md> <out.md> [--title "..."]
 *                                                        [--transition <name>]
 *
 * The body file contains slides only: no frontmatter, no CSS. This script
 * prepends the frontmatter and inlines styles/presets/<preset>.css followed
 * by styles/base.css.
 *
 * Why a script instead of letting the agent write the frontmatter: the CSS is
 * ~300 lines the agent has no reason to hold in context, and every hand-copy
 * is a chance to silently corrupt a gradient stack. Here it is mechanical.
 *
 * Motion comes from the preset, which declares `--deck-transition` the same
 * way it declares a font. `--transition <name>` overrides it for one build;
 * `--transition none` builds a still deck.
 */

import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { TRANSITIONS, isValidTransition } from './transitions.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const PRESET_DIR = join(ROOT, 'styles', 'presets');

const listPresets = () =>
  readdirSync(PRESET_DIR)
    .filter((f) => f.endsWith('.css'))
    .map((f) => f.replace(/\.css$/, ''));

const args = process.argv.slice(2);
const flagIndex = args.findIndex((a) => a.startsWith('--'));
const positional = flagIndex === -1 ? args : args.slice(0, flagIndex);
const [preset, bodyPath, outPath] = positional;

if (!preset || !bodyPath || !outPath) {
  console.error('usage: node scripts/assemble.mjs <preset> <body.md> <out.md> [--title "..."] [--transition <name>]');
  console.error('presets: ' + listPresets().join(', '));
  process.exit(1);
}

if (!listPresets().includes(preset)) {
  console.error(`unknown preset "${preset}". available: ${listPresets().join(', ')}`);
  process.exit(1);
}

const titleFlag = args.indexOf('--title');
const title = titleFlag !== -1 ? args[titleFlag + 1] : undefined;

const presetCss = readFileSync(join(PRESET_DIR, `${preset}.css`), 'utf8');

/* ── motion ──────────────────────────────────────────────────────────────
   The preset owns the transition, so a deck gets its motion from the look it
   was given rather than from whoever remembered to pass a flag. An unknown
   name is refused here because marp-cli would accept it in silence and just
   not animate. */

const transitionFlag = args.indexOf('--transition');
const declared = (presetCss.match(/--deck-transition\s*:\s*([a-z0-9-]+)/) || [])[1];
const transition = transitionFlag !== -1 ? args[transitionFlag + 1] : (declared || 'none');

if (!transition || !isValidTransition(transition)) {
  console.error(`unknown transition "${transition ?? ''}".`);
  console.error(`available: none, ${TRANSITIONS.join(', ')}`);
  process.exit(1);
}
const baseCss = readFileSync(join(ROOT, 'styles', 'base.css'), 'utf8');
const body = readFileSync(resolve(bodyPath), 'utf8').replace(/^﻿/, '');

if (/^---\s*$[\s\S]*?^marp:/m.test(body)) {
  console.error(`${bodyPath} already has Marp frontmatter — pass a body-only file.`);
  process.exit(1);
}

// Preset first: it owns the @import, which must lead the stylesheet.
// base.css never sets `background` on section, so the two cannot collide
// and this order is safe regardless of specificity.
const css = [
  `/* preset: ${preset} */`,
  presetCss.trim(),
  '',
  '/* base */',
  baseCss.trim(),
].join('\n');

const indented = css
  .split('\n')
  .map((line) => (line.length ? '  ' + line : ''))
  .join('\n');

const frontmatter = [
  '---',
  'marp: true',
  'theme: default',
  'size: 16:9',
  'paginate: true',
  ...(title ? [`title: ${JSON.stringify(title)}`] : []),
  ...(transition !== 'none' ? [`transition: ${transition}`] : []),
  'style: |',
  indented,
  '---',
  '',
].join('\n');

mkdirSync(dirname(resolve(outPath)), { recursive: true });
writeFileSync(resolve(outPath), frontmatter + body.trimStart() + '\n', 'utf8');

const slides = body.split(/^---\s*$/m).length;
const fragments = (body.match(/^\s*\*\s+\S/gm) || []).length;

console.log(
  `${outPath}  preset=${preset}  slides≈${slides}  transition=${transition}` +
  (fragments ? `  fragments=${fragments}` : ''),
);
