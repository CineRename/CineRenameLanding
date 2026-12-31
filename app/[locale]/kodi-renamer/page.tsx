import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import MediaServerLandingPage, { MediaServerContent } from "@/components/MediaServerLandingPage";
import {
  getSeoMetadata,
  getSocialMetadata,
  formatMetaTitle,
  getLastmodDate,
  getSimpleBreadcrumbJsonLd,
} from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import { getSoftwareApplicationJsonLd } from "@/lib/product";

type Props = { params: Promise<{ locale: string }> };

const PATH = "/kodi-renamer";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATH);

  return {
    title: formatMetaTitle(t("kodiRenamer.title")),
    description: t("kodiRenamer.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("kodiRenamer.title"),
      description: t("kodiRenamer.description"),
      url: seo.url,
      modifiedTime: getLastmodDate(PATH),
    }),
  };
}

export default async function KodiRenamerPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "mediaServerPages" });
  const content = t.raw("kodi") as MediaServerContent;
  const seo = getSeoMetadata(locale, PATH);
  const siteUrl = getSiteUrl();

  const breadcrumb = getSimpleBreadcrumbJsonLd({
    locale,
    name: content.breadcrumbLabel,
    currentUrl: seo.url,
  });

  const software = getSoftwareApplicationJsonLd({
    siteUrl,
    locale,
    description: content.subtitle,
  });

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: content.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <MediaServerLandingPage
      locale={locale}
      content={content}
      schemas={[
        { id: "kodi-renamer-breadcrumb", data: breadcrumb },
        { id: "kodi-renamer-software", data: software },
        { id: "kodi-renamer-faq", data: faq },
      ]}
    />
  );
}
