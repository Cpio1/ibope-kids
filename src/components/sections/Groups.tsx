"use client";

import { motion } from "framer-motion";
import { Baby, Clock3, MessageCircle } from "lucide-react";
import { useLang } from "@/i18n";
import { groups, whatsappLink } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, staggerChild, staggerParent } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Cloud, Sparkle, Squiggle } from "@/components/decor/Shapes";

const palette = {
  coral: { bg: "#FF8066", soft: "#FFE3DC", ink: "#FFFFFF", sub: "rgba(255,255,255,.85)" },
  mint: { bg: "#65CDB1", soft: "#DCF5EE", ink: "#253238", sub: "rgba(37,50,56,.75)" },
  yellow: { bg: "#FFD66B", soft: "#FFF2CC", ink: "#253238", sub: "rgba(37,50,56,.75)" },
};

/** Маленькие персонажи-фигурки для карточек групп. */
function Critter({ kind }: { kind: number }) {
  if (kind === 0)
    return (
      <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
        <path d="M40 8c18 0 32 14 32 32S58 72 40 72 8 58 8 40 22 8 40 8z" fill="#FFF8EF" />
        <circle cx="31" cy="36" r="4" fill="#253238" />
        <circle cx="49" cy="36" r="4" fill="#253238" />
        <path d="M32 48q8 7 16 0" stroke="#253238" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <path d="M22 14l-6-8M58 14l6-8" stroke="#FFF8EF" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  if (kind === 1)
    return (
      <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
        <path d="M12 60 40 10l28 50c2 5-1 10-7 10H19c-6 0-9-5-7-10z" fill="#FFF8EF" />
        <circle cx="33" cy="48" r="3.6" fill="#253238" />
        <circle cx="47" cy="48" r="3.6" fill="#253238" />
        <path d="M35 58q5 4 10 0" stroke="#253238" strokeWidth="3.2" fill="none" strokeLinecap="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
      <rect x="10" y="14" width="60" height="56" rx="20" fill="#FFF8EF" />
      <circle cx="31" cy="38" r="4" fill="#253238" />
      <circle cx="49" cy="38" r="4" fill="#253238" />
      <path d="M31 51q9 6 18 0" stroke="#253238" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="8" r="5" fill="#FF8066" />
      <path d="M40 13v4" stroke="#FFF8EF" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

const shapes = ["2.6rem 1.4rem 2.6rem 1.4rem", "1.4rem 2.6rem 1.4rem 2.6rem", "2.6rem 2.6rem 1.4rem 2.6rem"];
const tilts = [-1.5, 1, -0.5];

export function Groups() {
  const { t, lang } = useLang();
  return (
    <section id="groups" aria-labelledby="groups-title" className="relative overflow-hidden bg-cream py-16 sm:py-20 lg:py-24">
      <Cloud className="pointer-events-none absolute top-10 -right-8 w-36 animate-drift opacity-90 lg:w-48" />
      <Sparkle className="pointer-events-none absolute top-24 left-[8%] hidden w-5 animate-twinkle lg:block" color="#65CDB1" />

      <div className="relative mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="groups-title" eyebrow={t.groups.eyebrow} title={t.groups.title} lead={t.groups.lead} accent="#65CDB1" />
          <Reveal className="flex flex-wrap gap-2">
            <span className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-ink shadow-soft">
              <Baby className="h-4 w-4 text-mint-deep" aria-hidden="true" /> {t.groups.ageAll}
            </span>
            <span className="inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 text-sm font-bold text-ink shadow-soft">
              <Clock3 className="h-4 w-4 text-coral" aria-hidden="true" /> {t.groups.hours}
            </span>
          </Reveal>
        </div>

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-10 grid gap-5 sm:grid-cols-3 lg:mt-12 lg:gap-7"
        >
          {groups.map((g, i) => {
            const c = palette[g.color];
            return (
              <motion.li key={i} variants={staggerChild} className={i === 1 ? "sm:mt-8" : ""}>
                <motion.article
                  whileHover={{ y: -8, rotate: 0 }}
                  initial={{ rotate: tilts[i] }}
                  animate={{ rotate: tilts[i] }}
                  transition={{ type: "spring", stiffness: 260, damping: 16 }}
                  className="group relative overflow-hidden p-6 sm:p-7"
                  style={{ background: c.bg, borderRadius: shapes[i], color: c.ink }}
                >
                  {/* Декор внутри карточки */}
                  <svg viewBox="0 0 100 100" className="pointer-events-none absolute -right-8 -bottom-10 h-40 w-40 opacity-25" aria-hidden="true">
                    <circle cx="50" cy="50" r="46" fill="none" stroke="#fff" strokeWidth="8" strokeDasharray="4 14" strokeLinecap="round" />
                  </svg>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-[4.2rem] leading-[0.85] font-extrabold opacity-95">{i + 1}</span>
                    <motion.span
                      className="block h-16 w-16 sm:h-20 sm:w-20"
                      whileHover={{ y: [0, 4, -12, 0], scaleY: [1, 0.85, 1.1, 1] }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                      <Critter kind={i} />
                    </motion.span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold">{g.name[lang]}</h3>
                  <Squiggle className="mt-2 h-3 w-20" color={c.ink === "#FFFFFF" ? "#FFF8EF" : "#253238"} />
                  <p className="mt-3 text-[0.95rem] font-semibold" style={{ color: c.sub }}>
                    {g.age ? g.age[lang] : t.groups.language}
                  </p>
                </motion.article>
              </motion.li>
            );
          })}
        </motion.ul>

        <Reveal className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center lg:mt-14">
          <p className="max-w-xl text-pretty text-ink-soft">{t.groups.note}</p>
          <Button href={whatsappLink(lang)} external variant="mint" className="shrink-0">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {t.cta.ask}
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
