import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ShieldCheck, Lock, RotateCcw, FileCheck2, Server, Download } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/routing";
import {
  getSeoMetadata,
  getSocialMetadata,
  formatMetaTitle,
  getLastmodDate,
  getSimpleBreadcrumbJsonLd,
} from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

const PATHNAME = "/security";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATHNAME);

  return {
    title: formatMetaTitle(t("security.title")),
    description: t("security.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("security.title"),
      description: t("security.description"),
      url: seo.url,
      type: "website",
      modifiedTime: getLastmodDate(PATHNAME),
    }),
  };
}

export default async function SecurityPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "securityPage" });
  const seo = getSeoMetadata(locale, PATHNAME);

  const guarantees = (t.raw("guarantees") as Array<{ title: string; body: string }>) || [];
  const networkRows = (t.raw("network.rows") as Array<{ target: string; sent: string; neverSent: string }>) || [];
  const faq = (t.raw("faq") as Array<{ question: string; answer: string }>) || [];

  const breadcrumbJsonLd = getSimpleBreadcrumbJsonLd({
    locale,
    name: t("title"),
    currentUrl: seo.url,
  });

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    inLanguage: locale,
    name: t("title"),
    description: t("subtitle"),
    url: seo.url,
    publisher: {
      "@type": "Organization",
      "@id": "https://cinerename.app/#organization",
      name: "CineRename",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const icons = [Lock, RotateCcw, FileCheck2, Server];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <script
        id="security-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        id="security-webpage-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageJsonLd) }}
      />
      {faq.length > 0 && (
        <script
          id="security-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <Header />
      <main className="flex-grow pt-16">
        {/* Hero */}
        <section className="pt-20 pb-14 px-4 sm:px-6 lg:px-8 border-b border-border/40 bg-gradient-to-b from-surface/60 via-background to-background">
          <div className="max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-5">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{t("eyebrow")}</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15] mb-5">
              {t("title")}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {t("subtitle")}
            </p>
          </div>
        </section>

        <section className="py-14 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Core Guarantees */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {guarantees.map((g, idx) => {
                const Icon = icons[idx % icons.length];
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-surface/50 border border-border p-6"
                  >
                    <Icon className="w-5 h-5 text-emerald-400 mb-3" />
                    <h2 className="text-lg font-bold text-foreground mb-2">
                      {g.title}
                    </h2>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {g.body}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Network transparency table */}
            <div className="rounded-2xl bg-surface/40 border border-border p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {t("network.title")}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {t("network.subtitle")}
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="py-3 px-3 font-semibold">{t("network.headers.target")}</th>
                      <th className="py-3 px-3 font-semibold">{t("network.headers.sent")}</th>
                      <th className="py-3 px-3 font-semibold">{t("network.headers.neverSent")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50 text-gray-300">
                    {networkRows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-3 px-3 font-semibold text-foreground">{row.target}</td>
                        <td className="py-3 px-3 text-emerald-300">{row.sent}</td>
                        <td className="py-3 px-3 text-muted-foreground">{row.neverSent}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Disclosure & Verification */}
            <div className="rounded-2xl bg-surface/40 border border-border p-6 sm:p-8 space-y-3">
              <h2 className="text-2xl font-bold text-foreground">
                {t("verification.title")}
              </h2>
              <p className="text-sm text-gray-300 leading-relaxed">
                {t("verification.body")}
              </p>
              <p className="text-xs text-muted-foreground">
                Security contact:{" "}
                <a
                  href="/.well-known/security.txt"
                  className="text-primary-400 hover:underline font-mono"
                >
                  /.well-known/security.txt
                </a>{" "}
                ·{" "}
                <a
                  href="mailto:cinerename@gmail.com"
                  className="text-primary-400 hover:underline"
                >
                  cinerename@gmail.com
                </a>
              </p>
            </div>

            {/* FAQ */}
            <div className="rounded-2xl bg-surface/40 border border-border p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-5">
                {t("faqTitle")}
              </h2>
              <div className="space-y-4">
                {faq.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-background/60 border border-border/70 p-4"
                  >
                    <h3 className="text-sm sm:text-base font-semibold text-foreground mb-1.5">
                      {item.question}
                    </h3>
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500/15 via-surface to-primary-500/10 border border-emerald-500/30 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <h2 className="text-xl font-bold text-foreground mb-1">
                  {t("cta.title")}
                </h2>
                <p className="text-sm text-gray-300">{t("cta.subtitle")}</p>
              </div>
              <Link
                href="/download"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-amber-500 text-white font-semibold text-sm hover:from-primary-600 hover:to-amber-600 transition-all flex-shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>{t("cta.download")}</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
