/**
 * Image Optimization Script
 * Compresses raw DSLR photos (~700 MB) → web-ready JPEG (~50 MB total)
 * Output: public/gallery/*.jpg (served as static files, NOT bundled)
 *
 * Run: node scripts/optimize-images.mjs
 */

import sharp from 'sharp';
import { readdir, mkdir, access } from 'fs/promises';
import { join, extname, basename } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const ROOT = join(__dirname, '..');

const INPUT_DIR  = join(ROOT, 'src', 'assets', 'shutter');
const OUTPUT_DIR = join(ROOT, 'public', 'gallery');

const SUPPORTED = new Set(['.jpg', '.jpeg', '.png', '.JPG', '.JPEG', '.PNG']);
const MAX_WIDTH  = 1920;   // px — max long edge
const QUALITY    = 82;     // JPEG quality (80–85 is visually lossless)

// Ensure output directory exists
async function ensureDir(dir) {
  try {
    await access(dir);
  } catch {
    await mkdir(dir, { recursive: true });
    console.log(`✓ Created output directory: ${dir}`);
  }
}

async function optimizeImage(inputPath, outputPath) {
  try {
    const info = await sharp(inputPath)
      .rotate()                     // auto-rotate from EXIF
      .resize({ width: MAX_WIDTH, height: MAX_WIDTH, fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: QUALITY, mozjpeg: true, progressive: true })
      .toFile(outputPath);

    return info;
  } catch (err) {
    throw new Error(`Failed to process ${basename(inputPath)}: ${err.message}`);
  }
}

async function run() {
  await ensureDir(OUTPUT_DIR);

  const entries = await readdir(INPUT_DIR);
  const images  = entries.filter(f => SUPPORTED.has(extname(f)));

  if (images.length === 0) {
    console.log('No supported images found in', INPUT_DIR);
    return;
  }

  console.log(`\n📷 Optimizing ${images.length} images from src/assets/shutter/`);
  console.log(`   → Output: public/gallery/  (max ${MAX_WIDTH}px, JPEG q${QUALITY})\n`);

  let totalInputBytes  = 0;
  let totalOutputBytes = 0;
  let errors = 0;

  for (const filename of images) {
    const inputPath  = join(INPUT_DIR, filename);
    // Always output as .jpg
    const outputName = basename(filename, extname(filename)).replace(/\s+/g, '_') + '.jpg';
    const outputPath = join(OUTPUT_DIR, outputName);

    try {
      const { size: inputSize } = await import('fs').then(fs =>
        Promise.resolve(fs.statSync(inputPath))
      );

      const info = await optimizeImage(inputPath, outputPath);

      totalInputBytes  += inputSize;
      totalOutputBytes += info.size;

      const savedPct = (((inputSize - info.size) / inputSize) * 100).toFixed(0);
      const inputMB  = (inputSize  / 1048576).toFixed(1);
      const outputMB = (info.size  / 1048576).toFixed(1);

      console.log(`  ✓ ${filename.padEnd(30)} ${inputMB.padStart(6)}MB → ${outputMB.padStart(6)}MB  (${savedPct}% saved)`);
    } catch (err) {
      console.error(`  ✗ ${filename}: ${err.message}`);
      errors++;
    }
  }

  const totalIn  = (totalInputBytes  / 1048576).toFixed(1);
  const totalOut = (totalOutputBytes / 1048576).toFixed(1);
  const savedPct = (((totalInputBytes - totalOutputBytes) / totalInputBytes) * 100).toFixed(0);

  console.log('\n' + '─'.repeat(60));
  console.log(`📊 TOTAL: ${totalIn} MB  →  ${totalOut} MB  (${savedPct}% reduction)`);
  if (errors > 0) console.log(`⚠️  ${errors} file(s) failed to process.`);
  console.log('\n✅ Done. Images are now in public/gallery/');
  console.log('   Update your gallery URL paths to: /gallery/<filename>.jpg');
}

run().catch(err => {
  console.error('\n❌ Fatal error:', err.message);
  process.exit(1);
});
