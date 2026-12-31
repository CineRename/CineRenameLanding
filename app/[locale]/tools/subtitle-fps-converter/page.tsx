import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SubtitleFpsTool, { SubtitleToolCopy } from "@/components/SubtitleFpsTool";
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

const PATHNAME = "/tools/subtitle-fps-converter";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATHNAME);

  return {
    title: formatMetaTitle(t("subtitleTool.title")),
    description: t("subtitleTool.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("subtitleTool.title"),
      description: t("subtitleTool.description"),
      url: seo.url,
      type: "website",
      modifiedTime: getLastmodDate(PATHNAME),
    }),
  };
}

export default async function SubtitleFpsConverterPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  const seo = getSeoMetadata(locale, PATHNAME);

  const copy = t.raw("subtitleTool") as SubtitleToolCopy;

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
        id="subtitle-tool-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        id="subtitle-tool-webapp-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />
      <script
        id="subtitle-tool-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main className="flex-grow pt-16">
        <SubtitleFpsTool copy={copy} />
      </main>
      <Footer />
    </div>
  );
}
