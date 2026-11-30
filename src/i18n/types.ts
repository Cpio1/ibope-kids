export type Lang = "kk" | "ru";
export const LANGS: Lang[] = ["kk", "ru"];
export const DEFAULT_LANG: Lang = "kk";
export const LANG_STORAGE_KEY = "ibope-lang";
export type Localized = Record<Lang, string>;
