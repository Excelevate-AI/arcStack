#!/usr/bin/env node
// Fails if a "quoted passage" in a write-up does not appear verbatim in the notes.
// usage: check-quotes.mjs <writeup.md> <notes-file-or-dir> [--min 20]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const minIdx = args.indexOf('--min');
const min = minIdx >= 0 ? Number(args.splice(minIdx, 2)[1]) : 20;
const [writeup, notes] = args;
if (!writeup || !notes) {
  console.error('usage: check-quotes.mjs <writeup.md> <notes-file-or-dir> [--min chars]');
  process.exit(2);
}

const collect = (p) => (statSync(p).isDirectory() ? readdirSync(p).flatMap((f) => collect(path.join(p, f))) : [p]);
const squash = (s) => s.replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').trim().toLowerCase();
const corpus = squash(collect(notes).map((f) => readFileSync(f, 'utf8')).join('\n'));
const text = readFileSync(writeup, 'utf8').replace(/[“”]/g, '"');

const quotes = [...text.matchAll(/"([^"\n]{5,})"/g)].map((m) => m[1]).filter((q) => q.length >= min);
const missing = quotes.filter((q) => !corpus.includes(squash(q).replace(/\s*\.\.\.\s*$/, '')));
for (const q of missing) console.error(`NOT FOUND: "${q}"`);
console.log(`${quotes.length} quotes checked, ${missing.length} not found`);
process.exit(missing.length ? 1 : 0);
