/**
 * The root layout serializes its messages into every page's RSC payload for client components.
 * Only keys read by global shell components (Header, Footer, not-found) belong in the shared
 * payload (~1.4 KB). Every page-specific client namespace is injected on demand via
 * <ScopedMessages> (or ComparisonPageWithMessages) so internal pages stay lean.
 */
const GLOBAL_CLIENT_KEYS = new Set(["nav", "footer", "notFound"]);

export function pickSharedClientMessages<T extends Record<string, unknown>>(messages: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(messages).filter(([key]) => GLOBAL_CLIENT_KEYS.has(key)),
  ) as Partial<T>;
}

export function pickClientMessages<T extends Record<string, unknown>>(
  messages: T,
  namespaces: readonly string[],
): Partial<T> {
  const allowed = new Set(namespaces);
  return Object.fromEntries(
    Object.entries(messages).filter(([key]) => allowed.has(key)),
  ) as Partial<T>;
}
