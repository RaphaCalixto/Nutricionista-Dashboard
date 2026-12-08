import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const assetsDir = path.resolve(__dirname, '..', 'assets');

fs.mkdirSync(assetsDir, { recursive: true });

// 1024x1024 full-bleed icon (used for legacy icons & store listing source)
const iconOnlySvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <defs>
    <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#059669" />
      <stop offset="50%" stop-color="#10b981" />
      <stop offset="100%" stop-color="#0d9488" />
    </linearGradient>
    <filter id="shadow" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="14" stdDeviation="20" flood-color="#064e3b" flood-opacity="0.32" />
    </filter>
  </defs>
  <rect width="1024" height="1024" fill="url(#bgGrad)" />
  <g filter="url(#shadow)" transform="translate(212, 224) scale(2)">
    <path d="M150 260 C150 260 20 180 20 95 C20 40 60 10 110 10 C135 10 145 25 150 35 C155 25 165 10 190 10 C240 10 280 40 280 95 C280 180 150 260 150 260 Z" fill="#ffffff" />
    <path d="M150 45 C150 45 190 85 190 135 C190 170 165 195 150 205 C135 195 110 170 110 135 C110 85 150 45 150 45 Z" fill="#059669" opacity="0.92" />
    <path d="M150 80 L150 185" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" />
    <path d="M150 115 C162 105 175 110 175 110" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" fill="none" />
    <path d="M150 145 C138 135 125 140 125 140" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" fill="none" />
  </g>
</svg>`;

// 1024x1024 adaptive icon foreground (transparent background, safe-zone centered)
const iconForegroundSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <defs>
    <filter id="fgShadow" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="12" stdDeviation="16" flood-color="#064e3b" flood-opacity="0.28" />
    </filter>
  </defs>
  <g filter="url(#fgShadow)" transform="translate(272, 286) scale(1.6)">
    <path d="M150 260 C150 260 20 180 20 95 C20 40 60 10 110 10 C135 10 145 25 150 35 C155 25 165 10 190 10 C240 10 280 40 280 95 C280 180 150 260 150 260 Z" fill="#ffffff" />
    <path d="M150 45 C150 45 190 85 190 135 C190 170 165 195 150 205 C135 195 110 170 110 135 C110 85 150 45 150 45 Z" fill="#059669" opacity="0.92" />
    <path d="M150 80 L150 185" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" />
    <path d="M150 115 C162 105 175 110 175 110" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" fill="none" />
    <path d="M150 145 C138 135 125 140 125 140" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" fill="none" />
  </g>
</svg>`;

// 1024x1024 adaptive icon background
const iconBackgroundSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <defs>
    <linearGradient id="bgOnlyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#059669" />
      <stop offset="50%" stop-color="#10b981" />
      <stop offset="100%" stop-color="#0d9488" />
    </linearGradient>
  </defs>
  <rect width="1024" height="1024" fill="url(#bgOnlyGrad)" />
</svg>`;

// 2732x2732 splash screen (dark slate with emerald emblem centered)
const splashSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2732 2732" width="2732" height="2732">
  <defs>
    <radialGradient id="splashGlow" cx="50%" cy="48%" r="36%">
      <stop offset="0%" stop-color="#059669" stop-opacity="0.28" />
      <stop offset="100%" stop-color="#0f172a" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="badgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#059669" />
      <stop offset="50%" stop-color="#10b981" />
      <stop offset="100%" stop-color="#0d9488" />
    </linearGradient>
  </defs>
  <rect width="2732" height="2732" fill="#0f172a" />
  <rect width="2732" height="2732" fill="url(#splashGlow)" />
  <rect x="1086" y="1086" width="560" height="560" rx="140" fill="url(#badgeGrad)" />
  <g transform="translate(1196, 1206) scale(1.133)">
    <path d="M150 260 C150 260 20 180 20 95 C20 40 60 10 110 10 C135 10 145 25 150 35 C155 25 165 10 190 10 C240 10 280 40 280 95 C280 180 150 260 150 260 Z" fill="#ffffff" />
    <path d="M150 45 C150 45 190 85 190 135 C190 170 165 195 150 205 C135 195 110 170 110 135 C110 85 150 45 150 45 Z" fill="#059669" opacity="0.92" />
    <path d="M150 80 L150 185" stroke="#ffffff" stroke-width="5.5" stroke-linecap="round" />
    <path d="M150 115 C162 105 175 110 175 110" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" fill="none" />
    <path d="M150 145 C138 135 125 140 125 140" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" fill="none" />
  </g>
</svg>`;

async function run() {
  console.log('Generating Capacitor source assets in assets/...');

  await sharp(Buffer.from(iconOnlySvg)).png().toFile(path.join(assetsDir, 'icon-only.png'));
  await sharp(Buffer.from(iconForegroundSvg)).png().toFile(path.join(assetsDir, 'icon-foreground.png'));
  await sharp(Buffer.from(iconBackgroundSvg)).png().toFile(path.join(assetsDir, 'icon-background.png'));
  await sharp(Buffer.from(splashSvg)).png().toFile(path.join(assetsDir, 'splash.png'));
  await sharp(Buffer.from(splashSvg)).png().toFile(path.join(assetsDir, 'splash-dark.png'));

  console.log('✓ Source assets generated successfully!');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
