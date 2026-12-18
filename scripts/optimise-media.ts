/**
 * Image optimisation pipeline for Il Casino Casalino.
 *
 *   media-originals/{shared-area,images}/<src>  ->  public/media/images/<id>-<width>.webp
 *
 * Deterministic, safe to run repeatedly, never enlarges, strips metadata and
 * corrects EXIF orientation. Only the curated files listed in IMAGE_CONFIG are
 * processed; anything else in the source folders is left untouched.
 *
 * Run with:  npm run media:optimise
 */

import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp, { type Metadata } from "sharp";

// Source folders (gitignored, never served). `shared-area` holds the new
// professional photos; `images` holds the earlier originals still in use.
const SOURCE_DIRS = {
  shared: path.resolve("media-originals/shared-area"),
  legacy: path.resolve("media-originals/images"),
  // Past-event photos, one subfolder per event.
  events: path.resolve("media-originals/events"),
} as const;
type SourceKey = keyof typeof SOURCE_DIRS;

const OUT_DIR = path.resolve("public/media/images");
const MANIFEST = path.resolve("media-manifest.json");

const WEBP_QUALITY = 78;

// Role-based widths — only sizes that are actually useful for each role.
// next/image derives the responsive srcset from the master, so pre-generating
// smaller widths would just create unused files.
const ROLE_WIDTHS = {
  // 1280 (gallery reuse), 1600 (OG image), 2560 (hero master for next/image).
  hero: [1280, 1600, 2560],
  gallery: [1280],
  // Small portrait avatar (1x/2x) — the host profile photo, shown in a circle.
  profile: [400, 800],
  // Portrait event photos (WhatsApp exports, 900–1280px wide). 900 is the
  // narrowest source, so every photo gets the same master without enlarging.
  event: [900],
} as const;

type Role = keyof typeof ROLE_WIDTHS;

// Curated set only, in a deliberate order. `id` is the output basename so
// components never depend on the (sometimes messy) source filenames.
// `trim` crops uniform letterbox bars baked into some phone exports.
// `rotate` fixes a photo saved sideways without an EXIF orientation tag.
// `crop` centre-crops a photo to its reel's shape: every event reel is 4:5
// portrait, so the carousels on the events page all match.
const PORTRAIT = { aspect: 4 / 5 };
const COVER = { aspect: 4 / 3 };

