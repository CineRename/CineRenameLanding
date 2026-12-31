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

const PATH = "/infuse-renamer";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATH);

  return {
    title: formatMetaTitle(t("infuseRenamer.title")),
    description: t("infuseRenamer.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("infuseRenamer.title"),
      description: t("infuseRenamer.description"),
      url: seo.url,
      modifiedTime: getLastmodDate(PATH),
    }),
  };
}

export default async function InfuseRenamerPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "mediaServerPages" });
  const content = t.raw("infuse") as MediaServerContent;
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
        { id: "infuse-renamer-breadcrumb", data: breadcrumb },
        { id: "infuse-renamer-software", data: software },
        { id: "infuse-renamer-faq", data: faq },
      ]}
    />
  );
}
