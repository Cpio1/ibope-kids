// Генерирует favicon.png, apple-touch-icon.png и og-image.png из SVG (запуск: node scripts/generate-images.mjs).
// Готовые файлы уже лежат в public/ — запускать нужно только после изменения дизайна.
import sharp from "sharp";
import { readFileSync } from "node:fs";

const favicon = readFileSync("public/favicon.svg");
await sharp(favicon, { density: 600 }).resize(64, 64).png().toFile("public/favicon.png");

const touch = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180"><rect width="180" height="180" fill="#FFF8EF"/><g transform="translate(18 18) scale(2.25)">${favicon
  .toString()
  .replace(/<\/?svg[^>]*>/g, "")}</g></svg>`;
await sharp(Buffer.from(touch)).png().toFile("public/apple-touch-icon.png");

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FFF8EF"/>
  <path d="M960 -60c160 20 300 140 280 300s-160 230-300 200-230-150-200-290 60-230 220-210z" fill="#65CDB1"/>
  <path d="M-80 470c90-80 260-60 320 30s20 200-110 210-300-150-210-240z" fill="#FFE3DC"/>
  <g transform="translate(860 360)">
    <rect x="-150" y="-10" width="120" height="120" rx="28" fill="#FF8066" transform="rotate(-8)"/>
    <rect x="0" y="20" width="120" height="120" rx="28" fill="#FFD66B" transform="rotate(6)"/>
    <rect x="-80" y="-130" width="120" height="120" rx="28" fill="#FFFFFF" transform="rotate(-3)"/>
  </g>
  <circle cx="1060" cy="110" r="56" fill="#FFD66B"/>
  <path d="M120 140 l10 22 24 3 -18 16 5 24 -21 -12 -21 12 5 -24 -18 -16 24 -3z" fill="#FFD66B"/>
  <text x="96" y="330" font-family="Arial Rounded MT Bold, Helvetica Neue, Arial, sans-serif" font-weight="800" font-size="170" fill="#253238">
    <tspan fill="#65CDB1">i</tspan><tspan fill="#FF8066">B</tspan>ópe
  </text>
  <path d="M100 372 q20 -18 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#FFD66B" stroke-width="10" stroke-linecap="round"/>
  <text x="100" y="470" font-family="Helvetica Neue, Arial, sans-serif" font-weight="700" font-size="44" fill="#55656C">Балабақша · Детский сад</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile("public/og-image.png");
console.log("✔ favicon.png, apple-touch-icon.png, og-image.png");
