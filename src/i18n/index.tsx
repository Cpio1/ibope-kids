"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { kk, type Dictionary } from "./kk";
import { ru } from "./ru";
import { DEFAULT_LANG, LANG_STORAGE_KEY, type Lang } from "./types";

export const dictionaries: Record<Lang, Dictionary> = { kk, ru };

/*
 * Язык хранится в localStorage и читается через useSyncExternalStore.
 * При гидратации используется язык по умолчанию (казахский) — разметка совпадает
 * со статическим HTML, затем сразу применяется сохранённый выбор.
 * Язык меняется ТОЛЬКО по действию пользователя (без определения по браузеру/геолокации).
 * Меняются только тексты — изображения не перерисовываются и не загружаются повторно.
 */
const listeners = new Set<() => void>();
let current: Lang | null = null;

function readStored(): Lang {
  try {
    const value = window.localStorage.getItem(LANG_STORAGE_KEY);
    return value === "kk" || value === "ru" ? value : DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG;
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === LANG_STORAGE_KEY) {
      current = null;
      callback();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = (): Lang => (current ??= readStored());
const getServerSnapshot = (): Lang => DEFAULT_LANG;

function storeLang(next: Lang) {
  if (next === current) return;
  current = next;
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, next);
  } catch {
    /* приватный режим — выбор действует до перезагрузки */
  }
  listeners.forEach((listener) => listener());
}

type LangContextValue = { lang: Lang; t: Dictionary; setLang: (lang: Lang) => void };
const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const t = dictionaries[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.classList.remove("lang-pending");
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [lang, t]);

  const setLang = useCallback((next: Lang) => storeLang(next), []);
  const value = useMemo(() => ({ lang, t, setLang }), [lang, t, setLang]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}
