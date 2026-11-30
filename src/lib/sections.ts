import type { Dictionary } from "@/i18n/kk";

/** Порядок разделов в меню. id совпадает с якорем секции (#about и т.д.). */
export const SECTION_IDS = ["about", "groups", "nutrition", "clubs", "gallery", "documents", "contacts"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

export const navItems = (t: Dictionary) => SECTION_IDS.map((id) => ({ id, label: t.nav[id] }));
