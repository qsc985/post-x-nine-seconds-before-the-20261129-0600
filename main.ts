// Entry program for post-x-nine-seconds-before-the-20261129-0600 (Node 22).
// Copies POST.json from this repository to /output, where the house reads the
// address of the X post that carries the nine-second video.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(new URL(import.meta.url)));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const post = JSON.parse(readFileSync(join(here, 'POST.json'), 'utf8'));
if (typeof post.url !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\//.test(post.url)) {
  throw new Error('POST.json does not name an X post address');
}

mkdirSync(out, { recursive: true });
copyFileSync(join(here, 'POST.json'), join(out, 'POST.json'));
console.log(`post: ${post.url}`);
