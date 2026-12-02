import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import HowToRename from "@/components/HowToRename";
import VideoDemo from "@/components/VideoDemo";
import ScopedMessages from "@/components/ScopedMessages";
import { getSeoMetadata, getSocialMetadata, formatMetaTitle, getLastmodDate, getSimpleBreadcrumbJsonLd } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import { getVideoDemoJsonLd } from "@/lib/product";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, "/how-to-rename");

  return {
    title: formatMetaTitle(t("howToRename.title")),
    description: t("howToRename.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("howToRename.title"),
      description: t("howToRename.description"),
      url: seo.url,
      type: "article",
      modifiedTime: getLastmodDate("/how-to-rename"),
    }),
  };
}

export default async function HowToRenamePage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "howToRenamePage" });
  const tVideo = await getTranslations({ locale, namespace: "videoDemo" });
  const seo = getSeoMetadata(locale, "/how-to-rename");
  const rawSteps = (t.raw("steps") as Array<{ number: string; title: string; description: string }>) || [];

  const breadcrumbJsonLd = getSimpleBreadcrumbJsonLd({
    locale,
    name: t("title"),
    currentUrl: seo.url,
  });

  const siteUrl = getSiteUrl();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    inLanguage: locale,
    headline: t("title"),
    description: t("subtitle"),
    image: [`${siteUrl}/assets/img/screen-studio.webp`],
    datePublished: "2026-06-01T00:00:00Z",
    dateModified: getLastmodDate("/how-to-rename"),
    author: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "CineRename",
      url: siteUrl,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "CineRename",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/favicon-192x192.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": seo.url,
    },
  };

  const howToJsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    inLanguage: locale,
    name: t("title"),
    description: t("subtitle"),
    totalTime: "PT2M",
    image: `${siteUrl}/assets/img/screen-studio.webp`,
    tool: [
      {
        "@type": "HowToTool",
        name: "CineRename",
      },
    ],
    supply: [
      {
        "@type": "HowToSupply",
        name: "Video files (MKV, MP4, AVI)",
      },
    ],
    step: rawSteps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.title,
      text: step.description,
      url: `${seo.url}#step-${idx + 1}`,
    })),
  };

  const videoJsonLd = getVideoDemoJsonLd({
    siteUrl,
    name: tVideo("schemaTitle"),
    description: tVideo("subtitle"),
  });

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <script
        id="how-to-rename-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        id="how-to-rename-article-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        id="how-to-rename-howto-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <script
        id="how-to-rename-video-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      <Header />
      <main className="flex-grow pt-16">
        <ScopedMessages namespaces={["howToRenamePage", "videoDemo"]}>
          <HowToRename />
          <VideoDemo />
        </ScopedMessages>
      </main>
      <Footer />
    </div>
  );
}
