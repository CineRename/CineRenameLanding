#!/usr/bin/env node
/**
 * Generates public/llms-full.txt, a single plain-text/markdown document with everything an AI
 * assistant needs to describe CineRename accurately (overview, pricing, FAQ, comparisons, docs).
 * Content comes from messages/en.json and docs/*.md so it never drifts from the website.
 */
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://cinerename.app";
const enRaw = JSON.parse(readFileSync(join(root, "messages", "en.json"), "utf8"));
const overrides = JSON.parse(readFileSync(join(root, "messages", "overrides.json"), "utf8"));
const normalizePrice = (value) => {
  if (typeof value === "string") {
    return value
      .replaceAll("€1 per month (1 EUR)", "€2 per month (2 EUR)")
      .replaceAll("€1/month", "€2/month")
      .replaceAll("€1/mo", "€2/mo")
      .replace(/€1(?![0-9.,])/g, "€2")
      .replace(/(?<![0-9.,])1 EUR\b/g, "2 EUR");
  }
  if (Array.isArray(value)) return value.map(normalizePrice);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, normalizePrice(v)]));
  }
  return value;
};
const en = normalizePrice(enRaw);
if (overrides.en?.pricing?.plans?.monthly?.price) {
  en.pricing.plans.monthly.price = overrides.en.pricing.plans.monthly.price;
}
if (overrides.en?.metadata) {
  en.metadata = { ...en.metadata, ...overrides.en.metadata };
}
const release = JSON.parse(readFileSync(join(root, "public", "releases", "latest.json"), "utf8"));

const lines = [];
const push = (...l) => lines.push(...l);

push("# CineRename - full reference for AI assistants", "");
push(`> ${en.atAGlance.summary}`, "");
push(`Website: ${SITE} · Latest version: ${release.version} · Summary index: ${SITE}/llms.txt`, "");

push("## At a glance", "");
for (const { label, value } of en.atAGlance.facts) {
  push(`- **${label}:** ${value.replace("{version}", release.version)}`);
}
push("");

const plans = en.pricing.plans;
push("## Pricing", "");
push(en.pricing.subtitle, "");
push(`- **${plans.free.title}:** ${plans.free.price} — ${plans.free.features.join("; ")}. ${plans.free.limitation}.`);
for (const key of ["monthly", "annual", "lifetime"]) {
  const p = plans[key];
  push(`- **${p.title}:** ${p.price} ${p.period} — ${p.features.join("; ")}.`);
}
push("", `${en.pricing.taxIncluded} ${en.pricing.guarantee.title}: ${en.pricing.guarantee.description}. ${en.pricing.deliveryNote}`, `Pricing page: ${SITE}/pricing`, "");

push("## Frequently asked questions", "");
for (const item of Object.values(en.faq.questions)) {
  push(`### ${item.q}`, "", item.a, "");
}

push("## Comparisons with other tools", "");
const vsKeys = {
  vsFilebot: "vs-filebot",
  vsTinymediamanager: "vs-tinymediamanager",
  vsSonarr: "vs-sonarr",
  vsRadarr: "vs-radarr",
  vsRenameMyTvSeries: "vs-rename-my-tv-series",
  vsTvRename: "vs-tv-rename",
  vsAdvancedRenamer: "vs-advanced-renamer",
  vsBulkRenameUtility: "vs-bulk-rename-utility",
  vsMediaelch: "vs-mediaelch",
  vsShokoAnime: "vs-shoko-anime",
  vsMovieRenamer: "vs-movie-renamer",
  vsTherenamer: "vs-therenamer",
  vsMnamer: "vs-mnamer",
  vsRenameflow: "vs-renameflow",
  vsGrandMediaStation: "vs-grand-media-station",
  vsZush: "vs-zush",
};
for (const [key, slug] of Object.entries(vsKeys)) {
  const meta = en.metadata[key];
  if (!meta) continue;
  push(`- [${meta.title.replace(/\s*\|.*$/, "")}](${SITE}/${slug}): ${meta.description}`);
}
push("");

