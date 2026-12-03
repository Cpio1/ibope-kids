"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Baby, Languages, UsersRound } from "lucide-react";
import { useLang } from "@/i18n";
import { asset, heroPhoto, whatsappLink } from "@/config/site";
import { scrollToSection } from "@/lib/scroll";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Blob, Cloud, DashedArc, Dots, Sparkle, Spiral, Squiggle, Star } from "@/components/decor/Shapes";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Мягкий параллакс: дальние слои двигаются медленнее
  const yFar = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const yNear = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);

  const title = t.hero.title;
  const [before, rest = ""] = title.split("iBópe");
  // Суффикс («-ден») держим вместе с названием, чтобы он не переносился на новую строку
  const suffix = rest.match(/^\S*/)?.[0] ?? "";
  const after = rest.slice(suffix.length);

  const facts = [
    { icon: Baby, ...t.hero.facts.age, bg: "bg-coral-soft", fg: "text-coral-deep" },
    { icon: Languages, ...t.hero.facts.language, bg: "bg-mint-soft", fg: "text-mint-deep" },
    { icon: UsersRound, ...t.hero.facts.groups, bg: "bg-sun-soft", fg: "text-[#b07d00]" },
  ];

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-cream pt-[var(--header-h)]">
      {/* Фоновые облака и фигуры по краям экрана */}
      <motion.div style={{ y: yFar }} className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <Cloud className="absolute top-[14%] -left-10 w-32 animate-drift opacity-90 sm:w-44" />
        <Cloud className="absolute top-[8%] right-[38%] hidden w-28 animate-drift opacity-80 [animation-delay:-9s] lg:block" />
        <Blob className="absolute -top-24 -right-24 h-72 w-72 opacity-40 sm:h-96 sm:w-96" color="#FFE3DC" variant={2} />
        <Blob className="absolute -bottom-20 -left-24 h-64 w-64 opacity-50" color="#DCF5EE" variant={1} />
        <Dots className="absolute bottom-[18%] left-[42%] hidden w-16 lg:block" />
      </motion.div>

      <div className="mx-auto grid max-w-[84rem] items-center gap-8 px-4 pt-6 pb-12 sm:px-6 sm:pt-10 lg:min-h-[min(calc(100svh-var(--header-h)),52rem)] lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:px-8 lg:pt-4 lg:pb-16">
        {/* ── Текст ── */}
        <div className="relative z-10 max-w-xl lg:max-w-none">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease }}
            className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-extrabold text-ink shadow-soft"
          >
            <Star className="h-4 w-4 animate-twinkle" />
            {t.hero.badge} iBópe
          </motion.p>

          <motion.h1
            id="hero-title"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.05 }}
            className="mt-4 font-display text-[2.05rem] leading-[1.08] font-bold tracking-tight text-balance text-ink min-[390px]:text-[2.3rem] sm:text-5xl lg:text-[3.35rem] xl:text-[3.85rem]"
          >
            {before}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-[1] text-coral">iBópe</span>
              <Squiggle className="absolute -bottom-[0.18em] left-0 z-0 h-[0.32em] w-[2.6em]" color="#FFD66B" />
              {suffix}
            </span>
            {after}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease, delay: 0.12 }}
            className="mt-5 max-w-lg text-[1.05rem] leading-relaxed text-pretty text-ink-soft sm:text-lg"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease, delay: 0.18 }}
            className="mt-7 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap"
          >
            <Button href={whatsappLink(lang)} external variant="coral" className="min-h-14 px-5 text-[0.95rem] sm:px-7 sm:text-base">
              <WhatsAppIcon className="h-5 w-5" />
              {t.cta.enroll}
            </Button>
            <Button
              href="#about"
              variant="white"
              className="min-h-14 px-5 text-[0.95rem] sm:px-7 sm:text-base"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection("about");
              }}
            >
              {t.cta.about}
              <ArrowDown className="h-4.5 w-4.5" />
            </Button>
          </motion.div>

          {/* Три ключевых факта (закон Миллера: немного, но главное) */}
          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.28 } } }}
            className="mt-8 grid grid-cols-3 gap-2 sm:max-w-lg sm:gap-3"
          >
            {facts.map((f, i) => (
              <motion.li
                key={i}
                variants={{ hidden: { opacity: 0, y: 16, scale: 0.9 }, show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 20 } } }}
                className={`relative flex flex-col gap-1 rounded-[1.4rem_0.9rem_1.4rem_0.9rem] bg-white p-3 shadow-soft sm:p-4 ${i === 1 ? "sm:-translate-y-2" : ""}`}
              >
                <span className={`grid h-8 w-8 place-items-center rounded-xl ${f.bg} ${f.fg}`}>
                  <f.icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="mt-1 font-display text-lg leading-none font-bold text-ink sm:text-2xl">{f.value}</span>
                <span className="text-[0.72rem] leading-tight font-semibold [overflow-wrap:anywhere] text-ink-soft sm:text-sm">{f.label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        {/* ── Фото детского сада (или иллюстрация, если фото не задано) ── */}
        {heroPhoto ? (
          <motion.div style={{ y: yNear }} className="relative mx-auto w-full max-w-[36rem] lg:max-w-[40rem]">
            <HeroPhoto />
          </motion.div>
        ) : (
          <motion.div style={{ y: yNear }} className="relative mx-auto w-full max-w-[22rem] sm:max-w-[28rem] lg:max-w-[34rem]">
            <HeroIllustration />
          </motion.div>
        )}
      </div>
    </section>
  );
}