const IMAGE_CONFIG: {
  file: string;
  from: SourceKey;
  id: string;
  role: Role;
  trim?: boolean;
  rotate?: 90 | 180 | 270;
  crop?: { aspect: number };
}[] = [
  // Hero — the arched stone entrance gate.
  { file: "gate-entrance.jpg", from: "legacy", id: "gate-entrance", role: "hero" },
  // Shared-area gallery reel (deliberate order: exteriors → interiors → dining → garden → setting).
  { file: "pool.jpg", from: "legacy", id: "pool", role: "gallery" },
  { file: "courtyard.jpg", from: "legacy", id: "courtyard", role: "gallery" },
  { file: "angle.jpg", from: "shared", id: "angle", role: "gallery" },
  { file: "bell.jpg", from: "shared", id: "bell", role: "gallery" },
  { file: "chimney.jpg", from: "shared", id: "chimney", role: "gallery" },
  { file: "living-room-1.jpg", from: "shared", id: "living-room", role: "gallery" },
  { file: "fireplace.jpg", from: "legacy", id: "fireplace", role: "gallery" },
  { file: "billiard.jpg", from: "legacy", id: "billiard", role: "gallery" },
  { file: "kitchen.jpg", from: "shared", id: "kitchen", role: "gallery" },
  { file: "coffe-1.jpg", from: "shared", id: "coffee", role: "gallery" },
  { file: "dinner-table.jpg", from: "legacy", id: "dinner-table", role: "gallery" },
  { file: "outdoor-eating.jpg", from: "legacy", id: "outdoor-eating", role: "gallery" },
  { file: "orto.jpg", from: "shared", id: "orto", role: "gallery" },
  { file: "orto-1.jpg", from: "shared", id: "orto-1", role: "gallery" },
  { file: "trees.jpg", from: "shared", id: "trees", role: "gallery" },
  { file: "flower-2.jpg", from: "shared", id: "flower", role: "gallery" },
  { file: "cactus.jpg", from: "shared", id: "cactus", role: "gallery" },
  { file: "francavilla_fontana-casale_casalino@@010022.jpg", from: "shared", id: "francavilla", role: "gallery" },
  // Host portrait — Simona, shown as a circular profile photo in the About section.
  { file: "host.jpg", from: "legacy", id: "host", role: "profile" },
  // Past event — yoga evening under the stars, ordered dusk → night. The
  // 4-photo collage (PHOTO-2026-09-09-08-32-52 3.jpg) is left out: it repeats
  // shots already in the reel.
  { file: "yoga/PHOTO-2026-09-09-08-32-51.jpg", from: "events", id: "yoga-1", role: "event" },
  { file: "yoga/PHOTO-2026-09-09-08-32-52.jpg", from: "events", id: "yoga-2", role: "event" },
  { file: "yoga/PHOTO-2026-09-09-08-32-51 2.jpg", from: "events", id: "yoga-3", role: "event" },
  { file: "yoga/PHOTO-2026-09-09-08-32-51 4.jpg", from: "events", id: "yoga-4", role: "event" },
  { file: "yoga/PHOTO-2026-09-09-08-32-52 2.jpg", from: "events", id: "yoga-5", role: "event" },
  { file: "yoga/PHOTO-2026-09-09-08-32-51 5.jpg", from: "events", id: "yoga-6", role: "event" },
  { file: "yoga/PHOTO-2026-09-09-08-32-52 5.jpg", from: "events", id: "yoga-7", role: "event" },
  { file: "yoga/PHOTO-2026-09-09-08-32-52 6.jpg", from: "events", id: "yoga-8", role: "event", trim: true },
  { file: "yoga/PHOTO-2026-09-09-08-32-51 6.jpg", from: "events", id: "yoga-9", role: "event" },
  { file: "yoga/PHOTO-2026-09-09-08-32-52 4.jpg", from: "events", id: "yoga-10", role: "event" },
  { file: "yoga/PHOTO-2026-09-09-08-32-51 3.jpg", from: "events", id: "yoga-11", role: "event" },
  // Past event — Skincare Ritual, ordered as the afternoon ran: welcome and
  // products → the set table → the lesson → the seasonal tasting. A landscape
  // shoot, cropped to the same 4:5 as the yoga reel.
  { file: "skincare/PCLA0993.jpg", from: "events", id: "skincare-1", role: "event", crop: PORTRAIT },
  { file: "skincare/PCLA1174.jpg", from: "events", id: "skincare-2", role: "event", crop: PORTRAIT },
  { file: "skincare/PCLA1145.jpg", from: "events", id: "skincare-3", role: "event", crop: PORTRAIT },
  { file: "skincare/PCLA1146.jpg", from: "events", id: "skincare-4", role: "event", crop: PORTRAIT },
  { file: "skincare/PCLA2749.jpg", from: "events", id: "skincare-5", role: "event", rotate: 270, crop: PORTRAIT },
  { file: "skincare/PCLA2121.jpg", from: "events", id: "skincare-6", role: "event", crop: PORTRAIT },
  { file: "skincare/PCLA2137.jpg", from: "events", id: "skincare-7", role: "event", crop: PORTRAIT },
  { file: "skincare/PCLA2708.jpg", from: "events", id: "skincare-8", role: "event", crop: PORTRAIT },
  { file: "skincare/PCLA1053.jpg", from: "events", id: "skincare-9", role: "event", crop: PORTRAIT },
  { file: "skincare/PCLA1162.jpg", from: "events", id: "skincare-10", role: "event", crop: PORTRAIT },
  { file: "skincare/PCLA1165.jpg", from: "events", id: "skincare-11", role: "event", crop: PORTRAIT },
  // Past event — Face Yoga masterclass by the fire. Phone photos (HEICs
  // converted to JPEG); 4.jpg, a closed door, is left out.
  { file: "face-yoga/6.jpg", from: "events", id: "face-yoga-1", role: "event", crop: PORTRAIT },
  { file: "face-yoga/2.jpg", from: "events", id: "face-yoga-2", role: "event", crop: PORTRAIT },
  { file: "face-yoga/10.jpg", from: "events", id: "face-yoga-3", role: "event", crop: PORTRAIT },
  { file: "face-yoga/8.jpg", from: "events", id: "face-yoga-4", role: "event", crop: PORTRAIT },
  { file: "face-yoga/3.jpg", from: "events", id: "face-yoga-5", role: "event", crop: PORTRAIT },
  { file: "face-yoga/5.jpg", from: "events", id: "face-yoga-6", role: "event", crop: PORTRAIT },
  { file: "face-yoga/9.jpg", from: "events", id: "face-yoga-7", role: "event", crop: PORTRAIT },
  { file: "face-yoga/11.jpg", from: "events", id: "face-yoga-8", role: "event", crop: PORTRAIT },
  { file: "face-yoga/7.jpg", from: "events", id: "face-yoga-9", role: "event", crop: PORTRAIT },
  { file: "face-yoga/1.jpg", from: "events", id: "face-yoga-10", role: "event", crop: PORTRAIT },
  // Past event — "Chi assaggia?" wine tasting: setting → pouring → guests → food.
  { file: "chi-assaggia/ChiAssaggia-162.jpg", from: "events", id: "chi-assaggia-1", role: "event", crop: PORTRAIT },
  { file: "chi-assaggia/ChiAssaggia-32.jpg", from: "events", id: "chi-assaggia-2", role: "event", crop: PORTRAIT },
  { file: "chi-assaggia/ChiAssaggia-77.jpg", from: "events", id: "chi-assaggia-3", role: "event", crop: PORTRAIT },
  { file: "chi-assaggia/ChiAssaggia-140.jpg", from: "events", id: "chi-assaggia-4", role: "event", crop: PORTRAIT },
  { file: "chi-assaggia/ChiAssaggia-109.jpg", from: "events", id: "chi-assaggia-5", role: "event", crop: PORTRAIT },
  { file: "chi-assaggia/ChiAssaggia-117.jpg", from: "events", id: "chi-assaggia-6", role: "event", crop: PORTRAIT },
  { file: "chi-assaggia/ChiAssaggia-58.jpg", from: "events", id: "chi-assaggia-7", role: "event", crop: PORTRAIT },
  { file: "chi-assaggia/ChiAssaggia-125.jpg", from: "events", id: "chi-assaggia-8", role: "event", crop: PORTRAIT },
  { file: "chi-assaggia/ChiAssaggia-122.jpg", from: "events", id: "chi-assaggia-9", role: "event", crop: PORTRAIT },
  { file: "chi-assaggia/ChiAssaggia-154.jpg", from: "events", id: "chi-assaggia-10", role: "event", crop: PORTRAIT },
  { file: "chi-assaggia/ChiAssaggia-165.jpg", from: "events", id: "chi-assaggia-11", role: "event", crop: PORTRAIT },
  // Event covers — one photo per event for the home-page events reel, cropped
  // to the 4:3 of that carousel's slides. Only these load on the home page.
  { file: "yoga/PHOTO-2026-09-09-08-32-52 2.jpg", from: "events", id: "yoga-cover", role: "gallery", crop: COVER },
  { file: "skincare/PCLA1146.jpg", from: "events", id: "skincare-cover", role: "gallery", crop: COVER },
  { file: "face-yoga/7.jpg", from: "events", id: "face-yoga-cover", role: "gallery", crop: COVER },
  { file: "chi-assaggia/ChiAssaggia-77.jpg", from: "events", id: "chi-assaggia-cover", role: "gallery", crop: COVER },
];

function fmtBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

interface OutputRecord {
  file: string;
  width: number;
  height: number;
  bytes: number;
}
interface ManifestEntry {
  source: string;
  id: string;
  role: Role;
  sourceBytes: number;
  sourceWidth: number;
  sourceHeight: number;
  outputs: OutputRecord[];
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  const manifest: ManifestEntry[] = [];
  let totalSrc = 0;
  let totalOut = 0;

  for (const { file, from, id, role, trim, rotate, crop } of IMAGE_CONFIG) {
    const srcPath = path.join(SOURCE_DIRS[from], file);
    if (!existsSync(srcPath)) {
      console.error(`✗ Missing source, skipping: ${from}/${file}`);
      continue;
    }

    const raw = await readFile(srcPath);
    let srcBuf = trim
      ? await sharp(raw, { failOn: "error" }).rotate().trim({ background: "#000000", threshold: 20 }).toBuffer()
      : raw;
    if (rotate) srcBuf = await sharp(srcBuf, { failOn: "error" }).rotate(rotate).toBuffer();
    const srcBytes = raw.length;
    let meta: Metadata;
    try {
      meta = await sharp(srcBuf, { failOn: "error" }).metadata();
    } catch {
      console.error(`✗ Unreadable image, skipping: ${from}/${file}`);
      continue;
    }
    // EXIF orientation can swap reported width/height; normalise to displayed.
    const oriented = meta.orientation && meta.orientation >= 5;
    const srcW = (oriented ? meta.height : meta.width) ?? 0;
    const srcH = (oriented ? meta.width : meta.height) ?? 0;

    const outputs: OutputRecord[] = [];

    console.log(`\n${id}  (${file}, ${srcW}×${srcH}, ${fmtBytes(srcBytes)}, role=${role})`);
    for (const width of ROLE_WIDTHS[role]) {
      if (width > srcW) {
        console.log(`  · ${width}w skipped (would enlarge)`);
        continue;
      }
      const outName = `${id}-${width}.webp`;
      const outPath = path.join(OUT_DIR, outName);
      const info = await sharp(srcBuf, { failOn: "error" })
        .rotate() // apply EXIF orientation, then metadata is stripped by default
        .resize(
          crop
            ? { width, height: Math.round(width / crop.aspect), fit: "cover", withoutEnlargement: true }
            : { width, withoutEnlargement: true },
        )
        .webp({ quality: WEBP_QUALITY, effort: 5 })
        .toFile(outPath);
      const outBytes = (await stat(outPath)).size;
      outputs.push({ file: `media/images/${outName}`, width: info.width, height: info.height, bytes: outBytes });
      totalOut += outBytes;
      const flag = outBytes > 500 * 1024 ? "  ⚠ >500KB" : "";
      console.log(`  → ${outName}  ${info.width}×${info.height}  ${fmtBytes(outBytes)}${flag}`);
    }

    totalSrc += srcBytes;
    manifest.push({ source: `${from}/${file}`, id, role, sourceBytes: srcBytes, sourceWidth: srcW, sourceHeight: srcH, outputs });
  }

  await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
  console.log(`\nManifest written: ${path.relative(process.cwd(), MANIFEST)}`);
  console.log(`Source total: ${fmtBytes(totalSrc)}  →  Output total: ${fmtBytes(totalOut)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
