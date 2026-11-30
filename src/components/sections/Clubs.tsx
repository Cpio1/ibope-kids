"use client";

import { motion, type Variants } from "framer-motion";
import { useLang } from "@/i18n";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { staggerParent } from "@/components/ui/Reveal";
import { Sparkle, Star } from "@/components/decor/Shapes";

/* ── Иллюстрации кружков. Внутренние части реагируют на hover карточки (secondary action) ── */

const hover = (v: Variants) => v;

function Robot() {
  return (
    <svg viewBox="0 0 120 110" className="h-full w-full overflow-visible" aria-hidden="true">
      <motion.g variants={hover({ rest: { rotate: 0 }, hover: { rotate: [0, -14, 10, 0], transition: { duration: 0.7 } } })} style={{ originX: "60px", originY: "30px" }}>
        <path d="M60 30V14" stroke="#253238" strokeWidth="4" strokeLinecap="round" />
        <motion.circle cx="60" cy="11" r="6" fill="#FFD66B" variants={hover({ rest: { scale: 1 }, hover: { scale: [1, 1.5, 1], transition: { duration: 0.5, repeat: 1 } } })} />
      </motion.g>
      <rect x="28" y="30" width="64" height="48" rx="16" fill="#FFF8EF" />
      <rect x="38" y="42" width="44" height="22" rx="11" fill="#253238" />
      <motion.g variants={hover({ rest: { scaleY: 1 }, hover: { scaleY: [1, 0.1, 1], transition: { duration: 0.3, delay: 0.25 } } })} style={{ originY: "53px" }}>
        <circle cx="50" cy="53" r="4.5" fill="#65CDB1" />
        <circle cx="70" cy="53" r="4.5" fill="#65CDB1" />
      </motion.g>
      <rect x="20" y="46" width="8" height="16" rx="4" fill="#FFD66B" />
      <rect x="92" y="46" width="8" height="16" rx="4" fill="#FFD66B" />
      <rect x="40" y="82" width="40" height="22" rx="8" fill="#FFF8EF" />
      <circle cx="52" cy="93" r="3.5" fill="#FF8066" />
      <circle cx="68" cy="93" r="3.5" fill="#FFD66B" />
    </svg>
  );
}

function Speech() {
  return (
    <svg viewBox="0 0 120 110" className="h-full w-full overflow-visible" aria-hidden="true">
      <path d="M14 24c0-9 7-16 16-16h40c9 0 16 7 16 16v20c0 9-7 16-16 16H40L24 72V58c-6-2-10-8-10-14z" fill="#FFF8EF" />
      <text x="50" y="44" textAnchor="middle" fontFamily="var(--font-display-face), sans-serif" fontWeight="800" fontSize="26" fill="#FF8066">Ә</text>
      <motion.g variants={hover({ rest: { x: 0, y: 0 }, hover: { x: [0, -4, 4, 0], y: [0, -6, 0], transition: { duration: 0.6 } } })}>
        <path d="M62 60c0-7 6-13 13-13h20c7 0 13 6 13 13v10c0 7-6 13-13 13h-2v12L82 83h-7c-7 0-13-6-13-13z" fill="#253238" />
        <text x="85" y="73" textAnchor="middle" fontFamily="var(--font-display-face), sans-serif" fontWeight="800" fontSize="18" fill="#FFD66B">Р</text>
      </motion.g>
      {[0, 1, 2].map((i) => (
        <motion.path
          key={i}
          d={`M${100 + i * 6} ${18 - i * 2}q6 8 0 16`}
          stroke="#FFF8EF"
          strokeWidth="3.4"
          fill="none"
          strokeLinecap="round"
          variants={hover({ rest: { opacity: 0.6 }, hover: { opacity: [0.6, 1, 0.6], transition: { duration: 0.5, delay: i * 0.1, repeat: 1 } } })}
        />
      ))}
    </svg>
  );
}

