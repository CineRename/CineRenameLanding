import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PlatformDownloadPage, { PlatformContent, PlatformDownloadOption } from "@/components/PlatformDownloadPage";
import { getSeoMetadata, getSocialMetadata, formatMetaTitle, getLastmodDate } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import { getSoftwareApplicationJsonLd } from "@/lib/product";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

const PATH = "/download/windows";

const OPTIONS: PlatformDownloadOption[] = [
  { label: "Windows Installer (.exe)", subtitle: "Windows 10 & 11 (x64)", downloadKey: "windowsExe", primary: true },
  { label: "Microsoft Store", subtitle: "Automatic updates · Verified listing", href: "https://apps.microsoft.com/detail/9N7JL6NXFVGW" },
  { label: "Enterprise Installer (.msi)", subtitle: "Silent & GPO friendly", downloadKey: "windowsMsi" },
  { label: "Portable Archive (.zip)", subtitle: "No installation required", downloadKey: "windowsPortable" },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATH);

  return {
    title: formatMetaTitle(t("downloadWindows.title")),
    description: t("downloadWindows.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("downloadWindows.title"),
      description: t("downloadWindows.description"),
      url: seo.url,
      modifiedTime: getLastmodDate(PATH),
    }),
  };
}

export default async function DownloadWindowsPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "platformPages" });
  const content = t.raw("windows") as PlatformContent;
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
    operatingSystem: "Windows 10, Windows 11 (x64)",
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
      slug="windows"
      content={content}
      options={OPTIONS}
      schemas={[
        { id: "windows-breadcrumb", data: breadcrumb },
        { id: "windows-software", data: software },
        { id: "windows-faq", data: faq },
      ]}
    />
  );
}
