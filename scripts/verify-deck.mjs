#!/usr/bin/env node
/**
 * verify-deck.mjs — the overflow probe, run for you.
 *
 *   node scripts/verify-deck.mjs <slug>            # output/<slug>/deck.md
 *   node scripts/verify-deck.mjs path/to/deck.md
 *   node scripts/verify-deck.mjs <slug> --keep     # leave deck.html behind
 *
 * Marp clips overflow silently: no warning, no error, nothing visible in the
 * exported PNG — the text below the fold is simply gone. This is the check
 * that catches it, and it used to be four manual steps through a browser
 * extension. Steps done by hand are steps done sometimes.
 *
 * Exits 1 if any slide overflows, so it can gate a "done" claim.
 *
 * No dependencies, deliberately — same rule as serve.mjs. Chrome is already
 * on this machine (marp-cli needs it for --pdf), and Node 22+ ships a
 * WebSocket client, so a CDP session costs an import of nothing.
 *
 * Two details in the probe are load-bearing and were verified, not assumed:
 *
 *   await document.fonts.ready — webfonts land after first paint and change
 *   text height. Measuring early gives clean numbers on a deck that overflows
 *   once the real face arrives.
 *
 *   .filter(s => s.id) — every slide carrying an ![bg …] directive emits two
 *   extra <section> elements for its background layers, and those carry no
 *   id. Without the filter a 16-slide deck reports 26 sections and numbers
 *   them wrong.
 */

import { spawn, spawnSync } from 'node:child_process';
import { readFileSync, existsSync, rmSync, mkdtempSync } from 'node:fs';
import { join, resolve, dirname, isAbsolute } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith('--'));
const keep = args.includes('--keep');

if (!target) {
  console.error('usage: node scripts/verify-deck.mjs <slug|path/to/deck.md> [--keep]');
  process.exit(2);
}

const deckMd = target.endsWith('.md')
  ? (isAbsolute(target) ? target : resolve(ROOT, target))
  : join(ROOT, 'output', target, 'deck.md');

if (!existsSync(deckMd)) {
  console.error(`no deck at ${deckMd}`);
  process.exit(2);
}

const deckHtml = deckMd.replace(/\.md$/, '.html');

/* ── locate Chrome ───────────────────────────────────────────────────── */

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  join(process.env.LOCALAPPDATA || '', 'Google/Chrome/Application/chrome.exe'),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));

if (!chrome) {
  console.error(
    'no Chrome found. Set CHROME_PATH, or run the manual probe from\n' +
    '.claude/skills/presentation-builder/references/verify.md',
  );
  process.exit(2);
}

/* ── 1. render ───────────────────────────────────────────────────────── */

const step = (s) => process.stdout.write(`  ${s.padEnd(28, '.')} `);

step('rendering deck.html');
const render = spawnSync(
  `npx @marp-team/marp-cli "${deckMd}" --html --allow-local-files -o "${deckHtml}"`,
  { shell: true, encoding: 'utf8' },
);

if (render.status !== 0) {
  console.log('FAILED');
  console.error(render.stderr || render.stdout || '(no output from marp-cli)');
  process.exit(2);
}
console.log('ok');

/* ── 2. launch headless Chrome ───────────────────────────────────────── */

const profile = mkdtempSync(join(tmpdir(), 'marp-verify-'));
let proc;

const cleanup = () => {
  try { proc?.kill(); } catch {}
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
  if (!keep) { try { rmSync(deckHtml, { force: true }); } catch {} }
};
process.on('exit', cleanup);
process.on('SIGINT', () => { cleanup(); process.exit(130); });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

step('chrome headless');
proc = spawn(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--no-first-run',
  '--no-default-browser-check',
  '--remote-debugging-port=0',
  `--user-data-dir=${profile}`,
  '--window-size=1280,720',
  'about:blank',
], { stdio: 'ignore' });

// Port 0 means Chrome picks one and writes it to DevToolsActivePort.
const portFile = join(profile, 'DevToolsActivePort');
let port;
for (let i = 0; i < 100 && !port; i++) {
  await sleep(100);
  if (!existsSync(portFile)) continue;
  const first = readFileSync(portFile, 'utf8').split('\n')[0].trim();
  if (first) port = first;
}

if (!port) {
  console.log('FAILED');
  console.error('Chrome did not report a debugging port within 10s');
  process.exit(2);
}
console.log('ok');

/* ── 3. drive it over CDP ────────────────────────────────────────────── */

const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
const page = targets.find((t) => t.type === 'page');

if (!page?.webSocketDebuggerUrl) {
  console.error('no page target in Chrome');
  process.exit(2);
}

const ws = new WebSocket(page.webSocketDebuggerUrl);
const pending = new Map();
const listeners = new Map();
let nextId = 1;

ws.addEventListener('message', (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve: done, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(msg.error.message)) : done(msg.result);
  } else if (msg.method && listeners.has(msg.method)) {
    listeners.get(msg.method)();
    listeners.delete(msg.method);
  }
});

const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const id = nextId++;
    pending.set(id, { resolve: res, reject: rej });
    ws.send(JSON.stringify({ id, method, params }));
  });

const once = (method) => new Promise((res) => listeners.set(method, res));

await new Promise((res, rej) => {
  ws.addEventListener('open', res, { once: true });
  ws.addEventListener('error', () => rej(new Error('CDP connection failed')), { once: true });
});

step('loading deck');
await send('Page.enable');
const loaded = once('Page.loadEventFired');
await send('Page.navigate', { url: pathToFileURL(deckHtml).href });
await Promise.race([loaded, sleep(30000)]);
console.log('ok');

/* ── 4. the probe ────────────────────────────────────────────────────── */

step('fonts.ready + measure');
const probe = `(async () => {
  await document.fonts.ready;
  const slides = [...document.querySelectorAll('svg > foreignObject > section')]
    .filter(s => s.id);
  return {
    total: slides.length,
    over: slides
      .map(s => ({
        slide: +s.id,
        overH: s.scrollHeight - s.clientHeight,
        overW: s.scrollWidth - s.clientWidth,
      }))
      .filter(x => x.overH > 0 || x.overW > 0),
  };
})()`;

const { result, exceptionDetails } = await send('Runtime.evaluate', {
  expression: probe,
  awaitPromise: true,
  returnByValue: true,
});

if (exceptionDetails) {
  console.log('FAILED');
  console.error(exceptionDetails.exception?.description || exceptionDetails.text);
  process.exit(2);
}
console.log('ok');

ws.close();

/* ── 5. report ───────────────────────────────────────────────────────── */

const { total, over } = result.value;
const name = deckMd.slice(ROOT.length + 1).replace(/\\/g, '/');

if (!over.length) {
  console.log(`\n  ${name}: ${total} slides, none clipped\n`);
  process.exit(0);
}

console.log('\n  slide  overH  overW');
console.log('  ' + '─'.repeat(18));
for (const s of over) {
  const h = s.overH > 0 ? `+${s.overH}` : '0';
  const w = s.overW > 0 ? `+${s.overW}` : '0';
  console.log(`  ${String(s.slide).padStart(5)}  ${h.padStart(5)}  ${w.padStart(5)}`);
}

console.log(
  `\n  ${over.length} of ${total} slides clipped. Cut words first, then split the ` +
  `slide.\n  Look at only these:\n\n` +
  `    npx @marp-team/marp-cli "${name}" --html --images png --image-scale 0.6 \\\n` +
  `      -o "${dirname(name)}/render/deck.png"\n`,
);
process.exit(1);
