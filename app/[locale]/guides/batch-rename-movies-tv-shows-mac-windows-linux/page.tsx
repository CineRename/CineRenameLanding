import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuidePage, { GuideSection, GuideFaqItem } from "@/components/GuidePage";
import {
  getSeoMetadata,
  getSocialMetadata,
  getSocialImageForLocale,
  formatMetaTitle,
  getLastmodDate,
  getGuideBreadcrumbJsonLd,
} from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

const SLUG = "batch-rename-movies-tv-shows-mac-windows-linux";
const PATHNAME = `/guides/${SLUG}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATHNAME);

  return {
    title: formatMetaTitle(t("guideCrossPlatform.title")),
    description: t("guideCrossPlatform.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("guideCrossPlatform.title"),
      description: t("guideCrossPlatform.description"),
      url: seo.url,
      type: "article",
      modifiedTime: getLastmodDate(PATHNAME),
    }),
  };
}

export default async function GuideCrossPlatformPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "guideCrossPlatform" });
  const seo = getSeoMetadata(locale, PATHNAME);

  const sections = (t.raw("sections") as GuideSection[]) || [];
  const faq = (t.raw("faq") as GuideFaqItem[]) || [];

  const breadcrumbJsonLd = getGuideBreadcrumbJsonLd({
    locale,
    title: t("title"),
    currentUrl: seo.url,
  });

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    inLanguage: locale,
    headline: t("title"),
    description: t("subtitle"),
    image: [`https://cinerename.app${getSocialImageForLocale(locale)}`],
    datePublished: "2026-12-01T00:00:00Z",
    dateModified: getLastmodDate(PATHNAME),
    author: {
      "@type": "Person",
      name: "Simon Deroche",
      jobTitle: "Founder & Lead Developer",
      url: "https://github.com/Epikaigle",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://cinerename.app/#organization",
      name: "CineRename",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": seo.url,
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

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <script
        id="cross-platform-guide-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        id="cross-platform-guide-article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faq.length > 0 && (
        <script
          id="cross-platform-guide-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <Header />
      <main className="flex-grow pt-16">
        <GuidePage
          slug={SLUG}
          categoryBadge="macOS, Windows & Linux"
          categoryIcon="nas"
          title={t("title")}
          subtitle={t("subtitle")}
          readTime={t("readTime")}
          lastUpdated={t("lastUpdated")}
          authorName="Simon Deroche"
          sections={sections}
          faq={faq}
          prevGuide={{
            slug: "find-remove-duplicate-movies-plex-jellyfin",
            title: t("prevGuideTitle"),
            category: "Library Cleanup",
          }}
          nextGuide={{
            slug: "synology-qnap-nas-media-organization",
            title: t("nextGuideTitle"),
            category: "NAS & Self-Hosting",
          }}
        />
      </main>
      <Footer />
    </div>
  );
}
