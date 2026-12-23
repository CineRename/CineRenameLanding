"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles,
  Copy,
  Check,
  Download,
  FolderTree,
  Film,
  Tv,
  Subtitles,
  Wand2,
  ChevronDown,
  ShieldCheck,
  AlertCircle,
  RotateCcw,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/tracking";
import {
  buildTemplatePreview,
  MediaServerProfile,
  NamingOptions,
  parseAndFormatLine,
} from "@/lib/naming-parser";

export interface NamingToolCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  homeLabel: string;
  toolsLabel: string;
  privacyNote: string;
  serverLabel: string;
  presetsLabel: string;
  presets: {
    movies: string;
    tv: string;
    anime: string;
    mixed: string;
  };
  inputLabel: string;
  inputPlaceholder: string;
  clearLabel: string;
  options: {
    createFolders: string;
    includeMediaInfo: string;
    includeEdition: string;
    includeProviderId: string;
  };
  outputLabel: string;
  copyAll: string;
  copied: string;
  templateLabel: string;
  movieTemplate: string;
  tvTemplate: string;
  copyTemplate: string;
  compliantBadge: string;
  filesProcessed: string;
  kindLabels: {
    movie: string;
    episode: string;
    anime: string;
    subtitle: string;
  };
  cta: {
    title: string;
    subtitle: string;
    button: string;
    secondary: string;
  };
  referenceTitle: string;
  referenceSubtitle: string;
  referenceHeaders: {
    server: string;
    movie: string;
    tv: string;
    idTag: string;
  };
  faqTitle: string;
  faq: Array<{ question: string; answer: string }>;
}

const PRESET_SAMPLES: Record<"movies" | "tv" | "anime" | "mixed", string> = {
  movies: [
    "The.Matrix.1999.2160p.UHD.BluRay.x265.HDR10.DTS-HD.MA-GROUP.mkv",
    "Blade.Runner.1982.Final.Cut.1080p.BluRay.REMUX.mkv",
    "Dune.Part.Two.2024.WEB-DL.1080p.DDP5.1.Atmos.en.forced.srt",
  ].join("\n"),
  tv: [
    "Breaking.Bad.S01E01.Pilot.1080p.BluRay.x264-ROVERS.mkv",
    "Breaking.Bad.S01E01.Pilot.fr.srt",
    "The.Office.US.S04E01-E02.Fun.Run.720p.WEB-DL.mkv",
    "Sherlock.S00E01.The.Abominable.Bride.1080p.mkv",
  ].join("\n"),
  anime: [
    "[SubsPlease] One Piece - 1071 (1080p) [A1B2C3D4].mkv",
    "[Erai-raws] Attack on Titan - 01 [1080p][HEVC].mkv",
    "[Judas] Demon Slayer - S01E19 [1080p].mkv",
  ].join("\n"),
  mixed: [
    "The.Matrix.1999.2160p.UHD.BluRay.x265.HDR10-GROUP.mkv",
    "Breaking.Bad.S01E01.Pilot.1080p.BluRay.x264.mkv",
    "Breaking.Bad.S01E01.Pilot.en.forced.srt",
    "[SubsPlease] One Piece - 1071 (1080p) [A1B2C3D4].mkv",
  ].join("\n"),
};

const SERVERS: Array<{ id: MediaServerProfile; label: string }> = [
  { id: "plex", label: "Plex" },
  { id: "jellyfin", label: "Jellyfin" },
  { id: "emby", label: "Emby" },
  { id: "kodi", label: "Kodi" },
  { id: "infuse", label: "Infuse" },
];

