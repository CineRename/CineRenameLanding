import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PlatformDownloadPage, { PlatformContent, PlatformDownloadOption } from "@/components/PlatformDownloadPage";
import { getSeoMetadata, getSocialMetadata, formatMetaTitle, getLastmodDate } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import { getSoftwareApplicationJsonLd } from "@/lib/product";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

const PATH = "/download/macos";

const OPTIONS: PlatformDownloadOption[] = [
  { label: "Apple Silicon (.dmg)", subtitle: "M1 · M2 · M3 · M4 (arm64)", downloadKey: "macArmDmg", primary: true },
  { label: "Intel Mac (.dmg)", subtitle: "macOS x86_64", downloadKey: "macX64Dmg" },
  { label: "Apple Silicon (.pkg)", subtitle: "Standard macOS installer", downloadKey: "macArmPkg" },
  { label: "Homebrew Cask", subtitle: "github.com/CineRename/homebrew-cinerename", href: "https://github.com/CineRename/homebrew-cinerename" },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATH);

  return {
    title: formatMetaTitle(t("downloadMacos.title")),
    description: t("downloadMacos.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("downloadMacos.title"),
      description: t("downloadMacos.description"),
      url: seo.url,
      modifiedTime: getLastmodDate(PATH),
    }),
  };
}

export default async function DownloadMacosPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "platformPages" });
  const content = t.raw("macos") as PlatformContent;
  const seo = getSeoMetadata(locale, PATH);
  const siteUrl = getSiteUrl();
  const baseUrl = locale === routing.defaultLocale ? siteUrl : `${siteUrl}/${locale}`;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "CineRename", item: baseUrl },
      { "@type": "ListItem", position: 2, name: ({ fr: "Télécharger", es: "Descargar", zh: "下载", de: "Herunterladen", pt: "Baixar", it: "Scarica", ja: "ダウンロード" }[locale] ?? "Download"), item: `${baseUrl}/download` },
      { "@type": "ListItem", position: 3, name: content.breadcrumbLabel, item: seo.url },
    ],
  };

  const software = {
    ...getSoftwareApplicationJsonLd({ siteUrl, locale, description: content.subtitle }),
    operatingSystem: "macOS 12+ (Apple Silicon & Intel)",
    downloadUrl: seo.url,
  };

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
    <PlatformDownloadPage
      locale={locale}
      slug="macos"
      content={content}
      options={OPTIONS}
      schemas={[
        { id: "macos-breadcrumb", data: breadcrumb },
        { id: "macos-software", data: software },
        { id: "macos-faq", data: faq },
      ]}
    />
  );
}
