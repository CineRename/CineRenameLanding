import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/routing";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FolderTree,
  Server,
  Sparkles,
} from "lucide-react";

export type MediaServerContent = {
  breadcrumbLabel: string;
  badge: string;
  h1: string;
  subtitle: string;
  directAnswerTitle: string;
  directAnswerBody: string;
  primaryCta: string;
  secondaryCta: string;
  examplesTitle: string;
  examplesSubtitle: string;
  colType: string;
  colBefore: string;
  colAfter: string;
  examples: Array<{ type: string; before: string; after: string }>;
  benefitsTitle: string;
  benefits: Array<{ title: string; body: string }>;
  stepsTitle: string;
  steps: Array<{ title: string; body: string }>;
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  relatedTitle: string;
  relatedLinks: Array<{ href: string; label: string }>;
  ctaTitle: string;
  ctaBody: string;
  ctaButton: string;
};

export default function MediaServerLandingPage({
  locale,
  content,
  schemas,
}: {
  locale: string;
  content: MediaServerContent;
  schemas: Array<{ id: string; data: Record<string, unknown> }>;
}) {
  const homeLabel =
    locale === "fr"
      ? "Accueil"
      : locale === "es"
      ? "Inicio"
      : locale === "zh"
      ? "首页"
      : locale === "de"
      ? "Startseite"
      : locale === "pt"
      ? "Início"
      : locale === "it"
      ? "Home"
      : locale === "ja"
      ? "ホーム"
      : "Home";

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
              <li className="text-primary-400 font-medium" aria-current="page">
                {content.breadcrumbLabel}
              </li>
            </ol>
          </nav>

          {/* Hero */}
          <header className="mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/30 text-primary-300 text-xs font-semibold mb-4">
              <Server className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{content.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-foreground tracking-tight leading-tight mb-5">
              {content.h1}
            </h1>
            <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mb-7">
              {content.subtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/download"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-primary-500 to-primary-600 text-primary-foreground font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 shadow-lg transition-all"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{content.primaryCta}</span>
              </Link>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-surface border border-border text-foreground font-semibold rounded-xl hover:border-primary-500/60 transition-all"
              >
                <span>{content.secondaryCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </header>

          {/* Direct Answer / TL;DR Box for Users & AI Overviews */}
          <section className="mb-14 rounded-2xl border border-primary-500/30 bg-primary-500/5 p-6">
            <h2 className="text-base font-bold text-primary-300 mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>{content.directAnswerTitle}</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
              {content.directAnswerBody}
            </p>
          </section>

          {/* Before / After Naming Table */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center gap-2">
              <FolderTree className="w-5 h-5 text-primary-400" aria-hidden="true" />
              <span>{content.examplesTitle}</span>
            </h2>
            <p className="text-sm text-gray-400 mb-6">{content.examplesSubtitle}</p>

            <div className="overflow-x-auto rounded-2xl border border-border bg-surface-elevated">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border bg-surface text-gray-300">
                    <th className="py-3.5 px-4 font-semibold">{content.colType}</th>
                    <th className="py-3.5 px-4 font-semibold">{content.colBefore}</th>
                    <th className="py-3.5 px-4 font-semibold text-primary-300">{content.colAfter}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {content.examples.map((row) => (
                    <tr key={row.type} className="hover:bg-surface/40">
                      <td className="py-3.5 px-4 font-medium text-foreground whitespace-nowrap">
                        {row.type}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-gray-400 break-all">
                        {row.before}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs text-emerald-300 break-all">
                        {row.after}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Benefits */}
          <section className="mb-14">
            <h2 className="text-2xl font-bold text-foreground mb-6">
              {content.benefitsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {content.benefits.map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl border border-border bg-surface-elevated p-6"
                >
                  <h3 className="text-lg font-semibold text-foreground mb-2 flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-secondary-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{b.title}</span>
                  </h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{b.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3-Step Setup */}
          <section className="mb-14 rounded-2xl border border-border bg-surface p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">{content.stepsTitle}</h2>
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
            <h2 className="text-2xl font-bold text-foreground mb-6">{content.faqTitle}</h2>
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

          {/* Related Links */}
          <section className="mb-14 rounded-2xl border border-border bg-surface p-6">
            <h2 className="text-lg font-bold text-foreground mb-4">{content.relatedTitle}</h2>
            <div className="flex flex-wrap gap-3">
              {content.relatedLinks.map((item) => (
                <Link
                  key={item.href}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={item.href as any}
                  className="px-4 py-2 rounded-lg border border-border bg-surface-elevated text-sm font-medium text-gray-200 hover:border-primary-500/60 hover:text-primary-300 transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </section>

          {/* CTA */}
          <section className="rounded-2xl border border-primary-500/30 bg-gradient-to-br from-primary-500/10 to-amber-500/5 p-8 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-3">{content.ctaTitle}</h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">{content.ctaBody}</p>
            <Link
              href="/download"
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
