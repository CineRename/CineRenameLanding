"use client";
import React, { useEffect, useRef, Suspense, useState } from "react";
import {
  Check,
  Shield,
  Zap,
  Download,
  Flame,
  Gem,
  FlaskConical,
  Lock,
  BadgeDollarSign,
  Calendar,
  Crown,
  Mail,
} from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import { usePathname } from "next/navigation";
import { useAttribution } from "@/hooks/useAttribution";
import { trackEvent } from "@/lib/tracking";

const CHECKOUT_URLS = {
  monthly:
    process.env.NEXT_PUBLIC_LEMONSQUEEZY_MONTHLY_URL ||
    "https://store.cinerename.app/checkout/buy/eb75b5b5-35c4-4cbc-9706-07f8c3f23384",
  annual:
    process.env.NEXT_PUBLIC_LEMONSQUEEZY_ANNUAL_URL ||
    "https://store.cinerename.app/checkout/buy/1c0c102c-d4f2-4c83-a097-ecffd3c87add",
  lifetime:
    process.env.NEXT_PUBLIC_LEMONSQUEEZY_LIFETIME_URL ||
    "https://store.cinerename.app/checkout/buy/c8b7ccf1-197c-48ee-9a1a-646a2f843f41",
};

// Inner component that uses hooks
const PricingContent = ({ asHeading = "h2" }) => {
  const HeadingTag = asHeading;
  const t = useTranslations();
  const pathname = usePathname();
  const currentLocale = useLocale();
  const prefix = currentLocale === 'en' ? '' : `/${currentLocale}`;
  const { buildLemonSqueezyUrl } = useAttribution();
  const rootRef = useRef(null);

  const [dynamicPrices, setDynamicPrices] = useState(null);

  useEffect(() => {
    fetch("/api/pricing")
      .then((res) => res.json())
      .then((data) => {
        if (!data.error) setDynamicPrices(data);
      })
      .catch(console.error);
  }, []);

  const formatPrice = (baseString, dynamicPrice) => {
    if (!dynamicPrice) return baseString;
    const localizedPrice = ["fr", "es"].includes(currentLocale)
      ? dynamicPrice.replace(".", ",")
      : dynamicPrice;
    return baseString.replace(/[\d.,]+/, localizedPrice);
  };

  const freePlan = {
    name: t("pricing.plans.free.title"),
    price: t("pricing.plans.free.price"),
    period: t("pricing.plans.free.period"),
    description: t("pricing.plans.free.billing"),
    features: t.raw("pricing.plans.free.features") || [],
    limitation: t("pricing.plans.free.limitation"),
  };

  const plans = [
    {
      id: "monthly",
      name: t("pricing.plans.monthly.title"),
      icon: Calendar,
      price: formatPrice(t("pricing.plans.monthly.price"), dynamicPrices?.monthly),
      period: t("pricing.plans.monthly.period"),
      description: t("pricing.plans.monthly.billing"),
      features: t.raw("pricing.plans.monthly.features") || [],
      popular: false,
      checkoutUrl: CHECKOUT_URLS.monthly,
    },
    {
      id: "annual",
      name: t("pricing.plans.annual.title"),
      icon: Gem,
      price: formatPrice(t("pricing.plans.annual.price"), dynamicPrices?.annual),
      period: t("pricing.plans.annual.period"),
      description: t("pricing.plans.annual.billing"),
      features: t.raw("pricing.plans.annual.features") || [],
      popular: false,
      discountBadge: "-79 %",
      checkoutUrl: CHECKOUT_URLS.annual,
    },
    {
      id: "lifetime",
      name: t("pricing.plans.lifetime.title"),
      icon: Crown,
      price: formatPrice(t("pricing.plans.lifetime.price"), dynamicPrices?.lifetime),
      originalPrice: t("pricing.plans.lifetime.originalPrice"),
      period: t("pricing.plans.lifetime.period"),
      description: t("pricing.plans.lifetime.earlyBird"),
      features: t.raw("pricing.plans.lifetime.features") || [],
      popular: true,
      badge: t("pricing.plans.lifetime.badge"),
      checkoutUrl: CHECKOUT_URLS.lifetime,
    },
  ];

  // PostHog: track when pricing section becomes visible
  useEffect(() => {
    const section = rootRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            trackEvent("pricing_viewed");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={rootRef}
      id="pricing"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-surface"
    >
      <div className="max-w-6xl mx-auto">
        {/* Visible Breadcrumb */}
        {asHeading === "h1" && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-400">
              <li>
                <Link href="/" className="hover:text-primary-300 transition-colors">
                  {currentLocale === "fr" ? "Accueil" : currentLocale === "es" ? "Inicio" : currentLocale === "zh" ? "首页" : "Home"}
                </Link>
              </li>
              <li aria-hidden="true" className="text-gray-600">/</li>
              <li className="text-primary-400 font-medium" aria-current="page">
                {t("pricing.title")}
              </li>
            </ol>
          </nav>
        )}

        <div className="text-center mb-12">
          <HeadingTag
            data-animate="pricing-title"
            className="text-2xl sm:text-3xl lg:text-4xl 2xl:text-5xl mx-auto font-bold text-foreground mb-4 overflow-hidden"
          >
            {t("pricing.title")}
          </HeadingTag>
          <p data-animate="pricing-subtitle" className="text-xl text-gray-300">
            {t("pricing.subtitle")}
          </p>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <div
            data-animate="pricing-badge-item"
            className="flex items-center gap-2 bg-secondary-500/10 text-secondary-300 px-4 py-2.5 rounded-full text-sm font-semibold border border-secondary-500/30"
          >
            <FlaskConical className="w-4 h-4" />
            {t("pricing.benefits.freeTry")}
          </div>
          <div
            data-animate="pricing-badge-item"
            className="flex items-center gap-2 bg-primary-500/10 text-primary-300 px-4 py-2.5 rounded-full text-sm font-semibold border border-primary-500/30"
          >
            <Lock className="w-4 h-4" />
            {t("pricing.benefits.payExport")}
          </div>
          <div
            data-animate="pricing-badge-item"
            className="flex items-center gap-2 bg-surface-elevated text-gray-200 px-4 py-2.5 rounded-full text-sm font-semibold border border-border"
          >
            <BadgeDollarSign className="w-4 h-4" />
            {t("pricing.benefits.moneyBack")}
          </div>
        </div>

        {/* Free plan banner */}
        <div data-animate="pricing-card" className="mb-8 max-w-4xl mx-auto">
          <div className="bg-surface-elevated rounded-3xl shadow-xl border border-secondary-500/40 shadow-secondary-500/10 overflow-hidden">
            <div className="p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6">
              <div className="text-center md:text-left md:min-w-[160px]">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  <span className="inline-flex items-center gap-2">
                    <Download className="w-5 h-5 text-secondary-400" />
                    {freePlan.name}
                  </span>
                </h2>
                <span className="text-4xl font-black text-foreground">{freePlan.price}</span>
                <p className="text-gray-400 mt-1">{freePlan.period}</p>
                <p className="text-sm font-semibold text-secondary-400">{freePlan.description}</p>
              </div>

              <div className="flex-1 flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-start">
                {freePlan.features.map((feature, idx) => (
                  <span key={idx} className="flex items-center text-gray-200">
                    <Check className="h-4 w-4 text-secondary-400 mr-2 flex-shrink-0" />
                    {feature}
                  </span>
                ))}
                {freePlan.limitation && (
                  <span className="flex items-center text-gray-500">
                    <Lock className="h-4 w-4 mr-2 flex-shrink-0" />
                    {freePlan.limitation}
                  </span>
                )}
              </div>

              <div className="text-center md:text-right shrink-0">
                <Link
                  href="/download"
                  onClick={() => trackEvent("clic_bouton_prix", { plan: "free", action: "download_trial" })}
                  className="inline-block px-8 py-4 rounded-xl font-bold text-lg shadow-lg bg-gradient-to-r from-secondary-500 to-secondary-600 text-secondary-foreground hover:from-secondary-600 hover:to-secondary-700 hover:shadow-xl transition-all"
                >
                  {t("pricing.downloadFree")}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Paid plans grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div key={index} className="relative" data-animate="pricing-card">
              {/* Badge */}
              {plan.badge && (
                <div
                  data-animate="pricing-badge"
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                >
                  <span className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                    {plan.badge}
                  </span>
                </div>
              )}

              {/* Card */}
              <div
                className={`bg-surface-elevated rounded-3xl shadow-xl border ${
                  plan.popular
                    ? "border-primary-500 shadow-primary-500/20"
                    : "border-border"
                } overflow-hidden h-full`}
              >
                <div className="p-8">
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-foreground mb-4">
                      <span className="inline-flex flex-wrap items-center justify-center gap-2">
                        <plan.icon
                          data-animate="pricing-icon"
                          className={`w-5 h-5 ${
                            plan.popular ? "text-primary-400" : "text-gray-400"
                          }`}
                        />
                        {plan.name}
                        {plan.discountBadge && (
                          <span className="rounded-full bg-primary-500/12 px-2 py-0.5 text-[11px] font-black leading-none text-primary-300 ring-1 ring-primary-500/25">
                            {plan.discountBadge}
                          </span>
                        )}
                      </span>
                    </h2>
                    <div className="flex items-baseline justify-center gap-2">
                      <span
                        data-animate="pricing-price"
                        className="text-5xl font-black text-foreground"
                      >
                        {plan.price}
                        <span className="text-xl font-medium text-gray-400 align-top ml-1">*</span>
                      </span>
                      {plan.originalPrice && plan.originalPrice !== plan.price && (
                        <span
                          data-animate="pricing-original"
                          className="text-xl text-gray-500 line-through"
                        >
                          {plan.originalPrice}
                        </span>
                      )}
                    </div>
                    <p
                      data-animate="pricing-period"
                      className="text-lg text-gray-400 mt-2"
                    >
                      {plan.period}
                    </p>
                    <p
                      data-animate="pricing-desc"
                      className={`text-sm font-semibold mt-1 ${
                        plan.popular ? "text-primary-400" : "text-gray-400"
                      }`}
                    >
                      {plan.description}
                    </p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li
                        key={idx}
                        data-animate="pricing-feature"
                        className="flex items-center"
                      >
                        <Check className="h-5 w-5 text-secondary-400 mr-3 flex-shrink-0" />
                        <span className="text-gray-200">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    data-animate="pricing-button"
                    href="/download"
                    onClick={() => trackEvent("clic_bouton_prix", { plan: plan.id, action: "download_trial" })}
                    className={`block w-full text-center py-4 rounded-xl font-bold text-lg shadow-lg transition-all ${
                      plan.popular
                        ? "bg-gradient-to-r from-primary-500 to-primary-600 text-primary-foreground hover:from-primary-600 hover:to-primary-700 hover:shadow-xl"
                        : "bg-surface text-foreground hover:bg-gray-800 border border-border hover:shadow-lg"
                    }`}
                  >
                    {t("pricing.downloadTrial")}
                  </Link>
                  <p
                    data-animate="pricing-subtext"
                    className="mt-3 text-center text-sm text-gray-400"
                  >
                    {t("pricing.alreadyTried")}{" "}
                    <a
                      href={buildLemonSqueezyUrl(plan.checkoutUrl)}
                      onClick={() => trackEvent("clic_bouton_prix", { plan: plan.id, action: "buy_license" })}
                      className="text-primary-300 underline hover:no-underline"
                    >
                      {t("pricing.buyLicense")}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tax Note Footnote */}
        <div className="mt-8 text-center max-w-2xl mx-auto">
          <p className="text-sm text-gray-400 bg-surface-elevated px-4 py-2 rounded-full inline-block border border-border/50">
            * <span className="text-gray-300">{t("pricing.taxIncluded")}</span>
          </p>
        </div>

        {/* Delivery Note */}
        <div className="mt-6 text-center max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-gray-400 bg-surface-elevated/50 px-6 py-4 rounded-2xl border border-border">
          <Mail className="w-5 h-5 text-primary-400 flex-shrink-0" />
          <p className="text-sm font-medium">{t("pricing.deliveryNote")}</p>
        </div>

        {/* Bottom CTA removed to reduce redundancy with freemium flow */}
      </div>
    </section>
  );
};

// Wrapper component with Suspense for useSearchParams
const Pricing = ({ asHeading = "h2" }) => {
  return (
    <Suspense fallback={<PricingFallback />}>
      <PricingContent asHeading={asHeading} />
    </Suspense>
  );
};

// Fallback component while loading
const PricingFallback = () => {
  return (
    <section
      id="pricing"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-surface"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="h-12 bg-surface-elevated rounded w-64 mx-auto mb-4 animate-pulse" />
          <div className="h-6 bg-surface-elevated rounded w-96 mx-auto animate-pulse" />
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-surface-elevated rounded-3xl shadow-xl border border-border p-8">
              <div className="h-8 bg-surface rounded w-32 mx-auto mb-4 animate-pulse" />
              <div className="h-12 bg-surface rounded w-24 mx-auto mb-4 animate-pulse" />
              <div className="space-y-3">
                {[1, 2, 3, 4].map((j) => (
                  <div key={j} className="h-5 bg-surface rounded animate-pulse" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
