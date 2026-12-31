import type { MetadataRoute } from 'next';
import { getSiteUrl } from '@/lib/site';
import lastmodDates from '@/lib/lastmod.generated.json';

const LOCALES = ['en', 'fr', 'es', 'zh', 'de', 'pt', 'it', 'ja'] as const;
const DEFAULT_LOCALE = 'en';

// Google ignores <priority> and <changefreq>; only <lastmod> (when reliable) and hreflang matter.
const PAGES: Array<{ path: string }> = [
  { path: '/alternatives' },
  { path: '/how-to-rename' },
  { path: '/plex-renamer' },
  { path: '/jellyfin-renamer' },
  { path: '/emby-renamer' },
  { path: '/kodi-renamer' },
  { path: '/infuse-renamer' },
  { path: '/tools/plex-naming-generator' },
  { path: '/tools/subtitle-fps-converter' },
  { path: '/guides' },
  { path: '/guides/plex-jellyfin-naming-conventions' },
  { path: '/guides/plex-jellyfin-multi-episode-specials-season-00' },
  { path: '/guides/plex-jellyfin-extras-trailers-local-assets' },
  { path: '/guides/fix-wrong-plex-jellyfin-matches' },
  { path: '/guides/subtitle-naming-guide-plex-jellyfin' },
  { path: '/guides/kodi-emby-infuse-naming-guide' },
  { path: '/guides/find-remove-duplicate-movies-plex-jellyfin' },
  { path: '/guides/batch-rename-movies-tv-shows-mac-windows-linux' },
  { path: '/guides/synology-qnap-nas-media-organization' },
  { path: '/guides/unraid-docker-media-renamer' },
  { path: '/guides/anime-naming-absolute-vs-season' },
  { path: '/guides/dvd-order-vs-aired-order-tv-shows' },
  { path: '/guides/nfo-files-fanart-kodi-jellyfin-emby' },
  { path: '/guides/post-download-automation-reflink-nas' },
  { path: '/faq' },
  { path: '/download' },
  { path: '/download/macos' },
  { path: '/download/windows' },
  { path: '/download/linux' },
  { path: '/download/docker' },
  { path: '/pricing' },
  { path: '/about' },
  { path: '/security' },
  { path: '/vs-filebot' },
  { path: '/vs-tinymediamanager' },
  { path: '/vs-sonarr' },
  { path: '/vs-radarr' },
  { path: '/vs-rename-my-tv-series' },
  { path: '/vs-tv-rename' },
  { path: '/vs-advanced-renamer' },
  { path: '/vs-bulk-rename-utility' },
  { path: '/vs-mediaelch' },
  { path: '/vs-shoko-anime' },
  { path: '/vs-movie-renamer' },
  { path: '/vs-therenamer' },
  { path: '/vs-mnamer' },
  { path: '/vs-renameflow' },
  { path: '/vs-grand-media-station' },
  { path: '/vs-zush' },
  { path: '/legal' },
  { path: '/privacy' },
  { path: '/terms' },
  { path: '/refund' },
];

/**
 * Real "last modified" dates, generated from git history by scripts/generate-lastmod.mjs.
 * Never use `new Date()` here: a lastmod that changes on every request is ignored by Google.
 */
function lastModifiedFor(path: string): Date | undefined {
  const iso = (lastmodDates as Record<string, string>)[path];
  return iso ? new Date(iso) : undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  const localizedUrl = (locale: string, path: string) => {
    const base = locale === DEFAULT_LOCALE ? siteUrl : `${siteUrl}/${locale}`;
    return path === '/' ? base : `${base}${path}`;
  };

  // hreflang alternates, including x-default (English)
  const alternatesFor = (path: string) => ({
    languages: {
      ...Object.fromEntries(LOCALES.map((l) => [l, localizedUrl(l, path)])),
      'x-default': localizedUrl(DEFAULT_LOCALE, path),
    },
  });

  const entries: MetadataRoute.Sitemap = [];

  // Home page, one entry per locale
  LOCALES.forEach((locale) => {
    entries.push({
      url: localizedUrl(locale, '/'),
      lastModified: lastModifiedFor('/'),
      alternates: alternatesFor('/'),
    });
  });

  LOCALES.forEach((locale) => {
    PAGES.forEach((page) => {
      entries.push({
        url: localizedUrl(locale, page.path),
        lastModified: lastModifiedFor(page.path),
        alternates: alternatesFor(page.path),
      });
    });
  });

  return entries;
}
