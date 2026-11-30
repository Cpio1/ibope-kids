"use client";

import { Clock3, MapPin, Phone } from "lucide-react";
import { useLang } from "@/i18n";
import { contacts, kindergarten, whatsappLink } from "@/config/site";
import { navItems } from "@/lib/sections";
import { scrollToSection, scrollToTop } from "@/lib/scroll";
import { Logo } from "./ui/Logo";
import { InstagramIcon, WhatsAppIcon } from "./ui/icons";
import { Sparkle, Star, Wave } from "./decor/Shapes";

export function Footer() {
  const { t, lang } = useLang();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-cream">
      <Wave fill="#253238" />
      <div className="relative overflow-hidden bg-ink pb-[calc(6rem+env(safe-area-inset-bottom))] text-cream sm:pb-10">
        <Star className="pointer-events-none absolute top-10 right-[12%] w-5 animate-twinkle" />
        <Sparkle className="pointer-events-none absolute bottom-16 left-[45%] w-4 animate-twinkle [animation-delay:-1.5s]" color="#65CDB1" />

        <div className="mx-auto grid max-w-[84rem] gap-10 px-4 pt-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.3fr_1fr_1.2fr_1fr] lg:px-8 lg:pt-10">
          <div>
            <a
              href="#top"
              aria-label={t.a11y.home}
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="inline-flex rounded-2xl"
            >
              <Logo light />
            </a>
            <p className="mt-4 max-w-xs text-cream/75">{t.footer.tagline}</p>
            <div className="mt-5 flex gap-3">
              <a
                href={whatsappLink(lang)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.cta.whatsapp}
                className="grid h-12 w-12 place-items-center rounded-2xl bg-mint text-ink transition-transform hover:-translate-y-1"
              >
                <WhatsAppIcon />
              </a>
              <a
                href={`tel:${contacts.phoneTel}`}
                aria-label={t.cta.call}
                className="grid h-12 w-12 place-items-center rounded-2xl bg-coral text-white transition-transform hover:-translate-y-1"
              >
                <Phone className="h-5 w-5" />
              </a>
              {contacts.instagram && (
                <a
                  href={contacts.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="grid h-12 w-12 place-items-center rounded-2xl bg-sun text-ink transition-transform hover:-translate-y-1"
                >
                  <InstagramIcon />
                </a>
              )}
            </div>
          </div>

          <nav aria-label={t.footer.nav}>
            <h2 className="font-display text-sm font-bold tracking-wider text-sun uppercase">{t.footer.nav}</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 sm:grid-cols-1">
              {navItems(t).map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className="inline-flex min-h-10 items-center text-cream/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-bold tracking-wider text-sun uppercase">{t.footer.contacts}</h2>
            <ul className="mt-3 space-y-3 text-cream/80">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-mint" aria-hidden="true" />
                <span>
                  {kindergarten.legalName[lang]}
                  <br />
                  {kindergarten.address[lang]}
                </span>
              </li>
              <li>
                <a href={`tel:${contacts.phoneTel}`} className="flex min-h-10 items-center gap-3 transition-colors hover:text-white">
                  <Phone className="h-5 w-5 shrink-0 text-coral" aria-hidden="true" />
                  {contacts.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold tracking-wider text-sun uppercase">{t.footer.hours}</h2>
            <p className="mt-3 flex gap-3 text-cream/80">
              <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-sun" aria-hidden="true" />
              <span>{kindergarten.hoursLong[lang]}</span>
            </p>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-[84rem] px-4 sm:px-6 lg:px-8">
          <p className="border-t border-white/10 pt-6 text-sm text-cream/60">
            © {year} {kindergarten.legalName[lang]}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
