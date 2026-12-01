import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ComparisonPage from "@/components/ComparisonPageWithMessages";
import {
  getSeoMetadata,
  getSocialMetadata,
  getSocialImageForLocale,
  formatMetaTitle,
  getLastmodDate,
  getComparisonBreadcrumbJsonLd,
} from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

const PATHNAME = "/vs-grand-media-station";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATHNAME);

  return {
    title: formatMetaTitle(t("vsGrandMediaStation.title")),
    description: t("vsGrandMediaStation.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("vsGrandMediaStation.title"),
      description: t("vsGrandMediaStation.description"),
      url: seo.url,
      type: "article",
      modifiedTime: getLastmodDate(PATHNAME),
    }),
  };
}

export default async function VsGrandMediaStationPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "comparisonGrandMediaStation",
  });
  const seo = getSeoMetadata(locale, PATHNAME);
  const faqItems = (t.raw("faq.items") || []) as Array<{
    q: string;
    a: string;
  }>;

  const breadcrumbJsonLd = getComparisonBreadcrumbJsonLd({
    locale,
    title: t("title"),
    currentUrl: seo.url,
  });

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    inLanguage: locale,
    headline: t("title"),
    description: t("subtitle"),
    image: [`https://cinerename.app${getSocialImageForLocale(locale)}`],
    author: {
      "@type": "Organization",
      "@id": "https://cinerename.app/#organization",
      name: "CineRename",
      url: "https://cinerename.app",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://cinerename.app/#organization",
      name: "CineRename",
      logo: {
        "@type": "ImageObject",
        url: "https://cinerename.app/favicon-192x192.png",
      },
    },
    datePublished: "2026-12-01T00:00:00Z",
    dateModified: getLastmodDate(PATHNAME),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": seo.url,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <script
        id="vs-gms-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        id="vs-gms-article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        id="vs-gms-faq-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main className="flex-grow pt-16">
        <div className="w-full">
          <ComparisonPage namespace="comparisonGrandMediaStation" />
        </div>
      </main>
      <Footer />
    </div>
  );
}
