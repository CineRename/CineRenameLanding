"use client";

import React, { useState } from "react";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  CheckCircle2,
  CornerDownRight,
  Film,
  FolderOpen,
  RotateCcw,
  Sparkles,
  Subtitles,
  Tv,
  Zap,
} from "lucide-react";
import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/tracking";

type DemoTab = "movies" | "tv" | "anime";

type DemoRow = {
  before: string;
  afterWithTags: string;
  afterClean: string;
  provider: string;
  isSubtitle?: boolean;
};

const SCENARIOS: Record<DemoTab, { folder: string; rows: DemoRow[] }> = {
  movies: {
    folder: "/Downloads/Movies_To_Sort",
    rows: [
      {
        before: "Dune.Part.Two.2024.2160p.UHD.BluRay.REMUX.DV.HDR.Atmos-FGT.mkv",
        afterWithTags: "Movies/Dune Part Two (2024)/Dune Part Two (2024) [2160p DV HDR10 Atmos].mkv",
        afterClean: "Movies/Dune Part Two (2024)/Dune Part Two (2024).mkv",
        provider: "TheTVDB · MediaInfo",
      },
      {
        before: "Dune.Part.Two.2024.FR.forced.srt",
        afterWithTags: "Movies/Dune Part Two (2024)/Dune Part Two (2024) [2160p DV HDR10 Atmos].fr.forced.srt",
        afterClean: "Movies/Dune Part Two (2024)/Dune Part Two (2024).fr.forced.srt",
        provider: "Sidecar Sync",
        isSubtitle: true,
      },
      {
        before: "Blade.Runner.1982.Final.Cut.1080p.BluRay.x265-RARBG.mkv",
        afterWithTags: "Movies/Blade Runner (1982)/Blade Runner (1982) {edition-Final Cut} [1080p HEVC].mkv",
        afterClean: "Movies/Blade Runner (1982)/Blade Runner (1982) {edition-Final Cut}.mkv",
        provider: "TheTVDB · MediaInfo",
      },
    ],
  },
  tv: {
    folder: "/NAS/Media/Incoming_TV",
    rows: [
      {
        before: "The.Office.US.S04E01E02.Fun.Run.720p.WEB-DL.DD5.1-NTb.mkv",
        afterWithTags: "TV Shows/The Office (US)/Season 04/The Office (US) - S04E01-E02 - Fun Run [720p].mkv",
        afterClean: "TV Shows/The Office (US)/Season 04/The Office (US) - S04E01-E02 - Fun Run.mkv",
        provider: "TheTVDB · MediaInfo",
      },
      {
        before: "Severance.2x01.Hello.Ms.Cobel.2160p.ATVP.WEB-DL.DDP5.1.mkv",
        afterWithTags: "TV Shows/Severance/Season 02/Severance - S02E01 - Hello, Ms. Cobel [2160p].mkv",
        afterClean: "TV Shows/Severance/Season 02/Severance - S02E01 - Hello, Ms. Cobel.mkv",
        provider: "TheTVDB · MediaInfo",
      },
      {
        before: "Severance.S02E01.English.HI.srt",
        afterWithTags: "TV Shows/Severance/Season 02/Severance - S02E01 - Hello, Ms. Cobel [2160p].en.sdh.srt",
        afterClean: "TV Shows/Severance/Season 02/Severance - S02E01 - Hello, Ms. Cobel.en.sdh.srt",
        provider: "OpenSubtitles · Sync",
        isSubtitle: true,
      },
    ],
  },
  anime: {
    folder: "/NAS/Anime/Unsorted",
    rows: [
      {
        before: "[SubsPlease] Sousou no Frieren - 01 (1080p) [A1B2C3D4].mkv",
        afterWithTags: "Anime/Frieren Beyond Journey's End/Season 01/Frieren - S01E01 - The Journey's End [1080p].mkv",
        afterClean: "Anime/Frieren Beyond Journey's End/Season 01/Frieren - S01E01 - The Journey's End.mkv",
        provider: "AniList · Kitsu",
      },
      {
        before: "[Erai-raws] One Piece - 1071 [1080p][HEVC].mkv",
        afterWithTags: "Anime/One Piece/Season 21/One Piece - S21E180 - Luffy's Peak [1080p HEVC].mkv",
        afterClean: "Anime/One Piece/Season 21/One Piece - S21E180 - Luffy's Peak.mkv",
        provider: "AniList · Jikan",
      },
      {
        before: "[SubsPlease] Sousou no Frieren - 01.en.ass",
        afterWithTags: "Anime/Frieren Beyond Journey's End/Season 01/Frieren - S01E01 - The Journey's End [1080p].en.ass",
        afterClean: "Anime/Frieren Beyond Journey's End/Season 01/Frieren - S01E01 - The Journey's End.en.ass",
        provider: "Sidecar Sync",
        isSubtitle: true,
      },
    ],
  },
};

