"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "@/i18n";
import { whatsappLink } from "@/config/site";
import { WhatsAppIcon } from "./ui/icons";

/** Быстрый доступ к WhatsApp: появляется после первого экрана, крупная цель у края (закон Фиттса). */
export function FloatingWhatsApp() {
  const { t, lang } = useLang();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.a
          key="wa"
          href={whatsappLink(lang)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.a11y.whatsappFloat}
          initial={{ scale: 0, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0, opacity: 0, y: 30 }}
          whileHover={{ scale: 1.08, rotate: -6 }}
          whileTap={{ scaleX: 1.15, scaleY: 0.85 }}
          transition={{ type: "spring", stiffness: 420, damping: 18 }}
          className="floating-wa fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex h-14 w-14 items-center justify-center gap-2 rounded-full bg-mint font-extrabold text-ink shadow-[0_14px_30px_-10px_rgba(37,50,56,0.45)] sm:w-auto sm:pr-5 sm:pl-4"
        >
          <span className="relative grid place-items-center">
            <span className="absolute inset-0 animate-ping rounded-full bg-white/50 [animation-duration:2.4s]" aria-hidden="true" />
            <WhatsAppIcon className="relative h-7 w-7" />
          </span>
          <span className="hidden text-[0.95rem] sm:inline">{t.cta.enrollShort}</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
