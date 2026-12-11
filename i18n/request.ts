import {getRequestConfig} from 'next-intl/server';
import {routing} from './routing';
import overrides from '../messages/overrides.json';

type MessageRecord = Record<string, unknown>;

function isPlainObject(value: unknown): value is MessageRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function deepMerge(base: MessageRecord, patch: MessageRecord): MessageRecord {
  const result: MessageRecord = {...base};
  for (const [key, value] of Object.entries(patch)) {
    const existing = result[key];
    if (isPlainObject(existing) && isPlainObject(value)) {
      result[key] = deepMerge(existing, value);
    } else {
      result[key] = value;
    }
  }
  return result;
}

export default getRequestConfig(async ({requestLocale}) => {
  // This typically corresponds to the `[locale]` segment
  let locale = await requestLocale;

  // Ensure that the incoming locale is valid
  if (!locale || !routing.locales.includes(locale as (typeof routing.locales)[number])) {
    locale = routing.defaultLocale;
  }

  const baseMessages = (await import(`../messages/${locale}.json`)).default as MessageRecord;
  const localeOverrides = (overrides as Record<string, MessageRecord>)[locale];

  return {
    locale,
    messages: localeOverrides ? deepMerge(baseMessages, localeOverrides) : baseMessages
  };
});
