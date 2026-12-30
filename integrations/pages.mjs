// Parcourt les pages HTML produites par la construction (partagé par typographie.mjs et images.mjs)
import { readdir } from 'node:fs/promises';
import { join } from 'node:path';

export async function* pages(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* pages(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}
