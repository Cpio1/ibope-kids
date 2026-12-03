"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLang } from "@/i18n";
import { asset, galleryPhotos, type GalleryPhoto } from "@/config/site";
import { useScrollLock } from "@/lib/scroll";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Cloud, Sparkle, Star } from "@/components/decor/Shapes";

/** Сколько фото помещается в один ряд на компьютере. Если фото больше — включается слайдер. */
const PER_ROW = 4;

/** Фирменные подложки и органические формы рамок — чередуются по кругу. */
const tints = ["#FFE3DC", "#DCF5EE", "#FFF2CC", "#DCF5EE"];
const radii = [
  "34% 14% 30% 16% / 42% 18% 38% 20%",
  "16% 32% 18% 34% / 22% 40% 20% 42%",
  "28% 28% 14% 30% / 36% 30% 18% 40%",
  "14% 30% 32% 18% / 20% 36% 40% 22%",
];
const tilts = [-2.2, 1.8, -1.4, 2.4];

export function Gallery() {
  const { t } = useLang();
  const count = galleryPhotos.length;
  const isSlider = count > PER_ROW;
  const [index, setIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const open = (i: number, el: HTMLElement) => {
    openerRef.current = el;
    setIndex(i);
  };
  // Без useCallback: React Compiler сам мемоизирует функцию
  const close = () => {
    setIndex(null);
    requestAnimationFrame(() => openerRef.current?.focus());
  };

  // Слайдер: состояние кнопок «назад/вперёд» по положению прокрутки
  useEffect(() => {
    const el = trackRef.current;
    if (!isSlider || !el) return;
    const update = () => setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isSlider]);

  const slide = (dir: number) => {
    const el = trackRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative overflow-hidden bg-white py-14 sm:py-16 lg:py-20">
      <Cloud className="pointer-events-none absolute top-8 left-[-2rem] w-32 animate-drift opacity-70 [filter:drop-shadow(0_4px_10px_rgba(37,50,56,.06))]" />
      <Star className="pointer-events-none absolute top-16 right-[8%] w-6 animate-twinkle" color="#65CDB1" />

      <div className="relative mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <SectionHeading id="gallery-title" eyebrow={t.gallery.eyebrow} title={t.gallery.title} lead={count ? t.gallery.lead : t.gallery.soonText} accent="#FF8066" />

        {count > 0 && (
          <div className="relative mt-8 lg:mt-10">
            <ul
              ref={trackRef}
              className={
                isSlider
                  ? "-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 py-3 [scrollbar-width:none] sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:gap-6 lg:px-1 [&::-webkit-scrollbar]:hidden"
                  : "grid grid-cols-2 gap-x-4 gap-y-5 py-3 sm:gap-x-6 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-7"
              }
            >
              {galleryPhotos.map((photo, i) => (
                <li
                  key={photo.src}
                  className={isSlider ? "w-[72%] shrink-0 snap-start min-[480px]:w-[46%] lg:w-[calc((100%-4.5rem)/4)]" : ""}
                >
                  <PhotoCard photo={photo} i={i} onOpen={(el) => open(i, el)} />
                </li>
              ))}
            </ul>

            {isSlider && (
              <div className="mt-4 flex justify-center gap-3 lg:mt-5">
                <button
                  type="button"
                  onClick={() => slide(-1)}
                  disabled={edges.start}
                  aria-label={t.a11y.prev}
                  className="grid h-12 w-12 place-items-center rounded-full bg-cream text-ink shadow-soft transition hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={() => slide(1)}
                  disabled={edges.end}
                  aria-label={t.a11y.next}
                  className="grid h-12 w-12 place-items-center rounded-full bg-coral text-white shadow-soft transition hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>
            )}
          </div>
        )}
        <Sparkle className="pointer-events-none absolute -bottom-6 right-6 w-5 animate-twinkle" color="#FFD66B" />
      </div>

      {count > 0 && <Lightbox index={index} count={count} onClose={close} onChange={setIndex} />}
    </section>
  );
}

/**
 * Карточка фото: цветная органическая подложка, белая рамка, наклейка-фигурка.
 * Пропорции берутся из width/height фото — изображение не растягивается и не обрезается.
 * Фото видно сразу (без анимации прозрачности), поэтому оно не «мигает» и не пропадает.
 */
function PhotoCard({ photo, i, onOpen }: { photo: GalleryPhoto; i: number; onOpen: (el: HTMLElement) => void }) {
  const { t, lang } = useLang();
  const k = i % radii.length;
  const radius = radii[k];
  const tilt = tilts[k];
  return (
    <div className="group relative">
      <span
        aria-hidden="true"
        className="absolute inset-0 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:translate-y-1.5"
        style={{ background: tints[i % tints.length], borderRadius: radius, transform: `translate(0.45rem, 0.5rem) rotate(${tilt * 1.6}deg)` }}
      />
      <button
        type="button"
        onClick={(e) => onOpen(e.currentTarget)}
        aria-label={`${t.a11y.openPhoto}: ${photo.alt[lang]}`}
        className="relative block w-full overflow-hidden border-[3px] border-white bg-cream shadow-soft transition-transform duration-300 ease-out outline-offset-4 group-hover:-translate-y-1 group-hover:rotate-0 focus-visible:outline-3 focus-visible:outline-coral active:scale-[0.98] sm:border-[5px]"
        style={{ borderRadius: radius, aspectRatio: `${photo.width} / ${photo.height}`, rotate: `${tilt}deg` }}
      >
        {/* Обычный <img>: статический экспорт без оптимизатора; размеры заданы → нет скачков */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(photo.thumb)}
          srcSet={`${asset(photo.thumb)} 640w, ${asset(photo.src)} ${photo.width}w`}
          sizes="(min-width: 1024px) 20rem, (min-width: 480px) 46vw, 50vw"
          alt={photo.alt[lang]}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </button>
      {k === 0 && <Star className="pointer-events-none absolute -top-3 -right-2 w-7 animate-twinkle sm:w-8" />}
      {k === 2 && <Sparkle className="pointer-events-none absolute -bottom-2 -left-2 w-5 animate-twinkle [animation-delay:-1.4s] sm:w-6" color="#65CDB1" />}
    </div>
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
    if (index === null) return;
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
  const caption = photo?.alt[lang] ?? "";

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
                className="flex h-full w-full cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing"
              >
                {photo && (
                  // Пока грузится полная версия, под ней видно уже загруженное превью — без пустого кадра
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={asset(photo.src)}
                    alt={photo.alt[lang]}
                    width={photo.width}
                    height={photo.height}
                    draggable={false}
                    decoding="async"
                    className="h-auto rounded-[1.75rem_1rem_1.75rem_1rem] bg-cover bg-center shadow-2xl select-none"
                    style={{
                      width: `min(100%, calc((100dvh - 10rem) * ${photo.width / photo.height}))`,
                      aspectRatio: `${photo.width} / ${photo.height}`,
                      backgroundImage: `url("${asset(photo.thumb)}")`,
                    }}
                  />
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
