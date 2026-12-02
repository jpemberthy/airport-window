import { resolve, join, basename } from 'node:path';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const { overview, projection } = JSON.parse(
  await readFile(new URL('./map-geography.json', import.meta.url), 'utf8'),
);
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
    // Remove only the obsolete grass strip in the center painting.
    // Its 92-pixel centerline and rounded ends follow the lower-left diagonal.
    const dx = x - width / 2;
    const dy = y - height / 2;
    const along = dx * 0.84 - dy * 0.54;
    const across = dx * 0.54 + dy * 0.84;
    const distanceToStrip = Math.hypot(
      Math.max(Math.abs(along) - 46, 0),
      across,
    );
    const clearing = clamp((distanceToStrip - 7) / 4);
    const opacity = Math.min(clamp(edge / 110), clearing);
    mask[y * width + x] = Math.round(
      255 * opacity * opacity * (3 - 2 * opacity),
    );
  }
}

// The runway thresholds in both 1536 × 1024 airport paintings correspond to
// artStart and artEnd in map.ts. Fit scale, rotation and translation to both.
const fieldWidth = Math.round((size * overview.detail.width) / overview.width);
const fieldHeight = Math.round(
  (size * overview.detail.height) / overview.height,
);
const sampling = 8;
const paintedEnds = [
  [530, 637],
  [1046, 394],
];
const registeredEnds = [
  [368.583, 765.4],
  [1417.571, 247.18],
];
const destinationEnds = registeredEnds.map(([x, y]) => [
  (fieldWidth / 2 + ((x - projection.width / 2) * size) / overview.width) *
    sampling,
  (fieldHeight / 2 + ((y - projection.height / 2) * size) / overview.height) *
    sampling,
]);
const [[x0, y0], [x1, y1]] = paintedEnds;
const [[u0, v0], [u1, v1]] = destinationEnds;
const dx = x1 - x0,
  dy = y1 - y0,
  du = u1 - u0,
  dv = v1 - v0;
const squared = dx * dx + dy * dy;
const a = (dx * du + dy * dv) / squared,
  b = (dx * dv - dy * du) / squared;
const placement = [
  a,
  b,
  -b,
  a,
  u0 - a * x0 + b * y0,
  v0 - b * x0 - a * y0,
].join(' ');

async function registerAirport(light, valley) {
  const w = fieldWidth * sampling,
    h = fieldHeight * sampling;
  const painting = await readFile(join(sources, `airport-${light}.png`));
  // The feather ends in the surrounding fields, beyond the airport perimeter.
  const tile =
    Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}">
  <defs>
    <linearGradient id="horizontal"><stop stop-opacity="0"/><stop offset=".19" stop-color="white"/><stop offset=".81" stop-color="white"/><stop offset="1" stop-opacity="0"/></linearGradient>
    <linearGradient id="vertical" x2="0" y2="1"><stop stop-opacity="0"/><stop offset=".2" stop-color="white"/><stop offset=".8" stop-color="white"/><stop offset="1" stop-opacity="0"/></linearGradient>
    <mask id="x"><rect width="1536" height="1024" fill="url(#horizontal)"/></mask>
    <mask id="y"><rect width="1536" height="1024" fill="url(#vertical)"/></mask>
  </defs>
  <g transform="matrix(${placement})"><g mask="url(#x)"><image mask="url(#y)" width="1536" height="1024" xlink:href="data:image/png;base64,${painting.toString('base64')}"/></g></g>
  </svg>`);
  const left = (size - fieldWidth) / 2,
    top = (size - fieldHeight) / 2;
  const field = await sharp(valley)
    .extract({ left, top, width: fieldWidth, height: fieldHeight })
    .resize(w, h)
    .composite([{ input: tile }])
    .png()
    .toBuffer();
  await sharp(field)
    .webp({ quality: 93, effort: 6 })
    .toFile(join(destination, basename(overview.detail[light])));
  const regional = await sharp(field)
    .resize(fieldWidth, fieldHeight)
    .png()
    .toBuffer();
  await sharp(valley)
    .composite([{ input: regional, left, top }])
    .webp({ quality: 88, effort: 6 })
    .toFile(join(destination, basename(overview[light])));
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
  const valley = await sharp(join(sources, `outer-${light}.png`))
    .resize(size, size, { fit: 'fill' })
    .composite([
      { input: tile, left: (size - width) / 2, top: (size - height) / 2 },
    ])
    .png()
    .toBuffer();
  await registerAirport(light, valley);
}
