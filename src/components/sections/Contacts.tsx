"use client";

import { motion } from "framer-motion";
import { Building2, Clock3, MapPin, Navigation, Phone } from "lucide-react";
import { useLang } from "@/i18n";
import { contacts, kindergarten, map, whatsappLink } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, staggerChild, staggerParent } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Blob, Cloud, Star } from "@/components/decor/Shapes";

export function Contacts() {
  const { t, lang } = useLang();

  const rows = [
    { Icon: Building2, label: kindergarten.brand, value: kindergarten.legalName[lang], bg: "#FFE3DC", fg: "#E8634A" },
    { Icon: MapPin, label: t.contacts.address, value: kindergarten.address[lang], bg: "#DCF5EE", fg: "#3FAE91" },
    { Icon: Phone, label: t.contacts.phone, value: contacts.phoneDisplay, href: `tel:${contacts.phoneTel}`, bg: "#FFF2CC", fg: "#B07D00" },
    { Icon: Clock3, label: t.contacts.hours, value: kindergarten.hours[lang], bg: "#FFE3DC", fg: "#E8634A" },
  ];

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative overflow-hidden bg-cream py-16 sm:py-20 lg:py-24">
      <Blob className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 opacity-50" color="#DCF5EE" variant={0} />
      <Star className="pointer-events-none absolute top-14 left-[46%] hidden w-6 animate-twinkle lg:block" color="#FF8066" />

      <div className="relative mx-auto grid max-w-[84rem] gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-14 lg:px-8">
        <div>
          <SectionHeading id="contacts-title" eyebrow={t.contacts.eyebrow} title={t.contacts.title} lead={t.contacts.lead} accent="#65CDB1" />

          <motion.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-8 grid gap-3 sm:grid-cols-2"
          >
            {rows.map((r, i) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl" style={{ background: r.bg, color: r.fg }}>
                    <r.Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-bold text-ink-soft">{r.label}</span>
                    <span className="block font-display text-[1.05rem] leading-snug font-bold break-words text-ink">{r.value}</span>
                  </span>
                </>
              );
              const cls = "flex h-full min-h-[4.5rem] items-center gap-3.5 rounded-[1.4rem_0.9rem_1.4rem_0.9rem] bg-white p-4 shadow-soft";
              return (
                <motion.li key={i} variants={staggerChild}>
                  {r.href ? (
                    <a href={r.href} className={`${cls} transition-transform hover:-translate-y-1`}>
                      {inner}
                    </a>
                  ) : (
                    <div className={cls}>{inner}</div>
                  )}
                </motion.li>
              );
            })}
          </motion.ul>

          <Reveal delay={0.1} className="mt-6 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
            <Button href={whatsappLink(lang)} external variant="mint" className="min-h-14">
              <WhatsAppIcon className="h-5 w-5" />
              {t.cta.whatsapp}
            </Button>
            <Button href={`tel:${contacts.phoneTel}`} variant="coral" className="min-h-14">
              <Phone className="h-5 w-5" aria-hidden="true" />
              {t.cta.call}
            </Button>
            {contacts.instagram && (
              <Button href={contacts.instagram} external variant="white" className="min-h-14">
                <InstagramIcon className="h-5 w-5" />
                {t.contacts.instagram}
              </Button>
            )}
          </Reveal>
        </div>

        {/* Карта подключается через src/config/site.ts → map */}
        <Reveal delay={0.08}>
          {map.embedUrl ? (
            <div className="overflow-hidden rounded-[2.4rem_1.4rem_2.4rem_1.4rem] bg-white shadow-pop">
              <iframe
                src={map.embedUrl}
                title={t.contacts.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block aspect-[4/3] w-full border-0"
              />
              {map.twoGisUrl && (
                <div className="p-4">
                  <Button href={map.twoGisUrl} external variant="white" className="w-full">
                    <Navigation className="h-5 w-5 text-mint-deep" aria-hidden="true" />
                    {t.contacts.openMap}
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <div className="relative flex aspect-[4/3] flex-col items-center justify-center gap-4 overflow-hidden rounded-[2.4rem_1.4rem_2.4rem_1.4rem] bg-mint-soft p-6 text-center">
              {/* Абстрактная «карта» без реального местоположения */}
              <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <path d="M-10 210C80 170 120 250 210 200s140-90 210-40" stroke="#fff" strokeWidth="22" fill="none" strokeLinecap="round" />
                <path d="M120 -10C140 80 90 140 150 210s40 80 30 110" stroke="#fff" strokeWidth="14" fill="none" strokeLinecap="round" />
                <path d="M260 -10c-10 60 40 90 20 160" stroke="#fff" strokeWidth="10" fill="none" strokeLinecap="round" />
                <circle cx="330" cy="70" r="26" fill="#65CDB1" opacity=".35" />
                <circle cx="60" cy="80" r="18" fill="#FFD66B" opacity=".5" />
              </svg>
              <Cloud className="absolute top-4 left-4 w-20 animate-drift" />
              <motion.span
                className="relative grid h-16 w-16 place-items-center rounded-full bg-coral text-white shadow-pop"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <MapPin className="h-8 w-8" aria-hidden="true" />
              </motion.span>
              <div className="relative max-w-sm rounded-3xl bg-white/85 px-5 py-4 backdrop-blur-sm">
                <p className="font-display text-lg font-bold text-ink">{t.contacts.mapSoonTitle}</p>
                <p className="mt-1 text-sm text-pretty text-ink-soft">{t.contacts.mapSoonText}</p>
              </div>
              {map.twoGisUrl && (
                <Button href={map.twoGisUrl} external variant="white" className="relative">
                  <Navigation className="h-5 w-5 text-mint-deep" aria-hidden="true" />
                  {t.contacts.openMap}
                </Button>
              )}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
