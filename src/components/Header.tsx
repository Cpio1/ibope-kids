"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useLang } from "@/i18n";
import { navItems } from "@/lib/sections";
import { scrollToSection, scrollToTop, useActiveSection, useScrollLock } from "@/lib/scroll";
import { contacts, whatsappLink } from "@/config/site";
import { Logo } from "./ui/Logo";
import { LanguageSwitch } from "./LanguageSwitch";
import { WhatsAppIcon } from "./ui/icons";
import { Star, Squiggle, Blob } from "./decor/Shapes";

export function Header() {
  const { t, lang } = useLang();
  const active = useActiveSection();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const items = navItems(t);
  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Пока меню открыто, плавающая кнопка WhatsApp скрыта (кнопки есть внутри меню)
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Дожидаемся снятия блокировки прокрутки, затем плавно едем к секции
    requestAnimationFrame(() => scrollToSection(id));
  };

  const goTop = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(scrollToTop);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
          scrolled || open ? "bg-cream/90 shadow-[0_6px_24px_-18px_rgb(37_50_56/0.5)] backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-full max-w-[84rem] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a href="#top" onClick={goTop} aria-label={t.a11y.home} className="group -m-2 flex min-h-11 items-center rounded-2xl p-2">
            <motion.span whileHover={{ rotate: -4, scale: 1.04 }} whileTap={{ scaleY: 0.88, scaleX: 1.08 }} transition={{ type: "spring", stiffness: 400, damping: 14 }} className="inline-flex">
              <Logo />
            </motion.span>
          </a>

          <nav aria-label={t.a11y.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {items.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={go(item.id)}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative inline-flex min-h-11 items-center rounded-full px-3 text-[0.93rem] font-bold transition-colors xl:px-4 ${
                        isActive ? "text-ink" : "text-ink-soft hover:text-ink"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 -z-[1] rounded-full bg-sun/70"
                          transition={{ type: "spring", stiffness: 380, damping: 28 }}
                        />
                      )}
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitch id="lang-header" className="hidden sm:flex" />
            <a
              href={whatsappLink(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center gap-2 rounded-full bg-mint px-4 text-sm font-extrabold text-ink shadow-soft transition-transform hover:-translate-y-0.5 active:scale-95 xl:inline-flex"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              {t.cta.enrollShort}
            </a>
            <motion.button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.a11y.menuClose : t.a11y.menuOpen}
              whileTap={{ scale: 0.88 }}
              className="relative grid h-12 w-12 place-items-center rounded-2xl bg-ink text-cream lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "m"}
                  initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18 }}
                >
                  {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </header>

      {/* ── Мобильное меню ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.a11y.mainNav}
            className="fixed inset-x-0 top-[var(--header-h)] bottom-0 z-40 overflow-y-auto overscroll-contain bg-cream lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) -2rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) -2rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) -2rem)" }}
            transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
          >
            <Blob className="pointer-events-none absolute -right-16 -bottom-10 h-56 w-56 opacity-60" color="#DCF5EE" variant={1} />
            <Blob className="pointer-events-none absolute -top-10 -left-14 h-40 w-40 opacity-70" color="#FFF2CC" variant={2} />
            <Star className="pointer-events-none absolute top-6 right-8 h-5 w-5 animate-twinkle" />

            <div className="relative flex min-h-full flex-col px-5 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <LanguageSwitch id="lang-mobile" className="self-start sm:hidden" />
              <nav aria-label={t.a11y.mainNav} className="mt-4">
                <motion.ul
                  className="flex flex-col"
                  initial="hidden"
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.12 } } }}
                >
                  {items.map((item, i) => (
                    <motion.li
                      key={item.id}
                      variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 320, damping: 26 } } }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={go(item.id)}
                        aria-current={active === item.id ? "true" : undefined}
                        className={`flex min-h-14 items-center gap-4 rounded-2xl px-3 font-display text-[1.45rem] font-semibold transition-colors ${
                          active === item.id ? "bg-white text-ink shadow-soft" : "text-ink/85 active:bg-white/70"
                        }`}
                      >
                        <span
                          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-extrabold text-ink"
                          style={{ background: ["#FFD66B", "#65CDB1", "#FF8066"][i % 3] }}
                        >
                          {i + 1}
                        </span>
                        {item.label}
                      </a>
                    </motion.li>
                  ))}
                </motion.ul>
              </nav>

              <Squiggle className="mx-3 mt-5 h-4 w-28" color="#FFD66B" />

              <div className="mt-auto grid gap-3 pt-6">
                <a
                  href={whatsappLink(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-mint text-base font-extrabold text-ink shadow-soft active:scale-[0.98]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  {t.cta.enroll}
                </a>
                <a
                  href={`tel:${contacts.phoneTel}`}
                  className="flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-white text-base font-extrabold text-ink shadow-soft ring-1 ring-ink/5 active:scale-[0.98]"
                >
                  <Phone className="h-5 w-5 text-coral" />
                  {contacts.phoneDisplay}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
