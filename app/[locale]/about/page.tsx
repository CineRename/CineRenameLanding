import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Cpu, ShieldCheck, Globe, Download, ExternalLink, Layers } from "lucide-react";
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
import { PRODUCT_VERSION } from "@/lib/product";

type Props = {
  params: Promise<{ locale: string }>;
};

const PATHNAME = "/about";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATHNAME);

  return {
    title: formatMetaTitle(t("about.title")),
    description: t("about.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("about.title"),
      description: t("about.description"),
      url: seo.url,
      type: "website",
      modifiedTime: getLastmodDate(PATHNAME),
    }),
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "aboutPage" });
  const seo = getSeoMetadata(locale, PATHNAME);

  const pillars = (t.raw("pillars") as Array<{ title: string; body: string }>) || [];
  const techItems = (t.raw("architecture.items") as Array<{ label: string; value: string }>) || [];

  const breadcrumbJsonLd = getSimpleBreadcrumbJsonLd({
    locale,
    name: t("title"),
    currentUrl: seo.url,
  });

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    inLanguage: locale,
    name: t("title"),
    description: t("subtitle"),
    url: seo.url,
    mainEntity: {
      "@type": "Organization",
      "@id": "https://cinerename.app/#organization",
      name: "CineRename",
      url: "https://cinerename.app",
      founder: {
        "@type": "Person",
        name: "Simon Deroche",
        jobTitle: "Founder & Lead Developer",
        url: "https://github.com/Epikaigle",
      },
    },
  };

  const icons = [Cpu, ShieldCheck, Layers, Globe];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <script
        id="about-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        id="about-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <Header />
      <main className="flex-grow pt-16">
        {/* Hero */}
        <section className="pt-20 pb-14 px-4 sm:px-6 lg:px-8 border-b border-border/40 bg-gradient-to-b from-surface/60 via-background to-background">
          <div className="max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-xs font-semibold uppercase tracking-wider mb-5">
              {t("eyebrow")}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.15] mb-5">
              {t("title")}
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
              {t("subtitle")}
            </p>
          </div>
        </section>

        {/* Story & Founder */}
        <section className="py-14 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            <div className="rounded-2xl bg-surface/50 border border-border p-6 sm:p-8 space-y-4">
              <h2 className="text-2xl font-bold text-foreground">
                {t("story.title")}
              </h2>
              <p className="text-gray-300 leading-relaxed">{t("story.p1")}</p>
              <p className="text-gray-300 leading-relaxed">{t("story.p2")}</p>
              <div className="pt-4 mt-4 border-t border-border/50 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-500/20 border border-primary-500/30 flex items-center justify-center text-primary-300 font-bold">
                    SD
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Simon Deroche</p>
                    <p className="text-xs text-muted-foreground">{t("story.founderRole")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs">
                  <a
                    href="https://github.com/Epikaigle"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-background border border-border text-gray-300 hover:border-primary-500/50 hover:text-primary-300 transition-colors"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href="https://github.com/CineRename/CineRename-Releases"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-background border border-border text-gray-300 hover:border-primary-500/50 hover:text-primary-300 transition-colors"
                  >
                    <span>Releases (v{PRODUCT_VERSION})</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>

            {/* Pillars */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-6">
                {t("pillarsTitle")}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {pillars.map((pillar, idx) => {
                  const Icon = icons[idx % icons.length];
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl bg-surface/40 border border-border p-6"
                    >
                      <Icon className="w-5 h-5 text-primary-400 mb-3" />
                      <h3 className="text-lg font-bold text-foreground mb-2">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-gray-300 leading-relaxed">
                        {pillar.body}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Architecture facts */}
            <div className="rounded-2xl bg-surface/40 border border-border p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {t("architecture.title")}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                {t("architecture.subtitle")}
              </p>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {techItems.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-background/70 border border-border/70 p-4"
                  >
                    <dt className="text-xs font-semibold uppercase tracking-wider text-primary-400 mb-1">
                      {item.label}
                    </dt>
                    <dd className="text-sm text-gray-200">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* CTA */}
            <div className="rounded-2xl bg-gradient-to-br from-primary-500/15 via-surface to-amber-500/10 border border-primary-500/30 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <h2 className="text-xl font-bold text-foreground mb-1">
                  {t("cta.title")}
                </h2>
                <p className="text-sm text-gray-300">{t("cta.subtitle")}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/download"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-amber-500 text-white font-semibold text-sm hover:from-primary-600 hover:to-amber-600 transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>{t("cta.download")}</span>
                </Link>
                <Link
                  href="/security"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-background/70 border border-border text-gray-200 hover:border-primary-500/50 text-sm font-medium transition-colors"
                >
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>{t("cta.security")}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
