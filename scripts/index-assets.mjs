#!/usr/bin/env node
/**
 * index-assets.mjs — build the mechanical half of an image index.
 *
 *   node scripts/index-assets.mjs [imagesDir] [outJson]
 *
 * Defaults: input/images -> input/assets.json
 *
 * The split matters. This script fills in what a machine can know for
 * certain: dimensions, orientation, aspect, byte size, whether there is an
 * alpha channel. It deliberately leaves `description`, `kind` and
 * `suggested` as null, because those require actually looking at the picture
 * — that is the agent's job, and guessing them from the filename is exactly
 * the failure this index exists to prevent. A file in this repo named
 * `cohort-timeline.png` turned out to contain a system architecture diagram.
 *
 * Descriptions already written are preserved across runs as long as the file
 * itself has not changed (fingerprint = size + mtime).
 */

import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, resolve } from 'node:path';

const IMAGE_EXT = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg']);

const dir = resolve(process.argv[2] || 'input/images');
const out = resolve(process.argv[3] || join(dir, '..', 'assets.json'));

/* ── dimension readers, no dependencies ──────────────────────────────── */

function png(b) {
  if (b.readUInt32BE(0) !== 0x89504e47) return null;
  const colorType = b[25];
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), alpha: colorType === 4 || colorType === 6 };
}

function jpeg(b) {
  if (b[0] !== 0xff || b[1] !== 0xd8) return null;
  let i = 2;
  while (i < b.length - 9) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    // SOF0..SOF15, skipping DHT (c4), JPG (c8) and DAC (cc)
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5), alpha: false };
    }
    i += 2 + b.readUInt16BE(i + 2);
  }
  return null;
}

function gif(b) {
  if (b.toString('ascii', 0, 3) !== 'GIF') return null;
  return { w: b.readUInt16LE(6), h: b.readUInt16LE(8), alpha: true };
}

function webp(b) {
  if (b.toString('ascii', 0, 4) !== 'RIFF' || b.toString('ascii', 8, 12) !== 'WEBP') return null;
  const fmt = b.toString('ascii', 12, 16);
  if (fmt === 'VP8X') return { w: (b.readUIntLE(24, 3) & 0xffffff) + 1, h: (b.readUIntLE(27, 3) & 0xffffff) + 1, alpha: !!(b[20] & 0x10) };
  if (fmt === 'VP8L') {
    const bits = b.readUInt32LE(21);
    return { w: (bits & 0x3fff) + 1, h: ((bits >> 14) & 0x3fff) + 1, alpha: true };
  }
  if (fmt === 'VP8 ') return { w: b.readUInt16LE(26) & 0x3fff, h: b.readUInt16LE(28) & 0x3fff, alpha: false };
  return null;
}

function svg(b) {
  const t = b.toString('utf8', 0, 4096);
  const vb = t.match(/viewBox\s*=\s*["']\s*[-\d.]+\s+[-\d.]+\s+([\d.]+)\s+([\d.]+)/i);
  if (vb) return { w: Math.round(+vb[1]), h: Math.round(+vb[2]), alpha: true };
  const w = t.match(/\bwidth\s*=\s*["']([\d.]+)/i);
  const h = t.match(/\bheight\s*=\s*["']([\d.]+)/i);
  if (w && h) return { w: Math.round(+w[1]), h: Math.round(+h[1]), alpha: true };
  return { w: null, h: null, alpha: true };
}

const readers = { '.png': png, '.jpg': jpeg, '.jpeg': jpeg, '.gif': gif, '.webp': webp, '.svg': svg };

/* ── build ───────────────────────────────────────────────────────────── */

if (!existsSync(dir)) {
  console.error(`no such directory: ${dir}`);
  process.exit(1);
}

const previous = existsSync(out) ? JSON.parse(readFileSync(out, 'utf8')) : { images: [] };
const priorByFile = new Map((previous.images || []).map((im) => [im.file, im]));

const files = readdirSync(dir)
  .filter((f) => IMAGE_EXT.has(extname(f).toLowerCase()))
  .sort();

const images = files.map((file) => {
  const path = join(dir, file);
  const st = statSync(path);
  const ext = extname(file).toLowerCase();
  const dims = readers[ext](readFileSync(path)) || { w: null, h: null, alpha: false };
  const fingerprint = `${st.size}:${Math.round(st.mtimeMs)}`;

  const prior = priorByFile.get(file);
  const keep = prior && prior.fingerprint === fingerprint;

  const aspect = dims.w && dims.h ? +(dims.w / dims.h).toFixed(2) : null;

  return {
    file,
    w: dims.w,
    h: dims.h,
    aspect,
    orientation: aspect === null ? null : aspect > 1.15 ? 'landscape' : aspect < 0.87 ? 'portrait' : 'square',
    kb: Math.round(st.size / 1024),
    alpha: dims.alpha,
    fingerprint,
    // Filled by the agent after looking at the image. Never guessed here.
    description: keep ? prior.description : null,
    kind: keep ? prior.kind : null,
    suggested: keep ? prior.suggested : null,
  };
});

writeFileSync(out, JSON.stringify({ generated: new Date().toISOString(), dir: dir.replace(/\\/g, '/'), images }, null, 2) + '\n', 'utf8');

const todo = images.filter((im) => !im.description);
console.log(`${out}  images=${images.length}  need description=${todo.length}`);
for (const im of images) {
  console.log(`  ${im.file}  ${im.w}x${im.h}  ${im.orientation}  ${im.kb}KB  alpha=${im.alpha}  ${im.description ? 'described' : 'NEEDS LOOKING AT'}`);
}
if (todo.length) {
  console.log('\nOpen each file marked NEEDS LOOKING AT, then fill description/kind/suggested.');
  console.log('kind: diagram | photo | logo | screenshot | chart');
}
