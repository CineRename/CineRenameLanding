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
  const seo = getSeoMetadata(locale, "/refund");

  const meta = {
    fr: {
      title: "Politique de Remboursement",
      description:
        "Garantie satisfait ou remboursé de 14 jours pour CineRename Pro : modalités de demande et conditions.",
    },
    es: {
      title: "Política de Reembolso y Garantía de 14 Días",
      description:
        "Garantía de reembolso de 14 días para CineRename Pro: conozca los términos, condiciones y el proceso ágil de solicitud sin complicaciones.",
    },
    zh: {
      title: "退款政策与 14 天退款保证",
      description:
        "CineRename Pro 购买无后顾之忧：提供 14 天内无条件全额退款保证，详细了解退款申请资格、凭据要求与快速原路返还审核处理流程。",
    },
    de: {
      title: "Rückerstattungsrichtlinie & 14-Tage-Garantie",
      description:
        "14-Tage-Geld-zurück-Garantie für CineRename Pro: Voraussetzungen, Ablauf und unkomplizierte Rückerstattung über LemonSqueezy.",
    },
    pt: {
      title: "Política de Reembolso e Garantia de 14 Dias",
      description:
        "Garantia de reembolso de 14 dias para licenças CineRename Pro: conheça as condições e o processo simples de solicitação.",
    },
    it: {
      title: "Politica di Rimborso e Garanzia di 14 Giorni",
      description:
        "Garanzia soddisfatti o rimborsati di 14 giorni per le licenze CineRename Pro: requisiti, condizioni e procedura semplice di rimborso.",
    },
    ja: {
      title: "返金ポリシーと14日間返金保証",
      description:
        "CineRename Pro ライセンスの14日間返金保証ポリシー：対象条件、LemonSqueezy 経由の申請手順、返金方法をご案内します。",
    },
    en: {
      title: "Refund Policy and 14-Day Guarantee",
      description:
        "14-day money-back guarantee policy for CineRename Pro licenses: learn about refund eligibility, terms, and our fast hassle-free process.",
    },
  }[locale as "fr" | "es" | "zh" | "de" | "pt" | "it" | "ja"] ?? {
    title: "Refund Policy and 14-Day Guarantee",
    description:
      "14-day money-back guarantee policy for CineRename Pro licenses: learn about refund eligibility, terms, and our fast hassle-free process.",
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

export default async function RefundPage({ params }: Props) {
  const { locale } = await params;

  const enLabels = {
    home: "Home",
    title: "Refund Policy",
    effectiveDate: "Effective Date: April 2026",
    intro: "We want you to feel confident when purchasing a CineRename Pro license.",
    guaranteeTitle: "14-Day Money-Back Guarantee",
    g1: "You may request a full refund within 14 days of purchase if you are not satisfied, no questions asked.",
    g2: "Refund requests can be submitted directly via the link on your LemonSqueezy receipt.",
    g3: "Refunds will be issued directly to your original payment method.",
    g4: "After 14 days, all sales are final.",
    freeNote: "The free version of CineRename remains fully usable without a purchase, so you can always evaluate the app before considering a Pro license.",
    contactTitle: "Contact Us",
    contactIntro: "For any questions about refunds, contact us at ",
  };

  const labels = {
    fr: {
      home: "Accueil",
      title: "Politique de Remboursement",
      effectiveDate: "Date d'effet : Avril 2026",
      intro: "Nous voulons que vous achetiez votre licence CineRename Pro en toute sérénité.",
      guaranteeTitle: "Garantie satisfait ou remboursé de 14 jours",
      g1: "Vous pouvez demander un remboursement intégral dans les 14 jours suivant votre achat sans justification.",
      g2: "La demande de remboursement s'effectue simplement via le lien présent sur votre reçu LemonSqueezy.",
      g3: "Le remboursement est crédité sur votre moyen de paiement d'origine.",
      g4: "Au-delà de 14 jours, l'achat devient définitif.",
      freeNote: "La version gratuite de CineRename reste toujours utilisable pour tester le logiciel avant de passer à une licence Pro.",
      contactTitle: "Contactez-nous",
      contactIntro: "Pour toute question relative aux remboursements, contactez-nous à ",
    },
    es: {
      home: "Inicio",
      title: "Política de Reembolso",
      effectiveDate: "Fecha de vigencia: Abril 2026",
      intro: "Queremos que adquieras tu licencia de CineRename Pro con total confianza y tranquilidad.",
      guaranteeTitle: "Garantía de reembolso de 14 días",
      g1: "Puedes solicitar un reembolso completo dentro de los 14 días posteriores a tu compra, sin necesidad de dar explicaciones.",
      g2: "La solicitud de reembolso se realiza directamente a través del enlace presente en tu recibo de LemonSqueezy.",
      g3: "El importe se devuelve íntegramente al mismo método de pago original.",
      g4: "Transcurridos los 14 días, la compra se considera definitiva.",
      freeNote: "La versión gratuita de CineRename sigue estando disponible en todo momento para probar las capacidades del software antes de adquirir una licencia Pro.",
      contactTitle: "Contáctanos",
      contactIntro: "Para cualquier pregunta sobre reembolsos o facturación, escríbenos a ",
    },
    zh: {
      home: "首页",
      title: "退款政策",
      effectiveDate: "生效日期：2026年4月",
      intro: "我们希望您在购买 CineRename Pro 专业版许可证时享有充分的保障与无忧体验。",
      guaranteeTitle: "14 天无条件全额退款保障",
      g1: "自购买之日起 14 天内，若产品未能满足您的预期，您均可申请全额退款，无需任何繁琐理由。",
      g2: "您只需通过 LemonSqueezy 订单确认邮件收据中的售后链接直接发起退款申请。",
      g3: "款项将按原路退还至您支付时使用的银行卡或支付渠道账户中。",
      g4: "超过 14 天后，订单即被视为最终成交。",
      freeNote: "CineRename 始终提供功能充裕的免费试用版本，您可在购买专业版许可证之前自由下载验证实际效果。",
      contactTitle: "联系支持",
      contactIntro: "如有关于退款或账单的任何问题，请发送邮件至 ",
    },
    de: {
      home: "Startseite",
      title: "Rückerstattungsrichtlinie",
      effectiveDate: "Stand: April 2026",
      intro: "Wir möchten, dass Sie Ihre CineRename-Pro-Lizenz mit voller Sicherheit erwerben können.",
      guaranteeTitle: "14-Tage-Geld-zurück-Garantie",
      g1: "Sie können innerhalb von 14 Tagen nach dem Kauf ohne Angabe von Gründen eine vollständige Rückerstattung beantragen.",
      g2: "Rückerstattungsanfragen lassen sich direkt über den Link auf Ihrem LemonSqueezy-Beleg stellen.",
      g3: "Die Rückerstattung erfolgt direkt auf die ursprünglich verwendete Zahlungsmethode.",
      g4: "Nach Ablauf von 14 Tagen sind alle Käufe endgültig.",
      freeNote: "Die kostenlose Version von CineRename bleibt jederzeit ohne Kauf nutzbar, sodass Sie die App vor dem Kauf einer Pro-Lizenz in Ruhe testen können.",
      contactTitle: "Kontakt",
      contactIntro: "Bei Fragen zu Rückerstattungen schreiben Sie uns bitte an ",
    },
    pt: {
      home: "Início",
      title: "Política de Reembolso",
      effectiveDate: "Data de vigência: Abril de 2026",
      intro: "Queremos que você adquira sua licença do CineRename Pro com total tranquilidade.",
      guaranteeTitle: "Garantia de reembolso de 14 dias",
      g1: "Você pode solicitar reembolso integral em até 14 dias após a compra caso não fique satisfeito, sem burocracia.",
      g2: "A solicitação de reembolso pode ser feita diretamente pelo link presente no seu recibo da LemonSqueezy.",
      g3: "O valor é estornado diretamente para o seu método de pagamento original.",
      g4: "Após 14 dias, todas as compras são definitivas.",
      freeNote: "A versão gratuita do CineRename continua utilizável sem necessidade de compra, permitindo testar o aplicativo antes de optar por uma licença Pro.",
      contactTitle: "Fale conosco",
      contactIntro: "Para dúvidas sobre reembolsos ou cobranças, escreva para ",
    },
    it: {
      home: "Home",
      title: "Politica di Rimborso",
      effectiveDate: "Data di entrata in vigore: Aprile 2026",
      intro: "Desideriamo che tu possa acquistare la licenza CineRename Pro in totale serenità.",
      guaranteeTitle: "Garanzia soddisfatti o rimborsati di 14 giorni",
      g1: "Puoi richiedere un rimborso completo entro 14 giorni dall'acquisto se non sei soddisfatto, senza alcuna giustificazione.",
      g2: "Le richieste di rimborso possono essere inviate direttamente tramite il link presente nella ricevuta LemonSqueezy.",
      g3: "Il rimborso viene riaccreditato direttamente sul metodo di pagamento originale.",
      g4: "Trascorsi 14 giorni, l'acquisto diventa definitivo.",
      freeNote: "La versione gratuita di CineRename resta sempre utilizzabile senza acquisto, così puoi valutare l'app prima di passare a una licenza Pro.",
      contactTitle: "Contattaci",
      contactIntro: "Per qualsiasi domanda sui rimborsi, contattaci all'indirizzo ",
    },
    ja: {
      home: "ホーム",
      title: "返金ポリシー",
      effectiveDate: "発効日：2026年4月",
      intro: "CineRename Pro ライセンスを安心してご購入いただけるよう、明確な返金保証をご用意しています。",
      guaranteeTitle: "14日間返金保証",
      g1: "ご満足いただけない場合、ご購入から14日以内であれば理由を問わず全額返金をご申請いただけます。",
      g2: "返金申請は、LemonSqueezy の領収書メールに記載されたリンクから直接行えます。",
      g3: "返金は元の決済方法へ直接払い戻されます。",
      g4: "14日を経過した後は、すべての購入が確定となります。",
      freeNote: "CineRename の無料版は購入なしで利用できるため、Pro ライセンスをご検討いただく前にいつでも動作をお試しいただけます。",
      contactTitle: "お問い合わせ",
      contactIntro: "返金に関するご質問は、以下のメールアドレスまでご連絡ください：",
    },
    en: enLabels,
  }[locale as "fr" | "es" | "zh" | "de" | "pt" | "it" | "ja"] ?? enLabels;

  const siteUrl = getSiteUrl();
  const breadcrumbJsonLd = getSimpleBreadcrumbJsonLd({
    locale,
    name: labels.title,
    currentUrl: `${siteUrl}${locale === "en" ? "" : `/${locale}`}/refund`,
  });

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <script
        id="refund-breadcrumb-schema"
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
            {labels.guaranteeTitle}
          </h2>

          <ul className="list-disc list-inside mb-6 space-y-3">
            <li>{labels.g1}</li>
            <li>{labels.g2}</li>
            <li>{labels.g3}</li>
            <li>{labels.g4}</li>
          </ul>

          <p className="mb-6">
            {labels.freeNote}
          </p>

          <h2 className="text-2xl font-semibold text-foreground mt-8 mb-4">
            {labels.contactTitle}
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
