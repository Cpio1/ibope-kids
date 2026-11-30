"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageIcon, X } from "lucide-react";
import { useLang } from "@/i18n";
import { asset, galleryPhotos, galleryPlaceholderCount } from "@/config/site";
import { useScrollLock } from "@/lib/scroll";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerChild, staggerParent } from "@/components/ui/Reveal";
import { Cloud, Sparkle, Star } from "@/components/decor/Shapes";

const tints = ["#FFE3DC", "#DCF5EE", "#FFF2CC", "#DCF5EE", "#FFF2CC", "#FFE3DC"];
const accents = ["#FF8066", "#3FAE91", "#F2B830", "#3FAE91", "#F2B830", "#FF8066"];

/**
 * Раскладка: каждая 9-я плитка (начиная с первой) — крупная 2×2, остальные обычные.
 * Высота рядов фиксирована, фото заполняют ячейку (object-cover) → нет скачков при загрузке.
 * Полностью ровная сетка на компьютере получается при 5, 9, 13… фотографиях.
 */
const spanClass = (i: number) => (i % 9 === 0 ? "col-span-2 row-span-2" : "");

function Placeholder({ index, large = false }: { index: number; large?: boolean }) {
  const { t } = useLang();
  const tint = tints[index % tints.length];
  const accent = accents[index % accents.length];
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden p-4 text-center" style={{ background: tint }}>
      <svg className="absolute inset-0 h-full w-full opacity-60" aria-hidden="true">
        <defs>
          <pattern id={`dots-${index}-${large ? "l" : "s"}`} width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r="1.6" fill={accent} fillOpacity=".25" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#dots-${index}-${large ? "l" : "s"})`} />
      </svg>
      <span className={`relative grid place-items-center rounded-[38%_62%_55%_45%] bg-white/80 ${large ? "h-24 w-24" : "h-12 w-12 sm:h-14 sm:w-14"}`} style={{ color: accent }}>
        <ImageIcon className={large ? "h-10 w-10" : "h-6 w-6"} aria-hidden="true" />
      </span>
      <span className={`relative font-bold text-ink/70 ${large ? "text-lg" : "hidden text-xs sm:block sm:text-sm"}`}>{t.gallery.soon}</span>
      {large && <span className="relative max-w-xs text-sm text-ink-soft">{t.gallery.soonText}</span>}
    </div>
  );
}

