/**
 * ═══════════════════════════════════════════════════════════════════
 *  ЕДИНЫЙ ФАЙЛ КОНФИГУРАЦИИ САЙТА iBópe
 * ═══════════════════════════════════════════════════════════════════
 *  Все данные детского сада редактируются здесь — компоненты трогать не нужно.
 *  Тексты интерфейса (заголовки, описания) — в src/i18n/kk.ts и src/i18n/ru.ts.
 *
 *  Каждое поле вида { kk: "...", ru: "..." } — текст на казахском и русском.
 */
import type { Localized } from "@/i18n/types";

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Добавляет basePath к локальным файлам из public/ (фото, PDF). Внешние ссылки не меняет. */
export const asset = (src: string) => (src.startsWith("/") ? `${BASE_PATH}${src}` : src);

/* ─────────────────────────── Основные данные ─────────────────────────── */

export const kindergarten = {
  brand: "iBópe",
  legalName: { kk: "ЖШС «iBópe»", ru: "ТОО «iBópe»" } satisfies Localized,
  address: { kk: "Кулиман көшесі, 64", ru: "улица Кулимана, 64" } satisfies Localized,
  hours: { kk: "Дс–Жм, 08:00–18:00", ru: "Пн–Пт, 08:00–18:00" } satisfies Localized,
  hoursLong: { kk: "Дүйсенбі — жұма, 08:00–18:00", ru: "Понедельник — пятница, 08:00–18:00" } satisfies Localized,
  groupsCount: 3,
  ageFrom: 2,
  ageTo: 6,
  mealsPerDay: 5,
} as const;

export const contacts = {
  phoneDisplay: "+7 705 273 60 26",
  phoneTel: "+77052736026",
  whatsappNumber: "77052736026",
  /**
   * Instagram пока неизвестен. Когда появится — укажите полную ссылку,
   * например "https://www.instagram.com/ibope_kz/". Пока null — кнопка не показывается.
   */
  instagram: null as string | null,
};

const whatsappText: Localized = {
  kk: "Сәлеметсіз бе! iBópe балабақшасына жазылу туралы білгім келеді.",
  ru: "Здравствуйте! Хочу узнать о записи в детский сад iBópe.",
};

/** Ссылка WhatsApp с готовым приветствием на выбранном языке. */
export const whatsappLink = (lang: keyof Localized, text: Localized = whatsappText) =>
  `https://wa.me/${contacts.whatsappNumber}?text=${encodeURIComponent(text[lang])}`;

/* ─────────────────────────────── Карта ─────────────────────────────── */
/**
 * Город и точное местоположение пока не подтверждены, поэтому карта не показывается.
 *   twoGisUrl — ссылка на карточку в 2GIS (кнопка «Открыть в 2GIS»),
 *               например "https://2gis.kz/<город>/firm/<id>".
 *   embedUrl  — ссылка для встраивания карты в iframe (виджет 2GIS:
 *               https://dev.2gis.ru/widget или «Поделиться → Встроить»).
 * Можно указать одно из полей или оба.
 */
export const map: { twoGisUrl: string | null; embedUrl: string | null } = {
  twoGisUrl: null,
  embedUrl: null,
};

/* ─────────────────────────────── Группы ─────────────────────────────── */
/**
 * Названия и возраст групп можно изменить здесь.
 *   age: null — возраст не показывается на карточке (общая подпись «2–6 жас» остаётся над карточками).
 *   Пример: age: { kk: "2–3 жас", ru: "2–3 года" }
 */
export type Group = { name: Localized; age: Localized | null; color: "coral" | "mint" | "yellow" };

export const groups: Group[] = [
  { name: { kk: "1-топ", ru: "Группа 1" }, age: null, color: "coral" },
  { name: { kk: "2-топ", ru: "Группа 2" }, age: null, color: "mint" },
  { name: { kk: "3-топ", ru: "Группа 3" }, age: null, color: "yellow" },
];

/* ─────────────────────────────── Фотографии ─────────────────────────────── */
/**
 * Как добавить фото:
 * 1. Положите оригинал в папку photos/ (например photos/image5.jpeg).
 * 2. Запустите `node scripts/optimize-photos.mjs` — появятся WebP-версии
 *    public/images/gallery/image5-640.webp (превью) и image5-1280.webp (полный размер).
 * 3. Добавьте запись в массив ниже. width/height — размеры полной версии в пикселях:
 *    по ним сохраняются пропорции, и страница не «прыгает» при загрузке.
 *
 *  { src: "/images/gallery/image5-1280.webp", thumb: "/images/gallery/image5-640.webp",
 *    width: 1280, height: 960, alt: { kk: "...", ru: "..." } },
 *
 * Если фото больше, чем помещается в один ряд, галерея автоматически становится слайдером.
 */
export type Photo = { src: string; thumb: string; width: number; height: number; alt: Localized };
export type GalleryPhoto = Photo;

/** Фото на главном экране (photos/main-page.jpeg). null — показывается только иллюстрация. */
export const heroPhoto: Photo | null = {
  src: "/images/hero/main-page-1600.webp",
  thumb: "/images/hero/main-page-800.webp",
  width: 1600,
  height: 900,
  alt: { kk: "iBópe балабақшасының ауласы мен ойын алаңы", ru: "Двор и игровая площадка детского сада iBópe" },
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/images/gallery/image3-1280.webp",
    thumb: "/images/gallery/image3-640.webp",
    width: 1280,
    height: 960,
    alt: { kk: "Ойыншықтары бар ойын бөлмесі", ru: "Игровая комната с игрушками" },
  },
  {
    src: "/images/gallery/image2-1280.webp",
    thumb: "/images/gallery/image2-640.webp",
    width: 1280,
    height: 960,
    alt: { kk: "Жатын бөлме", ru: "Спальня" },
  },
  {
    src: "/images/gallery/image1-1280.webp",
    thumb: "/images/gallery/image1-640.webp",
    width: 1280,
    height: 960,
    alt: { kk: "Сабақ бөлмесі", ru: "Учебный класс" },
  },
  {
    src: "/images/gallery/image4-1280.webp",
    thumb: "/images/gallery/image4-640.webp",
    width: 1280,
    height: 960,
    alt: { kk: "Кең топ бөлмесі", ru: "Просторное групповое помещение" },
  },
];

/* ─────────────────────────────── Документы ─────────────────────────────── */
/**
 * Добавьте ссылки на официальные документы. Поддерживаются:
 *   type: "gdrive" — Google Drive,  "mailru" — Облако Mail.ru,
 *         "pdf"    — PDF-файл (положите файл в public/documents/ и укажите "/documents/имя.pdf"),
 *         "other"  — любая другая ссылка.
 *
 *  { type: "pdf", url: "/documents/charter.pdf",
 *    title: { kk: "Жарғы", ru: "Устав" } },
 *
 * Пока массив пуст — показывается аккуратное пустое состояние.
 */
export type DocumentLink = { type: "gdrive" | "mailru" | "pdf" | "other"; url: string; title: Localized };

export const documents: DocumentLink[] = [];
