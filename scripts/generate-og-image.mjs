#!/usr/bin/env node
/**
 * Generates localized 1200x630 Open Graph / X card images:
 * - public/assets/img/og-image.png (EN) and og-image-{fr,es,zh}.png (main localized cards)
 * - public/assets/img/og/<slug>.png (dedicated high-CTR cards for comparisons, OS pages, guides, and trust pages)
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const W = 1200;
const H = 630;
const shotW = 1010;

const escapeXml = (str) =>
  str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const VARIANTS = [
  {
    file: "og-image.png",
    subtitle: "Movies · TV shows · Anime · Subtitles — Plex &amp; Jellyfin",
    font: "DejaVu Sans, Arial, Helvetica, sans-serif",
  },
  {
    file: "og-image-fr.png",
    subtitle: "Films · Séries · Animes · Sous-titres — Plex &amp; Jellyfin",
    font: "DejaVu Sans, Arial, Helvetica, sans-serif",
  },
  {
    file: "og-image-es.png",
    subtitle: "Películas · Series · Anime · Subtítulos — Plex y Jellyfin",
    font: "DejaVu Sans, Arial, Helvetica, sans-serif",
  },
  {
    file: "og-image-zh.png",
    subtitle: "电影 · 剧集 · 动漫 · 字幕 — Plex 与 Jellyfin 自动重命名",
    font: "Noto Sans CJK SC, Noto Serif CJK SC, DejaVu Sans, sans-serif",
  },
  {
    file: "og-image-de.png",
    subtitle: "Filme · Serien · Anime · Untertitel — Plex &amp; Jellyfin",
    font: "DejaVu Sans, Arial, Helvetica, sans-serif",
  },
  {
    file: "og-image-pt.png",
    subtitle: "Filmes · Séries · Anime · Legendas — Plex &amp; Jellyfin",
    font: "DejaVu Sans, Arial, Helvetica, sans-serif",
  },
  {
    file: "og-image-it.png",
    subtitle: "Film · Serie TV · Anime · Sottotitoli — Plex &amp; Jellyfin",
    font: "DejaVu Sans, Arial, Helvetica, sans-serif",
  },
  {
    file: "og-image-ja.png",
    subtitle: "映画 · ドラマ · アニメ · 字幕 — Plex・Jellyfin 自動リネーム",
    font: "Hiragino Sans, Noto Sans CJK JP, DejaVu Sans, sans-serif",
  },
];

const shot = await sharp(join(root, "public/assets/img/screen-studio.webp"))
  .resize({ width: shotW })
  .toBuffer();
const shotMeta = await sharp(shot).metadata();
const shotH = Math.min(shotMeta.height, 400);
const mask = Buffer.from(
  `<svg width="${shotW}" height="${shotH}"><rect width="${shotW}" height="${shotH}" rx="18" fill="#fff"/></svg>`,
);
const rounded = await sharp(shot)
  .extract({ left: 0, top: 0, width: shotW, height: shotH })
  .composite([{ input: mask, blend: "dest-in" }])
  .png()
  .toBuffer();

for (const variant of VARIANTS) {
  const background = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g1" cx="85%" cy="0%" r="70%"><stop offset="0%" stop-color="#F97316" stop-opacity="0.35"/><stop offset="100%" stop-color="#F97316" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="0%" cy="100%" r="60%"><stop offset="0%" stop-color="#F59E0B" stop-opacity="0.18"/><stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#0A0F1E"/>
  <rect width="${W}" height="${H}" fill="url(#g1)"/>
  <rect width="${W}" height="${H}" fill="url(#g2)"/>
  <text x="95" y="108" font-family="DejaVu Sans, Arial, Helvetica, sans-serif" font-size="64" font-weight="700" fill="#F8FAFC">Cine<tspan fill="#F97316">Rename</tspan></text>
  <text x="97" y="150" font-family="${variant.font}" font-size="25" fill="#94A3B8">${variant.subtitle}</text>
</svg>`);

  const outPath = join(root, "public/assets/img", variant.file);
  await sharp(background)
    .composite([{ input: rounded, left: Math.round((W - shotW) / 2), top: H - shotH }])
    .png({ compressionLevel: 9 })
    .toFile(outPath);
  console.log(`[og] wrote public/assets/img/${variant.file}`);
}

// Dedicated category & page OG cards
const ogDir = join(root, "public/assets/img/og");
mkdirSync(ogDir, { recursive: true });

const DEDICATED_CARDS = [
  // Comparisons
  { slug: "alternatives", badge: "2026 COMPARISON HUB", title: "Best FileBot Alternatives", subtitle: "Compare 16 movie, TV & anime renamers for Plex, Jellyfin & Kodi" },
  { slug: "vs-filebot", badge: "COMPARISON", title: "CineRename vs FileBot", subtitle: "Native Rust · No Java · €2/mo or €40 Lifetime · 100% Local" },
  { slug: "vs-tinymediamanager", badge: "COMPARISON", title: "CineRename vs tinyMediaManager", subtitle: "Faster native renaming, Watch Folders & 1-click Undo" },
  { slug: "vs-sonarr", badge: "COMPARISON", title: "CineRename vs Sonarr", subtitle: "Organize existing TV libraries with zero indexer setup" },
  { slug: "vs-radarr", badge: "COMPARISON", title: "CineRename vs Radarr", subtitle: "Instant bulk movie renaming & duplicate cleanup without *arr complexity" },
  { slug: "vs-rename-my-tv-series", badge: "COMPARISON", title: "CineRename vs Rename My TV Series", subtitle: "Movies, TV, anime, MediaInfo tags & Watch Folders in one native app" },
  { slug: "vs-tv-rename", badge: "COMPARISON", title: "CineRename vs TV Rename", subtitle: "Cross-platform macOS, Windows, Linux & Docker media renamer" },
  { slug: "vs-advanced-renamer", badge: "COMPARISON", title: "CineRename vs Advanced Renamer", subtitle: "Automatic TheTVDB, TVmaze & AniList matching instead of manual regex" },
  { slug: "vs-bulk-rename-utility", badge: "COMPARISON", title: "CineRename vs Bulk Rename Utility", subtitle: "Built specifically for Plex, Jellyfin & Kodi media libraries" },
  { slug: "vs-mediaelch", badge: "COMPARISON", title: "CineRename vs MediaElch", subtitle: "Modern Rust workflow with subtitle sync & duplicate detection" },
  { slug: "vs-shoko-anime", badge: "COMPARISON", title: "CineRename vs Shoko Anime", subtitle: "Lightweight anime, movie & TV renamer with AniList, Kitsu & Jikan" },
  { slug: "vs-movie-renamer", badge: "COMPARISON", title: "CineRename vs Movie Renamer", subtitle: "Actively maintained · Movies, TV shows, anime & Docker support" },
  { slug: "vs-therenamer", badge: "COMPARISON", title: "CineRename vs theRenamer", subtitle: "Modern cross-platform replacement for the discontinued theRenamer" },
  { slug: "vs-mnamer", badge: "COMPARISON", title: "CineRename vs mnamer", subtitle: "Visual Studio preview + headless CLI, MediaInfo & subtitle sync" },
  { slug: "vs-renameflow", badge: "COMPARISON", title: "CineRename vs RenameFlow", subtitle: "Full Plex/Jellyfin/Kodi templates, subtitles & NAS automation" },
  { slug: "vs-grand-media-station", badge: "COMPARISON", title: "CineRename vs Grand Media Station", subtitle: "macOS + Docker support · €40 Lifetime vs $149.99 · 14-day refund" },
  { slug: "vs-zush", badge: "COMPARISON", title: "CineRename vs Zush", subtitle: "Official TheTVDB/TVmaze/AniList · Linux & Docker · €2/mo vs $10/mo AI" },

  // Media Server Landing Pages
  { slug: "plex-renamer", badge: "PLEX MEDIA SERVER", title: "Plex File Renamer", subtitle: "Official {edition-...}, {tvdb-...}, 4K HDR tags & 1-click Undo" },
  { slug: "jellyfin-renamer", badge: "JELLYFIN MEDIA SERVER", title: "Jellyfin Media Renamer", subtitle: "[tvdbid-...], multi-version grouping, .forced/.sdh & Docker Watch Folders" },
  { slug: "emby-renamer", badge: "EMBY MEDIA SERVER", title: "Emby Media Renamer", subtitle: "Dedicated Emby preset, auto library refresh, rich NFO & Fanart.tv" },
  { slug: "kodi-renamer", badge: "KODI MEDIA CENTER", title: "Kodi Media Renamer & NFO", subtitle: "Rich NFO editor, Fanart.tv artwork, DVD order & JSON-RPC refresh" },
  { slug: "infuse-renamer", badge: "INFUSE · APPLE TV & MAC", title: "Infuse Media Renamer", subtitle: "Clean SMB/NAS folders, synced sidecar subtitles & HDR/DV tags" },

  // OS Download Pages
  { slug: "download-macos", badge: "MACOS · APPLE SILICON & INTEL", title: "CineRename for macOS", subtitle: "Native Rust arm64 & Intel · Homebrew Cask · Zero Java" },
  { slug: "download-windows", badge: "WINDOWS 10 & 11", title: "CineRename for Windows", subtitle: "Microsoft Store · .exe · .msi · Portable .zip · SMB NAS ready" },
  { slug: "download-linux", badge: "LINUX DESKTOP & CLI", title: "CineRename for Linux", subtitle: "AppImage · Debian .deb · Fedora .rpm · Snap Store · Headless CLI" },
  { slug: "download-docker", badge: "DOCKER & NAS", title: "CineRename for Docker & NAS", subtitle: "Unraid · Synology · QNAP · TrueNAS · x64 & ARM64 Watch Folders" },

  // Guides & Tool & Trust
  { slug: "guides", badge: "MEDIA LIBRARY GUIDES", title: "Plex & Jellyfin Naming Guides", subtitle: "Conventions, subtitles, anime, duplicates, NAS & Docker playbooks" },
  { slug: "guide-plex-jellyfin", badge: "NAMING GUIDE", title: "Plex & Jellyfin Naming Conventions", subtitle: "Exact folder & filename syntax for 100% accurate library matching" },
  { slug: "guide-multi-episode-specials", badge: "NAMING GUIDE", title: "Multi-Episodes & Specials (Season 00)", subtitle: "S01E01-E02 ranges, Season 00 specials & OVAs for Plex & Jellyfin" },
  { slug: "guide-extras-trailers", badge: "NAMING GUIDE", title: "Local Extras, Behind the Scenes & Trailers", subtitle: "Keep bonus features & trailers cleanly separated in Plex & Jellyfin" },
  { slug: "guide-fix-matches", badge: "TROUBLESHOOTING GUIDE", title: "Fix Wrong Plex & Jellyfin Matches", subtitle: "Provider IDs, release years, editions & clean folder structure" },
  { slug: "guide-dvd-order", badge: "EPISODE ORDER GUIDE", title: "DVD Order vs Aired vs Absolute", subtitle: "Fix Firefly, Futurama & multi-part TV shows in Plex, Jellyfin & Kodi" },
  { slug: "guide-nfo-fanart", badge: "METADATA & ARTWORK GUIDE", title: "Rich NFO Files & Fanart.tv Artwork", subtitle: "Edit NFO metadata and fetch clearlogo, clearart & discart locally" },
  { slug: "guide-subtitles", badge: "SUBTITLE GUIDE", title: "Subtitle Naming for Plex & Jellyfin", subtitle: "ISO language codes, .forced, .sdh, FPS sync & multi-source search" },
  { slug: "guide-kodi-emby-infuse", badge: "NAMING GUIDE", title: "Kodi, Emby & Infuse Naming Guide", subtitle: "One clean media structure that works across every player" },
  { slug: "guide-duplicates", badge: "CLEANUP GUIDE", title: "Find & Remove Duplicate Movies", subtitle: "Exact SHA-256 & 4K/1080p quality detection with OS Trash safety" },
  { slug: "guide-cross-platform", badge: "WORKFLOW GUIDE", title: "Batch Rename on Mac, Win & Linux", subtitle: "Fast local bulk renaming with MediaInfo tags & 1-click Undo" },
  { slug: "guide-nas", badge: "NAS GUIDE", title: "Synology & QNAP Media Organization", subtitle: "Automate Plex & Jellyfin renaming on your NAS with low RAM" },
  { slug: "guide-unraid", badge: "DOCKER GUIDE", title: "Unraid & Docker Media Renamer", subtitle: "Automated 24/7 Watch Folders with official Unraid template" },
  { slug: "guide-reflink-automation", badge: "AUTOMATION GUIDE", title: "Zero-Duplication NAS & Reflink", subtitle: "Reflink CoW, SABnzbd/NZBGet/Deluge/rTorrent & Telegram/ntfy hooks" },
  { slug: "guide-anime", badge: "ANIME GUIDE", title: "Anime Naming: Absolute vs Season", subtitle: "Convert fansub absolute numbering to Plex & Jellyfin seasons" },
  { slug: "tool-naming-generator", badge: "FREE ONLINE TOOL", title: "Plex & Jellyfin Filename Generator", subtitle: "Test movie, TV, anime & subtitle paths live in your browser" },
  { slug: "tool-subtitle-fps", badge: "FREE ONLINE TOOL", title: "Subtitle FPS Converter & Shifter", subtitle: "Convert .srt 23.976 ↔ 25 fps & shift timing 100% locally in browser" },
  { slug: "about", badge: "ABOUT CINERENAME", title: "Built for Clean Media Libraries", subtitle: "Independent Rust software by Simon Deroche · Transparent & local" },
  { slug: "security", badge: "SECURITY & PRIVACY", title: "100% Local File Processing", subtitle: "Zero file uploads · SHA-256 & Minisign verified builds" },
];

const miniShotW = 900;
const miniShot = await sharp(join(root, "public/assets/img/screen-studio.webp"))
  .resize({ width: miniShotW })
  .toBuffer();
const miniMeta = await sharp(miniShot).metadata();
const miniShotH = Math.min(miniMeta.height, 250);
const miniMask = Buffer.from(
  `<svg width="${miniShotW}" height="${miniShotH}"><rect width="${miniShotW}" height="${miniShotH}" rx="16" fill="#fff"/></svg>`,
);
const miniRounded = await sharp(miniShot)
  .extract({ left: 0, top: 0, width: miniShotW, height: miniShotH })
  .composite([{ input: miniMask, blend: "dest-in" }])
  .png()
  .toBuffer();

for (const card of DEDICATED_CARDS) {
  const titleSize = card.title.length > 32 ? 46 : card.title.length > 26 ? 52 : 58;
  const svg = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g1" cx="90%" cy="0%" r="70%"><stop offset="0%" stop-color="#F97316" stop-opacity="0.38"/><stop offset="100%" stop-color="#F97316" stop-opacity="0"/></radialGradient>
    <radialGradient id="g2" cx="5%" cy="100%" r="60%"><stop offset="0%" stop-color="#F59E0B" stop-opacity="0.20"/><stop offset="100%" stop-color="#F59E0B" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="#0A0F1E"/>
  <rect width="${W}" height="${H}" fill="url(#g1)"/>
  <rect width="${W}" height="${H}" fill="url(#g2)"/>
  <rect x="80" y="54" width="${Math.max(180, card.badge.length * 11 + 36)}" height="36" rx="18" fill="#F97316" fill-opacity="0.16" stroke="#F97316" stroke-opacity="0.5"/>
  <text x="98" y="78" font-family="DejaVu Sans, Arial, Helvetica, sans-serif" font-size="16" font-weight="700" letter-spacing="1.5" fill="#FDBA74">${escapeXml(card.badge)}</text>
  <text x="1120" y="80" text-anchor="end" font-family="DejaVu Sans, Arial, Helvetica, sans-serif" font-size="28" font-weight="700" fill="#F8FAFC">Cine<tspan fill="#F97316">Rename</tspan></text>
  <text x="80" y="176" font-family="DejaVu Sans, Arial, Helvetica, sans-serif" font-size="${titleSize}" font-weight="700" fill="#F8FAFC">${escapeXml(card.title)}</text>
  <text x="80" y="226" font-family="DejaVu Sans, Arial, Helvetica, sans-serif" font-size="24" fill="#94A3B8">${escapeXml(card.subtitle)}</text>
  <line x1="80" y1="274" x2="1120" y2="274" stroke="#1E293B" stroke-width="1"/>
  <text x="80" y="318" font-family="DejaVu Sans, Arial, Helvetica, sans-serif" font-size="18" fill="#CBD5E1">cinerename.app  ·  Native Rust  ·  Plex · Jellyfin · Emby · Kodi · Infuse</text>
</svg>`);

  const outPath = join(ogDir, `${card.slug}.png`);
  await sharp(svg)
    .composite([{ input: miniRounded, left: Math.round((W - miniShotW) / 2), top: H - miniShotH }])
    .png({ compressionLevel: 9, palette: true, quality: 85 })
    .toFile(outPath);
}

console.log(`[og] wrote ${DEDICATED_CARDS.length} dedicated OG cards to public/assets/img/og/`);
