export type MediaServerProfile = "plex" | "jellyfin" | "emby" | "kodi" | "infuse";

export interface NamingOptions {
  profile: MediaServerProfile;
  createFolders: boolean;
  includeMediaInfo: boolean;
  includeEdition: boolean;
  includeProviderId: boolean;
}

export interface ParsedMediaResult {
  original: string;
  kind: "movie" | "episode" | "anime" | "subtitle";
  title: string;
  year?: string;
  season?: number;
  episode?: number;
  episodeEnd?: number;
  absoluteEpisode?: number;
  episodeTitle?: string;
  resolution?: string;
  hdr?: string;
  vcodec?: string;
  edition?: string;
  subtitleLang?: string;
  subtitleFlag?: string;
  ext: string;
  outputPath: string;
  warnings: string[];
}

const SUBTITLE_EXTS = new Set(["srt", "ass", "ssa", "vtt", "sub", "idx"]);
const VIDEO_EXTS = new Set(["mkv", "mp4", "avi", "mov", "m4v", "ts", "webm", "wmv"]);

const EDITIONS: Array<[RegExp, string]> = [
  [/\bdirectors?[\s._-]*cut\b/i, "Director's Cut"],
  [/\bfinal[\s._-]*cut\b/i, "Final Cut"],
  [/\bextended(?:[\s._-]*(?:cut|edition))?\b/i, "Extended Edition"],
  [/\btheatrical(?:[\s._-]*(?:cut|edition))?\b/i, "Theatrical"],
  [/\bunrated\b/i, "Unrated"],
  [/\bimax\b/i, "IMAX"],
  [/\bremastered\b/i, "Remastered"],
];

const JUNK_TOKEN_RE =
  /\b(2160p|1080p|720p|480p|4k|uhd|hdr10\+?|hdr|dv|dovi|dolby[\s._-]*vision|bluray|blu-ray|bdrip|brrip|web-dl|webdl|webrip|web|hdtv|dvdrip|remux|proper|repack|internal|x264|x265|h\.?264|h\.?265|hevc|av1|xvid|10bit|8bit|aac\d*(?:\.\d)?|ac3|eac3|ddp\d*(?:\.\d)?|dd\d*(?:\.\d)?|dts(?:-hd)?(?:\.?ma)?|truehd|atmos|flac|mp3|dual[\s._-]*audio|multi|vff|vfq|truefrench|french|vostfr|eng|subs?)\b/gi;

