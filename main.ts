// Entry program for the Quote the Launch bounty (Node 22, standard library only).
// The post itself is the entry: this program only copies POST.json from the
// repository root to /output/POST.json, where the gate reads it. The house reads
// the post's counts from X itself; nothing this program writes about the post
// is scored. The copy must be byte for byte: the gate refuses a POST.json it
// cannot parse or whose url is not an X post address.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
