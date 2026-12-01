import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NamingGeneratorTool, { NamingToolCopy } from "@/components/NamingGeneratorTool";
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

const PATHNAME = "/tools/plex-naming-generator";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATHNAME);

  return {
    title: formatMetaTitle(t("namingTool.title")),
    description: t("namingTool.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("namingTool.title"),
      description: t("namingTool.description"),
      url: seo.url,
      type: "website",
      modifiedTime: getLastmodDate(PATHNAME),
    }),
  };
}

export default async function PlexNamingGeneratorPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "namingTool" });
  const seo = getSeoMetadata(locale, PATHNAME);

  const copy: NamingToolCopy = {
    eyebrow: t("eyebrow"),
    title: t("title"),
    subtitle: t("subtitle"),
    homeLabel: t("homeLabel"),
    toolsLabel: t("toolsLabel"),
    privacyNote: t("privacyNote"),
    serverLabel: t("serverLabel"),
    presetsLabel: t("presetsLabel"),
    presets: t.raw("presets") as NamingToolCopy["presets"],
    inputLabel: t("inputLabel"),
    inputPlaceholder: t("inputPlaceholder"),
    clearLabel: t("clearLabel"),
    options: t.raw("options") as NamingToolCopy["options"],
    outputLabel: t("outputLabel"),
    copyAll: t("copyAll"),
    copied: t("copied"),
    templateLabel: t("templateLabel"),
    movieTemplate: t("movieTemplate"),
    tvTemplate: t("tvTemplate"),
    copyTemplate: t("copyTemplate"),
    compliantBadge: t("compliantBadge"),
    filesProcessed: t("filesProcessed"),
    kindLabels: t.raw("kindLabels") as NamingToolCopy["kindLabels"],
    cta: t.raw("cta") as NamingToolCopy["cta"],
    referenceTitle: t("referenceTitle"),
    referenceSubtitle: t("referenceSubtitle"),
    referenceHeaders: t.raw("referenceHeaders") as NamingToolCopy["referenceHeaders"],
    faqTitle: t("faqTitle"),
    faq: (t.raw("faq") as NamingToolCopy["faq"]) || [],
  };

  const breadcrumbJsonLd = getSimpleBreadcrumbJsonLd({
    locale,
    name: copy.title,
    currentUrl: seo.url,
  });

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: copy.title,
    description: copy.subtitle,
    url: seo.url,
    inLanguage: locale,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
      availability: "https://schema.org/InStock",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://cinerename.app/#organization",
      name: "CineRename",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: copy.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <script
        id="naming-tool-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        id="naming-tool-webapp-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        id="naming-tool-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main className="flex-grow pt-16">
        <NamingGeneratorTool copy={copy} />
      </main>
      <Footer />
    </div>
  );
}
