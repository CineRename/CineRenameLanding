import { Metadata } from "next";
import { getTranslations } from 'next-intl/server';
import dynamic from 'next/dynamic';
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HomeDemo from "@/components/HomeDemo";
import VideoDemo from "@/components/VideoDemo";
import Footer from "@/components/Footer";
import AtAGlance from "@/components/AtAGlance";
import ScopedMessages from "@/components/ScopedMessages";

const SocialProof = dynamic(() => import("@/components/SocialProof"));
const ProcessSteps = dynamic(() => import("@/components/ProcessSteps"));
const PerksGrid = dynamic(() => import("@/components/PerksGrid"));
const ComparisonFilebot = dynamic(() => import("@/components/ComparisonFilebot"));
const FAQ = dynamic(() => import("@/components/FAQ"));
const Contact = dynamic(() => import("@/components/Contact"));
const Testimonials = dynamic(() => import("@/components/Testimonials"));
const FinalCTA = dynamic(() => import("@/components/FinalCTA"));

import { getSeoMetadata, getSocialMetadata, formatMetaTitle } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import { getSoftwareApplicationJsonLd, getVideoDemoJsonLd } from "@/lib/product";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });
  const seo = getSeoMetadata(locale, '/');

  return {
    title: formatMetaTitle(t('title')),
    description: t('description'),
    alternates: seo.alternates,
    ...getSocialMetadata({
      locale,
      title: t('title'),
      description: t('description'),
      url: seo.url,
    }),
  };
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const tFaq = await getTranslations({ locale, namespace: 'faq' });
  const tSeo = await getTranslations({ locale, namespace: 'seo' });
  const tVideo = await getTranslations({ locale, namespace: 'videoDemo' });
  const siteUrl = getSiteUrl();

  const faqItems = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((idx) => ({
    "@type": "Question",
    name: tFaq(`questions.${idx}.q`),
    acceptedAnswer: {
      "@type": "Answer",
      text: tFaq(`questions.${idx}.a`).replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"),
    },
  }));

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems,
  };
  const softwareJsonLd = getSoftwareApplicationJsonLd({
    siteUrl,
    locale,
    description: tSeo('description'),
  });
  const videoJsonLd = getVideoDemoJsonLd({
    siteUrl,
    name: tVideo('schemaTitle'),
    description: tVideo('subtitle'),
  });

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        id="schema-software"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <script
        id="schema-video"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      <script
        id="ld-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <main>
        <ScopedMessages
          namespaces={[
            "hero",
            "homeDemo",
            "videoDemo",
            "socialProof",
            "processSteps",
            "howItWorks",
            "perksGrid",
            "comparisonFilebot",
            "atAGlance",
            "faq",
            "testimonials",
            "contact",
            "finalCTA",
          ]}
        >
          <Hero />
          <HomeDemo />
          <ProcessSteps />
          <VideoDemo className="bg-surface" />
          <SocialProof />
          <PerksGrid />
          <ComparisonFilebot showFaq={false} />
          <AtAGlance />
          <FAQ />
          <Testimonials />
          <Contact />
          <FinalCTA />
        </ScopedMessages>
      </main>
      <Footer />
    </div>
  );
}