function Pottery() {
  return (
    <svg viewBox="0 0 120 110" className="h-full w-full overflow-visible" aria-hidden="true">
      <motion.g variants={hover({ rest: { scaleX: 1, scaleY: 1 }, hover: { scaleX: [1, 1.08, 0.96, 1], scaleY: [1, 0.92, 1.05, 1], transition: { duration: 0.7 } } })} style={{ originX: "60px", originY: "86px" }}>
        <path d="M46 20h28c0 6-6 8-6 14 0 8 16 14 16 32 0 12-10 20-24 20S36 78 36 66c0-18 16-24 16-32 0-6-6-8-6-14z" fill="#FFF8EF" />
        <path d="M40 58c12 4 28 4 40 0" stroke="#FF8066" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M44 70c10 3 22 3 32 0" stroke="#65CDB1" strokeWidth="4" strokeLinecap="round" fill="none" />
      </motion.g>
      <ellipse cx="60" cy="92" rx="44" ry="9" fill="#253238" />
      <motion.ellipse cx="60" cy="90" rx="30" ry="5" fill="none" stroke="#FFD66B" strokeWidth="3" strokeDasharray="6 8" variants={hover({ rest: { strokeDashoffset: 0 }, hover: { strokeDashoffset: -56, transition: { duration: 0.8, ease: "linear" } } })} />
    </svg>
  );
}

function Dance() {
  return (
    <svg viewBox="0 0 120 110" className="h-full w-full overflow-visible" aria-hidden="true">
      <motion.path
        d="M10 80c20-30 34 10 52-14s24-44 50-34"
        stroke="#FF8066"
        strokeWidth="8"
        fill="none"
        strokeLinecap="round"
        variants={hover({ rest: { pathLength: 1 }, hover: { pathLength: [1, 0.3, 1], transition: { duration: 0.8 } } })}
      />
      <motion.g variants={hover({ rest: { y: 0, rotate: 0 }, hover: { y: [0, -14, 0], rotate: [0, -12, 0], transition: { duration: 0.6 } } })}>
        <circle cx="34" cy="42" r="8" fill="#253238" />
        <path d="M41 42V12l18-5v28" stroke="#253238" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="52" cy="36" r="7" fill="#253238" />
      </motion.g>
      <motion.g variants={hover({ rest: { y: 0 }, hover: { y: [0, -10, 0], transition: { duration: 0.6, delay: 0.12 } } })}>
        <circle cx="88" cy="74" r="7" fill="#3FAE91" />
        <path d="M94 74V50" stroke="#3FAE91" strokeWidth="4.5" strokeLinecap="round" />
      </motion.g>
    </svg>
  );
}

function Taekwondo() {
  return (
    <svg viewBox="0 0 120 110" className="h-full w-full overflow-visible" aria-hidden="true">
      <rect x="10" y="40" width="100" height="18" rx="9" fill="#253238" />
      <motion.g variants={hover({ rest: { rotate: 0 }, hover: { rotate: [0, 8, -6, 0], transition: { duration: 0.7 } } })} style={{ originX: "60px", originY: "50px" }}>
        <path d="M54 54 36 96l12 2 12-34z" fill="#253238" />
        <path d="M66 54l18 42-12 2-12-34z" fill="#253238" />
        <rect x="48" y="36" width="24" height="26" rx="8" fill="#253238" stroke="#FFF8EF" strokeWidth="3" />
      </motion.g>
      <motion.g variants={hover({ rest: { scale: 1, rotate: 0 }, hover: { scale: [1, 1.4, 1], rotate: [0, 72], transition: { duration: 0.6 } } })} style={{ originX: "96px", originY: "20px" }}>
        <path d="M96 8l3 7 7 .5-5.5 4.6 1.8 7L96 23l-6.3 4.1 1.8-7L86 15.5l7-.5z" fill="#FFD66B" />
      </motion.g>
      <circle cx="20" cy="22" r="4" fill="#FFF8EF" />
    </svg>
  );
}

type ClubKey = "robotics" | "speech" | "pottery" | "dance" | "taekwondo";

