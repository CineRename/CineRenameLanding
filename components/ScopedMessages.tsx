import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { pickClientMessages } from "@/lib/client-messages";

type Props = {
  namespaces: readonly string[];
  children: React.ReactNode;
};

/**
 * Server wrapper that scopes NextIntlClientProvider messages to only the namespaces
 * read by client components inside a specific page, keeping every route's HTML payload lean.
 */
export default async function ScopedMessages({ namespaces, children }: Props) {
  const messages = (await getMessages()) as Record<string, unknown>;
  return (
    <NextIntlClientProvider messages={pickClientMessages(messages, namespaces)}>
      {children}
    </NextIntlClientProvider>
  );
}
