// Оптимизирует реальные фотографии детского сада (запуск: node scripts/optimize-photos.mjs).
//
// Оригиналы лежат в папке photos/ (в сайт не попадают). Скрипт создаёт WebP
// в двух размерах — для превью и для полноэкранного просмотра — без кадрирования,
// с сохранением исходных пропорций:
//   photos/main-page.jpeg → public/images/hero/main-page-{800,1600}.webp
//   photos/<имя>.jpeg     → public/images/gallery/<имя>-{640,1280}.webp
// После добавления нового фото запустите скрипт и добавьте запись в galleryPhotos (src/config/site.ts).
import sharp from "sharp";
import { mkdirSync, readdirSync } from "node:fs";
import { parse } from "node:path";

const SRC = "photos";
const files = readdirSync(SRC).filter((f) => /\.(jpe?g|png|webp|heic)$/i.test(f));

for (const file of files) {
  const { name } = parse(file);
  const isHero = name === "main-page";
  const dir = isHero ? "public/images/hero" : "public/images/gallery";
  const widths = isHero ? [800, 1600] : [640, 1280];
  mkdirSync(dir, { recursive: true });

  const input = sharp(`${SRC}/${file}`).rotate(); // учитывает EXIF-ориентацию
  const meta = await input.metadata();
  for (const w of widths) {
    const out = `${dir}/${name}-${w}.webp`;
    const info = await input
      .clone()
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 80, effort: 6, smartSubsample: true })
      .toFile(out);
    console.log(`✔ ${out}  ${info.width}×${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
  }
  console.log(`  исходник ${meta.width}×${meta.height}`);
}