const clubs: {
  key: ClubKey;
  Art: () => React.ReactElement;
  bg: string;
  ink: string;
  sub: string;
  radius: string;
  span: string;
  tilt: number;
}[] = [
  { key: "robotics", Art: Robot, bg: "#65CDB1", ink: "#253238", sub: "#253238cc", radius: "2.8rem 1.4rem 2.2rem 1.4rem", span: "lg:col-span-5", tilt: -1 },
  { key: "speech", Art: Speech, bg: "#FF8066", ink: "#FFFFFF", sub: "#ffffffe0", radius: "1.4rem 2.8rem 1.4rem 2.8rem", span: "lg:col-span-4 lg:mt-10", tilt: 1.2 },
  { key: "pottery", Art: Pottery, bg: "#FFD66B", ink: "#253238", sub: "#253238cc", radius: "2.4rem 2.4rem 1.2rem 2.4rem", span: "lg:col-span-3", tilt: -0.6 },
  { key: "dance", Art: Dance, bg: "#FFE3DC", ink: "#253238", sub: "#253238cc", radius: "1.2rem 2.6rem 2.6rem 2.6rem", span: "lg:col-span-6 lg:col-start-2 xl:col-start-2", tilt: 0.8 },
  { key: "taekwondo", Art: Taekwondo, bg: "#FFFFFF", ink: "#253238", sub: "#55656c", radius: "2.6rem 1.2rem 2.6rem 1.2rem", span: "lg:col-span-5", tilt: -1.2 },
];

const card: Variants = {
  hidden: { opacity: 0, y: 34, rotate: 0, scale: 0.94 },
  show: (tilt: number) => ({ opacity: 1, y: 0, rotate: tilt, scale: 1, transition: { type: "spring", stiffness: 220, damping: 20 } }),
};

export function Clubs() {
  const { t } = useLang();
  return (
    <section id="clubs" aria-labelledby="clubs-title" className="relative overflow-hidden bg-cream py-16 sm:py-20 lg:py-24">
      <Star className="pointer-events-none absolute top-14 right-[10%] w-6 animate-twinkle" />
      <Sparkle className="pointer-events-none absolute bottom-16 left-[4%] hidden w-5 animate-twinkle lg:block" color="#FF8066" />

      <div className="relative mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <SectionHeading id="clubs-title" eyebrow={t.clubs.eyebrow} title={t.clubs.title} lead={t.clubs.lead} align="center" accent="#FFD66B" />

        <motion.ul
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-6"
        >
          {clubs.map((c, i) => {
            const item = t.clubs.items[c.key];
            return (
              <motion.li key={c.key} custom={c.tilt} variants={card} className={`${c.span} ${i === 4 ? "sm:col-span-2 lg:col-span-5" : ""}`}>
                <motion.article
                  initial="rest"
                  animate="rest"
                  whileHover="hover"
                  whileTap="hover"
                  className="group relative flex h-full cursor-default items-center gap-4 overflow-hidden p-5 shadow-soft transition-shadow duration-300 hover:shadow-pop sm:flex-col sm:items-start sm:p-6 xl:p-7"
                  style={{ background: c.bg, borderRadius: c.radius, color: c.ink }}
                  variants={{ rest: { y: 0 }, hover: { y: -8, transition: { type: "spring", stiffness: 320, damping: 14 } } }}
                >
                  <span className="pointer-events-none absolute -top-8 -right-8 h-28 w-28 rounded-full bg-white/20" aria-hidden="true" />
                  <motion.div
                    className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24 lg:h-28 lg:w-28"
                    variants={{ rest: { y: 0, rotate: 0 }, hover: { y: [0, 5, -6, 0], rotate: [0, -3, 3, 0], transition: { duration: 0.6, times: [0, 0.2, 0.6, 1] } } }}
                  >
                    <c.Art />
                  </motion.div>
                  <div className="relative min-w-0">
                    <h3 className="font-display text-xl leading-tight font-bold sm:text-[1.35rem]">{item.title}</h3>
                    <p className="mt-1.5 text-[0.93rem] leading-snug text-pretty" style={{ color: c.sub }}>
                      {item.text}
                    </p>
                  </div>
                </motion.article>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
