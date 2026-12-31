import { getSiteUrl } from '@/lib/site';
import { routing } from '@/i18n/routing';
import lastmodDates from '@/lib/lastmod.generated.json';

export function getLastmodDate(pathname: string): string {
  const iso = (lastmodDates as Record<string, string>)[pathname];
  return iso || '2026-10-20T00:00:00Z';
}

export function getSeoMetadata(locale: string, pathname: string) {
  const siteUrl = getSiteUrl();

  // Create alternates for all supported locales
  const languages: Record<string, string> = {};
  routing.locales.forEach((l) => {
    const base = l === routing.defaultLocale ? siteUrl : `${siteUrl}/${l}`;
    languages[l] = pathname === '/' ? base : `${base}${pathname}`;
  });
  
  // x-default is usually the default locale (en)
  const defaultBase = siteUrl;
  languages['x-default'] = pathname === '/' ? defaultBase : `${defaultBase}${pathname}`;

  // Current canonical URL
  const canonicalBase = locale === routing.defaultLocale ? siteUrl : `${siteUrl}/${locale}`;
  const canonical = pathname === '/' ? canonicalBase : `${canonicalBase}${pathname}`;

  return {
    alternates: {
      canonical,
      languages,
    },
    url: canonical, // For openGraph.url
  };
}

export const OG_LOCALE_MAP: Record<string, string> = {
  fr: 'fr_FR',
  es: 'es_ES',
  zh: 'zh_CN',
  de: 'de_DE',
  pt: 'pt_BR',
  it: 'it_IT',
  ja: 'ja_JP',
  en: 'en_US',
};

export const DEFAULT_SOCIAL_IMAGE = {
  url: '/assets/img/og-image.png',
  width: 1200,
  height: 630,
};

export function getSocialImageForLocale(locale: string): string {
  return locale === 'fr' ||
    locale === 'es' ||
    locale === 'zh' ||
    locale === 'de' ||
    locale === 'pt' ||
    locale === 'it' ||
    locale === 'ja'
    ? `/assets/img/og-image-${locale}.png`
    : DEFAULT_SOCIAL_IMAGE.url;
}

/**
 * Ensures title never duplicates "| CineRename" and never exceeds safe SERP length.
 * Returns an absolute title object so Next.js layout template does not blindly re-append.
 */
export function formatMetaTitle(rawTitle: string): { absolute: string } {
  const clean = rawTitle.replace(/\s*\|\s*CineRename\s*$/i, "").trim();
  const full = clean.includes("CineRename") ? clean : `${clean} | CineRename`;
  return { absolute: full };
}

const DEDICATED_OG_BY_PATH: Record<string, string> = {
  '/alternatives': '/assets/img/og/alternatives.png',
  '/vs-filebot': '/assets/img/og/vs-filebot.png',
  '/vs-tinymediamanager': '/assets/img/og/vs-tinymediamanager.png',
  '/vs-sonarr': '/assets/img/og/vs-sonarr.png',
  '/vs-radarr': '/assets/img/og/vs-radarr.png',
  '/vs-rename-my-tv-series': '/assets/img/og/vs-rename-my-tv-series.png',
  '/vs-tv-rename': '/assets/img/og/vs-tv-rename.png',
  '/vs-advanced-renamer': '/assets/img/og/vs-advanced-renamer.png',
  '/vs-bulk-rename-utility': '/assets/img/og/vs-bulk-rename-utility.png',
  '/vs-mediaelch': '/assets/img/og/vs-mediaelch.png',
  '/vs-shoko-anime': '/assets/img/og/vs-shoko-anime.png',
  '/vs-movie-renamer': '/assets/img/og/vs-movie-renamer.png',
  '/vs-therenamer': '/assets/img/og/vs-therenamer.png',
  '/vs-mnamer': '/assets/img/og/vs-mnamer.png',
  '/vs-renameflow': '/assets/img/og/vs-renameflow.png',
  '/vs-grand-media-station': '/assets/img/og/vs-grand-media-station.png',
  '/vs-zush': '/assets/img/og/vs-zush.png',
  '/download/macos': '/assets/img/og/download-macos.png',
  '/download/windows': '/assets/img/og/download-windows.png',
  '/download/linux': '/assets/img/og/download-linux.png',
  '/download/docker': '/assets/img/og/download-docker.png',
  '/plex-renamer': '/assets/img/og/plex-renamer.png',
  '/jellyfin-renamer': '/assets/img/og/jellyfin-renamer.png',
  '/emby-renamer': '/assets/img/og/emby-renamer.png',
  '/kodi-renamer': '/assets/img/og/kodi-renamer.png',
  '/infuse-renamer': '/assets/img/og/infuse-renamer.png',
  '/guides': '/assets/img/og/guides.png',
  '/guides/plex-jellyfin-naming-conventions': '/assets/img/og/guide-plex-jellyfin.png',
  '/guides/plex-jellyfin-multi-episode-specials-season-00': '/assets/img/og/guide-multi-episode-specials.png',
  '/guides/plex-jellyfin-extras-trailers-local-assets': '/assets/img/og/guide-extras-trailers.png',
  '/guides/fix-wrong-plex-jellyfin-matches': '/assets/img/og/guide-fix-matches.png',
  '/guides/subtitle-naming-guide-plex-jellyfin': '/assets/img/og/guide-subtitles.png',
  '/guides/kodi-emby-infuse-naming-guide': '/assets/img/og/guide-kodi-emby-infuse.png',
  '/guides/find-remove-duplicate-movies-plex-jellyfin': '/assets/img/og/guide-duplicates.png',
  '/guides/batch-rename-movies-tv-shows-mac-windows-linux': '/assets/img/og/guide-cross-platform.png',
  '/guides/synology-qnap-nas-media-organization': '/assets/img/og/guide-nas.png',
  '/guides/unraid-docker-media-renamer': '/assets/img/og/guide-unraid.png',
  '/guides/anime-naming-absolute-vs-season': '/assets/img/og/guide-anime.png',
  '/guides/dvd-order-vs-aired-order-tv-shows': '/assets/img/og/guide-dvd-order.png',
  '/guides/nfo-files-fanart-kodi-jellyfin-emby': '/assets/img/og/guide-nfo-fanart.png',
  '/guides/post-download-automation-reflink-nas': '/assets/img/og/guide-reflink-automation.png',
  '/tools/plex-naming-generator': '/assets/img/og/tool-naming-generator.png',
  '/tools/subtitle-fps-converter': '/assets/img/og/tool-subtitle-fps.png',
  '/about': '/assets/img/og/about.png',
  '/security': '/assets/img/og/security.png',
};

