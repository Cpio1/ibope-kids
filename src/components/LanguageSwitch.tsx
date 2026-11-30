"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n";
import type { Lang } from "@/i18n/types";

const options: { value: Lang; label: string; full: string }[] = [
  { value: "kk", label: "ҚАЗ", full: "Қазақша" },
  { value: "ru", label: "РУС", full: "Русский" },
];

/** Переключатель ҚАЗ / РУС. Индикатор «перетекает» пружиной (follow through). */
export function LanguageSwitch({ id = "lang", className = "" }: { id?: string; className?: string }) {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.a11y.langSwitch} className={`relative flex rounded-full bg-white p-1 shadow-soft ring-1 ring-ink/5 ${className}`}>
      {options.map((o) => {
        const active = o.value === lang;
        return (
          <button
            key={o.value}
            type="button"
            lang={o.value}
            aria-pressed={active}
            aria-label={o.full}
            onClick={() => setLang(o.value)}
            className={`relative z-[1] min-h-10 min-w-12 rounded-full px-3 text-[0.8rem] font-extrabold tracking-wide transition-colors ${active ? "text-white" : "text-ink-soft hover:text-ink"}`}
          >
            {active && (
              <motion.span
                layoutId={`${id}-pill`}
                className="absolute inset-0 -z-[1] rounded-full bg-ink"
                transition={{ type: "spring", stiffness: 420, damping: 26 }}
              />
            )}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