export default function HomeDemo() {
  const t = useTranslations("homeDemo");
  const [tab, setTab] = useState<DemoTab>("movies");
  const [renamed, setRenamed] = useState(true);
  const [includeTags, setIncludeTags] = useState(true);

  const scenario = SCENARIOS[tab];

  const tabs: Array<{ id: DemoTab; label: string; icon: React.ReactNode }> = [
    { id: "movies", label: t("tabs.movies"), icon: <Film className="w-4 h-4" aria-hidden="true" /> },
    { id: "tv", label: t("tabs.tv"), icon: <Tv className="w-4 h-4" aria-hidden="true" /> },
    { id: "anime", label: t("tabs.anime"), icon: <Sparkles className="w-4 h-4" aria-hidden="true" /> },
  ];

  return (
    <section className="px-4 sm:px-6 lg:px-8 pt-4 pb-16">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary-400 mb-2">
            {t("eyebrow")}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
            {t("title")}
          </h2>
          <p className="text-sm sm:text-base text-gray-400 mt-2 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </div>

        {/* Desktop Studio Window Frame */}
        <div className="rounded-2xl border border-border/80 bg-surface-elevated/95 shadow-2xl overflow-hidden">
          {/* Window Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-surface border-b border-border/70">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/70" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-amber-500/70" aria-hidden="true" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/70" aria-hidden="true" />
              <span className="ml-2 text-xs font-mono text-gray-400 flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5 text-primary-400" aria-hidden="true" />
                {scenario.folder}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-medium">
                {t("statusLocal")}
              </span>
            </div>
          </div>

          {/* Controls Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-background/40 border-b border-border/60">
            <div className="flex items-center gap-1.5" role="tablist" aria-label={t("title")}>
              {tabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  onClick={() => {
                    setTab(item.id);
                    setRenamed(true);
                    trackEvent("demo_tab_switch", { tab: item.id });
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    tab === item.id
                      ? "bg-primary-500/20 text-primary-300 border border-primary-500/40"
                      : "text-gray-400 hover:text-foreground border border-transparent"
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setIncludeTags((v) => !v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                  includeTags
                    ? "bg-amber-500/15 border-amber-500/40 text-amber-300"
                    : "bg-surface border-border text-gray-400 hover:text-foreground"
                }`}
              >
                {t("mediaInfoToggle")}
              </button>

              <button
                type="button"
                onClick={() => setRenamed((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  renamed
                    ? "bg-surface border border-border text-gray-200 hover:border-primary-500/50"
                    : "bg-gradient-to-r from-primary-500 to-primary-600 text-primary-foreground shadow"
                }`}
              >
                {renamed ? (
                  <>
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t("undoBtn")}</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t("renameBtn")}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Rows Preview — Full-width stacked lines so filenames & extensions are never truncated */}
          <div className="divide-y divide-border/50">
            {scenario.rows.map((row) => {
              const targetPath = includeTags ? row.afterWithTags : row.afterClean;
              const lastSlash = targetPath.lastIndexOf("/");
              const folderPart = lastSlash >= 0 ? targetPath.slice(0, lastSlash + 1) : "";
              const filePart = lastSlash >= 0 ? targetPath.slice(lastSlash + 1) : targetPath;

              return (
                <div
                  key={row.before}
                  className="px-4 sm:px-5 py-4 text-left hover:bg-surface/40 transition-colors space-y-2"
                >
                  {/* Before row */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="flex flex-wrap items-baseline gap-2 min-w-0 flex-1">
                      <span className="inline-flex items-center gap-1 shrink-0 text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-surface border border-border/70 text-gray-400">
                        {row.isSubtitle && <Subtitles className="w-3 h-3 text-gray-400" aria-hidden="true" />}
                        <span>{t("beforeLabel")}</span>
                      </span>
                      <code
                        className={`text-xs sm:text-[13px] font-mono break-all sm:break-words leading-relaxed ${
                          renamed ? "text-gray-500 line-through" : "text-gray-200"
                        }`}
                      >
                        {row.before}
                      </code>
                    </div>
                    <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded bg-surface border border-border/70 text-gray-400">
                      {row.provider}
                    </span>
                  </div>

                  {/* After row */}
                  <div className="flex items-start gap-2 pl-1 sm:pl-3">
                    <CornerDownRight
                      className={`w-4 h-4 shrink-0 mt-0.5 transition-colors ${
                        renamed ? "text-primary-400" : "text-gray-600"
                      }`}
                      aria-hidden="true"
                    />
                    <div className="flex flex-wrap items-baseline gap-2 min-w-0 flex-1">
                      <span
                        className={`inline-flex items-center gap-1 shrink-0 text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded border ${
                          renamed
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                            : "bg-surface border-border/70 text-gray-400"
                        }`}
                      >
                        {renamed && <CheckCircle2 className="w-3 h-3 text-emerald-400" aria-hidden="true" />}
                        <span>{renamed ? t("afterLabel") : t("pendingLabel")}</span>
                      </span>
                      <code className="text-xs sm:text-[13px] font-mono break-all sm:break-words leading-relaxed">
                        {renamed ? (
                          <>
                            <span className="text-gray-400">{folderPart}</span>
                            <span className="text-emerald-300 font-medium">{filePart}</span>
                          </>
                        ) : (
                          <span className="text-gray-400">{row.before}</span>
                        )}
                      </code>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Action Strip */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 bg-surface/80 border-t border-border/70 text-xs text-gray-400">
            <span>{t("footnote")}</span>
            <Link
              href="/download"
              onClick={() => trackEvent("clic_bouton_demo", { tab })}
              className="inline-flex items-center gap-1.5 text-primary-400 hover:text-primary-300 font-semibold transition-colors shrink-0"
            >
              <span>{t("ctaLink")}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
