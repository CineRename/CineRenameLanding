import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/routing";
import latestRelease from "@/public/releases/latest.json";
import {
  CheckCircle2,
  Download,
  Terminal,
  ShieldCheck,
  ArrowRight,
  Cpu,
} from "lucide-react";

export type PlatformSlug = "macos" | "windows" | "linux" | "docker";

export type PlatformDownloadOption = {
  label: string;
  subtitle: string;
  downloadKey?: string;
  href?: string;
  primary?: boolean;
};

export type PlatformContent = {
  breadcrumbLabel: string;
  badge: string;
  h1: string;
  subtitle: string;
  downloadsTitle: string;
  quickInstallTitle: string;
  quickInstallNote: string;
  commands: Array<{ label: string; code: string }>;
  highlightsTitle: string;
  highlights: Array<{ title: string; body: string }>;
  stepsTitle: string;
  steps: Array<{ title: string; body: string }>;
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  otherPlatformsTitle: string;
  relatedGuideHref: string;
  relatedGuideLabel: string;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
};

type DownloadMap = Record<string, { url?: string; filename?: string; size?: number }>;

const PLATFORM_LINKS: Array<{ slug: PlatformSlug; label: string }> = [
  { slug: "macos", label: "macOS" },
  { slug: "windows", label: "Windows" },
  { slug: "linux", label: "Linux" },
  { slug: "docker", label: "Docker & NAS" },
];

