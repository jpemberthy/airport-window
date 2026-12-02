import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const sources = resolve(process.argv[2] ?? '.context/valley-art');
const destination = fileURLToPath(
  new URL('../../public/airports/mde/map/', import.meta.url),
);
// The center painting covers one half of the guide width and one third of its height.
const size = 3072;
const width = size / 2;
const height = size / 3;
const mask = Buffer.alloc(width * height);
const clamp = (value) => Math.max(0, Math.min(1, value));

for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const edge = Math.min(x, width - 1 - x, y, height - 1 - y);
    // Leave the center field clear for the separately registered runway painting.
    // The opening follows the diagonal of the clearing in the 1536 × 1024 tile.
    const dx = x - width / 2;
    const dy = y - height / 2;
    const along = (dx * 0.84 - dy * 0.54) / 63;
    const across = (dx * 0.54 + dy * 0.84) / 19;
    const clearing = clamp((Math.hypot(along, across) - 1) * 2.5);
    const opacity = Math.min(clamp(edge / 110), clearing);
    mask[y * width + x] = Math.round(
      255 * opacity * opacity * (3 - 2 * opacity),
    );
  }
}

for (const light of ['day', 'night']) {
  const rgb = await sharp(join(sources, `detail-${light}.png`))
    .resize(width, height, { fit: 'fill' })
    .removeAlpha()
    .raw()
    .toBuffer();
  const tile = await sharp(rgb, { raw: { width, height, channels: 3 } })
    .joinChannel(mask, { raw: { width, height, channels: 1 } })
    .png()
    .toBuffer();
  await sharp(join(sources, `outer-${light}.png`))
    .resize(size, size, { fit: 'fill' })
    .composite([
      { input: tile, left: (size - width) / 2, top: (size - height) / 2 },
    ])
    .webp({ quality: 88, effort: 6 })
    .toFile(join(destination, `valley-${light}.webp`));
}
