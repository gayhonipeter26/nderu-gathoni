import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

async function generateOgImage() {
  const width = 1200;
  const height = 630;

  // Background SVG with dark aesthetic, neon green accents, and typography
  const svgText = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#080808" />
        <stop offset="60%" stop-color="#0e0e0e" />
        <stop offset="100%" stop-color="#141414" />
      </linearGradient>
      <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#39FF14" />
        <stop offset="100%" stop-color="#00E5FF" />
      </linearGradient>
      <radialGradient id="glow" cx="85%" cy="30%" r="40%">
        <stop offset="0%" stop-color="rgba(57, 255, 20, 0.15)" />
        <stop offset="100%" stop-color="rgba(0, 0, 0, 0)" />
      </radialGradient>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255, 255, 255, 0.03)" stroke-width="1"/>
      </pattern>
    </defs>

    <!-- Base Canvas -->
    <rect width="${width}" height="${height}" fill="url(#bgGrad)" />
    <rect width="${width}" height="${height}" fill="url(#grid)" />
    <rect width="${width}" height="${height}" fill="url(#glow)" />

    <!-- Corner Branding Marks -->
    <text x="80" y="80" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" fill="#39FF14" letter-spacing="4">ARCHITECTURAL ARCHIVE // 2026</text>
    <text x="1120" y="80" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="600" fill="#666" letter-spacing="3">NAIROBI, KENYA</text>

    <!-- Border Accent Line -->
    <line x1="80" y1="105" x2="1120" y2="105" stroke="rgba(255,255,255,0.08)" stroke-width="1" />

    <!-- Main Title & Identity -->
    <text x="80" y="240" font-family="Plus Jakarta Sans, sans-serif" font-size="64" font-weight="900" fill="#ffffff" letter-spacing="-1">NDERU GATHONI</text>

    <!-- Role / Tagline -->
    <text x="80" y="315" font-family="Plus Jakarta Sans, sans-serif" font-size="28" font-weight="700" fill="url(#accentGrad)" letter-spacing="1">FULL-STACK ARCHITECT &amp; VISUAL DESIGNER</text>

    <!-- Description -->
    <text x="80" y="380" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="400" fill="#999999">
      High-Performance SaaS Engineering · Distributed Systems · Architectural Minimalism
    </text>
    <text x="80" y="415" font-family="Plus Jakarta Sans, sans-serif" font-size="20" font-weight="400" fill="#777777">
      Founder of Shutter Bebz Photography &amp; MDE Systems
    </text>

    <!-- Skills Badges -->
    <rect x="80" y="480" width="130" height="38" rx="6" fill="#181818" stroke="rgba(255,255,255,0.12)" />
    <text x="145" y="504" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#39FF14">VUE 3 // TS</text>

    <rect x="225" y="480" width="145" height="38" rx="6" fill="#181818" stroke="rgba(255,255,255,0.12)" />
    <text x="297" y="504" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#ffffff">LARAVEL / PHP</text>

    <rect x="385" y="480" width="180" height="38" rx="6" fill="#181818" stroke="rgba(255,255,255,0.12)" />
    <text x="475" y="504" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#ffffff">CLOUD ARCHITECTURE</text>

    <rect x="580" y="480" width="150" height="38" rx="6" fill="#181818" stroke="rgba(255,255,255,0.12)" />
    <text x="655" y="504" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#00E5FF">VISUAL DESIGN</text>

    <!-- Bottom Domain Bar -->
    <line x1="80" y1="560" x2="1120" y2="560" stroke="rgba(255,255,255,0.08)" stroke-width="1" />
    <text x="80" y="595" font-family="Plus Jakarta Sans, sans-serif" font-size="15" font-weight="700" fill="#ffffff" letter-spacing="2">NDERUGATHONI.TECH</text>
    <text x="1120" y="595" text-anchor="end" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="500" fill="#555">EXPLORE THE 2026 MASTER ARCHIVE</text>
  </svg>
  `;

  const outputDir = path.resolve('public');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const svgBuffer = Buffer.from(svgText);
  await sharp(svgBuffer)
    .jpeg({ quality: 90 })
    .toFile(path.join(outputDir, 'og-image.jpg'));

  // Also create a copy for twitter card
  fs.copyFileSync(path.join(outputDir, 'og-image.jpg'), path.join(outputDir, 'twitter-card.jpg'));

  console.log('✅ Generated public/og-image.jpg and public/twitter-card.jpg (1200x630)');
}

generateOgImage().catch(console.error);
