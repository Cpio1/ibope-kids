"use client";

import { motion } from "framer-motion";
import { Cloud as CloudIcon, ExternalLink, FileText, FolderOpen, HardDrive, Link2, Phone } from "lucide-react";
import { useLang } from "@/i18n";
import { asset, contacts, documents, whatsappLink, type DocumentLink } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, staggerChild, staggerParent } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Sparkle, Spiral } from "@/components/decor/Shapes";

const typeStyle: Record<DocumentLink["type"], { Icon: typeof FileText; bg: string; fg: string }> = {
  gdrive: { Icon: HardDrive, bg: "#DCF5EE", fg: "#3FAE91" },
  mailru: { Icon: CloudIcon, bg: "#FFF2CC", fg: "#B07D00" },
  pdf: { Icon: FileText, bg: "#FFE3DC", fg: "#E8634A" },
  other: { Icon: Link2, bg: "#FFF8EF", fg: "#253238" },
};

export function Documents() {
  const { t, lang } = useLang();
  return (
    <section id="documents" aria-labelledby="documents-title" className="relative overflow-hidden bg-sun-soft py-16 sm:py-20 lg:py-24">
      <Spiral className="pointer-events-none absolute top-10 right-[6%] w-12 animate-float" color="#FF8066" />
      <div className="relative mx-auto max-w-[84rem] px-4 sm:px-6 lg:px-8">
        <SectionHeading id="documents-title" eyebrow={t.documents.eyebrow} title={t.documents.title} lead={t.documents.lead} accent="#F2B830" />

        {documents.length > 0 ? (
          <motion.ul
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {documents.map((doc, i) => {
              const s = typeStyle[doc.type];
              return (
                <motion.li key={i} variants={staggerChild}>
                  <motion.a
                    href={asset(doc.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex min-h-20 items-center gap-4 rounded-[1.6rem_1rem_1.6rem_1rem] bg-white p-4 shadow-soft transition-shadow hover:shadow-pop"
                  >
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl" style={{ background: s.bg, color: s.fg }}>
                      <s.Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display font-bold text-ink">{doc.title[lang]}</span>
                      <span className="block text-sm text-ink-soft">{t.documents.types[doc.type]}</span>
                    </span>
                    <ExternalLink className="h-5 w-5 shrink-0 text-ink-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    <span className="sr-only">({t.a11y.newTab})</span>
                  </motion.a>
                </motion.li>
              );
            })}
          </motion.ul>
        ) : (
          <Reveal className="mt-9">
            <div className="relative flex flex-col items-start gap-6 overflow-hidden rounded-[2.4rem_1.4rem_2.4rem_1.4rem] bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:p-8">
              <Sparkle className="absolute top-5 right-6 w-5 animate-twinkle" color="#FFD66B" />
              <motion.span
                className="grid h-20 w-20 shrink-0 place-items-center rounded-[38%_62%_55%_45%] bg-sun text-ink"
                initial={{ rotate: -12, scale: 0.8 }}
                whileInView={{ rotate: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 260, damping: 12 }}
              >
                <FolderOpen className="h-9 w-9" aria-hidden="true" />
              </motion.span>
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-xl font-bold text-ink sm:text-2xl">{t.documents.emptyTitle}</h3>
                <p className="mt-2 max-w-2xl text-pretty text-ink-soft">{t.documents.emptyText}</p>
              </div>
              <div className="flex w-full flex-col gap-3 min-[400px]:flex-row sm:w-auto sm:flex-col lg:flex-row">
                <Button href={whatsappLink(lang)} external variant="mint">
                  <WhatsAppIcon className="h-5 w-5" />
                  WhatsApp
                </Button>
                <Button href={`tel:${contacts.phoneTel}`} variant="ghost">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {t.cta.call}
                </Button>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
