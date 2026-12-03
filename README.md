# iBópe — сайт детского сада

Статический лендинг на **Next.js (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion + Lucide**.
Два языка (қазақша — по умолчанию, русский), без backend — папку `out/` можно разместить на GitHub Pages или любом обычном хостинге.

## Локальный запуск

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # проверка TypeScript
npm run lint         # проверка ESLint
npm run build        # статическая сборка в out/
npm start            # просмотр готовой сборки из out/
```

Требуется Node.js 20.9+.

## Где что редактировать

| Что | Файл |
|---|---|
| Телефон, WhatsApp, адрес, режим работы, Instagram | `src/config/site.ts` → `kindergarten`, `contacts` |
| Названия и возраст групп | `src/config/site.ts` → `groups` |
| Фотографии галереи | `src/config/site.ts` → `galleryPhotos` |
| Документы | `src/config/site.ts` → `documents` |
| Карта 2GIS | `src/config/site.ts` → `map` |
| Все тексты на казахском | `src/i18n/kk.ts` |
| Все тексты на русском | `src/i18n/ru.ts` |
| Цвета и шрифты | `src/app/globals.css` (`@theme`), `src/app/layout.tsx` |

### Группы
```ts
{ name: { kk: "Балапан", ru: "Балапан" }, age: { kk: "2–3 жас", ru: "2–3 года" }, color: "coral" },
```
`age: null` — на карточке возраст не выводится. `color`: `"coral" | "mint" | "yellow"`.

### Фотографии
1. Положите оригинал в папку `photos/` (например `photos/image5.jpeg`). Фото главного экрана — `photos/main-page.jpeg`.
2. Запустите `node scripts/optimize-photos.mjs` — он создаст сжатые WebP без кадрирования:
   превью `public/images/gallery/image5-640.webp` и полную версию `image5-1280.webp`.
3. Добавьте запись в `galleryPhotos` (`src/config/site.ts`):
   ```ts
   { src: "/images/gallery/image5-1280.webp", thumb: "/images/gallery/image5-640.webp",
     width: 1280, height: 960, alt: { kk: "Топ бөлмесі", ru: "Групповая комната" } },
   ```
   `width`/`height` — размеры полной версии (скрипт выводит их в консоль). Пропорции фото сохраняются.
До 4 фото галерея — компактная сетка; больше 4 — автоматически слайдер. Фото главного экрана — `heroPhoto`.
Используйте только настоящие фотографии iBópe.

### Документы
```ts
{ type: "gdrive", url: "https://drive.google.com/...", title: { kk: "Лицензия", ru: "Лицензия" } },
{ type: "mailru", url: "https://cloud.mail.ru/public/...", title: { kk: "...", ru: "..." } },
{ type: "pdf",    url: "/documents/charter.pdf", title: { kk: "Жарғы", ru: "Устав" } }, // файл в public/documents/
{ type: "other",  url: "https://...", title: { kk: "...", ru: "..." } },
```
Пока список пуст, показывается аккуратное пустое состояние с кнопками WhatsApp и звонка.

### Карта 2GIS и Instagram
- `map.twoGisUrl` — ссылка на карточку организации в 2GIS (появится кнопка «Открыть в 2GIS»).
- `map.embedUrl` — ссылка для встраивания карты в iframe (виджет 2GIS).
- `contacts.instagram` — полная ссылка на профиль (появятся кнопки в контактах и футере).

Пока значения `null`, карта и Instagram не показываются: город и точка на карте ещё не подтверждены.

## Публикация

### GitHub Pages (автоматически)
1. Загрузите проект в репозиторий GitHub (ветка `main`).
2. **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Каждый push в `main` запускает `.github/workflows/deploy.yml`: сборка → публикация папки `out/`.
   Запустить вручную: вкладка **Actions → Deploy to GitHub Pages → Run workflow**.

Подпуть (basePath) определяется автоматически шагом `actions/configure-pages`:
- репозиторий `имя.github.io` или собственный домен → сайт в корне `/`;
- любой другой репозиторий → `/<имя-репозитория>/`.

Название репозитория и домен нигде не прописаны вручную.

### Обычный хостинг (в том числе в Казахстане)
```bash
npm run build
```
Загрузите **содержимое** папки `out/` в корень сайта (например, `public_html/`).
Чтобы адрес сайта попал в Open Graph-превью, укажите его при сборке:
```bash
SITE_URL=https://ibope.kz npm run build
```
Если сайт размещается в подпапке: `BASE_PATH=/podpapka SITE_URL=https://example.kz/podpapka npm run build`.

### Иконки и превью
`public/favicon.svg` — основной фавикон. PNG-иконки и `og-image.png` пересоздаются командой
`node scripts/generate-images.mjs` (нужна только после изменения дизайна).

## Структура
```
src/
  app/            layout (шрифты, SEO), page, globals.css
  components/     Header, Footer, LanguageSwitch, FloatingWhatsApp
    sections/     Hero, About, Groups, Nutrition, Clubs, Gallery (+lightbox), Documents, Contacts
    decor/        SVG-облака, звёзды, спирали, волны, фрукты
    ui/           Button, Logo, Reveal, SectionHeading, иконки
  config/site.ts  ЕДИНЫЙ файл данных детского сада
  i18n/           kk.ts, ru.ts, переключение языка (localStorage)
  lib/            плавная прокрутка, активный раздел меню
```

## Особенности
- Язык по умолчанию — казахский; меняется только переключателем ҚАЗ / РУС, выбор хранится в `localStorage`. Язык браузера и геолокация не учитываются.
- Шрифты Nunito и Rubik содержат все казахские буквы (Ә Ғ Қ Ң Ө Ұ Ү Һ І).
- Всегда светлая тема (`color-scheme: only light`).
- Поддерживается `prefers-reduced-motion`: анимации отключаются.
- Перед публикацией проверено отсутствие горизонтальной прокрутки на ширине 320–1920 px.
