import React from "react";
import { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Link } from "@/i18n/routing";
import { formatMetaTitle, getSeoMetadata, getSocialMetadata, getSimpleBreadcrumbJsonLd } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const seo = getSeoMetadata(locale, "/privacy");

  const meta = {
    fr: {
      title: "Politique de confidentialité",
      description:
        "Politique de confidentialité de CineRename : traitement 100% local, aucun envoi de vos fichiers vidéo, respect strict de votre vie privée.",
    },
    es: {
      title: "Política de Privacidad y Protección de Datos",
      description:
        "Política de privacidad de CineRename: procesamiento 100% local en tu dispositivo, sin subida de archivos ni rastreo de datos personales.",
    },
    zh: {
      title: "隐私安全政策与数据保护",
      description:
        "CineRename 官方隐私政策：软件采用 100% 本地处理技术，绝不上传媒体库视频或收集用户个人数据，保护您的数字生活与个人隐私。",
    },
    de: {
      title: "Datenschutzerklärung",
      description:
        "Datenschutzerklärung von CineRename: 100 % lokale Videoverarbeitung ohne Medien-Uploads und ohne Tracking persönlicher Bibliotheksdaten.",
    },
    pt: {
      title: "Política de Privacidade",
      description:
        "Política de Privacidade do CineRename: processamento 100% local no seu dispositivo, sem envio de vídeos ou rastreamento dos seus arquivos.",
    },
    it: {
      title: "Informativa sulla Privacy",
      description:
        "Informativa sulla privacy di CineRename: elaborazione 100% locale sul dispositivo, nessun caricamento dei file video e nessun tracciamento della libreria.",
    },
    ja: {
      title: "プライバシーポリシー",
      description:
        "CineRenameのプライバシーポリシー：動画ファイルは100%ローカルで処理され、メディアのアップロードや個人ライブラリ情報の追跡は一切行いません。",
    },
    en: {
      title: "Privacy Policy",
      description:
        "CineRename Privacy Policy: 100% local video processing, zero media uploads or personal data tracking.",
    },
  }[locale as "fr" | "es" | "zh" | "de" | "pt" | "it" | "ja"] ?? {
    title: "Privacy Policy",
    description:
      "CineRename Privacy Policy: 100% local video processing, zero media uploads or personal data tracking.",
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

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;

  const enLabels = {
    home: "Home",
    title: "Privacy Policy",
    effectiveDate: "Effective Date: April 2026",
    intro: "We respect your privacy. This Privacy Policy explains how we handle your data when you use the CineRename Website and Software.",
    s1: "1. Information We Collect",
    purchaseTitle: "Purchase Information",
    purchaseText: "When you buy a CineRename license, our payment processor (LemonSqueezy) collects your name, email, and payment details to process the transaction. We do not store your payment data.",
    analyticsTitle: "Analytics & Telemetry",
    analyticsText: "We use PostHog (privacy-friendly product analytics) to understand how the website and desktop application are used. The application collects basic, anonymous usage telemetry (such as app launches, feature interactions, and errors) to help us improve the software. We do NOT track, collect, or upload any information about your media files or file paths. No personally identifiable information is sold to third parties.",
    s2: "2. Information We Do Not Collect (100% Local Processing)",
    localText: "CineRename processes your video files entirely on your computer. We do not upload, store, or access your media files. Other than the basic anonymous telemetry mentioned above, the application only contacts public metadata APIs (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles) to retrieve titles and subtitles for the files you choose to process.",
    s3: "3. How We Use Your Information",
    use1: "To deliver your license key and provide support.",
    use2: "To communicate important updates or product improvements.",
    s4: "4. Your Choices",
    choicesText: "You may request deletion of your personal data or unsubscribe from communications by contacting us.",
    s5: "5. Contact",
    contactIntro: "If you have questions about your privacy, contact us at ",
  };

  const labels = {
    fr: {
      home: "Accueil",
      title: "Politique de Confidentialité",
      effectiveDate: "Date d'effet : Avril 2026",
      intro: "Nous respectons votre vie privée. Cette politique de confidentialité explique comment vos données sont traitées lors de l'utilisation du site web et du logiciel CineRename.",
      s1: "1. Données collectées",
      purchaseTitle: "Informations d'achat",
      purchaseText: "Lorsque vous achetez une licence CineRename, notre processeur de paiement (LemonSqueezy) collecte votre nom, email et informations de paiement pour traiter la transaction. Nous ne stockons jamais vos coordonnées bancaires.",
      analyticsTitle: "Télémétrie & Analyses anonymes",
      analyticsText: "Nous utilisons PostHog (analytique respectueuse de la vie privée) pour analyser l'utilisation du site et de l'application desktop. L'application transmet des données d'usage basiques et anonymes (lancements de l'application, fonctionnalités utilisées, rapports de crash) pour nous aider à améliorer l'outil. Nous ne collectons et n'envoyons JAMAIS la moindre information sur vos fichiers vidéo, titres ou arborescences.",
      s2: "2. Données non collectées (Traitement 100% local)",
      localText: "CineRename traite vos fichiers vidéo exclusivement sur votre ordinateur. Aucun fichier multimédia n'est transféré dans le cloud. L'application contacte uniquement les APIs publiques de métadonnées (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles) pour récupérer les titres et sous-titres des œuvres que vous choisissez de renommer.",
      s3: "3. Utilisation de vos informations",
      use1: "Pour vous transmettre votre clé de licence Pro et vous fournir du support technique.",
      use2: "Pour vous notifier des mises à jour majeures du produit.",
      s4: "4. Vos droits",
      choicesText: "Vous pouvez demander la suppression de vos données personnelles ou vous désinscrire de toute communication à tout moment en nous écrivant.",
      s5: "5. Contact",
      contactIntro: "Pour toute question relative à votre vie privée, contactez-nous à ",
    },
    es: {
      home: "Inicio",
      title: "Política de Privacidad",
      effectiveDate: "Fecha de vigencia: Abril 2026",
      intro: "Respetamos tu privacidad. Esta política explica cómo se tratan tus datos al utilizar el sitio web y el software CineRename.",
      s1: "1. Información que recopilamos",
      purchaseTitle: "Información de compra",
      purchaseText: "Al comprar una licencia de CineRename, nuestra pasarela de pago (LemonSqueezy) gestiona tu nombre, correo electrónico y datos de facturación. Nosotros nunca almacenamos información de tarjetas bancarias.",
      analyticsTitle: "Telemetría y análisis anónimos",
      analyticsText: "Utilizamos PostHog (análisis respetuoso con la privacidad) para comprender el uso del sitio y de la aplicación de escritorio. La aplicación transmite datos de uso básicos y anónimos (apertura de la app, funciones utilizadas, informes de errores). NUNCA recopilamos ni subimos ningún dato sobre tus archivos de video o nombres de carpetas.",
      s2: "2. Información que NO recopilamos (Procesamiento 100% local)",
      localText: "CineRename procesa tus archivos de video íntegramente en tu equipo. Ningún archivo multimedia se sube a servidores externos. La aplicación solo consulta APIs públicas de metadatos (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles) para obtener títulos y subtítulos de las obras que decides renombrar.",
      s3: "3. Uso de la información",
      use1: "Para enviarte tu clave de licencia Pro y ofrecerte soporte técnico.",
      use2: "Para comunicarte actualizaciones importantes y mejoras del software.",
      s4: "4. Tus derechos",
      choicesText: "Puedes solicitar la eliminación de tus datos personales o darte de baja de cualquier comunicación en cualquier momento escribiéndonos.",
      s5: "5. Contacto",
      contactIntro: "Para cualquier consulta sobre tu privacidad, contáctanos en ",
    },
    zh: {
      home: "首页",
      title: "隐私政策",
      effectiveDate: "生效日期：2026年4月",
      intro: "我们高度重视并保护您的个人隐私。本隐私政策旨在向您说明使用 CineRename 官方网站及桌面端软件时的数据处理方式与原则。",
      s1: "1. 我们收集的信息",
      purchaseTitle: "支付与授权信息",
      purchaseText: "当您购买 CineRename Pro 专业版许可证时，合规支付结算机构（LemonSqueezy）会处理您的姓名、电子邮件及交易信息。我们绝不触碰或存储您的银行卡支付账号敏感信息。",
      analyticsTitle: "匿名遥测与产品体验改进",
      analyticsText: "我们使用 PostHog 隐私友好型工具收集基础的站点与软件匿名交互统计（例如应用启动次数、功能点击和崩溃日志）。我们绝不收集、上传或跟踪您的视频媒体文件、文件路径、库目录或个人隐私内容。",
      s2: "2. 我们绝不收集的信息（100% 本地隐私安全）",
      localText: "CineRename 在您的计算机本地处理所有重命名与匹配任务，绝不将视频上传至任何云端。应用仅根据您确认的操作，向公共元数据库（TheTVDB、TVmaze、AniList、Kitsu、OpenSubtitles）发起合规的剧目信息与字幕检索请求。",
      s3: "3. 信息的使用目的",
      use1: "用于向您下发激活许可证密钥并提供必要的技术售后服务。",
      use2: "用于推送重要版本升级通知及产品安全公告。",
      s4: "4. 您的权利",
      choicesText: "您可以随时联系我们，请求查阅或删除您的订单记录，或退订任何相关通讯。",
      s5: "5. 隐私联络",
      contactIntro: "如有任何隐私相关疑问，请随时发送邮件至 ",
    },
    de: {
      home: "Startseite",
      title: "Datenschutzerklärung",
      effectiveDate: "Stand: April 2026",
      intro: "Wir respektieren Ihre Privatsphäre. Diese Datenschutzerklärung erläutert, wie Ihre Daten bei der Nutzung der CineRename-Website und der CineRename-Software verarbeitet werden.",
      s1: "1. Welche Daten wir erheben",
      purchaseTitle: "Kaufinformationen",
      purchaseText: "Wenn Sie eine CineRename-Lizenz erwerben, verarbeitet unser Zahlungsdienstleister (LemonSqueezy) Ihren Namen, Ihre E-Mail-Adresse und Ihre Zahlungsdaten zur Abwicklung der Transaktion. Wir speichern niemals Ihre Zahlungs- oder Bankdaten.",
      analyticsTitle: "Anonyme Analysen & Telemetrie",
      analyticsText: "Wir nutzen PostHog (datenschutzfreundliche Produktanalyse), um die Nutzung der Website und der Desktop-Anwendung besser zu verstehen. Die App erfasst grundlegende, anonyme Nutzungsdaten (z. B. App-Starts, genutzte Funktionen und Fehlerberichte), um die Software zu verbessern. Wir erfassen, verfolgen oder übertragen NIEMALS Informationen über Ihre Mediendateien, Titel oder Dateipfade. Es werden keine personenbezogenen Daten an Dritte verkauft.",
      s2: "2. Daten, die wir NICHT erheben (100 % lokale Verarbeitung)",
      localText: "CineRename verarbeitet Ihre Videodateien vollständig lokal auf Ihrem Computer. Es werden keine Mediendateien hochgeladen, gespeichert oder eingesehen. Abgesehen von der oben genannten anonymen Telemetrie kontaktiert die Anwendung ausschließlich öffentliche Metadaten-APIs (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles), um Titel und Untertitel für die von Ihnen ausgewählten Dateien abzurufen.",
      s3: "3. Verwendung Ihrer Informationen",
      use1: "Zur Bereitstellung Ihres Lizenzschlüssels und für technischen Support.",
      use2: "Zur Information über wichtige Updates und Produktverbesserungen.",
      s4: "4. Ihre Rechte",
      choicesText: "Sie können jederzeit die Löschung Ihrer personenbezogenen Daten verlangen oder sich von Mitteilungen abmelden, indem Sie uns kontaktieren.",
      s5: "5. Kontakt",
      contactIntro: "Bei Fragen zum Datenschutz erreichen Sie uns unter ",
    },
    pt: {
      home: "Início",
      title: "Política de Privacidade",
      effectiveDate: "Data de vigência: Abril de 2026",
      intro: "Respeitamos a sua privacidade. Esta Política de Privacidade explica como os seus dados são tratados quando você utiliza o site e o software CineRename.",
      s1: "1. Informações que coletamos",
      purchaseTitle: "Informações de compra",
      purchaseText: "Ao adquirir uma licença do CineRename, nosso processador de pagamentos (LemonSqueezy) coleta seu nome, e-mail e dados de pagamento para concluir a transação. Nós nunca armazenamos seus dados bancários ou de cartão.",
      analyticsTitle: "Análises e telemetria anônima",
      analyticsText: "Usamos o PostHog (análise de produto focada em privacidade) para entender como o site e o aplicativo desktop são utilizados. O aplicativo coleta telemetria básica e anônima de uso (como inicializações, recursos usados e relatórios de erro) para melhorar o software. NUNCA rastreamos, coletamos ou enviamos qualquer informação sobre seus arquivos de mídia ou caminhos de pastas. Nenhum dado pessoal é vendido a terceiros.",
      s2: "2. Informações que NÃO coletamos (Processamento 100% local)",
      localText: "O CineRename processa seus arquivos de vídeo inteiramente no seu computador. Nenhum arquivo multimídia é enviado para a nuvem ou acessado por nós. Além da telemetria anônima mencionada acima, o aplicativo consulta apenas APIs públicas de metadados (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles) para buscar títulos e legendas dos arquivos que você escolher processar.",
      s3: "3. Como usamos suas informações",
      use1: "Para entregar sua chave de licença Pro e oferecer suporte técnico.",
      use2: "Para comunicar atualizações importantes e melhorias no produto.",
      s4: "4. Seus direitos",
      choicesText: "Você pode solicitar a exclusão dos seus dados pessoais ou cancelar o recebimento de comunicações a qualquer momento entrando em contato conosco.",
      s5: "5. Contato",
      contactIntro: "Se tiver dúvidas sobre sua privacidade, entre em contato pelo e-mail ",
    },
    it: {
      home: "Home",
      title: "Informativa sulla Privacy",
      effectiveDate: "Data di entrata in vigore: Aprile 2026",
      intro: "Rispettiamo la tua privacy. Questa Informativa sulla Privacy spiega come vengono trattati i tuoi dati quando utilizzi il sito web e il software CineRename.",
      s1: "1. Informazioni che raccogliamo",
      purchaseTitle: "Informazioni di acquisto",
      purchaseText: "Quando acquisti una licenza CineRename, il nostro gestore di pagamenti (LemonSqueezy) raccoglie nome, email e dati di pagamento per elaborare la transazione. Non memorizziamo mai i tuoi dati di pagamento o bancari.",
      analyticsTitle: "Analisi e telemetria anonima",
      analyticsText: "Utilizziamo PostHog (analisi di prodotto rispettosa della privacy) per comprendere come vengono usati il sito web e l'applicazione desktop. L'app raccoglie telemetria di utilizzo di base e anonima (come avvii dell'app, funzionalità utilizzate e segnalazioni di errore) per migliorare il software. Non tracciamo, raccogliamo né carichiamo MAI informazioni sui tuoi file multimediali o sui percorsi delle cartelle. Nessun dato personale viene venduto a terzi.",
      s2: "2. Informazioni che NON raccogliamo (Elaborazione 100% locale)",
      localText: "CineRename elabora i tuoi file video interamente sul tuo computer. Nessun file multimediale viene caricato, archiviato o esaminato sui nostri server. Oltre alla telemetria anonima sopra indicata, l'applicazione contatta esclusivamente API pubbliche di metadati (TheTVDB, TVmaze, AniList, Kitsu, OpenSubtitles) per recuperare titoli e sottotitoli dei file che scegli di rinominare.",
      s3: "3. Come utilizziamo le tue informazioni",
      use1: "Per inviarti la chiave di licenza Pro e fornire assistenza tecnica.",
      use2: "Per comunicarti aggiornamenti importanti e miglioramenti del prodotto.",
      s4: "4. I tuoi diritti",
      choicesText: "Puoi richiedere la cancellazione dei tuoi dati personali o disiscriverti dalle comunicazioni in qualsiasi momento contattandoci.",
      s5: "5. Contatti",
      contactIntro: "Per qualsiasi domanda relativa alla privacy, scrivici a ",
    },
    ja: {
      home: "ホーム",
      title: "プライバシーポリシー",
      effectiveDate: "発効日：2026年4月",
      intro: "私たちはお客様のプライバシーを尊重します。本プライバシーポリシーでは、CineRename のウェブサイトおよびソフトウェアをご利用いただく際のデータの取り扱いについて説明します。",
      s1: "1. 収集する情報",
      purchaseTitle: "購入に関する情報",
      purchaseText: "CineRename のライセンスをご購入いただく際、決済代行サービス（LemonSqueezy）が取引処理のためにお名前、メールアドレス、決済情報を収集します。当社がクレジットカードや銀行口座情報を保存することはありません。",
      analyticsTitle: "匿名テレメトリおよび分析",
      analyticsText: "ウェブサイトとデスクトップアプリの利用状況を把握し品質を向上させるため、プライバシーに配慮した分析ツール（PostHog）を使用しています。アプリは起動回数、機能の利用状況、エラー報告などの基本的な匿名テレメトリのみを送信します。お客様の動画ファイル、タイトル、フォルダ構成などの情報を収集・追跡・アップロードすることは一切ありません。また、個人情報を第三者へ販売することもありません。",
      s2: "2. 収集しない情報（100% ローカル処理）",
      localText: "CineRename はすべての動画ファイルをお使いのコンピューター上でローカル処理します。メディアファイルがクラウドへアップロードされたり保存されたりすることはありません。上記の基本的な匿名テレメトリを除き、アプリが外部通信を行うのは、選択した作品のタイトルや字幕を取得するための公開メタデータ API（TheTVDB、TVmaze、AniList、Kitsu、OpenSubtitles）のみです。",
      s3: "3. 情報の利用目的",
      use1: "Pro ライセンスキーの発行および技術サポートの提供のため。",
      use2: "重要なアップデートや製品改善のお知らせをお届けするため。",
      s4: "4. お客様の権利",
      choicesText: "お問い合わせいただくことで、個人データの削除依頼やご案内メールの配信停止をいつでも行うことができます。",
      s5: "5. お問い合わせ",
      contactIntro: "プライバシーに関するご質問は、以下のメールアドレスまでご連絡ください：",
    },
    en: enLabels,
  }[locale as "fr" | "es" | "zh" | "de" | "pt" | "it" | "ja"] ?? enLabels;

  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = getSimpleBreadcrumbJsonLd({
    locale,
    name: labels.title,
    currentUrl: `${siteUrl}${locale === "en" ? "" : `/${locale}`}/privacy`,
  });

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <script
        id="privacy-breadcrumb-schema"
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
              {labels.title}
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
            {labels.s1}
          </h2>

          <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">
            {labels.purchaseTitle}
          </h3>
          <p className="mb-6">
            {labels.purchaseText}
          </p>

          <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">
            {labels.analyticsTitle}
          </h3>
          <p className="mb-6">
            {labels.analyticsText}
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
            {labels.s2}
          </h2>
          <p className="mb-6">
            {labels.localText}
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
            {labels.s3}
          </h2>
          <ul className="list-disc list-inside mb-6 space-y-2">
            <li>{labels.use1}</li>
            <li>{labels.use2}</li>
          </ul>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
            {labels.s4}
          </h2>
          <p className="mb-6">
            {labels.choicesText}
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
            {labels.s5}
          </h2>
          <p className="mb-6">
            {labels.contactIntro}
            <a href="mailto:cinerename@gmail.com" className="text-primary-300 underline hover:no-underline">cinerename@gmail.com</a>.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
