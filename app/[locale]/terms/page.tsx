import React from "react";
import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/routing";
import { getSiteUrl } from "@/lib/site";
import { formatMetaTitle, getSeoMetadata, getSocialMetadata, getSimpleBreadcrumbJsonLd } from "@/lib/seo";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const seo = getSeoMetadata(locale, "/terms");

  const meta = {
    fr: {
      title: "Conditions Générales d'Utilisation",
      description:
        "Conditions générales d'utilisation du logiciel et du site CineRename : licence, garantie, utilisation légale.",
    },
    es: {
      title: "Términos y Condiciones de Uso",
      description:
        "Términos y condiciones de uso de CineRename: licencias de por vida, política de reembolso y pautas de uso legal del software.",
    },
    zh: {
      title: "服务条款与软件许可协议",
      description:
        "CineRename 软件与官方网站使用服务条款：详细了解个人终身许可证授权、退款保障规则、数据安全免责声明与合法合规使用指南。",
    },
    de: {
      title: "Allgemeine Nutzungsbedingungen",
      description:
        "Nutzungsbedingungen für CineRename: persönliche Lizenz für bis zu 20 Geräte, 14-Tage-Rückgaberecht und rechtmäßige Nutzung.",
    },
    pt: {
      title: "Termos e Condições de Uso",
      description:
        "Termos e condições de uso do CineRename: licença pessoal, garantia de reembolso de 14 dias e diretrizes de uso legal do software.",
    },
    it: {
      title: "Termini e Condizioni d'Uso",
      description:
        "Termini e condizioni d'uso di CineRename: licenza personale fino a 20 dispositivi, garanzia di rimborso di 14 giorni e uso lecito.",
    },
    ja: {
      title: "利用規約",
      description:
        "CineRename の利用規約：最大20台の個人利用ライセンス、14日間返金保証、およびソフトウェアの適法な利用ガイドライン。",
    },
    en: {
      title: "Terms and Conditions",
      description:
        "Terms and conditions for CineRename: perpetual licensing, 14-day refund policy, and legal usage guidelines for our software.",
    },
  }[locale as "fr" | "es" | "zh" | "de" | "pt" | "it" | "ja"] ?? {
    title: "Terms and Conditions",
    description:
      "Terms and conditions for CineRename: perpetual licensing, 14-day refund policy, and legal usage guidelines for our software.",
  };

  return {
    title: formatMetaTitle(meta.title),
    description: meta.description,
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: meta.title,
      description: meta.description,
      url: seo.url,
    }),
  };
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  const siteUrl = getSiteUrl();

  const enLabels = {
    home: "Home",
    breadcrumb: "Terms and Conditions",
    title: "Terms and Conditions",
    effectiveDate: "Effective Date: April 2026",
    intro: `These Terms and Conditions ("Terms") govern your use of the website located at ${siteUrl} (the "Website") and the CineRename software (the "Software"). By accessing the Website or using the Software, you agree to comply with these Terms.`,
    s1Title: "1. License",
    s1Text: "When you purchase a CineRename Pro license, you receive a personal, non-transferable license to install and use the Software on up to 20 devices. You may not redistribute, resell, or sublicense the Software without written consent. The free version remains available under the same usage terms.",
    s2Title: "2. Refund Policy (14 Days)",
    s2Text: "CineRename Pro comes with a 14-day money-back guarantee. If you are not satisfied, you may request a refund within 14 days of purchase through your LemonSqueezy receipt.",
    s3Title: "3. Third-Party Data Sources",
    s3Text: "CineRename queries third-party APIs (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles) to retrieve metadata and subtitles. Use of this data is subject to each provider's terms. CineRename is not affiliated with Plex, Jellyfin, Emby, or these metadata providers.",
    s4Title: "4. Legal Use and Copyright",
    s4Text: "CineRename is designed strictly to help users organize their legally acquired personal backups of media files. The Software does not promote or facilitate copyright infringement. You are solely responsible for ensuring you have the legal right to process your files.",
    s5Title: "5. Governing Law and Contact",
    s5Text: "These Terms are governed by French law. For any questions, contact us at ",
  };

  const labels = {
    fr: {
      home: "Accueil",
      breadcrumb: "Conditions Générales",
      title: "Conditions Générales d'Utilisation",
      effectiveDate: "Date d'effet : Avril 2026",
      intro: `Ces Conditions Générales régissent votre utilisation du site web situé à ${siteUrl} et du logiciel CineRename. En accédant au site ou en utilisant le logiciel, vous acceptez ces conditions.`,
      s1Title: "1. Licence d'utilisation",
      s1Text: "Lorsque vous achetez une licence CineRename Pro, vous recevez une licence personnelle et non transférable pour installer et utiliser le logiciel sur un maximum de 20 appareils personnels. Vous ne pouvez ni redistribuer, ni revendre la licence sans accord écrit préalable. La version d'évaluation gratuite reste utilisable sous les mêmes conditions.",
      s2Title: "2. Politique de remboursement (14 jours)",
      s2Text: "CineRename Pro inclut une garantie satisfait ou remboursé de 14 jours. Si vous n'êtes pas satisfait, vous pouvez demander un remboursement intégral dans les 14 jours suivant votre achat via le reçu LemonSqueezy.",
      s3Title: "3. Sources de métadonnées tierces",
      s3Text: "CineRename interroge des APIs tierces (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles) pour récupérer les métadonnées et sous-titres. L'utilisation de ces données est soumise aux conditions de chaque fournisseur. CineRename est un projet indépendant non affilié à Plex, Jellyfin ou Emby.",
      s4Title: "4. Utilisation légale et propriété intellectuelle",
      s4Text: "CineRename est exclusivement destiné à aider les utilisateurs à organiser leurs sauvegardes personnelles légalement acquises. Le logiciel ne promeut ni n'encourage le piratage. Vous êtes seul responsable des fichiers que vous traitez.",
      s5Title: "5. Loi applicable et contact",
      s5Text: "Ces conditions sont régies par le droit français. Pour toute question, écrivez-nous à ",
    },
    es: {
      home: "Inicio",
      breadcrumb: "Términos y Condiciones",
      title: "Términos y Condiciones de Uso",
      effectiveDate: "Fecha de vigencia: Abril 2026",
      intro: `Estos Términos y Condiciones regulan el uso del sitio web ubicado en ${siteUrl} y del software CineRename. Al acceder al sitio o utilizar el software, aceptas estos términos.`,
      s1Title: "1. Licencia de uso",
      s1Text: "Al adquirir una licencia de CineRename Pro, recibes una licencia personal e intransferible para instalar y utilizar el software en hasta 20 dispositivos de uso personal. No está permitido revender ni redistribuir la licencia sin consentimiento por escrito. La versión gratuita de evaluación se rige por las mismas condiciones de uso.",
      s2Title: "2. Política de reembolso (14 días)",
      s2Text: "CineRename Pro incluye una garantía de reembolso de 14 días. Si no quedas satisfecho, puedes solicitar el reembolso completo dentro de los 14 días posteriores a la compra a través del enlace de soporte en tu recibo de LemonSqueezy.",
      s3Title: "3. Fuentes de metadatos de terceros",
      s3Text: "CineRename consulta APIs externas (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles) para obtener información de títulos y subtítulos. El uso de estos datos está sujeto a los términos de cada proveedor. CineRename es un proyecto independiente sin afiliación con Plex, Jellyfin o Emby.",
      s4Title: "4. Uso legal y propiedad intelectual",
      s4Text: "CineRename está diseñado estrictamente para ayudar a los usuarios a organizar copias de seguridad de archivos multimedia obtenidos legalmente. El software no promueve ni facilita la infracción de derechos de autor. Eres el único responsable de los archivos que procesas.",
      s5Title: "5. Ley aplicable y contacto",
      s5Text: "Estos términos se rigen por la legislación francesa. Para cualquier consulta, contáctanos en ",
    },
    zh: {
      home: "首页",
      breadcrumb: "服务条款",
      title: "软件与网站服务条款",
      effectiveDate: "生效日期：2026年4月",
      intro: `本服务条款规定了您访问和使用位于 ${siteUrl} 的网站以及 CineRename 桌面端软件时的权利与义务。访问本网站或使用本软件即表示您同意遵守本条款。`,
      s1Title: "1. 软件许可授权",
      s1Text: "购买 CineRename Pro 专业版许可证后，您将获得一份专属、非排他且不可转让的许可，允许您在多达 20 台个人所有的设备上安装和激活该软件。未经书面许可，严禁分发、转售或转授权。免费试用版本在相同规范下受权使用。",
      s2Title: "2. 14 天退款保障",
      s2Text: "CineRename Pro 提供自购买起 14 天内的无条件全额退款保障。如需申请退款，您只需通过 LemonSqueezy 订单确认收据中的售后支持链接提出申请即可。",
      s3Title: "3. 第三方元数据与字幕源声明",
      s3Text: "CineRename 通过公共 API 接口（TheTVDB、TVmaze、AniList、Kitsu、OpenSubtitles）检索影视标题和字幕数据。该等数据的使用受各提供商独立条款的约束。CineRename 为独立研发工具，与 Plex、Jellyfin、Emby 或各大影视库无投资或隶属关系。",
      s4Title: "4. 合法合规使用与版权守则",
      s4Text: "CineRename 专为帮助用户规范整理合法取得的个人影视与媒体文件归档而设计。软件严禁并绝不提倡任何形式的侵权盗版行为。用户对通过本工具处理、重命名及存储的所有文件内容负全部法律责任。",
      s5Title: "5. 适用法律与联系渠道",
      s5Text: "本条款受法国现行法律管辖。如有任何条款解读或商业合作疑问，请致信 ",
    },
    de: {
      home: "Startseite",
      breadcrumb: "Nutzungsbedingungen",
      title: "Allgemeine Nutzungsbedingungen",
      effectiveDate: "Stand: April 2026",
      intro: `Diese Nutzungsbedingungen regeln Ihre Nutzung der Website unter ${siteUrl} sowie der CineRename-Software. Durch den Zugriff auf die Website oder die Nutzung der Software stimmen Sie diesen Bedingungen zu.`,
      s1Title: "1. Nutzungslizenz",
      s1Text: "Mit dem Erwerb einer CineRename-Pro-Lizenz erhalten Sie eine persönliche, nicht übertragbare Lizenz zur Installation und Nutzung der Software auf bis zu 20 eigenen Geräten. Eine Weiterverbreitung, ein Weiterverkauf oder eine Unterlizenzierung ohne schriftliche Zustimmung ist nicht gestattet. Die kostenlose Version unterliegt denselben Nutzungsbedingungen.",
      s2Title: "2. Rückerstattungsrichtlinie (14 Tage)",
      s2Text: "CineRename Pro beinhaltet eine 14-tägige Geld-zurück-Garantie. Wenn Sie nicht zufrieden sind, können Sie innerhalb von 14 Tagen nach dem Kauf über Ihren LemonSqueezy-Beleg eine vollständige Rückerstattung beantragen.",
      s3Title: "3. Metadatenquellen von Drittanbietern",
      s3Text: "CineRename ruft öffentliche APIs von Drittanbietern (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles) ab, um Metadaten und Untertitel bereitzustellen. Die Nutzung dieser Daten unterliegt den Bedingungen des jeweiligen Anbieters. CineRename ist ein unabhängiges Projekt und steht in keiner Verbindung zu Plex, Jellyfin, Emby oder diesen Anbietern.",
      s4Title: "4. Rechtmäßige Nutzung und Urheberrecht",
      s4Text: "CineRename dient ausschließlich dazu, Nutzer bei der Organisation legal erworbener privater Mediensicherungen zu unterstützen. Die Software fördert oder unterstützt keinerlei Urheberrechtsverletzungen. Sie sind allein dafür verantwortlich, die erforderlichen Rechte an den verarbeiteten Dateien zu besitzen.",
      s5Title: "5. Anwendbares Recht und Kontakt",
      s5Text: "Diese Nutzungsbedingungen unterliegen französischem Recht. Bei Fragen kontaktieren Sie uns bitte unter ",
    },
    pt: {
      home: "Início",
      breadcrumb: "Termos e Condições",
      title: "Termos e Condições de Uso",
      effectiveDate: "Data de vigência: Abril de 2026",
      intro: `Estes Termos e Condições regem o uso do site localizado em ${siteUrl} e do software CineRename. Ao acessar o site ou usar o software, você concorda em cumprir estes Termos.`,
      s1Title: "1. Licença de uso",
      s1Text: "Ao comprar uma licença do CineRename Pro, você recebe uma licença pessoal e intransferível para instalar e usar o software em até 20 dispositivos próprios. Não é permitido redistribuir, revender ou sublicenciar o software sem consentimento por escrito. A versão gratuita permanece disponível sob os mesmos termos de uso.",
      s2Title: "2. Política de reembolso (14 dias)",
      s2Text: "O CineRename Pro inclui garantia de reembolso de 14 dias. Se não ficar satisfeito, você pode solicitar reembolso integral em até 14 dias após a compra através do recibo da LemonSqueezy.",
      s3Title: "3. Fontes de metadados de terceiros",
      s3Text: "O CineRename consulta APIs de terceiros (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles) para obter metadados e legendas. O uso desses dados está sujeito aos termos de cada provedor. O CineRename é um projeto independente e não é afiliado ao Plex, Jellyfin, Emby nem a esses provedores.",
      s4Title: "4. Uso legal e direitos autorais",
      s4Text: "O CineRename foi desenvolvido exclusivamente para ajudar usuários a organizar backups pessoais de arquivos de mídia adquiridos legalmente. O software não promove nem facilita a violação de direitos autorais. Você é o único responsável por garantir que tem o direito legal de processar seus arquivos.",
      s5Title: "5. Lei aplicável e contato",
      s5Text: "Estes Termos são regidos pela legislação francesa. Em caso de dúvidas, entre em contato pelo e-mail ",
    },
    it: {
      home: "Home",
      breadcrumb: "Termini e Condizioni",
      title: "Termini e Condizioni d'Uso",
      effectiveDate: "Data di entrata in vigore: Aprile 2026",
      intro: `I presenti Termini e Condizioni disciplinano l'utilizzo del sito web ${siteUrl} e del software CineRename. Accedendo al sito o utilizzando il software, accetti di rispettare i presenti Termini.`,
      s1Title: "1. Licenza d'uso",
      s1Text: "Acquistando una licenza CineRename Pro ricevi una licenza personale e non trasferibile per installare e utilizzare il software su un massimo di 20 dispositivi personali. Non è consentito ridistribuire, rivendere o concedere in sublicenza il software senza consenso scritto. La versione gratuita resta disponibile alle medesime condizioni d'uso.",
      s2Title: "2. Politica di rimborso (14 giorni)",
      s2Text: "CineRename Pro include una garanzia soddisfatti o rimborsati di 14 giorni. Se non sei soddisfatto, puoi richiedere il rimborso completo entro 14 giorni dall'acquisto tramite la ricevuta LemonSqueezy.",
      s3Title: "3. Fonti di metadati di terze parti",
      s3Text: "CineRename interroga API di terze parti (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles) per recuperare metadati e sottotitoli. L'uso di tali dati è soggetto ai termini dei rispettivi fornitori. CineRename è un progetto indipendente non affiliato a Plex, Jellyfin, Emby o a tali fornitori.",
      s4Title: "4. Uso lecito e diritto d'autore",
      s4Text: "CineRename è progettato esclusivamente per aiutare gli utenti a organizzare copie personali di file multimediali legalmente acquisiti. Il software non promuove né agevola violazioni del copyright. Sei l'unico responsabile della legittimità dei file che elabori.",
      s5Title: "5. Legge applicabile e contatti",
      s5Text: "I presenti Termini sono regolati dalla legge francese. Per qualsiasi domanda, contattaci all'indirizzo ",
    },
    ja: {
      home: "ホーム",
      breadcrumb: "利用規約",
      title: "利用規約",
      effectiveDate: "発効日：2026年4月",
      intro: `本利用規約（以下「本規約」）は、${siteUrl} に掲載されているウェブサイトおよび CineRename ソフトウェアのご利用条件を定めるものです。本サイトへのアクセスまたは本ソフトウェアのご利用をもって、本規約に同意いただいたものとみなします。`,
      s1Title: "1. ライセンス",
      s1Text: "CineRename Pro ライセンスをご購入いただくと、個人所有の最大20台のデバイスに本ソフトウェアをインストールして利用できる、個人的かつ譲渡不可のライセンスが付与されます。書面による許可なく再配布、転売、サブライセンスを行うことはできません。無料版も同様の利用条件の下でご利用いただけます。",
      s2Title: "2. 返金ポリシー（14日間）",
      s2Text: "CineRename Pro には14日間の返金保証が付帯しています。ご満足いただけない場合、ご購入から14日以内であれば LemonSqueezy の領収書リンクから全額返金をご申請いただけます。",
      s3Title: "3. 第三者のメタデータ提供元",
      s3Text: "CineRename はメタデータや字幕を取得するため、第三者の API（TheTVDB、TVmaze、AniList、Kitsu、OpenSubtitles）を参照します。これらデータの利用は各提供元の規約に従います。CineRename は独立したプロジェクトであり、Plex、Jellyfin、Emby および各メタデータ提供元との提携・後援関係はありません。",
      s4Title: "4. 適法な利用と著作権",
      s4Text: "CineRename は、適法に入手した個人向けメディアファイルのバックアップ整理を支援することのみを目的としています。本ソフトウェアは著作権侵害を助長・支援するものではありません。処理するファイルに対する法的権利の確認はお客様ご自身の責任となります。",
      s5Title: "5. 準拠法およびお問い合わせ",
      s5Text: "本規約はフランス法に準拠します。ご質問がある場合は、以下のメールアドレスまでご連絡ください：",
    },
    en: enLabels,
  }[locale as "fr" | "es" | "zh" | "de" | "pt" | "it" | "ja"] ?? enLabels;

  const breadcrumbJsonLd = getSimpleBreadcrumbJsonLd({
    locale,
    name: labels.breadcrumb,
    currentUrl: `${siteUrl}${locale === "en" ? "" : `/${locale}`}/terms`,
  });

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <script
        id="terms-breadcrumb-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Header />
      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 pt-32 w-full">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
            <li>
              <Link href="/" className="hover:text-primary-300 transition-colors">
                {labels.home}
              </Link>
            </li>
            <li aria-hidden="true" className="text-gray-600">/</li>
            <li className="text-primary-400 font-medium" aria-current="page">
              {labels.breadcrumb}
            </li>
          </ol>
        </nav>

        <h1 className="text-4xl font-bold text-foreground mb-8">
          {labels.title}
        </h1>

        <p className="text-gray-400 mb-8">
          {labels.effectiveDate}
        </p>

        <div className="prose prose-lg max-w-none text-gray-300">
          <p className="mb-6">
            {labels.intro}
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
            {labels.s1Title}
          </h2>
          <p className="mb-6">
            {labels.s1Text}
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
            {labels.s2Title}
          </h2>
          <p className="mb-6">
            {labels.s2Text}
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
            {labels.s3Title}
          </h2>
          <p className="mb-6">
            {labels.s3Text}
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
            {labels.s4Title}
          </h2>
          <p className="mb-6">
            {labels.s4Text}
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
            {labels.s5Title}
          </h2>
          <p className="mb-6">
            {labels.s5Text}
            <a href="mailto:cinerename@gmail.com" className="text-primary-300 underline hover:no-underline">cinerename@gmail.com</a>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
