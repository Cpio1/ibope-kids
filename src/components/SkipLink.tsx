"use client";

import { useLang } from "@/i18n";

export function SkipLink() {
  const { t } = useLang();
  return (
    <a
      href="#main"
      className="fixed top-2 left-2 z-[70] -translate-y-24 rounded-full bg-ink px-5 py-3 font-bold text-cream transition-transform focus:translate-y-0"
    >
      {t.a11y.skip}
    </a>
  );
}