export function Gallery() {
  const { t, lang } = useLang();
  const hasPhotos = galleryPhotos.length > 0;
  const count = hasPhotos ? galleryPhotos.length : galleryPlaceholderCount;
  const [index, setIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const open = (i: number, el: HTMLElement) => {
    openerRef.current = el;
    setIndex(i);
  };
  const close = useCallback(() => {
    setIndex(null);
    requestAnimationFrame(() => openerRef.current?.focus());
  }, []);

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <Cloud className="pointer-events-none absolute top-8 left-[-2rem] w-32 animate-drift opacity-70 [filter:drop-shadow(0_4px_10px_rgba(37,50,56,.06))]" />
      <Star className="pointer-events-none absolute top-16 right-[8%] w-6 animate-twinkle" color="#65CDB1" />

      <div className="relative mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <SectionHeading id="gallery-title" eyebrow={t.gallery.eyebrow} title={t.gallery.title} lead={hasPhotos ? t.gallery.lead : t.gallery.soonText} accent="#FF8066" />

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          className="mt-9 grid auto-rows-[8.5rem] grid-flow-dense grid-cols-2 gap-3 min-[400px]:auto-rows-[9.5rem] sm:grid-cols-3 sm:auto-rows-[10rem] sm:gap-4 lg:mt-10 lg:grid-cols-4 lg:auto-rows-[11.5rem] xl:auto-rows-[12.5rem]"
        >
          {Array.from({ length: count }).map((_, i) => {
            const photo = hasPhotos ? galleryPhotos[i] : null;
            const label = photo ? photo.alt[lang] : `${t.gallery.soon} — ${i + 1}`;
            return (
              <motion.li key={photo?.src ?? `ph-${i}`} variants={staggerChild} className={spanClass(i)}>
                <motion.button
                  type="button"
                  onClick={(e) => open(i, e.currentTarget)}
                  aria-label={`${t.a11y.openPhoto}: ${label}`}
                  whileHover={{ scale: 1.02, rotate: i % 2 ? 0.6 : -0.6 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="group relative block h-full w-full overflow-hidden rounded-[1.6rem_1rem_1.6rem_1rem] bg-cream shadow-soft"
                >
                  {photo ? (
                    // Обычный <img>: статический экспорт без оптимизатора; размеры заданы → нет CLS
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={asset(photo.src)}
                      alt={photo.alt[lang]}
                      width={photo.width}
                      height={photo.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <Placeholder index={i} large={false} />
                  )}
                </motion.button>
              </motion.li>
            );
          })}
        </motion.ul>
        <Sparkle className="pointer-events-none absolute -bottom-6 right-6 w-5 animate-twinkle" color="#FFD66B" />
      </div>

      <Lightbox index={index} count={count} onClose={close} onChange={setIndex} />
    </section>
  );
}

function Lightbox({
  index,
  count,
  onClose,
  onChange,
}: {
  index: number | null;
  count: number;
  onClose: () => void;
  onChange: React.Dispatch<React.SetStateAction<number | null>>;
}) {
  const { t, lang } = useLang();
  const isOpen = index !== null;
  const [dir, setDir] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  useScrollLock(isOpen);

  const go = useCallback(
    (step: number) => {
      setDir(step);
      onChange((i) => (i === null ? i : (i + step + count) % count));
    },
    [count, onChange],
  );

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, go, onClose]);

  // Предзагрузка соседних фото — переключение без «мигания»
  useEffect(() => {
    if (index === null || galleryPhotos.length === 0) return;
    [1, -1].forEach((s) => {
      const p = galleryPhotos[(index + s + count) % count];
      if (p) new window.Image().src = asset(p.src);
    });
  }, [index, count]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  const photo = index !== null ? galleryPhotos[index] : undefined;
  const caption = photo ? photo.alt[lang] : t.gallery.soon;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={caption}
          className="fixed inset-0 z-[60] flex flex-col bg-ink/92 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <div className="flex items-center justify-between px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <span className="rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold text-cream tabular-nums">
              {index! + 1} {t.gallery.counter} {count}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t.a11y.close}
              className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-cream transition-colors hover:bg-white/20"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-2 py-3 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={index}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ x: d >= 0 ? 80 : -80, opacity: 0, scale: 0.96 }),
                  center: { x: 0, opacity: 1, scale: 1 },
                  exit: (d: number) => ({ x: d >= 0 ? -80 : 80, opacity: 0, scale: 0.96 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                drag={count > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={onDragEnd}
                className="flex max-h-full max-w-full cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing"
              >
                {photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset(photo.src)}
                    alt={photo.alt[lang]}
                    width={photo.width}
                    height={photo.height}
                    draggable={false}
                    className="max-h-[calc(100dvh-10rem)] w-auto max-w-full rounded-2xl object-contain shadow-2xl select-none"
                  />
                ) : (
                  <div className="aspect-[4/3] w-[min(88vw,40rem)] overflow-hidden rounded-3xl">
                    <Placeholder index={index!} large />
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t.a11y.prev}
                  className="absolute top-1/2 left-2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-pop transition-transform hover:scale-105 active:scale-95 sm:grid lg:left-6"
                >
                  <ChevronLeft className="h-7 w-7" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t.a11y.next}
                  className="absolute top-1/2 right-2 hidden h-14 w-14 -translate-y-1/2 place-items-center rounded-full bg-white text-ink shadow-pop transition-transform hover:scale-105 active:scale-95 sm:grid lg:right-6"
                >
                  <ChevronRight className="h-7 w-7" />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center justify-center gap-3 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]" onClick={(e) => e.target === e.currentTarget && onClose()}>
            {count > 1 && (
              <button type="button" onClick={() => go(-1)} aria-label={t.a11y.prev} className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-cream sm:hidden">
                <ChevronLeft className="h-6 w-6" />
              </button>
            )}
            <p className="min-w-0 flex-1 truncate text-center text-sm font-semibold text-cream/85 sm:flex-none">{caption}</p>
            {count > 1 && (
              <button type="button" onClick={() => go(1)} aria-label={t.a11y.next} className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-cream sm:hidden">
                <ChevronRight className="h-6 w-6" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
