import { getTranslations } from "next-intl/server";
import GuidePageClient, {
  type GuideCtaCopy,
  type GuideFaqItem,
  type GuidePageProps,
  type GuideSection,
} from "./GuidePageClient";

export type { GuideCtaCopy, GuideFaqItem, GuidePageProps, GuideSection };

export default async function GuidePage(props: GuidePageProps) {
  const tCta = await getTranslations("guideCta");
  const ctaCopy: GuideCtaCopy = {
    badge: tCta("badge"),
    title: tCta("title"),
    subtitle: tCta("subtitle"),
    button: tCta("button"),
    secondary: tCta("secondary"),
  };

  return <GuidePageClient {...props} ctaCopy={ctaCopy} />;
}
