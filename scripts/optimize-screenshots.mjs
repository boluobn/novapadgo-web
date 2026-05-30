// Convert public/screenshots/**/*.png to .webp for ~80% size reduction.
// Run with: node scripts/optimize-screenshots.mjs
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const ROOT = new URL('../public/screenshots/', import.meta.url).pathname;

async function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      await walk(full);
    } else if (entry.endsWith('.png')) {
      const out = full.replace(/\.png$/, '.webp');
      const before = statSync(full).size;
      await sharp(full).webp({ quality: 82, effort: 5 }).toFile(out);
      const after = statSync(out).size;
      console.log(`${entry}  ${(before / 1024).toFixed(0)}kB -> ${(after / 1024).toFixed(0)}kB`);
    }
  }
}

await walk(ROOT);
console.log('Done.');