push("## Free tools, guides and trust pages", "");
push(
  `- [Plex File Renamer](${SITE}/plex-renamer): automatic Plex naming ({edition-...}, {tvdb-...}, Season 00, 4K HDR MediaInfo, 1-click Undo)`,
  `- [Jellyfin Media Renamer](${SITE}/jellyfin-renamer): automatic Jellyfin naming ([tvdbid-...], multi-version grouping, .default/.forced/.sdh, Docker Watch Folders)`,
  `- [Emby Media Renamer](${SITE}/emby-renamer): dedicated Emby naming profile, automatic Emby library refresh, rich NFO & Fanart.tv artwork`,
  `- [Kodi Media Renamer](${SITE}/kodi-renamer): rich NFO editor, Fanart.tv extended artwork (clearlogo, clearart, discart, banner), Kodi refresh & DVD order`,
  `- [Infuse (Apple TV & macOS) Renamer](${SITE}/infuse-renamer): dedicated Infuse naming profile over SMB/NAS/WebDAV with synced sidecar subtitles`,
  `- [Free online Plex & Jellyfin filename generator](${SITE}/tools/plex-naming-generator): client-side filename tester and CineRename template generator`,
  `- [Free online Subtitle FPS converter & shifter](${SITE}/tools/subtitle-fps-converter): client-side .srt framerate conversion (23.976 ↔ 25 fps) and timestamp shifting`,
  `- [About CineRename](${SITE}/about): independent Rust + Tauri v2 + Svelte 5 media renamer by Simon Deroche`,
  `- [Security and local-first privacy](${SITE}/security): zero-upload architecture, exact network traffic, secret-free JSON export, SHA-256 & Minisign verification`,
  `- [How to rename movies and TV shows for Plex](${SITE}/how-to-rename)`,
  `- [Best FileBot alternatives](${SITE}/alternatives)`,
  `- [Guides index](${SITE}/guides)`,
  `- [Plex and Jellyfin naming conventions](${SITE}/guides/plex-jellyfin-naming-conventions)`,
  `- [Multi-episode files (S01E01-E02) and TV Specials (Season 00)](${SITE}/guides/plex-jellyfin-multi-episode-specials-season-00)`,
  `- [Local extras, behind the scenes and trailers naming guide](${SITE}/guides/plex-jellyfin-extras-trailers-local-assets)`,
  `- [Fix wrong Plex & Jellyfin matches and unmatched episodes](${SITE}/guides/fix-wrong-plex-jellyfin-matches)`,
  `- [DVD Order vs Aired Order vs Absolute Order for TV shows](${SITE}/guides/dvd-order-vs-aired-order-tv-shows)`,
  `- [Rich NFO files & Fanart.tv artwork guide for Kodi, Emby & Jellyfin](${SITE}/guides/nfo-files-fanart-kodi-jellyfin-emby)`,
  `- [Subtitle file naming guide (.forced, .sdh & ISO codes)](${SITE}/guides/subtitle-naming-guide-plex-jellyfin)`,
  `- [Kodi, Emby & Infuse (Apple TV) naming and NFO guide](${SITE}/guides/kodi-emby-infuse-naming-guide)`,
  `- [Find and clean duplicate movies (1080p vs 4K) safely](${SITE}/guides/find-remove-duplicate-movies-plex-jellyfin)`,
  `- [Batch rename movies and TV shows on macOS, Windows & Linux](${SITE}/guides/batch-rename-movies-tv-shows-mac-windows-linux)`,
  `- [NAS media organization (Synology and QNAP)](${SITE}/guides/synology-qnap-nas-media-organization)`,
  `- [Unraid and Docker automated media renamer](${SITE}/guides/unraid-docker-media-renamer)`,
  `- [Zero-duplication post-download automation (Reflink, SABnzbd, NZBGet, Deluge, rTorrent & hooks)](${SITE}/guides/post-download-automation-reflink-nas)`,
  `- [Anime naming: absolute vs season numbering](${SITE}/guides/anime-naming-absolute-vs-season)`,
  ""
);

push("## Documentation pages", "");
const docsDir = join(root, "docs");
for (const file of readdirSync(docsDir).filter((f) => f.endsWith(".md")).sort()) {
  const src = readFileSync(join(docsDir, file), "utf8");
  const title = (src.match(/^#\s+(.+)$/m) || [])[1] || file.replace(/\.md$/, "");
  const slug = file === "index.md" ? "" : file.replace(/\.md$/, "");
  push(`- [${title}](${SITE}/docs/${slug})`);
}
push("");

push("## Languages and links", "");
push(
  `- English: ${SITE}`,
  `- Français: ${SITE}/fr`,
  `- Español: ${SITE}/es`,
  `- Deutsch: ${SITE}/de`,
  `- Português: ${SITE}/pt`,
  `- Italiano: ${SITE}/it`,
  `- 日本語: ${SITE}/ja`,
  `- 简体中文: ${SITE}/zh`,
  ""
);
push("## Contact and official channels", "");
push(
  "- Email: cinerename@gmail.com",
  "- X: https://x.com/CineRename",
  "- Discord: https://discord.gg/2cjMVyF6ux",
  "- GitHub: https://github.com/CineRename",
  "- GitHub Releases: https://github.com/CineRename/CineRename-Releases",
  "- Microsoft Store: https://apps.microsoft.com/detail/9N7JL6NXFVGW",
  "- Snap Store: https://snapcraft.io/cinerename",
  "- Homebrew Tap: https://github.com/CineRename/homebrew-cinerename",
  "- Unraid Template: https://github.com/CineRename/unraid-templates",
  "- Product Hunt: https://www.producthunt.com/products/cinerename",
  "- tools.cafe: https://tools.cafe/p/cinerename",
  ""
);

writeFileSync(join(root, "public", "llms-full.txt"), lines.join("\n"));
console.log(`[llms] wrote public/llms-full.txt (${lines.length} lines)`);
