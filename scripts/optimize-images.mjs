// Generates optimized, responsive images from /assets-src into /public/images.
// Run with: npm run images
import sharp from 'sharp';
import { mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

const SRC = 'assets-src';
const OUT = 'public/images';
const LOGO = path.join(SRC, 'logo1.png'); // Official CJ Car Rentals logo (594x594, opaque)

await mkdir(OUT, { recursive: true });

async function variants(input, name, list) {
  for (const w of list) {
    const base = path.join(OUT, `${name}-${w}`);
    await input.clone().resize({ width: w }).webp({ quality: 78 }).toFile(`${base}.webp`);
    await input.clone().resize({ width: w }).jpeg({ quality: 80, mozjpeg: true }).toFile(`${base}.jpg`);
  }
  console.log('photo', name, list.join(','));
}

/* ---------- business photos (assets-src/*.jpg|png) ---------- */

const widths = {
  'fleet-lineup-angle': [640, 1024, 1600],
  'fleet-lineup-front': [640, 1024, 1600],
};
const defaultWidths = [480, 1024];

const photos = (await readdir(SRC)).filter((f) => /\.(jpe?g|png)$/i.test(f) && !/^logo/i.test(f));
for (const file of photos) {
  const name = path.parse(file).name;
  const input = sharp(path.join(SRC, file));
  const { width } = await input.metadata();
  await variants(input, name, [...new Set((widths[name] || defaultWidths).map((w) => Math.min(w, width)))]);
}

/* ---------- fleet photos (assets-src/fleet-cj: CJ Car Rentals' own Facebook photos) ---------- */
// Each vehicle photo is cropped to 3:2 around the vehicle. left/top/width are fractions of the source.
export const fleetCrops = {
  'toyota-vios-xle-red': { left: 0, top: 0.36, width: 1 },
  'toyota-vios-mica': { left: 0, top: 0.5, width: 1 },
  'mitsubishi-mirage-g4-white': { left: 0, top: 0.5, width: 1 },
  'toyota-rush-white': { left: 0, top: 0.34, width: 1 },
  'mitsubishi-xpander-white': { left: 0, top: 0.45, width: 1 },
  'nissan-livina-red': { left: 0, top: 0.33, width: 1 },
  'toyota-avanza-g-red': { left: 0, top: 0.42, width: 1 },
  'mg-g50-plus-black': { left: 0, top: 0.3, width: 1 },
  'mg-g50-plus-black-2': { left: 0, top: 0.3, width: 1 },
  'mg-g50-plus-interior': { left: 0, top: 0.2, width: 1 },
  'mitsubishi-triton-white': { left: 0, top: 0.47, width: 1 },
  'toyota-hilux-white': { left: 0, top: 0.28, width: 1 },
  'toyota-hiace-commuter-deluxe-white': { left: 0, top: 0.42, width: 1 },
  'toyota-hiace-gl-grandia-black': { left: 0, top: 0.44, width: 1 },
};
for (const [name, c] of Object.entries(fleetCrops)) {
  const file = path.join(SRC, 'fleet-cj', `${name}.jpg`);
  const { width: W, height: H } = await sharp(file).metadata();
  const w = Math.round(W * c.width);
  const h = Math.min(Math.round(w / 1.5), H);
  const left = Math.min(Math.round(W * c.left), W - w);
  const top = Math.min(Math.round(H * c.top), H - h);
  const cropped = sharp(await sharp(file).extract({ left, top, width: w, height: h }).toBuffer());
  await variants(cropped, `fleet-${name}`, [640, 1024].filter((x) => x <= w));
}

// Toyota Fortuner: cropped from CJ Car Rentals' own fleet line-up photo (original website).
{
  const file = path.join(SRC, 'fleet-lineup-front.jpg');
  const cropped = sharp(await sharp(file).extract({ left: 520, top: 430, width: 600, height: 400 }).toBuffer());
  await variants(cropped, 'fleet-toyota-fortuner-white', [600]);
}

/* ---------- Open Graph image ---------- */

await sharp(path.join(SRC, 'fleet-lineup-angle.jpg'))
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(OUT, 'og-cj-car-rentals.jpg'));

/* ---------- logo + favicons (resized only, never recolored or redrawn) ---------- */

for (const size of [64, 128, 192]) {
  await sharp(LOGO).resize(size, size, { fit: 'contain' }).png({ compressionLevel: 9 }).toFile(path.join(OUT, `logo-cj-car-rentals-${size}.png`));
}
await sharp(LOGO).resize(32, 32, { fit: 'contain', kernel: 'lanczos3' }).png().toFile('public/favicon-32.png');
await sharp(LOGO).resize(180, 180, { fit: 'contain' }).png().toFile('public/apple-touch-icon.png');
await sharp(LOGO).resize(512, 512, { fit: 'contain' }).png().toFile('public/icon-512.png');

console.log('done');