function titleCase(raw: string): string {
  const minor = new Set(["of", "the", "and", "in", "on", "at", "to", "for", "a", "an", "de", "du", "la", "le", "les", "et"]);
  return raw
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .map((word, idx) => {
      if (!word) return "";
      if (/^[A-Z0-9]{2,4}$/.test(word)) return word;
      const lower = word.toLowerCase();
      if (idx > 0 && minor.has(lower)) return lower;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

function sanitizeSegment(str: string): string {
  return str.replace(/[<>:"/\\|?*]/g, "").replace(/\s+/g, " ").trim();
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function formatProviderId(profile: MediaServerProfile, isShow: boolean): string {
  const sampleId = isShow ? "81189" : "603";
  switch (profile) {
    case "plex":
      return isShow ? `{tvdb-${sampleId}}` : `{tmdb-${sampleId}}`;
    case "jellyfin":
      return isShow ? `[tvdbid-${sampleId}]` : `[tmdbid-${sampleId}]`;
    case "emby":
      return isShow ? `[tvdbid=${sampleId}]` : `[tmdbid=${sampleId}]`;
    case "kodi":
    case "infuse":
      return "";
  }
}

export function buildTemplatePreview(options: NamingOptions, mode: "movie" | "tv"): string {
  const mediaTags = options.includeMediaInfo ? " [{resolution} {hdr} {vcodec}]" : "";
  const editionTag =
    options.includeEdition && mode === "movie"
      ? options.profile === "plex"
        ? " {edition-{edition}}"
        : " - {edition}"
      : "";
  const idTag = options.includeProviderId
    ? options.profile === "plex"
      ? mode === "movie"
        ? " {tmdb-{id}}"
        : " {tvdb-{id}}"
      : options.profile === "jellyfin"
      ? mode === "movie"
        ? " [tmdbid-{id}]"
        : " [tvdbid-{id}]"
      : options.profile === "emby"
      ? mode === "movie"
        ? " [tmdbid={id}]"
        : " [tvdbid={id}]"
      : ""
    : "";

  if (mode === "movie") {
    const file = `{title} ({year})${idTag}${editionTag}${mediaTags}.{ext}`;
    if (!options.createFolders) return file;
    const folder = options.profile === "infuse" ? "Movies" : `Movies/{title} ({year})${idTag}`;
    return `${folder}/${file}`;
  }

  const epSep = options.profile === "kodi" ? "." : options.profile === "infuse" || options.profile === "jellyfin" ? " " : " - ";
  const epToken =
    options.profile === "kodi"
      ? `{show}.S{season:02}E{episode:02}${mediaTags}.{ext}`
      : `{show}${epSep}S{season:02}E{episode:02} - {episode_title}${mediaTags}.{ext}`;

  if (!options.createFolders) return epToken;
  const root = options.profile === "jellyfin" ? "Shows" : options.profile === "emby" ? "TV" : "TV Shows";
  const showDir = options.profile === "infuse" ? "{show}" : `{show} ({year})${idTag}`;
  return `${root}/${showDir}/Season {season:02}/${epToken}`;
}

export function parseAndFormatLine(rawLine: string, options: NamingOptions): ParsedMediaResult | null {
  const original = rawLine.trim();
  if (!original) return null;

  // Extract extension
  const cleanPath = original.split(/[\\/]/).pop() || original;
  const extMatch = cleanPath.match(/\.([a-z0-9]{2,4})$/i);
  const ext = extMatch ? extMatch[1].toLowerCase() : "mkv";
  let stem = extMatch ? cleanPath.slice(0, -extMatch[0].length) : cleanPath;

  const isSubtitle = SUBTITLE_EXTS.has(ext);
  let subtitleLang: string | undefined;
  let subtitleFlag: string | undefined;

  if (isSubtitle) {
    // Check trailing subtitle flags & language codes like .en.forced, .fr.sdh, .zh
    const flagMatch = stem.match(/\.(forced|default|sdh|hi|cc)$/i);
    if (flagMatch) {
      subtitleFlag = flagMatch[1].toLowerCase();
      stem = stem.slice(0, -flagMatch[0].length);
    }
    const langMatch = stem.match(/\.(en|eng|fr|fre|fra|es|spa|de|ger|deu|zh|chi|zho|ja|jpn|it|ita|pt|por)$/i);
    if (langMatch) {
      const code = langMatch[1].toLowerCase();
      const map: Record<string, string> = {
        eng: "en",
        fre: "fr",
        fra: "fr",
        spa: "es",
        ger: "de",
        deu: "de",
        chi: "zh",
        zho: "zh",
        jpn: "ja",
        ita: "it",
        por: "pt",
      };
      subtitleLang = map[code] || code;
      stem = stem.slice(0, -langMatch[0].length);
    }
  }

  // Extract MediaInfo tokens before stripping
  const resMatch = stem.match(/\b(2160p|4k|1080p|720p|480p)\b/i);
  const resolution = resMatch
    ? resMatch[1].toLowerCase() === "2160p" || resMatch[1].toLowerCase() === "4k"
      ? "2160p"
      : resMatch[1].toLowerCase()
    : undefined;
  const hdrMatch = stem.match(/\b(hdr10\+?|dolby[\s._-]*vision|dovi|dv|hdr)\b/i);
  const hdr = hdrMatch ? (hdrMatch[1].toLowerCase().includes("dv") || hdrMatch[1].toLowerCase().includes("dolby") ? "DV" : hdrMatch[1].toUpperCase()) : undefined;
  const codecMatch = stem.match(/\b(x265|h\.?265|hevc|x264|h\.?264|av1)\b/i);
  const vcodec = codecMatch
    ? codecMatch[1].toLowerCase().includes("265") || codecMatch[1].toLowerCase() === "hevc"
      ? "x265"
      : codecMatch[1].toLowerCase().includes("264")
      ? "x264"
      : "AV1"
    : undefined;

  let edition: string | undefined;
  for (const [re, label] of EDITIONS) {
    if (re.test(stem)) {
      edition = label;
      stem = stem.replace(re, " ");
      break;
    }
  }

  // Detect fansub brackets (anime signal)
  const hadFansubBracket = /^\s*\[[^\]]+\]/.test(stem);
  // Strip bracketed tags like [SubsPlease], [1080p], [A1B2C3D4]
  let cleaned = stem.replace(/\[[^\]]*\]/g, " ").replace(/\([^)]*(?:1080p|720p|2160p|hevc|x265|x264)[^)]*\)/gi, " ");
  // Strip trailing release group like -ROVERS or -GROUP
  cleaned = cleaned.replace(/-[A-Za-z0-9]{2,14}$/, "");

  // Normalize separators
  const spaced = cleaned.replace(/[._]+/g, " ").replace(/\s+/g, " ").trim();

  // Check SxxExx (including multi-episode S01E01-E02 or S01E01E02)
  const seMatch = spaced.match(/^(.*?)\s+S(\d{1,2})E(\d{1,3})(?:[- ]?E?(\d{1,3}))?(?:\s+(.*))?$/i);
  // Check 1x02 format
  const altSeMatch = !seMatch ? spaced.match(/^(.*?)\s+(\d{1,2})x(\d{1,3})(?:\s+(.*))?$/i) : null;
  // Check Anime absolute episode: "One Piece - 1071"
  const animeMatch =
    !seMatch && !altSeMatch && hadFansubBracket
      ? spaced.match(/^(.*?)\s*-\s*(\d{1,4})(?:\s+v\d)?(?:\s+(.*))?$/i)
      : null;

  const warnings: string[] = [];
  if (!VIDEO_EXTS.has(ext) && !isSubtitle) {
    warnings.push(`Unusual extension .${ext}`);
  }

  const mediaParts = [resolution, hdr, vcodec].filter(Boolean);
  const mediaSuffix = options.includeMediaInfo && mediaParts.length > 0 ? ` [${mediaParts.join(" ")}]` : "";
  const subSuffix = isSubtitle
    ? `${subtitleLang ? `.${subtitleLang}` : ""}${subtitleFlag ? `.${subtitleFlag}` : ""}`
    : "";

  if (seMatch || altSeMatch) {
    const m = seMatch || altSeMatch!;
    let showRaw = m[1].trim();
    const yearInShow = showRaw.match(/\(?((?:19|20)\d{2})\)?$/);
    const year = yearInShow ? yearInShow[1] : undefined;
    if (yearInShow) showRaw = showRaw.slice(0, yearInShow.index).trim();
    const show = sanitizeSegment(titleCase(showRaw.replace(JUNK_TOKEN_RE, " ")));
    const season = parseInt(m[2], 10);
    const episode = parseInt(m[3], 10);
    const episodeEnd = seMatch && m[4] ? parseInt(m[4], 10) : undefined;
    const tail = (seMatch ? m[5] : m[4]) || "";
    const epTitleClean = sanitizeSegment(
      titleCase(tail.replace(JUNK_TOKEN_RE, " ").replace(/[-–]+/g, " ").trim())
    );

    const epCode = episodeEnd
      ? `S${pad2(season)}E${pad2(episode)}-E${pad2(episodeEnd)}`
      : `S${pad2(season)}E${pad2(episode)}`;

    const providerTag = options.includeProviderId ? formatProviderId(options.profile, true) : "";
    const showFolder = sanitizeSegment(`${show}${year ? ` (${year})` : ""}${providerTag && options.profile !== "infuse" ? ` ${providerTag}` : ""}`);
    const seasonFolder = season === 0 ? (options.profile === "plex" || options.profile === "jellyfin" ? "Specials" : "Season 00") : `Season ${pad2(season)}`;

    let filename: string;
    if (options.profile === "kodi") {
      filename = `${show}.${epCode}${epTitleClean ? `.${epTitleClean.replace(/\s+/g, ".")}` : ""}${mediaSuffix}${subSuffix}.${ext}`;
    } else if (options.profile === "infuse") {
      filename = `${show} ${epCode}${epTitleClean ? ` ${epTitleClean}` : ""}${mediaSuffix}${subSuffix}.${ext}`;
    } else {
      filename = `${show} - ${epCode}${epTitleClean ? ` - ${epTitleClean}` : ""}${mediaSuffix}${subSuffix}.${ext}`;
    }

    const rootDir = options.profile === "jellyfin" ? "Shows" : options.profile === "emby" ? "TV" : "TV Shows";
    const outputPath = options.createFolders
      ? `${rootDir}/${showFolder}/${seasonFolder}/${filename}`
      : filename;

    return {
      original,
      kind: isSubtitle ? "subtitle" : "episode",
      title: show,
      year,
      season,
      episode,
      episodeEnd,
      episodeTitle: epTitleClean || undefined,
      resolution,
      hdr,
      vcodec,
      subtitleLang,
      subtitleFlag,
      ext,
      outputPath,
      warnings,
    };
  }

  if (animeMatch) {
    const show = sanitizeSegment(titleCase(animeMatch[1].replace(JUNK_TOKEN_RE, " ")));
    const absEp = parseInt(animeMatch[2], 10);
    const epCode = `S01E${String(absEp).padStart(absEp >= 100 ? 3 : 2, "0")}`;
    const providerTag = options.includeProviderId ? formatProviderId(options.profile, true) : "";
    const showFolder = sanitizeSegment(`${show}${providerTag && options.profile !== "infuse" ? ` ${providerTag}` : ""}`);
    const filename =
      options.profile === "kodi"
        ? `${show}.${epCode}${mediaSuffix}${subSuffix}.${ext}`
        : `${show} - ${epCode}${mediaSuffix}${subSuffix}.${ext}`;
    const outputPath = options.createFolders ? `Anime/${showFolder}/Season 01/${filename}` : filename;

    return {
      original,
      kind: isSubtitle ? "subtitle" : "anime",
      title: show,
      season: 1,
      absoluteEpisode: absEp,
      resolution,
      hdr,
      vcodec,
      subtitleLang,
      subtitleFlag,
      ext,
      outputPath,
      warnings,
    };
  }

  // Otherwise treat as Movie
  const yearMatch = spaced.match(/\b((?:19|20)\d{2})\b/);
  const year = yearMatch ? yearMatch[1] : undefined;
  let movieTitleRaw = yearMatch ? spaced.slice(0, yearMatch.index) : spaced;
  movieTitleRaw = movieTitleRaw.replace(JUNK_TOKEN_RE, " ").replace(/[()]/g, " ");
  const title = sanitizeSegment(titleCase(movieTitleRaw)) || "Untitled Movie";

  const providerTag = options.includeProviderId ? formatProviderId(options.profile, false) : "";
  const editionStr =
    options.includeEdition && edition
      ? options.profile === "plex"
        ? ` {edition-${edition}}`
        : ` - ${edition}`
      : "";

  const baseName = `${title}${year ? ` (${year})` : ""}`;
  const folderName = sanitizeSegment(`${baseName}${providerTag && options.profile !== "infuse" ? ` ${providerTag}` : ""}`);
  const filename = sanitizeSegment(
    `${baseName}${providerTag && options.profile !== "infuse" ? ` ${providerTag}` : ""}${editionStr}${mediaSuffix}`
  ) + `${subSuffix}.${ext}`;

  const outputPath = options.createFolders
    ? options.profile === "infuse"
      ? `Movies/${filename}`
      : `Movies/${folderName}/${filename}`
    : filename;

  if (!year) {
    warnings.push("Year not detected — CineRename fetches it automatically via TheTVDB / TVmaze");
  }

  return {
    original,
    kind: isSubtitle ? "subtitle" : "movie",
    title,
    year,
    resolution,
    hdr,
    vcodec,
    edition,
    subtitleLang,
    subtitleFlag,
    ext,
    outputPath,
    warnings,
  };
}
