import { routing } from "@/i18n/routing";
import latestRelease from "@/public/releases/latest.json";

type LatestRelease = {
  version?: string;
  publishedAt?: string;
};

const release = latestRelease as LatestRelease;

export const PRODUCT_NAME = "CineRename";
export const PRODUCT_VERSION = release.version ?? "0.5.0";
export const PRODUCT_RELEASE_DATE =
  release.publishedAt?.slice(0, 10) ?? "2026-06-30";

export const ORGANIZATION_SAME_AS = [
  "https://github.com/CineRename",
  "https://github.com/CineRename/CineRename-Releases",
  "https://github.com/CineRename/homebrew-cinerename",
  "https://github.com/CineRename/unraid-templates",
  "https://www.youtube.com/@osevolvefr",
  "https://x.com/CineRename",
  "https://discord.gg/2cjMVyF6ux",
  "https://apps.microsoft.com/detail/9N7JL6NXFVGW",
  "https://snapcraft.io/cinerename",
  "https://www.producthunt.com/products/cinerename",
  "https://tools.cafe/p/cinerename",
] as const;

export const DEMO_VIDEO_ID = "x8KdVDrqXZ4";

export function getVideoDemoJsonLd({
  siteUrl,
  name,
  description,
}: {
  siteUrl: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl: [
      `https://i.ytimg.com/vi/${DEMO_VIDEO_ID}/maxresdefault.jpg`,
      `https://i.ytimg.com/vi/${DEMO_VIDEO_ID}/hqdefault.jpg`,
    ],
    uploadDate: "2026-09-11T23:00:39-07:00",
    duration: "PT4M6S",
    inLanguage: "fr",
    contentUrl: `https://www.youtube.com/watch?v=${DEMO_VIDEO_ID}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}`,
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  };
}

export const PRODUCT_OFFERS = [
  {
    id: "free",
    name: "Free",
    price: "0",
    priceCurrency: "EUR",
    description: "Free tier (10 renames on day 1, then 2/day)",
  },
  {
    id: "monthly",
    name: "Pro Monthly",
    price: "2",
    priceCurrency: "EUR",
    description: "Pro monthly license",
  },
  {
    id: "annual",
    name: "Pro Annual",
    price: "5",
    priceCurrency: "EUR",
    description: "Pro annual license",
  },
  {
    id: "lifetime",
    name: "Pro Lifetime",
    price: "40",
    priceCurrency: "EUR",
    description: "Pro lifetime license",
  },
] as const;



function localizedUrl(siteUrl: string, locale: string, pathname: string) {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return `${siteUrl}${prefix}${pathname}`;
}

export function getOrganizationJsonLd({
  siteUrl,
  description,
}: {
  siteUrl: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: PRODUCT_NAME,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/favicon-192x192.png`,
      width: 192,
      height: 192,
    },
    description,
    email: "cinerename@gmail.com",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Support",
      email: "cinerename@gmail.com",
      availableLanguage: ["English", "French", "Spanish", "Chinese"],
    },
    sameAs: [...ORGANIZATION_SAME_AS],
  };
}

export function getWebSiteJsonLd({
  siteUrl,
  locale,
}: {
  siteUrl: string;
  locale: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: PRODUCT_NAME,
    alternateName: ["CineRename", "CineRename App"],
    inLanguage: locale,
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function getSoftwareApplicationJsonLd({
  siteUrl,
  locale,
  description,
}: {
  siteUrl: string;
  locale: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${siteUrl}/#software`,
    name: PRODUCT_NAME,
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: ["en", "fr", "es", "zh", "de", "pt", "it", "ja"],
    brand: {
      "@type": "Brand",
      name: PRODUCT_NAME,
    },
    applicationCategory: "MultimediaApplication",
    applicationSubCategory: "Video Renamer & Media Organizer",
    operatingSystem: "Windows 10, Windows 11, macOS, Linux, Docker",
    softwareRequirements: "No runtime dependencies. Standalone Rust binary.",
    releaseNotes:
      locale === "fr" || locale === "es" || locale === "zh"
        ? `${siteUrl}/docs/${locale}/changelog`
        : `${siteUrl}/docs/changelog`,
    description,
    url: siteUrl,
    downloadUrl: localizedUrl(siteUrl, locale, "/download"),
    sameAs: [...ORGANIZATION_SAME_AS],
    image: [`${siteUrl}/assets/img/screen-studio.webp`],
    screenshot: `${siteUrl}/assets/img/screen-studio.webp`,
    softwareVersion: PRODUCT_VERSION,
    datePublished: PRODUCT_RELEASE_DATE,
    offers: PRODUCT_OFFERS.map((offer) => ({
      "@type": "Offer",
      name: offer.name,
      url: localizedUrl(siteUrl, locale, "/pricing"),
      price: offer.price,
      priceCurrency: offer.priceCurrency,
      description: offer.description,
      availability: "https://schema.org/InStock",
    })),
    featureList: [
      "Automatic movie, TV show and anime renaming with TheTVDB (Aired, DVD, Absolute & Alternate orders), TVmaze, AniList, Kitsu & Jikan",
      "Official folder & filename presets for Plex, Jellyfin, Emby, Kodi and Infuse with inline Studio editing & batch tools",
      "Built-in container MediaInfo probe (4K, HDR, Dolby Vision, Atmos, HEVC, AV1) for custom file & folder templates",
      "Multi-source subtitle search (OpenSubtitles, Podnapisi, SubDL), FPS conversion, embedded track detection & batch sync",
      "Rich NFO editor, Fanart.tv extended artwork (clearlogo, clearart, discart, banner), and Emby & Kodi library refresh",
      "Library Audit (online missing-episode checks & 1-click cleanup) plus partial SHA-256 exact & multi-quality duplicate cleanup to OS Trash",
      "Zero-duplication Reflink CoW cloning, xattr metadata recovery, and automatic junk/empty-folder cleanup",
      "Headless Docker & NAS Watch Folders with qBittorrent, SABnzbd, NZBGet, Deluge & rTorrent plus Telegram, ntfy, Gotify & script hooks",
      "Secret-free JSON settings export/import, optional AI template assistant (local Ollama or HTTPS), 100% local processing & 1-click Undo",
    ],
  };
}