/**
 * Реальное фото в органической рамке + фирменные фигурки вокруг него.
 * Пропорции фото сохраняются (aspect-ratio из width/height), фото не растягивается.
 */
function HeroPhoto() {
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const photo = heroPhoto!;
  const loop = (duration: number, delay = 0) =>
    reduce ? { duration: 0 } : { duration, delay, repeat: Infinity, ease: "easeInOut" as const };

  const blocks = [
    { ch: "Ә", bg: "#FF8066", fg: "#fff", x: "0%", y: "70%", r: -8, d: 0.35 },
    { ch: "Қ", bg: "#FFD66B", fg: "#253238", x: "14%", y: "75%", r: 6, d: 0.45 },
    { ch: "Ө", bg: "#ffffff", fg: "#3FAE91", x: "5%", y: "57%", r: -3, d: 0.55 },
  ];

  return (
    <div className="relative aspect-[6/5] w-full">
      {/* Цветные органические подложки за фото */}
      <motion.div
        aria-hidden="true"
        initial={{ scale: 0.85, rotate: -10 }}
        animate={{ scale: 1, rotate: -4 }}
        transition={{ type: "spring", stiffness: 120, damping: 16 }}
        className="absolute top-[12%] right-[1%] left-[7%] aspect-[16/9] rounded-[28%_18%_30%_20%/34%_26%_38%_28%] bg-mint"
      />
      <Blob className="absolute -top-[2%] -left-[4%] w-[46%] opacity-90" color="#FFE3DC" variant={2} />

      {/* Радуга над фото */}
      <motion.svg
        viewBox="0 0 200 110"
        aria-hidden="true"
        className="absolute top-[1%] left-[10%] w-[34%]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.15 }}
      >
        {[
          ["#FF8066", 92],
          ["#FFD66B", 74],
          ["#65CDB1", 56],
        ].map(([c, r], i) => (
          <motion.path
            key={i}
            d={`M${100 - (r as number)} 105 A ${r} ${r} 0 0 1 ${100 + (r as number)} 105`}
            fill="none"
            stroke={c as string}
            strokeWidth="16"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.12 }}
          />
        ))}
      </motion.svg>

      {/* Само фото: органическая рамка, без искажения пропорций */}
      <motion.figure
        initial={{ scale: 0.94, rotate: -2 }}
        animate={{ scale: 1, rotate: 1.5 }}
        transition={{ type: "spring", stiffness: 140, damping: 18, delay: 0.05 }}
        className="absolute top-[15%] right-[4%] left-[4%] overflow-hidden rounded-[22%_14%_24%_16%/30%_22%_34%_24%] border-[5px] border-white bg-mint-soft shadow-pop sm:border-[7px]"
        style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(photo.src)}
          srcSet={`${asset(photo.thumb)} 800w, ${asset(photo.src)} ${photo.width}w`}
          sizes="(min-width: 1024px) 38rem, 92vw"
          alt={photo.alt[lang]}
          width={photo.width}
          height={photo.height}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </motion.figure>

      <div aria-hidden="true">
        {/* Солнце на углу фото */}
        <motion.div
          className="absolute top-[3%] right-[-1%] w-[19%]"
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.3 }}
        >
          <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
            {Array.from({ length: 10 }).map((_, i) => (
              <rect key={i} x="47" y="2" width="6" height="16" rx="3" fill="#FFD66B" transform={`rotate(${i * 36} 50 50)`} />
            ))}
            <circle cx="50" cy="50" r="27" fill="#FFD66B" />
          </svg>
          <svg viewBox="0 0 100 100" className="absolute inset-0">
            <circle cx="41" cy="47" r="3.2" fill="#253238" />
            <circle cx="59" cy="47" r="3.2" fill="#253238" />
            <path d="M40 57q10 9 20 0" stroke="#253238" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <circle cx="34" cy="56" r="4" fill="#FF8066" opacity=".45" />
            <circle cx="66" cy="56" r="4" fill="#FF8066" opacity=".45" />
          </svg>
        </motion.div>

        {/* Облако у правого края */}
        <Cloud className="absolute top-[56%] right-[-5%] w-[22%] animate-float-slow drop-shadow-[0_8px_10px_rgba(37,50,56,0.12)]" />

        {/* Кубики с казахскими буквами «приземляются» на край фото */}
        {blocks.map((b, i) => (
          <motion.div
            key={b.ch}
            className="absolute w-[14%]"
            style={{ left: b.x, top: b.y }}
            initial={{ y: -60, opacity: 0, rotate: b.r }}
            animate={{ y: 0, opacity: 1, rotate: b.r }}
            transition={{ type: "spring", stiffness: 260, damping: 13, delay: b.d }}
          >
            <motion.div
              className="grid aspect-square place-items-center rounded-[22%] font-display text-[clamp(1.1rem,4.2vw,2.1rem)] font-extrabold shadow-[0_8px_0_-2px_rgba(37,50,56,0.14)]"
              style={{ background: b.bg, color: b.fg }}
              animate={reduce ? undefined : { y: [0, -5, 0], scaleY: [1, 1.03, 1] }}
              transition={loop(3.4 + i * 0.4, i * 0.5)}
            >
              {b.ch}
            </motion.div>
          </motion.div>
        ))}

        {/* Мяч: squash & stretch при отскоке */}
        <div className="absolute right-[14%] bottom-[1%] w-[10%]">
          <motion.div
            className="aspect-square origin-bottom"
            animate={
              reduce
                ? undefined
                : { y: [0, -40, -48, -40, 0, 0], scaleX: [1.18, 0.92, 1, 0.92, 1.18, 1], scaleY: [0.82, 1.1, 1, 1.1, 0.82, 1] }
            }
            transition={reduce ? undefined : { duration: 1.6, times: [0, 0.35, 0.5, 0.65, 0.92, 1], repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
          >
            <svg viewBox="0 0 60 60" className="h-full w-full">
              <circle cx="30" cy="30" r="28" fill="#FF8066" />
              <path d="M4 26c14 6 38 6 52 0M10 46c12-10 28-10 40 0" stroke="#FFF8EF" strokeWidth="5" fill="none" strokeLinecap="round" />
            </svg>
          </motion.div>
          <motion.div
            className="mx-auto mt-1 h-[0.4rem] w-[80%] rounded-full bg-ink/15"
            animate={reduce ? undefined : { scaleX: [1, 0.55, 0.45, 0.55, 1, 1], opacity: [0.9, 0.4, 0.3, 0.4, 0.9, 0.9] }}
            transition={reduce ? undefined : { duration: 1.6, times: [0, 0.35, 0.5, 0.65, 0.92, 1], repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
          />
        </div>

        {/* Бумажный самолётик по дуге */}
        <DashedArc className="absolute top-[0%] left-[38%] w-[36%]" />
        <motion.div
          className="absolute top-[0%] left-[40%] w-[8%]"
          animate={reduce ? undefined : { x: ["0%", "160%", "300%"], y: ["120%", "10%", "-10%"], rotate: [-20, -10, 6] }}
          transition={reduce ? undefined : { duration: 6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
        >
          <svg viewBox="0 0 48 40">
            <path d="M2 18 46 2 34 38 22 26z" fill="#fff" stroke="#253238" strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M22 26 46 2 18 22z" fill="#DCF5EE" stroke="#253238" strokeWidth="2.4" strokeLinejoin="round" />
          </svg>
        </motion.div>

        <Star className="absolute top-[12%] left-[0%] w-[6%] animate-twinkle" />
        <Sparkle className="absolute right-[0%] bottom-[24%] w-[4.5%] animate-twinkle [animation-delay:-1.2s]" color="#FF8066" />
        <Sparkle className="absolute bottom-[4%] left-[44%] w-[3.5%] animate-twinkle [animation-delay:-2s]" color="#253238" />
        <Spiral className="absolute right-[30%] bottom-[0%] w-[10%] animate-float" color="#FF8066" />
      </div>
    </div>
  );
}

/** Оригинальная композиция: радуга, солнце, кубики с казахскими буквами, мяч, самолётик. */
function HeroIllustration() {
  const reduce = useReducedMotion();
  const loop = (duration: number, delay = 0) =>
    reduce ? { duration: 0 } : { duration, delay, repeat: Infinity, ease: "easeInOut" as const };

  const blocks = [
    { ch: "Ә", bg: "#FF8066", fg: "#fff", x: "8%", y: "56%", r: -8, d: 0.35 },
    { ch: "Қ", bg: "#FFD66B", fg: "#253238", x: "30%", y: "60%", r: 6, d: 0.45 },
    { ch: "Ө", bg: "#ffffff", fg: "#3FAE91", x: "18%", y: "36%", r: -3, d: 0.55 },
  ];

  return (
    <div className="relative aspect-square w-full" aria-hidden="true">
      {/* Основная органическая форма */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0, rotate: -6 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 16 }}
        className="absolute inset-[6%]"
      >
        <Blob className="h-full w-full" color="#65CDB1" variant={0} />
      </motion.div>

      {/* Радуга */}
      <motion.svg
        viewBox="0 0 200 110"
        className="absolute top-[18%] left-[16%] w-[68%]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease, delay: 0.15 }}
      >
        {[
          ["#FF8066", 92],
          ["#FFD66B", 74],
          ["#FFF8EF", 56],
        ].map(([c, r], i) => (
          <motion.path
            key={i}
            d={`M${100 - (r as number)} 105 A ${r} ${r} 0 0 1 ${100 + (r as number)} 105`}
            fill="none"
            stroke={c as string}
            strokeWidth="16"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.12 }}
          />
        ))}
      </motion.svg>

      {/* Солнце */}
      <motion.div
        className="absolute top-[2%] right-[6%] w-[24%]"
        initial={{ scale: 0, rotate: -40 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.3 }}
      >
        <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x="47" y="2" width="6" height="16" rx="3" fill="#FFD66B" transform={`rotate(${i * 36} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="27" fill="#FFD66B" />
        </svg>
        <svg viewBox="0 0 100 100" className="absolute inset-0">
          <circle cx="41" cy="47" r="3.2" fill="#253238" />
          <circle cx="59" cy="47" r="3.2" fill="#253238" />
          <path d="M40 57q10 9 20 0" stroke="#253238" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <circle cx="34" cy="56" r="4" fill="#FF8066" opacity=".45" />
          <circle cx="66" cy="56" r="4" fill="#FF8066" opacity=".45" />
        </svg>
      </motion.div>

      {/* Облако перед радугой */}
      <Cloud className="absolute top-[40%] right-[2%] w-[30%] animate-float-slow drop-shadow-[0_8px_10px_rgba(37,50,56,0.08)]" />

      {/* Кубики с казахскими буквами — staging: появляются по очереди и «приземляются» со squash */}
      {blocks.map((b, i) => (
        <motion.div
          key={b.ch}
          className="absolute w-[21%]"
          style={{ left: b.x, top: b.y }}
          initial={{ y: -80, opacity: 0, rotate: b.r }}
          animate={{ y: 0, opacity: 1, rotate: b.r }}
          transition={{ type: "spring", stiffness: 260, damping: 13, delay: b.d }}
        >
          <motion.div
            className="grid aspect-square place-items-center rounded-[22%] font-display text-[clamp(1.6rem,5.5vw,3rem)] font-extrabold shadow-[0_10px_0_-2px_rgba(37,50,56,0.14)]"
            style={{ background: b.bg, color: b.fg }}
            animate={reduce ? undefined : { y: [0, -6, 0], scaleY: [1, 1.03, 1] }}
            transition={loop(3.4 + i * 0.4, i * 0.5)}
          >
            {b.ch}
          </motion.div>
        </motion.div>
      ))}

      {/* Мяч: squash & stretch при отскоке */}
      <div className="absolute right-[18%] bottom-[10%] w-[15%]">
        <motion.div
          className="aspect-square origin-bottom"
          animate={
            reduce
              ? undefined
              : { y: [0, -70, -84, -70, 0, 0], scaleX: [1.18, 0.92, 1, 0.92, 1.18, 1], scaleY: [0.82, 1.1, 1, 1.1, 0.82, 1] }
          }
          transition={reduce ? undefined : { duration: 1.6, times: [0, 0.35, 0.5, 0.65, 0.92, 1], repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
        >
          <svg viewBox="0 0 60 60" className="h-full w-full">
            <circle cx="30" cy="30" r="28" fill="#FF8066" />
            <path d="M4 26c14 6 38 6 52 0M10 46c12-10 28-10 40 0" stroke="#FFF8EF" strokeWidth="5" fill="none" strokeLinecap="round" />
          </svg>
        </motion.div>
        <motion.div
          className="mx-auto mt-1 h-[0.45rem] w-[80%] rounded-full bg-ink/15"
          animate={reduce ? undefined : { scaleX: [1, 0.55, 0.45, 0.55, 1, 1], opacity: [0.9, 0.4, 0.3, 0.4, 0.9, 0.9] }}
          transition={reduce ? undefined : { duration: 1.6, times: [0, 0.35, 0.5, 0.65, 0.92, 1], repeat: Infinity, ease: "easeInOut", repeatDelay: 0.6 }}
        />
      </div>

      {/* Бумажный самолётик летит по дуге (moving in arcs) */}
      <DashedArc className="absolute top-[4%] left-[-2%] w-[62%]" />
      <motion.div
        className="absolute top-[0%] left-[2%] w-[12%]"
        animate={reduce ? undefined : { x: ["0%", "160%", "330%"], y: ["300%", "40%", "-10%"], rotate: [-20, -10, 6] }}
        transition={reduce ? undefined : { duration: 6, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
      >
        <svg viewBox="0 0 48 40">
          <path d="M2 18 46 2 34 38 22 26z" fill="#fff" stroke="#253238" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M22 26 46 2 18 22z" fill="#DCF5EE" stroke="#253238" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      </motion.div>

      {/* Secondary action: мерцающие звёздочки и спираль */}
      <Star className="absolute top-[30%] left-[2%] w-[7%] animate-twinkle" />
      <Sparkle className="absolute right-[2%] bottom-[34%] w-[5%] animate-twinkle [animation-delay:-1.2s]" color="#FF8066" />
      <Sparkle className="absolute bottom-[4%] left-[44%] w-[4%] animate-twinkle [animation-delay:-2s]" color="#253238" />
      <Spiral className="absolute bottom-[2%] left-[2%] w-[13%] animate-float" color="#FF8066" />
    </div>
  );
}
