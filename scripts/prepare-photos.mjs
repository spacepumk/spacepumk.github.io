import sharp from 'sharp';
import { readFile, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
const source = process.argv[2];
if (!source) throw new Error('Pass the folder containing the original photographs: npm run photos -- /path/to/portfolio');
const root = new URL('../', import.meta.url);
const photos = JSON.parse(await readFile(new URL('src/data/photos.json', root), 'utf8'));
const destination = new URL('public/photos/', root);
await mkdir(destination, { recursive: true });
for (const photo of photos) {
  for (const size of [600, 1200, 2400]) {
    await sharp(join(resolve(source), photo.source)).rotate()
      .resize({ width:size, height:size, fit:'inside', withoutEnlargement:true })
      .webp({ quality:size === 2400 ? 87 : 83, effort:5 })
      .toFile(new URL(`${photo.id}-${size}.webp`, destination).pathname);
  }
  console.log(photo.source);
}
