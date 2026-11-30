"use client";

import { motion } from "framer-motion";
import { Clock3, Languages, Palette, Puzzle, Sparkles, Utensils } from "lucide-react";
import { useLang } from "@/i18n";
import { kindergarten } from "@/config/site";
import { Reveal, staggerChild, staggerParent } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Blob, Spiral, Star } from "@/components/decor/Shapes";

const pillarStyle = [
  { icon: Puzzle, bg: "#FFE3DC", fg: "#E8634A", radius: "2rem 1rem 2rem 1rem", shift: "" },
  { icon: Palette, bg: "#FFF2CC", fg: "#B07D00", radius: "1rem 2rem 1rem 2rem", shift: "sm:translate-y-6" },
  { icon: Languages, bg: "#DCF5EE", fg: "#3FAE91", radius: "2rem 2rem 1rem 2rem", shift: "" },
  { icon: Sparkles, bg: "#FFE3DC", fg: "#E8634A", radius: "1rem 2rem 2rem 2rem", shift: "sm:translate-y-6" },
  { icon: Utensils, bg: "#DCF5EE", fg: "#3FAE91", radius: "2rem 1rem 2rem 2rem", shift: "" },
];

export function About() {
  const { t, lang } = useLang();
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <Blob className="pointer-events-none absolute -top-16 -left-20 h-48 w-48 opacity-60" color="#FFF2CC" variant={1} />
      <Spiral className="pointer-events-none absolute top-16 right-6 hidden w-14 animate-float lg:block" color="#FFD66B" />

      <div className="relative mx-auto grid max-w-[84rem] gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16 lg:px-8">
        <div>
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} />
          <Reveal delay={0.05}>
            <p className="mt-5 text-lg leading-relaxed font-semibold text-pretty text-ink">{t.about.lead}</p>
            <p className="mt-3 text-base leading-relaxed text-pretty text-ink-soft sm:text-lg">{t.about.text}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-7 inline-flex items-center gap-4 rounded-[1.6rem_1rem_1.6rem_1rem] bg-cream px-5 py-4 ring-1 ring-ink/5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sun text-ink">
                <Clock3 className="h-6 w-6" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-bold text-ink-soft">{t.about.hoursLabel}</span>
                <span className="block font-display text-lg font-bold text-ink">{kindergarten.hoursLong[lang]}</span>
              </span>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <h3 className="sr-only">{t.about.pillarsTitle}</h3>
          <motion.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-3 sm:grid-cols-2 sm:gap-4 sm:pb-6"
          >
            {t.about.pillars.map((p, i) => {
              const s = pillarStyle[i];
              const Icon = s.icon;
              return (
                <motion.li
                  key={i}
                  variants={staggerChild}
                  whileHover={{ y: -6, rotate: i % 2 ? 1.2 : -1.2 }}
                  transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  className={`group relative flex items-center gap-4 p-4 sm:p-5 ${s.shift} ${i === 4 ? "sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.5rem)]" : ""}`}
                  style={{ background: s.bg, borderRadius: s.radius }}
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white shadow-soft transition-transform duration-300 group-hover:-rotate-8 group-hover:scale-110" style={{ color: s.fg }}>
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-[1.05rem] leading-snug font-bold text-ink">{p.title}</span>
                    <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{p.text}</span>
                  </span>
                </motion.li>
              );
            })}
          </motion.ul>
          <Star className="pointer-events-none absolute -top-5 right-4 h-7 w-7 animate-twinkle" color="#FF8066" />
        </div>
      </div>
    </section>
  );
}
