import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GuidePage, { GuideSection, GuideFaqItem } from "@/components/GuidePage";
import {
  getSeoMetadata,
  getSocialMetadata,
  formatMetaTitle,
  getLastmodDate,
  getGuideBreadcrumbJsonLd,
} from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

const SLUG = "plex-jellyfin-extras-trailers-local-assets";
const PATHNAME = `/guides/${SLUG}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATHNAME);

  return {
    title: formatMetaTitle(t("guideExtrasTrailers.title")),
    description: t("guideExtrasTrailers.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("guideExtrasTrailers.title"),
      description: t("guideExtrasTrailers.description"),
      url: seo.url,
      type: "article",
      modifiedTime: getLastmodDate(PATHNAME),
    }),
  };
}

export default async function GuideExtrasTrailersPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "guideExtrasTrailers" });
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
    image: ["https://cinerename.app/assets/img/og/guide-extras-trailers.png"],
    datePublished: "2026-12-02T00:00:00Z",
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
        id="extras-trailers-guide-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        id="extras-trailers-guide-article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      {faq.length > 0 && (
        <script
          id="extras-trailers-guide-faq-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <Header />
      <main className="flex-grow pt-16">
        <GuidePage
          slug={SLUG}
          categoryBadge="Plex & Jellyfin"
          categoryIcon="plex"
          title={t("title")}
          subtitle={t("subtitle")}
          readTime={t("readTime")}
          lastUpdated={t("lastUpdated")}
          authorName="Simon Deroche"
          sections={sections}
          faq={faq}
          prevGuide={{
            slug: "plex-jellyfin-multi-episode-specials-season-00",
            title: t("prevGuideTitle"),
            category: "Plex & Jellyfin",
          }}
          nextGuide={{
            slug: "subtitle-naming-guide-plex-jellyfin",
            title: t("nextGuideTitle"),
            category: "Subtitles",
          }}
        />
      </main>
      <Footer />
    </div>
  );
}
