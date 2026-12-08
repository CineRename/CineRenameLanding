"use client";
import React from "react";
import { ArrowRight, Check, Download, X, AlertTriangle, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { trackEvent } from "@/lib/tracking";

const CTA_STRIP_SUBTITLE = {
  en: "20 free renames on day 1, then 2/day · macOS, Windows & Linux · No account required",
  fr: "20 renommages offerts le jour 1, puis 2/jour · macOS, Windows et Linux · Sans compte",
  es: "20 renombrados gratis el día 1, luego 2/día · macOS, Windows y Linux · Sin cuenta",
  zh: "首日免费重命名 20 次，之后每日 2 次 · 支持 macOS、Windows 和 Linux · 无需注册",
  de: "20 kostenlose Umbenennungen am 1. Tag, danach 2/Tag · macOS, Windows & Linux · Kein Konto nötig",
  pt: "20 renomeações grátis no 1º dia, depois 2/dia · macOS, Windows e Linux · Sem conta",
  it: "20 rinomine gratis il giorno 1, poi 2/giorno · macOS, Windows e Linux · Nessun account richiesto",
  ja: "初日20件無料、その後毎日2件無料 · macOS・Windows・Linux対応 · アカウント不要",
};

const SIBLING_LINKS = {
  comparisonRadarr: {
    href: "/vs-sonarr",
    label: {
      fr: "Lire aussi : comparatif vs Sonarr",
      es: "Ver también: comparativa vs Sonarr",
      zh: "另见对比：vs Sonarr",
      en: "Also see: vs Sonarr comparison",
    },
  },
  comparisonSonarr: {
    href: "/vs-radarr",
    label: {
      fr: "Lire aussi : comparatif vs Radarr",
      es: "Ver también: comparativa vs Radarr",
      zh: "另见对比：vs Radarr",
      en: "Also see: vs Radarr comparison",
    },
  },
  comparisonTinymediamanager: {
    href: "/vs-filebot",
    label: {
      fr: "Lire aussi : comparatif vs FileBot",
      es: "Ver también: comparativa vs FileBot",
      zh: "另见对比：vs FileBot",
      en: "Also see: vs FileBot comparison",
    },
  },
  comparisonBulkRenameUtility: {
    href: "/vs-advanced-renamer",
    label: {
      fr: "Lire aussi : comparatif vs Advanced Renamer",
      es: "Ver también: comparativa vs Advanced Renamer",
      zh: "另见对比：vs Advanced Renamer",
      en: "Also see: vs Advanced Renamer comparison",
    },
  },
  comparisonAdvancedRenamer: {
    href: "/vs-bulk-rename-utility",
    label: {
      fr: "Lire aussi : comparatif vs Bulk Rename Utility",
      es: "Ver también: comparativa vs Bulk Rename Utility",
      zh: "另见对比：vs Bulk Rename Utility",
      en: "Also see: vs Bulk Rename Utility comparison",
    },
  },
  comparisonTvRename: {
    href: "/vs-rename-my-tv-series",
    label: {
      fr: "Lire aussi : comparatif vs Rename My TV Series",
      es: "Ver también: comparativa vs Rename My TV Series",
      zh: "另见对比：vs Rename My TV Series",
      en: "Also see: vs Rename My TV Series comparison",
    },
  },
  comparisonRenameMyTvSeries: {
    href: "/vs-tv-rename",
    label: {
      fr: "Lire aussi : comparatif vs TV Rename",
      es: "Ver también: comparativa vs TV Rename",
      zh: "另见对比：vs TV Rename",
      en: "Also see: vs TV Rename comparison",
    },
  },
  comparisonMediaelch: {
    href: "/vs-tinymediamanager",
    label: {
      fr: "Lire aussi : comparatif vs tinyMediaManager",
      es: "Ver también: comparativa vs tinyMediaManager",
      zh: "另见对比：vs tinyMediaManager",
      en: "Also see: vs tinyMediaManager comparison",
    },
  },
  comparisonMovieRenamer: {
    href: "/vs-filebot",
    label: {
      fr: "Lire aussi : comparatif vs FileBot",
      es: "Ver también: comparativa vs FileBot",
      zh: "另见对比：vs FileBot",
      en: "Also see: vs FileBot comparison",
    },
  },
  comparisonShokoAnime: {
    href: "/vs-filebot",
    label: {
      fr: "Lire aussi : comparatif vs FileBot",
      es: "Ver también: comparativa vs FileBot",
      zh: "另见对比：vs FileBot",
      en: "Also see: vs FileBot comparison",
    },
  },
  comparisonTherenamer: {
    href: "/vs-filebot",
    label: {
      fr: "Lire aussi : comparatif vs FileBot",
      es: "Ver también: comparativa vs FileBot",
      zh: "另见对比：vs FileBot",
      en: "Also see: vs FileBot comparison",
    },
  },
  comparisonMnamer: {
    href: "/vs-filebot",
    label: {
      fr: "Lire aussi : comparatif vs FileBot",
      es: "Ver también: comparativa vs FileBot",
      zh: "另见对比：vs FileBot",
      en: "Also see: vs FileBot comparison",
    },
  },
  comparisonRenameflow: {
    href: "/vs-grand-media-station",
    label: {
      fr: "Lire aussi : comparatif vs Grand Media Station",
      es: "Ver también: comparativa vs Grand Media Station",
      zh: "另见对比：vs Grand Media Station",
      en: "Also see: vs Grand Media Station comparison",
    },
  },
  comparisonGrandMediaStation: {
    href: "/vs-zush",
    label: {
      fr: "Lire aussi : comparatif vs Zush",
      es: "Ver también: comparativa vs Zush",
      zh: "另见对比：vs Zush",
      en: "Also see: vs Zush comparison",
    },
  },
  comparisonZush: {
    href: "/vs-filebot",
    label: {
      fr: "Lire aussi : comparatif vs FileBot",
      es: "Ver también: comparativa vs FileBot",
      zh: "另见对比：vs FileBot",
      en: "Also see: vs FileBot comparison",
    },
  },
};

const GUIDE_LINKS = {
  comparisonShokoAnime: {
    href: "/guides/anime-naming-absolute-vs-season",
    label: {
      fr: "Guide : Nommage Anime (Ordre Absolu vs Saisons)",
      es: "Guía: Nombrado de Anime (Absoluto vs Temporadas)",
      zh: "指南：动漫命名顺序详解",
      en: "Guide: Anime Naming (Absolute vs Season)",
    },
  },
  comparisonSonarr: {
    href: "/guides/unraid-docker-media-renamer",
    label: {
      fr: "Guide : Automatiser sur Unraid & Docker",
      es: "Guía: Automatizar en Unraid y Docker",
      zh: "指南：Unraid 与 Docker 自动化整理",
      en: "Guide: Unraid & Docker Automation",
    },
  },
  comparisonRadarr: {
    href: "/guides/unraid-docker-media-renamer",
    label: {
      fr: "Guide : Automatiser sur Unraid & Docker",
      es: "Guía: Automatizar en Unraid y Docker",
      zh: "指南：Unraid 与 Docker 自动化整理",
      en: "Guide: Unraid & Docker Automation",
    },
  },
  comparisonMnamer: {
    href: "/guides/unraid-docker-media-renamer",
    label: {
      fr: "Guide : Automatiser sur Unraid & Docker",
      es: "Guía: Automatizar en Unraid y Docker",
      zh: "指南：Unraid 与 Docker 自动化整理",
      en: "Guide: Unraid & Docker Automation",
    },
  },
  DEFAULT: {
    href: "/guides/plex-jellyfin-naming-conventions",
    label: {
      fr: "Guide : Conventions Plex & Jellyfin",
      es: "Guía: Convenciones Plex y Jellyfin",
      zh: "指南：Plex 与 Jellyfin 命名规范",
      en: "Guide: Plex & Jellyfin Naming Conventions",
    },
  },
};

export default function ComparisonPage({ namespace }) {
  const t = useTranslations();
  const currentLocale = useLocale();
  const competitor = namespace
    .replace(/^comparison/, "")
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .toLowerCase();
  const stripSubtitle = CTA_STRIP_SUBTITLE[currentLocale] || CTA_STRIP_SUBTITLE.en;

  const summaryCards = t.raw(`${namespace}.summary.cards`) || [];
  const chooseCards = t.raw(`${namespace}.choose.cards`) || [];
  const faqs = t.raw(`${namespace}.faq.items`) || [];
  const tableRows = t.raw(`${namespace}.table.rows`) || [];

  const renderCompetitorIcon = (tone) => {
    if (tone === "warning") {
      return (
        <AlertTriangle
          className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5"
          aria-hidden="true"
        />
      );
    }
    return (
      <X
        className="h-5 w-5 text-rose-400 flex-shrink-0 mt-0.5"
        aria-hidden="true"
      />
    );
  };

  return (
    <section className="pt-12 lg:pt-16 pb-14 lg:pb-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Visible Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-400">
            <li>
              <Link href="/" className="hover:text-primary-300 transition-colors">
                {currentLocale === "fr" ? "Accueil" : currentLocale === "es" ? "Inicio" : currentLocale === "zh" ? "首页" : "Home"}
              </Link>
            </li>
            <li aria-hidden="true" className="text-gray-600">/</li>
            <li>
              <Link href="/alternatives" className="hover:text-primary-300 transition-colors">
                {currentLocale === "fr" ? "Alternatives" : currentLocale === "es" ? "Alternativas" : currentLocale === "zh" ? "替代方案" : "Alternatives"}
              </Link>
            </li>
            <li aria-hidden="true" className="text-gray-600">/</li>
            <li className="text-primary-400 font-medium truncate max-w-[200px] sm:max-w-none" aria-current="page">
              {t(`${namespace}.title`)}
            </li>
          </ol>
        </nav>

        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-300 mb-4">
            {t(`${namespace}.eyebrow`)}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t(`${namespace}.title`)}
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            {t(`${namespace}.subtitle`)}
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 md:grid-cols-3 mb-10">
          {summaryCards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl border border-border bg-surface p-5"
            >
              <p className="text-base font-semibold text-foreground mb-2">
                {card.title}
              </p>
              <p className="text-sm text-muted-foreground leading-6">
                {card.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <caption className="sr-only">
                {t(`${namespace}.table.caption`)}
              </caption>
              <thead className="bg-surface">
                <tr className="border-b-2 border-border">
                  <th
                    scope="col"
                    className="w-1/4 p-6 font-semibold text-gray-300"
                  >
                    {t(`${namespace}.table.headers.feature`)}
                  </th>
                  <th
                    scope="col"
                    className="w-[37.5%] p-6 font-semibold text-center bg-primary-500/10 border-x-2 border-border"
                  >
                    <div className="flex items-center justify-center gap-2">
                      <Sparkles
                        className="h-5 w-5 text-primary-400"
                        aria-hidden="true"
                      />
                      <span className="text-primary-300">
                        {t(`${namespace}.table.headers.cineRename`)}
                      </span>
                    </div>
                  </th>
                  <th
                    scope="col"
                    className="w-[37.5%] p-6 font-semibold text-center text-gray-400"
                  >
                    {t(`${namespace}.table.headers.competitor`)}
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, idx) => (
                  <tr
                    key={idx}
                    className={`border-b border-border last:border-b-0 ${
                      row.highlight ? "bg-primary-500/5" : ""
                    }`}
                  >
                    <th
                      scope="row"
                      className="p-6 font-medium text-gray-300 align-top"
                    >
                      {row.label}
                    </th>
                    <td className="p-6 border-x-2 border-border bg-primary-500/5 align-top">
                      <div className="flex items-start gap-3">
                        <Check
                          className="h-5 w-5 text-secondary-400 flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-gray-200 leading-6">
                          {row.cineRename}
                        </span>
                      </div>
                    </td>
                    <td className="p-6 align-top">
                      <div className="flex items-start gap-3">
                        {renderCompetitorIcon(row.tone)}
                        <span className="text-gray-400 leading-6">
                          {row.competitor}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Compact Inline CTA Strip */}
        <div className="mt-8 rounded-2xl border border-primary-500/30 bg-gradient-to-r from-primary-950/35 via-surface-elevated to-amber-950/20 px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="text-left">
            <p className="text-base font-semibold text-foreground">
              {t(`${namespace}.ctaButton`)}
            </p>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">
              {stripSubtitle}
            </p>
          </div>
          <Link
            href="/download"
            onClick={() =>
              trackEvent("comparison_cta_clicked", {
                competitor,
                position: "after_table",
              })
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-primary-foreground font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-md text-sm whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t(`${namespace}.ctaButton`)}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Pros & Cons Cards */}
        <div className="grid gap-6 lg:grid-cols-2 mt-12">
          {chooseCards.map((card, idx) => (
            <div
              key={card.title}
              className={`rounded-2xl border p-6 ${
                idx === 0
                  ? "border-primary-500/30 bg-primary-500/5 shadow-lg"
                  : "border-border bg-surface"
              }`}
            >
              <h2 className="text-xl font-semibold text-foreground mb-3">
                {card.title}
              </h2>
              <ul className="space-y-3">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-muted-foreground leading-6"
                  >
                    {idx === 0 ? (
                      <Check
                        className="h-4 w-4 text-secondary-400 flex-shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    ) : (
                      <X
                        className="h-4 w-4 text-rose-400 flex-shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>



        {/* FAQ */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
            {t(`${namespace}.faq.title`)}
          </h2>
          <div className="space-y-3">
            {faqs.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-border bg-surface p-5"
              >
                <summary className="cursor-pointer list-none font-semibold text-foreground flex items-center justify-between gap-4">
                  <span>{item.q}</span>
                  <span className="text-primary-300 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="mt-3 text-sm text-muted-foreground leading-6">
                  {item.a || item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="text-center mt-12">
          <Link
            href="/download"
            onClick={() =>
              trackEvent("comparison_cta_clicked", {
                competitor,
                position: "bottom",
              })
            }
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-primary-foreground font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <span>{t(`${namespace}.ctaButton`)}</span>
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        {/* Contextual SEO Internal Links */}
        <div className="mt-8 pt-6 border-t border-border flex flex-wrap justify-center items-center gap-4 text-xs text-muted-foreground">
          <Link href="/how-to-rename" className="hover:text-primary-300 transition-colors underline underline-offset-4">
            {currentLocale === "fr" ? "Tutoriel : Comment renommer vos médias pour Plex & Jellyfin" : currentLocale === "es" ? "Tutorial: Cómo renombrar para Plex y Jellyfin" : currentLocale === "zh" ? "教程：如何为 Plex 与 Jellyfin 规范重命名" : "Tutorial: How to rename for Plex & Jellyfin"}
          </Link>
          <span>•</span>
          <Link href="/alternatives" className="hover:text-primary-300 transition-colors underline underline-offset-4">
            {currentLocale === "fr" ? "Voir toutes les alternatives à FileBot (2026)" : currentLocale === "es" ? "Ver todas las alternativas a FileBot (2026)" : currentLocale === "zh" ? "查看 2026 年全部 FileBot 替代方案" : "Browse all FileBot alternatives (2026)"}
          </Link>
          <span>•</span>
          <a
            href={["fr", "es", "zh"].includes(currentLocale) ? `/docs/${currentLocale}/watch-folders` : "/docs/watch-folders"}
            className="hover:text-primary-300 transition-colors underline underline-offset-4"
          >
            {currentLocale === "fr"
              ? "Documentation : Dossiers surveillés en arrière-plan"
              : currentLocale === "es"
              ? "Documentación: Carpetas vigiladas y automatización"
              : currentLocale === "zh"
              ? "官方文档：自动监控与批处理文件夹"
              : "Docs: Automated Watched Folders"}
          </a>
          <span>•</span>
          <a
            href={["fr", "es", "zh"].includes(currentLocale) ? `/docs/${currentLocale}/studio` : "/docs/studio"}
            className="hover:text-primary-300 transition-colors underline underline-offset-4"
          >
            {currentLocale === "fr"
              ? "Guide Studio : Reconnaissance & Renommage visuel"
              : currentLocale === "es"
              ? "Guía Studio: Reconocimiento y Renombrado visual"
              : currentLocale === "zh"
              ? "Studio 指南：影视智能识别与可视化改名"
              : "Docs: Studio Mode & Visual Matching"}
          </a>
          {SIBLING_LINKS[namespace] && (
            <>
              <span>•</span>
              <Link
                href={SIBLING_LINKS[namespace].href}
                className="hover:text-primary-300 transition-colors underline underline-offset-4"
              >
                {SIBLING_LINKS[namespace].label[currentLocale] || SIBLING_LINKS[namespace].label.en}
              </Link>
            </>
          )}
          {(() => {
            const guideLink = GUIDE_LINKS[namespace] || GUIDE_LINKS.DEFAULT;
            return (
              <>
                <span>•</span>
                <Link
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={guideLink.href}
                  className="hover:text-primary-300 transition-colors underline underline-offset-4"
                >
                  {guideLink.label[currentLocale] || guideLink.label.en}
                </Link>
              </>
            );
          })()}
        </div>
      </div>
    </section>
  );
}
