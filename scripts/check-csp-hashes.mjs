#!/usr/bin/env node
// Keeps the help centre CSP's script hashes in step with the inline scripts the build emits.
//
// The CSP (worker/csp.mjs, set on every response by worker/index.mjs) allows inline
// scripts by SHA-256 hash, not 'unsafe-inline'. Every inline <script> in the built
// HTML must have its hash in src/lib/csp-script-hashes.json. A changed inline script
// without a matching hash is blocked in every browser, silently (the theme would flash
// or a widget would stop working), so this runs after `astro build` and fails the build
// instead.
//
//   node scripts/check-csp-hashes.mjs          check dist against the list
//   node scripts/check-csp-hashes.mjs --write  rewrite the list from dist
//
// The Worker imports the JSON, so --write needs no rebuild of the HTML; the next
// `wrangler deploy` bundles the new list. Keep inline scripts rare: a plain <script>
// is bundled into a file under /_astro/ that 'self' already covers (astro.config.mjs
// sets assetsInlineLimit: 0 so Vite never folds it back into the HTML). Every page is
// prerendered, so dist holds every inline script any visitor can receive, in every locale.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { cspHeader } from '../worker/csp.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const LIST = join(ROOT, 'src/lib/csp-script-hashes.json');
// The header is set by the Worker, so Cloudflare's 2,000 character _headers cap does not
// apply, but a header this size means hashes are piling up: move scripts into files.
const HEADER_CAP = 2000;
const write = process.argv.includes('--write');

if (!existsSync(DIST)) {
  console.error('check-csp-hashes: dist not found; run astro build first');
  process.exit(1);
}

function htmlFiles(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) htmlFiles(p, out);
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

// Executable inline scripts only: no src, and a JavaScript type or none.
// JSON-LD and other data blocks are never executed, so the CSP ignores them.
// The end tag may carry whitespace or junk before '>' (`</script >`); HTML still closes there.
const SCRIPT = /<script\b([^>]*)>([\s\S]*?)<\/script\b[^>]*>/gi;
const found = new Map();
const handlers = [];
for (const file of htmlFiles(DIST)) {
  const html = readFileSync(file, 'utf8');
  for (const [, attrs, body] of html.matchAll(SCRIPT)) {
    if (/\bsrc\s*=/i.test(attrs)) continue;
    const type = attrs.match(/\btype\s*=\s*["']?([^"'\s>]+)/i)?.[1];
    if (type && !/^(module|text\/javascript|application\/javascript)$/i.test(type)) continue;
    const hash = `'sha256-${createHash('sha256').update(body).digest('base64')}'`;
    if (!found.has(hash)) found.set(hash, relative(DIST, file));
  }
  // Inline event handlers and javascript: URLs can't be hashed without 'unsafe-hashes'.
  for (const [, attr] of html.matchAll(/<[a-z][^>]*\s(on[a-z]+)\s*=\s*["']/gi)) {
    handlers.push(`${relative(DIST, file)}: ${attr}`);
  }
  for (const _ of html.matchAll(/\shref\s*=\s*["']\s*javascript:/gi)) {
    handlers.push(`${relative(DIST, file)}: javascript: URL`);
  }
}

const listed = new Set(JSON.parse(readFileSync(LIST, 'utf8')));
const missing = [...found.keys()].filter((h) => !listed.has(h));
const stale = [...listed].filter((h) => !found.has(h));

if (write) {
  const hashes = [...found.keys()].sort();
  writeFileSync(LIST, JSON.stringify(hashes, null, 2) + '\n');
  console.log(`check-csp-hashes: wrote ${hashes.length} hash(es) to src/lib/csp-script-hashes.json`);
}

let failed = false;
if (handlers.length) {
  failed = true;
  console.error(`check-csp-hashes: inline event handlers the CSP will block:\n  ${handlers.join('\n  ')}`);
}
if (!write && (missing.length || stale.length)) {
  failed = true;
  for (const h of missing) console.error(`check-csp-hashes: no CSP hash for an inline script in ${found.get(h)} (${h})`);
  for (const h of stale) console.error(`check-csp-hashes: CSP hash no longer used by any page (${h})`);
  console.error('check-csp-hashes: move the script into a bundled <script>, or run `node scripts/check-csp-hashes.mjs --write`');
}
const header = cspHeader(write ? [...found.keys()].sort() : [...listed]);
if (header.length > HEADER_CAP) {
  failed = true;
  console.error(`check-csp-hashes: the CSP header is ${header.length} characters (cap ${HEADER_CAP}); move inline scripts into bundled files`);
}
if (failed) process.exit(1);
if (!write) console.log(`check-csp-hashes: ${found.size} inline script(s), all hashed in the CSP (${header.length} characters)`);
