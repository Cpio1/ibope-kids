"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useLang } from "@/i18n";
import { kindergarten, whatsappLink } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Apple, Banana, Broccoli, Carrot, Cherry, Cucumber, Pear } from "@/components/decor/Produce";
import { Sparkle, Star } from "@/components/decor/Shapes";

const meals = [
  { Icon: Apple, bg: "#FFE3DC" },
  { Icon: Carrot, bg: "#FFF2CC" },
  { Icon: Broccoli, bg: "#DCF5EE" },
  { Icon: Pear, bg: "#FFF2CC" },
  { Icon: Cherry, bg: "#FFE3DC" },
];

/** Фрукты, «вращающиеся» вокруг тарелки — по дуге. */
const orbit = [
  { Icon: Banana, pos: "top-[2%] left-[14%]", d: 0 },
  { Icon: Cucumber, pos: "top-[10%] right-[4%]", d: 0.6 },
  { Icon: Apple, pos: "bottom-[8%] right-[10%]", d: 1.2 },
  { Icon: Carrot, pos: "bottom-[2%] left-[10%]", d: 1.8 },
  { Icon: Cherry, pos: "top-[44%] -left-[2%]", d: 2.4 },
];

export function Nutrition() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const askText = { kk: t.nutrition.askText, ru: t.nutrition.askText };

  return (
    <section id="nutrition" aria-labelledby="nutrition-title" className="relative overflow-hidden bg-mint-soft py-16 sm:py-20 lg:py-24">
      <Star className="pointer-events-none absolute top-12 right-[46%] hidden w-6 animate-twinkle lg:block" color="#FF8066" />
      <div className="relative mx-auto grid max-w-[84rem] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:gap-14 lg:px-8">
        <div>
          <SectionHeading id="nutrition-title" eyebrow={t.nutrition.eyebrow} title={t.nutrition.title} lead={t.nutrition.lead} accent="#3FAE91" />

          {/* Пять приёмов пищи — линия дня (без выдуманного меню и времени) */}
          <Reveal delay={0.05}>
            <ol className="relative mt-8 flex justify-between gap-1 sm:max-w-lg">
              <svg viewBox="0 0 400 40" preserveAspectRatio="none" className="pointer-events-none absolute top-[1.4rem] left-[8%] h-6 w-[84%] sm:top-[1.9rem]" aria-hidden="true">
                <path d="M0 20 Q 50 0 100 20 T 200 20 T 300 20 T 400 20" fill="none" stroke="#253238" strokeOpacity=".25" strokeWidth="2.5" strokeDasharray="3 8" strokeLinecap="round" />
              </svg>
              {meals.map(({ Icon, bg }, i) => (
                <motion.li
                  key={i}
                  className="relative z-[1] flex flex-col items-center gap-2"
                  initial={{ opacity: 0, y: 24, scale: 0.6 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 320, damping: 15, delay: 0.1 + i * 0.09 }}
                >
                  <motion.span
                    whileHover={{ y: -8, rotate: i % 2 ? 8 : -8 }}
                    whileTap={{ scaleX: 1.12, scaleY: 0.88 }}
                    transition={{ type: "spring", stiffness: 400, damping: 12 }}
                    className="grid h-12 w-12 place-items-center rounded-full shadow-soft ring-4 ring-white min-[375px]:h-14 min-[375px]:w-14 sm:h-16 sm:w-16"
                    style={{ background: bg }}
                  >
                    <Icon className="h-7 w-7 sm:h-9 sm:w-9" />
                  </motion.span>
                  <span className="text-center text-[0.72rem] leading-tight font-bold text-ink sm:text-sm">
                    {i + 1}-{t.nutrition.mealLabel}
                  </span>
                </motion.li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1} className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <p className="text-pretty text-ink-soft">{t.nutrition.note}</p>
            <Button href={whatsappLink(lang, askText)} external variant="white" className="shrink-0">
              <MessageCircle className="h-5 w-5 text-mint-deep" aria-hidden="true" />
              {t.nutrition.askMenu}
            </Button>
          </Reveal>
        </div>

        {/* Тарелка с большой «5» */}
        <Reveal delay={0.08} className="relative mx-auto aspect-square w-full max-w-[19rem] sm:max-w-[23rem] lg:max-w-[26rem]">
          <div aria-hidden="true" className="absolute inset-[14%] rounded-full bg-white shadow-[0_24px_50px_-24px_rgba(37,50,56,0.45)]">
            <div className="absolute inset-[9%] rounded-full border-[3px] border-dashed border-mint/50" />
          </div>
          <div className="absolute inset-[14%] grid place-items-center text-center">
            <div>
              <motion.span
                className="block font-display text-[5.5rem] leading-none font-extrabold text-coral sm:text-[7rem]"
                initial={{ scale: 0.4, rotate: -20 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 220, damping: 10, delay: 0.2 }}
              >
                {kindergarten.mealsPerDay}
              </motion.span>
              <span className="mt-1 block font-display text-base font-bold text-ink sm:text-lg">
                {t.nutrition.perDay}
              </span>
            </div>
          </div>
          {orbit.map(({ Icon, pos, d }, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className={`absolute ${pos} w-[17%]`}
              animate={reduce ? undefined : { y: [0, -10, 0], rotate: [0, i % 2 ? 10 : -10, 0] }}
              transition={reduce ? undefined : { duration: 4 + i * 0.3, delay: d, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon className="h-full w-full drop-shadow-[0_6px_6px_rgba(37,50,56,0.12)]" />
            </motion.span>
          ))}
          <Sparkle className="absolute top-[30%] right-[0%] w-[6%] animate-twinkle" color="#FFD66B" />
        </Reveal>
      </div>
    </section>
  );
}
