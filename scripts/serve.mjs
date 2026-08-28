#!/usr/bin/env node
/**
 * serve.mjs — throwaway static server over the project root.
 *
 *   node scripts/serve.mjs [port]
 *
 * Exists for one reason: the Chrome extension refuses file:// URLs, and the
 * overflow check needs a real page to measure. No dependencies on purpose —
 * this must not become something to install.
 */

import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { resolve, extname, join, normalize } from 'node:path';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const port = Number(process.argv[2]) || 4321;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
};

createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  const target = join(ROOT, normalize(urlPath).replace(/^([/\\])+/, ''));

  // Never serve outside the project root.
  if (!target.startsWith(ROOT)) {
    res.writeHead(403).end('forbidden');
    return;
  }

  let stat;
  try {
    stat = statSync(target);
  } catch {
    res.writeHead(404).end('not found');
    return;
  }

  if (stat.isDirectory()) {
    res.writeHead(403).end('directory listing is off');
    return;
  }

  res.writeHead(200, {
    'content-type': TYPES[extname(target).toLowerCase()] || 'application/octet-stream',
    'cache-control': 'no-store',
  });
  createReadStream(target).pipe(res);
}).listen(port, '127.0.0.1', () => {
  console.log(`serving ${ROOT} at http://127.0.0.1:${port}/`);
});
