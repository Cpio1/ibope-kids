// После `next build`: гарантирует наличие .nojekyll в out/ (GitHub Pages не должен
// обрабатывать папку _next через Jekyll) и проверяет, что экспорт создан.
import { existsSync, writeFileSync } from "node:fs";

if (!existsSync("out/index.html")) {
  console.error("✖ out/index.html не найден — статический экспорт не создан.");
  process.exit(1);
}
writeFileSync("out/.nojekyll", "");
console.log("✔ Статический сайт готов в папке out/");