export function getSocialImageForUrl(url: string, locale: string): string {
  try {
    const pathname = new URL(url).pathname.replace(/^\/(fr|es|zh|de|pt|it|ja)(?=\/|$)/, '') || '/';
    if (DEDICATED_OG_BY_PATH[pathname]) {
      return DEDICATED_OG_BY_PATH[pathname];
    }
  } catch {
    // fall back to locale image
  }
  return getSocialImageForLocale(locale);
}

/**
 * Next.js replaces (shallow-merges) the whole `openGraph` / `twitter` objects when a page defines
 * its own, so every page that overrides them must re-declare the image, siteName and type.
 * This helper keeps all pages consistent so `og:image` is never lost.
 */
export function getSocialMetadata({
  locale,
  title,
  description,
  url,
  type = 'website',
  publishedTime,
  modifiedTime,
  image,
}: {
  locale: string;
  title: string;
  description: string;
  url: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  modifiedTime?: string;
  image?: string;
}) {
  const currentOgLocale = OG_LOCALE_MAP[locale] || 'en_US';
  const alternateLocales = Object.values(OG_LOCALE_MAP).filter((l) => l !== currentOgLocale);
  const imageUrl = image || getSocialImageForUrl(url, locale);

  return {
    openGraph: {
      title,
      description,
      url,
      siteName: 'CineRename',
      locale: currentOgLocale,
      alternateLocale: alternateLocales,
      type,
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
      images: [{ url: imageUrl, width: DEFAULT_SOCIAL_IMAGE.width, height: DEFAULT_SOCIAL_IMAGE.height, alt: title }],
    },
    twitter: {
      card: 'summary_large_image' as const,
      site: '@CineRename',
      creator: '@CineRename',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export function getComparisonBreadcrumbJsonLd({
  locale,
  title,
  currentUrl,
}: {
  locale: string;
  title: string;
  currentUrl: string;
}) {
  const siteUrl = getSiteUrl();
  const homeUrl = locale === routing.defaultLocale ? siteUrl : `${siteUrl}/${locale}`;
  const alternativesUrl =
    locale === routing.defaultLocale ? `${siteUrl}/alternatives` : `${siteUrl}/${locale}/alternatives`;
  const alternativesName =
    locale === 'fr'
      ? 'Alternatives'
      : locale === 'es'
      ? 'Alternativas'
      : locale === 'zh'
      ? '替代方案'
      : locale === 'de'
      ? 'Alternativen'
      : locale === 'pt'
      ? 'Alternativas'
      : locale === 'it'
      ? 'Alternative'
      : locale === 'ja'
      ? '代替ソフト'
      : 'Alternatives';

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'CineRename',
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: alternativesName,
        item: alternativesUrl,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: currentUrl,
      },
    ],
  };
}

export function getSimpleBreadcrumbJsonLd({
  locale,
  name,
  currentUrl,
}: {
  locale: string;
  name: string;
  currentUrl: string;
}) {
  const siteUrl = getSiteUrl();
  const homeUrl = locale === routing.defaultLocale ? siteUrl : `${siteUrl}/${locale}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'CineRename',
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name,
        item: currentUrl,
      },
    ],
  };
}

export function getGuideBreadcrumbJsonLd({
  locale,
  title,
  currentUrl,
}: {
  locale: string;
  title: string;
  currentUrl: string;
}) {
  const siteUrl = getSiteUrl();
  const homeUrl = locale === routing.defaultLocale ? siteUrl : `${siteUrl}/${locale}`;
  const guidesUrl =
    locale === routing.defaultLocale ? `${siteUrl}/guides` : `${siteUrl}/${locale}/guides`;
  const homeName =
    locale === 'fr'
      ? 'Accueil'
      : locale === 'es'
      ? 'Inicio'
      : locale === 'zh'
      ? '首页'
      : locale === 'de'
      ? 'Startseite'
      : locale === 'pt'
      ? 'Início'
      : locale === 'it'
      ? 'Home'
      : locale === 'ja'
      ? 'ホーム'
      : 'Home';
  const guidesName =
    locale === 'fr'
      ? 'Guides'
      : locale === 'es'
      ? 'Guías'
      : locale === 'zh'
      ? '指南'
      : locale === 'de'
      ? 'Anleitungen'
      : locale === 'pt'
      ? 'Guias'
      : locale === 'it'
      ? 'Guide'
      : locale === 'ja'
      ? 'ガイド'
      : 'Guides';

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: homeName,
        item: homeUrl,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: guidesName,
        item: guidesUrl,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: currentUrl,
      },
    ],
  };
}
