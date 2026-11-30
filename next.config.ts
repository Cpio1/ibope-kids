import type { NextConfig } from "next";

/**
 * Полностью статический сайт: `npm run build` создаёт папку `out/`.
 *
 * Переменные окружения (все необязательные):
 *   BASE_PATH — подпуть сайта.
 *     • GitHub Pages проекта (https://<user>.github.io/<repo>/) → "/<repo>".
 *       В GitHub Actions задаётся автоматически (actions/configure-pages).
 *     • Пользовательский домен, <user>.github.io или обычный хостинг → не задавать.
 *   SITE_URL  — полный адрес сайта (для Open Graph, canonical, robots.txt).
 */
const normalizeBasePath = (value: string) => {
  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed || trimmed === "/") return "";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
};

const basePath = normalizeBasePath(process.env.BASE_PATH ?? "");
const siteUrl = (process.env.SITE_URL ?? "").trim().replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  poweredByHeader: false,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_URL: siteUrl,
  },
  images: {
    // На статическом хостинге нет сервера оптимизации изображений.
    unoptimized: true,
  },
};

export default nextConfig;
