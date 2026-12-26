import { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import PlatformDownloadPage, { PlatformContent, PlatformDownloadOption } from "@/components/PlatformDownloadPage";
import { getSeoMetadata, getSocialMetadata, formatMetaTitle, getLastmodDate } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import { getSoftwareApplicationJsonLd } from "@/lib/product";
import { routing } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

const PATH = "/download/linux";

const OPTIONS: PlatformDownloadOption[] = [
  { label: "AppImage (x64)", subtitle: "Universal · Ubuntu, Fedora, Arch, Mint", downloadKey: "linuxAppImage", primary: true },
  { label: "Debian / Ubuntu (.deb)", subtitle: "apt / dpkg native package", downloadKey: "linuxDeb" },
  { label: "Fedora / openSUSE (.rpm)", subtitle: "dnf / zypper native package", downloadKey: "linuxRpm" },
  { label: "Portable POSIX (.tar.xz)", subtitle: "Headless servers · No install required", downloadKey: "posixPortable" },
  { label: "Snap Store", subtitle: "snapcraft.io/cinerename", href: "https://snapcraft.io/cinerename", format: "snap" },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const seo = getSeoMetadata(locale, PATH);

  return {
    title: formatMetaTitle(t("downloadLinux.title")),
    description: t("downloadLinux.description"),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t("downloadLinux.title"),
      description: t("downloadLinux.description"),
      url: seo.url,
      modifiedTime: getLastmodDate(PATH),
    }),
  };
}

export default async function DownloadLinuxPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "platformPages" });
  const content = t.raw("linux") as PlatformContent;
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
    operatingSystem: "Linux (Ubuntu, Debian, Fedora, Arch, openSUSE)",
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
      slug="linux"
      content={content}
      options={OPTIONS}
      schemas={[
        { id: "linux-breadcrumb", data: breadcrumb },
        { id: "linux-software", data: software },
        { id: "linux-faq", data: faq },
      ]}
    />
  );
}
