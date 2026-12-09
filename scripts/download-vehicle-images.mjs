// Downloads real photos for each vehicle from Wikimedia Commons.
// Run: node scripts/download-vehicle-images.mjs
// Output: public/images/vehicles/{id}-1.jpg (up to -2, -3 if more found)
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const outDir = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images', 'vehicles');
mkdirSync(outDir, { recursive: true });

const UA = 'DriveNest-Frontend/1.0 (demo image fetch; contact: dev@example.com)';

const TARGETS = [
  { id: 'v1', queries: ['BMW 3 Series G20', 'BMW 3 Series sedan', 'BMW F30'] },
  { id: 'v2', queries: ['Toyota Fortuner', 'Toyota Land Cruiser Prado', 'Toyota Fortuner SUV'] },
  { id: 'v3', queries: ['Hyundai Creta', 'Hyundai Tucson compact SUV'] },
  { id: 'v4', queries: ['Tesla Model 3', 'Tesla Model 3 2020'] },
  { id: 'v5', queries: ['Porsche 911 Carrera', 'Porsche 911', 'Porsche 992'] },
  { id: 'v6', queries: ['Maruti Suzuki Swift', 'Swift VXi', 'Maruti Swift'] },
  { id: 'v7', queries: ['Mercedes-Benz C-Class W205', 'Mercedes C-Class', 'Mercedes W205'] },
  { id: 'v8', queries: ['Tata Harrier', 'Tata SUV Harrier', 'Tata Safari'] },
  { id: 'b1', queries: ['Royal Enfield Himalayan', 'Royal Enfield Himalayan 450', 'Royal Enfield'] },
  { id: 'b2', queries: ['KTM 390 Duke', 'KTM Duke 390', 'KTM 390'] },
  { id: 'b3', queries: ['Yamaha R15', 'Yamaha YZF-R15', 'Yamaha R15 sport'] },
  { id: 'b4', queries: ['Vespa Primavera', 'Vespa scooter', 'Vespa 125'] },
  { id: 'b5', queries: ['Harley-Davidson Iron 883', 'Harley-Davidson Iron 883', 'Harley Davidson Sportster 883'] },
];

async function searchCommons(query, limit = 8) {
  const url =
    'https://commons.wikimedia.org/w/api.php?' +
    new URLSearchParams({
      action: 'query',
      format: 'json',
      generator: 'search',
      gsrnamespace: '6',
      gsrsearch: query,
      gsrlimit: String(limit),
      prop: 'imageinfo',
      iiprop: 'url|size|mime',
      iiurlwidth: '900',
    });
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`Commons API ${res.status} for "${query}"`);
  const json = await res.json();
  const pages = Object.values(json?.query?.pages ?? {});
  return pages
    .map((p) => {
      const info = p.imageinfo?.[0];
      return info && info.mime?.startsWith('image/jpeg') && info.width >= 640
        ? { file: p.title, thumb: info.thumburl, orig: info.url, w: info.width }
        : null;
    })
    .filter(Boolean);
}

async function download(url, dest) {
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`download ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 10_000 || buf[0] !== 0xff || buf[1] !== 0xd8) {
    throw new Error('not a JPEG (size or magic bytes)');
  }
  writeFileSync(dest, buf);
  return buf.length;
}

for (const t of TARGETS) {
  let found = [];
  for (const q of t.queries) {
    try {
      const res = await searchCommons(q);
      // prefer the first two distinct files
      const seen = new Set();
      found = res.filter((r) => (seen.has(r.file) ? false : (seen.add(r.file), true))).slice(0, 3);
      if (found.length > 0) break;
      console.log(`[${t.id}] no hits for "${q}", trying next…`);
    } catch (e) {
      console.log(`[${t.id}] search error for "${q}": ${e.message}`);
    }
  }
  if (found.length === 0) {
    console.log(`[${t.id}] FAILED — no usable photo found, skipping (previous files kept)`);
    continue;
  }
  // Remove old SVGs for this id so nothing stale lingers
  for (const f of ['1', '2', '3']) {
    rmSync(join(outDir, `${t.id}-${f}.svg`), { force: true });
  }
  for (const f of ['2.jpg', '3.jpg']) rmSync(join(outDir, `${t.id}-${f}`), { force: true });
  const names = found.length >= 2 ? [found[0], found[1]] : [found[0]];
  for (let i = 0; i < names.length; i++) {
    const dest = join(outDir, `${t.id}-${i + 1}.jpg`);
    try {
      const bytes = await download(names[i].thumb, dest);
      console.log(`[${t.id}] ${i + 1}: ${names[i].file} (${Math.round(bytes / 1024)} KB)`);
    } catch (e) {
      console.log(`[${t.id}] ${i + 1}: download failed (${e.message})`);
    }
  }
}
console.log('Done. Check public/images/vehicles/ — each id should have at least -1.jpg.');
