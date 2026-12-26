import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PlatformDownloadPage, { PlatformContent, PlatformDownloadOption } from "@/components/PlatformDownloadPage";
import { getSeoMetadata, getSocialMetadata, formatMetaTitle, getLastmodDate } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import { getSoftwareApplicationJsonLd } from "@/lib/product";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

const PATH = "/download/docker";

const OPTIONS: PlatformDownloadOption[] = [
  { label: "Docker Image x64 (.tar.gz)", subtitle: "Unraid · Synology · TrueNAS · x86_64", downloadKey: "dockerX64", primary: true },
  { label: "Docker Image ARM64 (.tar.gz)", subtitle: "Raspberry Pi · ARM NAS", downloadKey: "dockerArm64" },
  { label: "Unraid Template", subtitle: "github.com/CineRename/unraid-templates", href: "https://github.com/CineRename/unraid-templates" },
  { label: "Headless NAS Binary x64 (.tar.xz)", subtitle: "Standalone Linux CLI without Docker", downloadKey: "nasX64" },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATH);

  return {
    title: formatMetaTitle(t("downloadDocker.title")),
    description: t("downloadDocker.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("downloadDocker.title"),
      description: t("downloadDocker.description"),
      url: seo.url,
      modifiedTime: getLastmodDate(PATH),
    }),
  };
}

export default async function DownloadDockerPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "platformPages" });
  const content = t.raw("docker") as PlatformContent;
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
    operatingSystem: "Docker, Unraid, Synology DSM, QNAP, TrueNAS, Linux ARM64/x64",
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
      slug="docker"
      content={content}
      options={OPTIONS}
      schemas={[
        { id: "docker-breadcrumb", data: breadcrumb },
        { id: "docker-software", data: software },
        { id: "docker-faq", data: faq },
      ]}
    />
  );
}
