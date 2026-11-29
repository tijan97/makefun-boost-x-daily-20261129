// Boost-posts entry for make.fun (Node 22, standard library only).
//
// The entry itself is the X posts: up to 4 of the entrant's own posts,
// each quoting or replying directly to a different one of @makefunai's
// newest posts, with make.fun (or @makefunai) and a play code in each
// one's own words. This program only hands in their addresses: it
// copies POSTS.json from the repository root to /output/POSTS.json,
// where the gate reads it. Nothing else it writes is scored.
//
// Run locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Refuse a malformed list before anything is copied: the gate reads
// POSTS.json as {"posts": [...]}, so a bad file must fail loudly here
// instead of handing in something the gate refuses.
const listed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
if (!listed || !Array.isArray(listed.posts) || listed.posts.length < 1 || listed.posts.length > 4) {
  console.error('POSTS.json must be {"posts": [...]} with 1 to 4 addresses');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