export default function PlatformDownloadPage({
  locale,
  slug,
  content,
  options,
  schemas,
}: {
  locale: string;
  slug: PlatformSlug;
  content: PlatformContent;
  options: PlatformDownloadOption[];
  schemas: Array<{ id: string; data: Record<string, unknown> }>;
}) {
  const downloads = (latestRelease.downloads ?? {}) as DownloadMap;
  const version = latestRelease.version ?? "0.5.16";
  const homeLabel =
    locale === "fr" ? "Accueil" : locale === "es" ? "Inicio" : locale === "zh" ? "首页" : "Home";
  const downloadLabel =
    locale === "fr" ? "Télécharger" : locale === "es" ? "Descargar" : locale === "zh" ? "下载" : "Download";
  const allDownloadsLabel =
    locale === "fr"
      ? "Voir tous les téléchargements"
      : locale === "es"
        ? "Ver todas las descargas"
        : locale === "zh"
          ? "查看全部下载"
          : "All downloads & changelog";

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {schemas.map((s) => (
        <script
          key={s.id}
          id={s.id}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s.data) }}
        />
      ))}
      <Header />
      <main className="flex-grow pt-28 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-primary-300 transition-colors">
                  {homeLabel}
                </Link>
              </li>
              <li aria-hidden="true" className="text-gray-600">/</li>
              <li>
                <Link href="/download" className="hover:text-primary-300 transition-colors">
                  {downloadLabel}
                </Link>
              </li>
              <li aria-hidden="true" className="text-gray-600">/</li>
              <li className="text-primary-400 font-medium" aria-current="page">
                {content.breadcrumbLabel}
              </li>
            </ol>
          </nav>

          {/* Hero */}
          <header className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-300 text-xs font-semibold mb-4">
              <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{content.badge} · v{version}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-foreground tracking-tight leading-tight mb-5">
              {content.h1}
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed max-w-3xl">
              {content.subtitle}
            </p>
          </header>

          {/* Direct Downloads */}
          <section className="mb-14 rounded-2xl border border-border bg-surface-elevated p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
              <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
                <Download className="w-5 h-5 text-primary-400" aria-hidden="true" />
                {content.downloadsTitle}
              </h2>
              <span className="text-xs font-mono text-gray-400">
                CineRename v{version}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {options.map((opt) => {
                const resolvedUrl = opt.downloadKey ? downloads[opt.downloadKey]?.url : opt.href;
                const href = resolvedUrl || latestRelease.releaseUrl;
                const isExternal = href.startsWith("http");
                return (
                  <a
                    key={opt.label}
                    href={href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className={`flex items-center justify-between gap-4 rounded-xl p-4 transition-all ${
                      opt.primary
                        ? "bg-gradient-to-r from-primary-500 to-primary-600 text-primary-foreground shadow-lg hover:from-primary-600 hover:to-primary-700"
                        : "bg-surface border border-border text-foreground hover:border-primary-500/60"
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-base">{opt.label}</div>
                      <div className={`text-xs mt-0.5 ${opt.primary ? "text-primary-foreground/85" : "text-gray-400"}`}>
                        {opt.subtitle}
                      </div>
                    </div>
                    <Download className="w-5 h-5 shrink-0" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-border/60 flex flex-wrap items-center justify-between gap-4 text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-secondary-400" aria-hidden="true" />
                <Link href="/security" className="hover:text-primary-300 underline underline-offset-4">
                  SHA-256 &amp; Minisign · 100% local
                </Link>
              </div>
              <Link href="/download" className="text-primary-400 hover:text-primary-300 inline-flex items-center gap-1 font-medium">
                {allDownloadsLabel}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </section>

          {/* CLI / Quick Install */}
          <section className="mb-14 rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-3 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-primary-400" aria-hidden="true" />
              {content.quickInstallTitle}
            </h2>
            <p className="text-sm text-gray-300 mb-6 leading-relaxed">
              {content.quickInstallNote}
            </p>
            <div className="space-y-4">
              {content.commands.map((cmd) => (
                <div key={cmd.label}>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
                    {cmd.label}
                  </p>
                  <pre className="rounded-xl bg-black/50 border border-border/70 p-4 overflow-x-auto text-xs sm:text-sm font-mono text-primary-300">
                    <code>{cmd.code}</code>
                  </pre>
                </div>
              ))}
            </div>
          </section>

          {/* Platform Highlights */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {content.highlightsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {content.highlights.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-surface-elevated p-6"
                >
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-secondary-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Setup Steps */}
          <section className="mb-14 rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {content.stepsTitle}
            </h2>
            <ol className="space-y-5">
              {content.steps.map((step, idx) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-500/15 border border-primary-500/40 text-sm font-bold text-primary-300">
                    {idx + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-foreground mb-1">{step.title}</h3>
                    <p className="text-sm text-gray-300 leading-relaxed">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQ */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {content.faqTitle}
            </h2>
            <div className="space-y-4">
              {content.faq.map((item) => (
                <div
                  key={item.q}
                  className="rounded-2xl border border-border bg-surface-elevated p-6"
                >
                  <h3 className="text-base font-semibold text-foreground mb-2">{item.q}</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Cross-links to other OS pages & related guide */}
          <section className="mb-14 rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">
              {content.otherPlatformsTitle}
            </h2>
            <div className="flex flex-wrap gap-3">
              {PLATFORM_LINKS.filter((p) => p.slug !== slug).map((p) => (
                <Link
                  key={p.slug}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={`/download/${p.slug}` as any}
                  className="px-4 py-2 rounded-lg border border-border bg-surface-elevated text-sm font-medium text-gray-200 hover:border-primary-500/60 hover:text-primary-300 transition-colors"
                >
                  CineRename · {p.label}
                </Link>
              ))}
              <Link
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                href={content.relatedGuideHref as any}
                className="px-4 py-2 rounded-lg border border-primary-500/30 bg-primary-500/10 text-sm font-medium text-primary-300 hover:bg-primary-500/20 transition-colors"
              >
                {content.relatedGuideLabel}
              </Link>
            </div>
          </section>

          {/* Final CTA */}
          <section className="rounded-2xl border border-primary-500/30 bg-gradient-to-br from-primary-500/10 to-amber-500/5 p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-3">{content.ctaTitle}</h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">{content.ctaBody}</p>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-primary-foreground font-semibold rounded-xl transition-colors"
            >
              <span>{content.ctaButton}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
