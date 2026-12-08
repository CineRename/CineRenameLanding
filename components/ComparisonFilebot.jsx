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

const ComparisonFilebot = ({ asHeading = "h2", showFaq = true }) => {
  const HeadingTag = asHeading;
  const t = useTranslations();
  const currentLocale = useLocale();
  const stripSubtitle = CTA_STRIP_SUBTITLE[currentLocale] || CTA_STRIP_SUBTITLE.en;

  const summaryCards = t.raw("comparisonFilebot.summary.cards");
  const chooseCards = t.raw("comparisonFilebot.choose.cards");
  const faqs = t.raw("comparisonFilebot.faq.items");

  const tableRows = [
    { key: "ui", filebotTone: "bad", highlight: true },
    { key: "workflow", filebotTone: "bad", highlight: false },
    { key: "matching", filebotTone: "warning", highlight: true },
    { key: "templates", filebotTone: "bad", highlight: false },
    { key: "subtitles", filebotTone: "bad", highlight: true },
    { key: "duplicates", filebotTone: "bad", highlight: false },
    { key: "automation", filebotTone: "warning", highlight: true },
    { key: "nas", filebotTone: "warning", highlight: false },
    { key: "pricing", filebotTone: "bad", highlight: true },
  ].map((row) => ({
    ...row,
    label: t(`comparisonFilebot.table.rows.${row.key}.label`),
    cineRename: t(`comparisonFilebot.table.rows.${row.key}.cineRename`),
    filebot: t(`comparisonFilebot.table.rows.${row.key}.filebot`),
  }));

  const renderFilebotIcon = (tone) => {
    if (tone === "bad") {
      return <X className="h-5 w-5 text-rose-400 flex-shrink-0 mt-0.5" aria-hidden="true" />;
    }

    return <AlertTriangle className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" aria-hidden="true" />;
  };

  return (
    <section className="pt-12 lg:pt-16 pb-14 lg:pb-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* Visible Breadcrumb */}
        {asHeading === "h1" && (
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
                {t("comparisonFilebot.title")}
              </li>
            </ol>
          </nav>
        )}

        <div className="text-center mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary-300 mb-4">
            {t("comparisonFilebot.eyebrow")}
          </p>
          <HeadingTag className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            {t("comparisonFilebot.title")}
          </HeadingTag>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            {t("comparisonFilebot.subtitle")}
          </p>
          {asHeading === "h1" && (
            <div className="mt-6 flex flex-col items-center gap-2">
              <Link
                href="/download"
                onClick={() =>
                  trackEvent("comparison_cta_clicked", {
                    competitor: "filebot",
                    position: "hero",
                  })
                }
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-primary-foreground font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-md text-sm"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t("comparisonFilebot.ctaButton")}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <span className="text-xs text-gray-400">{stripSubtitle}</span>
            </div>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-3 mb-10">
          {summaryCards.map((card) => (
            <div key={card.title} className="rounded-xl border border-border bg-surface p-5">
              <p className="text-base font-semibold text-foreground mb-2">{card.title}</p>
              <p className="text-sm text-muted-foreground leading-6">{card.description}</p>
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-surface-elevated shadow-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <caption className="sr-only">{t("comparisonFilebot.table.caption")}</caption>
              <thead className="bg-surface">
                <tr className="border-b-2 border-border">
                  <th scope="col" className="w-1/4 p-6 font-semibold text-gray-300">
                    {t("comparisonFilebot.table.headers.feature")}
                  </th>
                  <th scope="col" className="w-[37.5%] p-6 font-semibold text-center bg-primary-500/10 border-x-2 border-border">
                    <div className="flex items-center justify-center gap-2">
                      <Sparkles className="h-5 w-5 text-primary-400" aria-hidden="true" />
                      <span className="text-primary-300">{t("comparisonFilebot.table.headers.cineRename")}</span>
                    </div>
                  </th>
                  <th scope="col" className="w-[37.5%] p-6 font-semibold text-center text-gray-400">
                    {t("comparisonFilebot.table.headers.filebot")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row) => (
                  <tr key={row.key} className={`border-b border-border last:border-b-0 ${row.highlight ? "bg-primary-500/5" : ""}`}>
                    <th scope="row" className="p-6 font-medium text-gray-300 align-top">
                      {row.label}
                    </th>
                    <td className="p-6 border-x-2 border-border bg-primary-500/5 align-top">
                      <div className="flex items-start gap-3">
                        <Check className="h-5 w-5 text-secondary-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-gray-200 leading-6">{row.cineRename}</span>
                      </div>
                    </td>
                    <td className="p-6 align-top">
                      <div className="flex items-start gap-3">
                        {renderFilebotIcon(row.filebotTone)}
                        <span className="text-gray-400 leading-6">{row.filebot}</span>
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
              {t("comparisonFilebot.ctaButton")}
            </p>
            <p className="text-xs sm:text-sm text-gray-300 mt-1">
              {stripSubtitle}
            </p>
          </div>
          <Link
            href="/download"
            onClick={() =>
              trackEvent("comparison_cta_clicked", {
                competitor: "filebot",
                position: "after_table",
              })
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-primary-foreground font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-md text-sm whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{t("comparisonFilebot.ctaButton")}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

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
              <h2 className="text-xl font-semibold text-foreground mb-3">{card.title}</h2>
              <ul className="space-y-3">
                {card.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground leading-6">
                    {idx === 0 ? (
                      <Check className="h-4 w-4 text-secondary-400 flex-shrink-0 mt-1" aria-hidden="true" />
                    ) : (
                      <X className="h-4 w-4 text-rose-400 flex-shrink-0 mt-1" aria-hidden="true" />
                    )}
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>



        {showFaq && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">
              {t("comparisonFilebot.faq.title")}
            </h2>
            <div className="space-y-3">
              {faqs.map((item) => (
                <details key={item.q} className="group rounded-xl border border-border bg-surface p-5">
                  <summary className="cursor-pointer list-none font-semibold text-foreground flex items-center justify-between gap-4">
                    <span>{item.q}</span>
                    <span className="text-primary-300 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="mt-3 text-sm text-muted-foreground leading-6">
                    {item.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            href="/download"
            onClick={() =>
              trackEvent("comparison_cta_clicked", {
                competitor: "filebot",
                position: "bottom",
              })
            }
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-primary-foreground font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            <span>{t("comparisonFilebot.ctaButton")}</span>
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
          <Link href="/vs-tinymediamanager" className="hover:text-primary-300 transition-colors underline underline-offset-4">
            {currentLocale === "fr" ? "Lire aussi : comparatif vs tinyMediaManager" : currentLocale === "es" ? "Ver también: comparativa vs tinyMediaManager" : currentLocale === "zh" ? "另见对比：vs tinyMediaManager" : "Also see: vs tinyMediaManager comparison"}
          </Link>
          <span>•</span>
          <Link href="/guides/plex-jellyfin-naming-conventions" className="hover:text-primary-300 transition-colors underline underline-offset-4">
            {currentLocale === "fr" ? "Guide : Conventions Plex & Jellyfin" : currentLocale === "es" ? "Guía: Convenciones Plex y Jellyfin" : currentLocale === "zh" ? "指南：Plex 与 Jellyfin 命名规范" : "Guide: Plex & Jellyfin Naming Conventions"}
          </Link>
          <span>•</span>
          <Link href="/guides/unraid-docker-media-renamer" className="hover:text-primary-300 transition-colors underline underline-offset-4">
            {currentLocale === "fr" ? "Guide : Automatiser sur Unraid & Docker" : currentLocale === "es" ? "Guía: Automatizar en Unraid y Docker" : currentLocale === "zh" ? "指南：Unraid 与 Docker 自动化整理" : "Guide: Unraid & Docker Automation"}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ComparisonFilebot;