export default function NamingGeneratorTool({ copy }: { copy: NamingToolCopy }) {
  const [input, setInput] = useState<string>(PRESET_SAMPLES.mixed);
  const [options, setOptions] = useState<NamingOptions>({
    profile: "plex",
    createFolders: true,
    includeMediaInfo: true,
    includeEdition: true,
    includeProviderId: false,
  });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<Record<number, boolean>>({ 0: true });

  const results = useMemo(() => {
    return input
      .split(/\r?\n/)
      .slice(0, 50)
      .map((line) => parseAndFormatLine(line, options))
      .filter((r): r is NonNullable<typeof r> => r !== null);
  }, [input, options]);

  const movieTpl = useMemo(() => buildTemplatePreview(options, "movie"), [options]);
  const tvTpl = useMemo(() => buildTemplatePreview(options, "tv"), [options]);

  const copyText = (text: string, key: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    trackEvent("tool_copy", { tool: "plex-naming-generator", key });
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const applyPreset = (preset: "movies" | "tv" | "anime" | "mixed") => {
    setInput(PRESET_SAMPLES[preset]);
    trackEvent("tool_preset", { tool: "plex-naming-generator", preset });
  };

  return (
    <div className="bg-background text-foreground min-h-screen">
      {/* Hero */}
      <section className="pt-24 pb-12 sm:pt-28 sm:pb-14 px-4 sm:px-6 lg:px-8 border-b border-border/40 bg-gradient-to-b from-surface/60 via-background to-background">
        <div className="max-w-5xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground flex-wrap">
              <li>
                <Link href="/" className="hover:text-primary-400 transition-colors">
                  {copy.homeLabel}
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted-foreground/40">/</li>
              <li>
                <Link href="/guides" className="hover:text-primary-400 transition-colors">
                  {copy.toolsLabel}
                </Link>
              </li>
              <li aria-hidden="true" className="text-muted-foreground/40">/</li>
              <li className="text-primary-400 font-medium" aria-current="page">
                {copy.title}
              </li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-xs font-semibold uppercase tracking-wider mb-4">
            <Wand2 className="w-3.5 h-3.5" />
            <span>{copy.eyebrow}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15] mb-4">
            {copy.title}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed mb-4">
            {copy.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <p className="inline-flex items-center gap-2 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span>{copy.privacyNote}</span>
            </p>
            <Link
              href="/download"
              onClick={() =>
                trackEvent("clic_bouton_action", {
                  location: "naming-tool-hero",
                  type: "download",
                })
              }
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-primary-500 to-amber-500 text-white font-semibold text-xs sm:text-sm hover:from-primary-600 hover:to-amber-600 transition-all shadow-md shadow-primary-500/20 whitespace-nowrap"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>{copy.cta.button}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Workbench */}
      <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Controls bar */}
          <div className="rounded-2xl bg-surface/60 border border-border p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  {copy.serverLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {SERVERS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setOptions((o) => ({ ...o, profile: s.id }));
                        trackEvent("tool_server_select", { server: s.id });
                      }}
                      className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold border transition-all ${
                        options.profile === s.id
                          ? "bg-primary-500 text-white border-primary-400 shadow-sm"
                          : "bg-background/60 text-gray-300 border-border hover:border-primary-500/50"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                  {copy.presetsLabel}
                </p>
                <div className="flex flex-wrap gap-2">
                  {(["mixed", "movies", "tv", "anime"] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => applyPreset(p)}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-background/70 border border-border text-gray-300 hover:border-primary-500/50 hover:text-primary-300 transition-colors"
                    >
                      {copy.presets[p]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Option checkboxes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-4 border-t border-border/60">
              {(
                [
                  ["createFolders", copy.options.createFolders],
                  ["includeMediaInfo", copy.options.includeMediaInfo],
                  ["includeEdition", copy.options.includeEdition],
                  ["includeProviderId", copy.options.includeProviderId],
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex items-center gap-2.5 text-sm text-gray-200 cursor-pointer select-none rounded-lg px-3 py-2 bg-background/50 border border-border/60 hover:border-primary-500/40"
                >
                  <input
                    type="checkbox"
                    checked={options[key]}
                    onChange={(e) =>
                      setOptions((o) => ({ ...o, [key]: e.target.checked }))
                    }
                    className="rounded border-border text-primary-500 focus:ring-primary-500"
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Input + Live Output */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Input */}
            <div className="lg:col-span-5 flex flex-col rounded-2xl bg-surface/50 border border-border p-5">
              <div className="flex items-center justify-between mb-3">
                <label
                  htmlFor="naming-input"
                  className="text-sm font-semibold text-foreground"
                >
                  {copy.inputLabel}
                </label>
                <button
                  type="button"
                  onClick={() => setInput("")}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{copy.clearLabel}</span>
                </button>
              </div>
              <textarea
                id="naming-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={copy.inputPlaceholder}
                rows={10}
                spellCheck={false}
                className="w-full flex-1 rounded-xl bg-background border border-border p-3.5 font-mono text-xs text-gray-200 focus:outline-none focus:border-primary-500 leading-relaxed resize-y"
              />
            </div>

            {/* Output */}
            <div className="lg:col-span-7 flex flex-col rounded-2xl bg-surface/50 border border-border p-5">
              <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <FolderTree className="w-4 h-4 text-primary-400" />
                  <span className="text-sm font-semibold text-foreground">
                    {copy.outputLabel}
                  </span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-medium">
                    {results.length} {copy.filesProcessed}
                  </span>
                </div>
                <button
                  type="button"
                  disabled={results.length === 0}
                  onClick={() =>
                    copyText(results.map((r) => r.outputPath).join("\n"), "all")
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-500/15 border border-primary-500/30 text-primary-300 hover:bg-primary-500/25 text-xs font-semibold transition-colors disabled:opacity-40"
                >
                  {copiedKey === "all" ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedKey === "all" ? copy.copied : copy.copyAll}</span>
                </button>
              </div>

              <div className="space-y-2.5 flex-1">
                {results.map((item, idx) => (
                  <div
                    key={`${item.original}-${idx}`}
                    className="rounded-xl bg-background/80 border border-border/80 p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded bg-surface border border-border text-primary-300">
                        {item.kind === "movie" ? (
                          <Film className="w-3 h-3" />
                        ) : item.kind === "subtitle" ? (
                          <Subtitles className="w-3 h-3" />
                        ) : (
                          <Tv className="w-3 h-3" />
                        )}
                        {copy.kindLabels[item.kind]}
                      </span>
                      <span className="text-[11px] text-emerald-400 font-medium">
                        ✓ {copy.compliantBadge}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-rose-300/80 line-through break-all">
                      {item.original}
                    </p>
                    <p className="font-mono text-xs text-emerald-300 break-all font-medium">
                      → {item.outputPath}
                    </p>
                    {item.warnings.length > 0 && (
                      <p className="flex items-center gap-1.5 text-[11px] text-amber-300 pt-0.5">
                        <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                        <span>{item.warnings[0]}</span>
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Generated CineRename Tokens */}
          <div className="rounded-2xl bg-surface/50 border border-border p-5 sm:p-6">
            <h2 className="text-base font-bold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary-400" />
              <span>{copy.templateLabel}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { key: "movie-tpl", label: copy.movieTemplate, value: movieTpl },
                { key: "tv-tpl", label: copy.tvTemplate, value: tvTpl },
              ].map((tpl) => (
                <div
                  key={tpl.key}
                  className="rounded-xl bg-background/80 border border-border p-3.5 flex flex-col justify-between gap-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-muted-foreground">
                      {tpl.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(tpl.value, tpl.key)}
                      className="inline-flex items-center gap-1 text-xs text-primary-400 hover:text-primary-300"
                    >
                      {copiedKey === tpl.key ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {copiedKey === tpl.key ? copy.copied : copy.copyTemplate}
                      </span>
                    </button>
                  </div>
                  <code className="font-mono text-xs text-primary-200 break-all">
                    {tpl.value}
                  </code>
                </div>
              ))}
            </div>
          </div>

          {/* Conversion CTA */}
          <div className="rounded-2xl bg-gradient-to-br from-primary-500/15 via-surface to-amber-500/10 border border-primary-500/30 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
                {copy.cta.title}
              </h2>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                {copy.cta.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <Link
                href="/download"
                onClick={() =>
                  trackEvent("clic_bouton_action", {
                    location: "naming-tool",
                    type: "download",
                  })
                }
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-amber-500 text-white font-semibold text-sm hover:from-primary-600 hover:to-amber-600 transition-all shadow-lg shadow-primary-500/20"
              >
                <Download className="w-4 h-4" />
                <span>{copy.cta.button}</span>
              </Link>
              <Link
                href="/guides/plex-jellyfin-naming-conventions"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-background/70 border border-border text-gray-200 hover:border-primary-500/50 text-sm font-medium transition-colors"
              >
                <span>{copy.cta.secondary}</span>
              </Link>
            </div>
          </div>

          {/* Server Comparison Cheat Sheet (SEO depth) */}
          <div className="rounded-2xl bg-surface/40 border border-border p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {copy.referenceTitle}
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              {copy.referenceSubtitle}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="py-3 px-3 font-semibold">{copy.referenceHeaders.server}</th>
                    <th className="py-3 px-3 font-semibold">{copy.referenceHeaders.movie}</th>
                    <th className="py-3 px-3 font-semibold">{copy.referenceHeaders.tv}</th>
                    <th className="py-3 px-3 font-semibold">{copy.referenceHeaders.idTag}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/50 font-mono text-xs text-gray-300">
                  <tr>
                    <td className="py-3 px-3 font-sans font-semibold text-primary-400">Plex</td>
                    <td className="py-3 px-3">Movies/Title (2024)/Title (2024).mkv</td>
                    <td className="py-3 px-3">TV Shows/Show/Season 01/Show - S01E01 - Ep.mkv</td>
                    <td className="py-3 px-3 text-emerald-300">{`{tvdb-81189}`}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-sans font-semibold text-primary-400">Jellyfin</td>
                    <td className="py-3 px-3">Movies/Title (2024)/Title (2024).mkv</td>
                    <td className="py-3 px-3">Shows/Show (2008)/Season 01/Show - S01E01.mkv</td>
                    <td className="py-3 px-3 text-emerald-300">[tvdbid-81189]</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-sans font-semibold text-primary-400">Emby</td>
                    <td className="py-3 px-3">Movies/Title (2024)/Title (2024).mkv</td>
                    <td className="py-3 px-3">TV/Show (2008)/Season 01/Show - S01E01.mkv</td>
                    <td className="py-3 px-3 text-emerald-300">[tvdbid=81189]</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-sans font-semibold text-primary-400">Kodi</td>
                    <td className="py-3 px-3">Movies/Title (2024)/Title (2024).mkv</td>
                    <td className="py-3 px-3">TV Shows/Show/Season 01/Show.S01E01.mkv</td>
                    <td className="py-3 px-3 text-muted-foreground">.nfo sidecar</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-3 font-sans font-semibold text-primary-400">Infuse</td>
                    <td className="py-3 px-3">Movies/Title (2024).mkv</td>
                    <td className="py-3 px-3">TV Shows/Show/Season 01/Show S01E01.mkv</td>
                    <td className="py-3 px-3 text-muted-foreground">TMDB / TVDB match</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ */}
          <div id="faq" className="rounded-2xl bg-surface/40 border border-border p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {copy.faqTitle}
            </h2>
            <div className="space-y-3">
              {copy.faq.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-border/70 bg-background/60 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaq((prev) => ({ ...prev, [idx]: !prev[idx] }))
                    }
                    className="w-full flex items-center justify-between gap-4 p-4 text-left text-sm sm:text-base font-semibold text-foreground hover:text-primary-300 transition-colors"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 flex-shrink-0 transition-transform ${
                        openFaq[idx] ? "rotate-180 text-primary-400" : ""
                      }`}
                    />
                  </button>
                  {openFaq[idx] && (
                    <div className="px-4 pb-4 text-sm text-gray-300 leading-relaxed border-t border-border/40 pt-3">
                      {item.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
