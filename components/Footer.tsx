"use client";
import React from "react";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname, Link } from "@/i18n/routing";
import { Globe } from "lucide-react";
import { trackEvent } from "@/lib/tracking";

const Footer = () => {
  const t = useTranslations();
  const router = useRouter();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const docsBase = ['fr', 'es', 'zh'].includes(currentLocale) ? `/docs/${currentLocale}/` : '/docs/';

  const handleLanguageChange = (newLocale: string) => {
    trackEvent("changement_langue", { from_locale: currentLocale, to_locale: newLocale });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    router.replace(pathname as any, { locale: newLocale });
  };

  return (
    <footer className="bg-surface border-t border-border py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-gradient-to-br from-primary-500 to-amber-500 p-1.5 rounded-lg shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clapperboard w-6 h-6 text-white" aria-hidden="true"><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"></path><path d="m6.2 5.3 3.1 3.9"></path><path d="m12.4 3.4 3.1 4"></path><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"></path></svg>
              </div>
              <span className="text-foreground font-bold text-xl tracking-tight">CineRename</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-sm mb-6">
              {t("footer.copyright")}
            </p>
            <div className="text-xs text-muted-foreground/60 max-w-sm mb-6">
              <p>{t("footer.legalAttribution")}</p>
            </div>
            <div className="flex items-center gap-4">
              <a href="https://x.com/CineRename" onClick={() => trackEvent("clic_social", { platform: "x" })} className="text-muted-foreground hover:text-primary-400 text-sm font-medium transition-colors" target="_blank" rel="noopener noreferrer">
                X (Twitter)
              </a>
              <a href="https://discord.gg/2cjMVyF6ux" onClick={() => trackEvent("clic_social", { platform: "discord" })} className="text-muted-foreground hover:text-primary-400 text-sm font-medium transition-colors" target="_blank" rel="noopener noreferrer">
                Discord
              </a>
              <a href="https://github.com/CineRename" onClick={() => trackEvent("clic_social", { platform: "github" })} className="text-muted-foreground hover:text-primary-400 text-sm font-medium transition-colors" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://youtu.be/x8KdVDrqXZ4" onClick={() => trackEvent("clic_social", { platform: "youtube" })} className="text-muted-foreground hover:text-primary-400 text-sm font-medium transition-colors" target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
            </div>
            <div className="mt-6">
              <a
                href="https://tools.cafe/p/cinerename"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block transition-opacity hover:opacity-85"
                title="Listed on tools.cafe"
              >
                <Image
                  src="/assets/img/tools-cafe-dark.svg"
                  alt="Listed on tools.cafe"
                  width={160}
                  height={48}
                  className="h-8 w-auto"
                />
              </a>
            </div>
          </div>

          <div>
            <p className="font-semibold text-foreground mb-4">
              {t("footer.legalSection")}
            </p>
            <ul className="space-y-2">
              <li className="mb-3">
                <Link href="/about" onClick={() => trackEvent("clic_lien_footer", { link: "about" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {currentLocale === 'fr' ? 'À propos' : currentLocale === 'es' ? 'Acerca de' : currentLocale === 'de' ? 'Über uns' : currentLocale === 'pt' ? 'Sobre' : currentLocale === 'it' ? 'Chi siamo' : currentLocale === 'ja' ? '概要' : currentLocale === 'zh' ? '关于我们' : 'About'}
                </Link>
              </li>
              <li className="mb-3">
                <Link href="/security" onClick={() => trackEvent("clic_lien_footer", { link: "security" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {currentLocale === 'fr' ? 'Sécurité & Confidentialité' : currentLocale === 'es' ? 'Seguridad y Privacidad' : currentLocale === 'de' ? 'Sicherheit & Datenschutz' : currentLocale === 'pt' ? 'Segurança e Privacidade' : currentLocale === 'it' ? 'Sicurezza e Privacy' : currentLocale === 'ja' ? 'セキュリティとプライバシー' : currentLocale === 'zh' ? '安全与隐私' : 'Security & Privacy'}
                </Link>
              </li>
              <li className="mb-3">
                <Link href="/privacy" onClick={() => trackEvent("clic_lien_footer", { link: "privacy" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("footer.links.privacy")}
                </Link>
              </li>
              <li className="mb-3">
                <Link href="/terms" onClick={() => trackEvent("clic_lien_footer", { link: "terms" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("footer.links.terms")}
                </Link>
              </li>
              <li className="mb-3">
                <Link href="/refund" onClick={() => trackEvent("clic_lien_footer", { link: "refund" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("footer.links.refund")}
                </Link>
              </li>
              <li className="mb-3">
                <Link href="/legal" onClick={() => trackEvent("clic_lien_footer", { link: "legal" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("footer.links.legal")}
                </Link>
              </li>
              <li className="mb-3">
                <a href="mailto:cinerename@gmail.com" onClick={() => trackEvent("clic_contact", { location: "footer" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("footer.links.contact")}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-foreground mb-4">
              {t("footer.resources.title")}
            </p>
            <ul className="space-y-2">
              <li className="mb-3">
                <Link href="/download" onClick={() => trackEvent("clic_bouton_action", { location: "footer", type: "download" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("footer.resources.download")}
                </Link>
                <div className="mt-1.5 flex flex-wrap gap-x-2.5 gap-y-1 text-xs text-gray-500">
                  <Link href="/download/macos" className="hover:text-primary-400 transition-colors">macOS</Link>
                  <span>·</span>
                  <Link href="/download/windows" className="hover:text-primary-400 transition-colors">Windows</Link>
                  <span>·</span>
                  <Link href="/download/linux" className="hover:text-primary-400 transition-colors">Linux</Link>
                  <span>·</span>
                  <Link href="/download/docker" className="hover:text-primary-400 transition-colors">Docker</Link>
                </div>
              </li>
              <li className="mb-3">
                <Link href="/tools/plex-naming-generator" onClick={() => trackEvent("clic_lien_footer", { link: "naming-tool" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("nav.namingTool")}
                </Link>
              </li>
              <li className="mb-3">
                <Link href="/how-to-rename" onClick={() => trackEvent("clic_lien_footer", { link: "how-to-rename" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("nav.howItWorks")}
                </Link>
                <div className="mt-1.5 flex flex-wrap gap-x-2.5 gap-y-1 text-xs text-gray-500">
                  <Link href="/plex-renamer" className="hover:text-primary-400 transition-colors">Plex</Link>
                  <span>·</span>
                  <Link href="/jellyfin-renamer" className="hover:text-primary-400 transition-colors">Jellyfin</Link>
                </div>
              </li>
              <li className="mb-3">
                <Link href="/guides" onClick={() => trackEvent("clic_lien_footer", { link: "guides" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("nav.guides") || "Guides"}
                </Link>
              </li>
              <li className="mb-3">
                <Link href="/alternatives" onClick={() => trackEvent("clic_lien_footer", { link: "alternatives" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("nav.alternatives")}
                </Link>
              </li>
              <li className="mb-3">
                <a href={docsBase} onClick={() => trackEvent("clic_lien_footer", { link: "docs" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("nav.docs")}
                </a>
              </li>
              <li className="mb-3">
                <a href={`${docsBase}changelog`} onClick={() => trackEvent("clic_lien_footer", { link: "changelog" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  Changelog
                </a>
              </li>
              <li className="mb-3">
                <Link href="/pricing" onClick={() => trackEvent("clic_lien_footer", { link: "pricing" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("footer.resources.pricing")}
                </Link>
              </li>
              <li className="mb-3">
                <Link href="/faq" onClick={() => trackEvent("clic_lien_footer", { link: "faq" })} className="text-muted-foreground hover:text-primary-400 text-sm transition-colors">
                  {t("footer.resources.faq")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Comparisons & Alternatives Section */}
        <div className="border-t border-border pt-8 mt-8 mb-8">
          <p className="font-semibold text-foreground text-sm mb-4">
            {t("footer.comparisons.title")}
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {[
              { href: "/vs-filebot", label: "vs FileBot", id: "vs-filebot" },
              { href: "/vs-tinymediamanager", label: "vs tinyMediaManager", id: "vs-tinymediamanager" },
              { href: "/vs-sonarr", label: "vs Sonarr", id: "vs-sonarr" },
              { href: "/vs-radarr", label: "vs Radarr", id: "vs-radarr" },
              { href: "/vs-rename-my-tv-series", label: "vs Rename My TV Series", id: "vs-rename-my-tv-series" },
              { href: "/vs-tv-rename", label: "vs TV Rename", id: "vs-tv-rename" },
              { href: "/vs-advanced-renamer", label: "vs Advanced Renamer", id: "vs-advanced-renamer" },
              { href: "/vs-bulk-rename-utility", label: "vs Bulk Rename Utility", id: "vs-bulk-rename-utility" },
              { href: "/vs-mediaelch", label: "vs MediaElch", id: "vs-mediaelch" },
              { href: "/vs-shoko-anime", label: "vs Shoko Anime", id: "vs-shoko-anime" },
              { href: "/vs-movie-renamer", label: "vs Movie Renamer", id: "vs-movie-renamer" },
              { href: "/vs-therenamer", label: "vs theRenamer", id: "vs-therenamer" },
              { href: "/vs-mnamer", label: "vs mnamer", id: "vs-mnamer" },
              { href: "/vs-renameflow", label: "vs RenameFlow", id: "vs-renameflow" },
              { href: "/vs-grand-media-station", label: "vs Grand Media Station", id: "vs-grand-media-station" },
              { href: "/vs-zush", label: "vs Zush", id: "vs-zush" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => trackEvent("clic_lien_footer", { link: item.id })}
                  className="text-muted-foreground hover:text-primary-400 text-xs transition-colors block py-1"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Guides & Best Practices Section */}
        <div className="border-t border-border pt-8 mt-8 mb-8">
          <p className="font-semibold text-foreground text-sm mb-4">
            {currentLocale === 'fr' ? 'Guides & Bonnes Pratiques' : currentLocale === 'es' ? 'Guías y Buenas Prácticas' : currentLocale === 'zh' ? '指南与最佳实践' : 'Guides & Best Practices'}
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {[
              {
                href: "/guides/plex-jellyfin-naming-conventions",
                label:
                  currentLocale === 'fr'
                    ? "Conventions de Nommage Plex & Jellyfin"
                    : currentLocale === 'es'
                    ? "Convenciones de Nombres en Plex y Jellyfin"
                    : currentLocale === 'zh'
                    ? "Plex 与 Jellyfin 命名规范指南"
                    : "Plex & Jellyfin Naming Conventions",
                id: "guide-plex",
              },
              {
                href: "/guides/fix-wrong-plex-jellyfin-matches",
                label:
                  currentLocale === 'fr'
                    ? "Corriger les Erreurs de Détection Plex & Jellyfin"
                    : currentLocale === 'es'
                    ? "Corregir Errores de Detección en Plex y Jellyfin"
                    : currentLocale === 'zh'
                    ? "修复 Plex 与 Jellyfin 刮削错配指南"
                    : "Fix Wrong Plex & Jellyfin Matches",
                id: "guide-fix-matches",
              },
              {
                href: "/guides/subtitle-naming-guide-plex-jellyfin",
                label:
                  currentLocale === 'fr'
                    ? "Guide de Nommage des Sous-titres (.forced, .sdh)"
                    : currentLocale === 'es'
                    ? "Guía de Nombres de Subtítulos (.forced, .sdh)"
                    : currentLocale === 'zh'
                    ? "外挂字幕命名规范指南 (.forced / .sdh)"
                    : "Subtitle File Naming Guide (.forced, .sdh)",
                id: "guide-subtitles",
              },
              {
                href: "/guides/kodi-emby-infuse-naming-guide",
                label:
                  currentLocale === 'fr'
                    ? "Guide Kodi, Emby & Infuse (Apple TV)"
                    : currentLocale === 'es'
                    ? "Guía Kodi, Emby e Infuse (Apple TV)"
                    : currentLocale === 'zh'
                    ? "Kodi、Emby 与 Infuse (Apple TV) 命名指南"
                    : "Kodi, Emby & Infuse (Apple TV) Naming Guide",
                id: "guide-kodi-emby-infuse",
              },
              {
                href: "/guides/find-remove-duplicate-movies-plex-jellyfin",
                label:
                  currentLocale === 'fr'
                    ? "Nettoyer les Doublons Vidéo (1080p vs 4K)"
                    : currentLocale === 'es'
                    ? "Limpiar Películas Duplicadas (1080p vs 4K)"
                    : currentLocale === 'zh'
                    ? "安全清理 1080p 与 4K 重复电影指南"
                    : "Find & Clean Duplicate Movies (1080p vs 4K)",
                id: "guide-duplicates",
              },
              {
                href: "/guides/batch-rename-movies-tv-shows-mac-windows-linux",
                label:
                  currentLocale === 'fr'
                    ? "Renommer en Lot sur Mac, Windows & Linux"
                    : currentLocale === 'es'
                    ? "Renombrar por Lotes en Mac, Windows y Linux"
                    : currentLocale === 'zh'
                    ? "Mac、Windows 与 Linux 批量重命名指南"
                    : "Batch Rename on Mac, Windows & Linux",
                id: "guide-cross-platform",
              },
              {
                href: "/guides/synology-qnap-nas-media-organization",
                label:
                  currentLocale === 'fr'
                    ? "Organisation Médiathèque sur NAS Synology & QNAP"
                    : currentLocale === 'es'
                    ? "Organización Multimedia en NAS Synology y QNAP"
                    : currentLocale === 'zh'
                    ? "Synology 与 QNAP NAS 媒体库整理指南"
                    : "Synology & QNAP NAS Media Organization",
                id: "guide-nas",
              },
              {
                href: "/guides/unraid-docker-media-renamer",
                label:
                  currentLocale === 'fr'
                    ? "Renommage Automatisé sur Unraid & Docker"
                    : currentLocale === 'es'
                    ? "Renombrado Automático en Unraid y Docker"
                    : currentLocale === 'zh'
                    ? "Unraid 与 Docker 自动重命名指南"
                    : "Unraid & Docker Automated Media Renaming",
                id: "guide-unraid",
              },
              {
                href: "/guides/anime-naming-absolute-vs-season",
                label:
                  currentLocale === 'fr'
                    ? "Nommage Anime : Ordre Absolu vs Saisons"
                    : currentLocale === 'es'
                    ? "Nombrado de Anime: Orden Absoluto vs Temporadas"
                    : currentLocale === 'zh'
                    ? "动漫命名指南：绝对集数与季度顺序"
                    : "Anime Naming: Absolute vs Season Order",
                id: "guide-anime",
              },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={item.href as any}
                  onClick={() => trackEvent("clic_lien_footer", { link: item.id })}
                  className="text-muted-foreground hover:text-primary-400 text-xs transition-colors block py-1"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-border pt-8 mt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-gray-400" />
                <label htmlFor="language-select" className="sr-only">
                  {t("footer.language.label")}
                </label>
                <select
                  id="language-select"
                  value={currentLocale}
                  onChange={(e) => {
                    trackEvent("changement_langue", { language: e.target.value });
                    handleLanguageChange(e.target.value);
                  }}
                  className="bg-surface text-gray-300 text-sm border border-border rounded px-2 py-1 focus:outline-none focus:border-primary-500"
                  aria-label={t("footer.language.label")}
                >
                  <option value="en">English</option>
                  <option value="fr">Français</option>
                  <option value="es">Español</option>
                  <option value="de">Deutsch</option>
                  <option value="pt">Português</option>
                  <option value="it">Italiano</option>
                  <option value="ja">日本語</option>
                  <option value="zh">中文</option>
                </select>
              </div>

              {/* Crawlable HTML links for search engine bots & accessibility */}
              <nav aria-label={t("footer.language.label")} className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="hidden sm:inline text-border">|</span>
                {/* English has no URL prefix: link straight to the canonical URL instead of a /en/... 308 redirect. */}
                <a
                  href={pathname}
                  hrefLang="en"
                  className={`hover:text-primary-300 transition-colors ${currentLocale === "en" ? "text-primary-400 font-semibold" : ""}`}
                >
                  EN
                </a>
                {([
                  { code: "fr", label: "FR" },
                  { code: "es", label: "ES" },
                  { code: "de", label: "DE" },
                  { code: "pt", label: "PT" },
                  { code: "it", label: "IT" },
                  { code: "ja", label: "日本語" },
                  { code: "zh", label: "中文" },
                ] as const).map((lang) => (
                  <React.Fragment key={lang.code}>
                    <span>·</span>
                    <Link
                      // eslint-disable-next-line @typescript-eslint/no-explicit-any
                      href={pathname as any}
                      locale={lang.code}
                      className={`hover:text-primary-300 transition-colors ${currentLocale === lang.code ? "text-primary-400 font-semibold" : ""}`}
                    >
                      {lang.label}
                    </Link>
                  </React.Fragment>
                ))}
              </nav>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <p className="text-muted-foreground text-sm mb-4">
                {t("footer.cta.ready")}
              </p>
              <Link 
                href="/download"
                onClick={() => trackEvent("clic_bouton_action", { location: "footer_cta", type: "download" })}
                className="inline-flex items-center justify-center w-full px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-primary-foreground font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 shadow-md hover:shadow-lg transition-all group"
              >
                {t("footer.cta.button")}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
