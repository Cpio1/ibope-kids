import type { Metadata, Viewport } from "next";
import { Nunito, Rubik } from "next/font/google";
import { LangProvider } from "@/i18n";
import { kk } from "@/i18n/kk";
import { DEFAULT_LANG, LANG_STORAGE_KEY } from "@/i18n/types";
import { BASE_PATH, SITE_URL } from "@/config/site";
import "./globals.css";

/*
 * Оба шрифта содержат набор cyrillic-ext — все казахские буквы
 * (Ә Ғ Қ Ң Ө Ұ Ү Һ І и строчные) отображаются тем же шрифтом.
 * next/font скачивает файлы при сборке и раздаёт их вместе с сайтом.
 */
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const rubik = Rubik({
  variable: "--font-display-face",
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

/*
 * Статический HTML собирается на казахском (язык по умолчанию).
 * Если посетитель раньше выбрал русский, скрипт до первой отрисовки ставит lang="ru"
 * и ненадолго скрывает страницу, пока React не подставит русские тексты, — без мигания.
 */
const bootstrap = `(function(){try{var l=localStorage.getItem('${LANG_STORAGE_KEY}');if(l==='ru'&&l!=='${DEFAULT_LANG}'){var d=document.documentElement;d.lang=l;d.classList.add('lang-pending');setTimeout(function(){d.classList.remove('lang-pending')},1200);}}catch(e){}})()`;

// metadataBase уже содержит подпуть сайта — Next.js сам склеит адрес
const ogImage = "/og-image.png";

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL + "/") } : {}),
  title: kk.meta.title,
  description: kk.meta.description,
  applicationName: "iBópe",
  keywords: [
    "iBópe",
    "iBope",
    "балабақша",
    "iBópe балабақшасы",
    "детский сад iBópe",
    "детский сад на казахском языке",
    "балабақша қазақ тілінде",
    "Кулимана 64",
  ],
  formatDetection: { telephone: false, address: false, email: false },
  openGraph: {
    title: kk.meta.title,
    description: kk.meta.description,
    siteName: "iBópe",
    locale: "kk_KZ",
    alternateLocale: ["ru_RU"],
    type: "website",
    // Абсолютный адрес картинки возможен только при известном SITE_URL
    ...(SITE_URL ? { images: [{ url: ogImage, width: 1200, height: 630, alt: "iBópe", type: "image/png" }] } : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: kk.meta.title,
    description: kk.meta.description,
    ...(SITE_URL ? { images: [ogImage] } : {}),
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: `${BASE_PATH}/favicon.svg`, type: "image/svg+xml" }, { url: `${BASE_PATH}/favicon.png`, sizes: "64x64", type: "image/png" }],
    apple: [{ url: `${BASE_PATH}/apple-touch-icon.png`, sizes: "180x180" }],
  },
  // Сайт переведён на два языка сам — отключаем автоперевод браузера
  other: { google: "notranslate" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "only light",
  themeColor: "#FFF8EF",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={DEFAULT_LANG}
      translate="no"
      className={`${nunito.variable} ${rubik.variable} notranslate antialiased`}
      style={{ colorScheme: "only light" }}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootstrap }} />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
      </body>
    </html>
  );
}
