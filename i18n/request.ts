import {getRequestConfig} from 'next-intl/server';
import {routing} from './routing';
import overrides from '../messages/overrides.json';

type MessageRecord = Record<string, unknown>;

function isPlainObject(value: unknown): value is MessageRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeMonthlyPriceString(text: string): string {
  return text
    .replaceAll('€1 per month (1 EUR)', '€2 per month (2 EUR)')
    .replaceAll('1 € pro Monat (1 EUR)', '2 € pro Monat (2 EUR)')
    .replaceAll('1 € par mois (1 EUR)', '2 € par mois (2 EUR)')
    .replaceAll('1 € par mois', '2 € par mois')
    .replaceAll('1 € al mes (1 EUR)', '2 € al mes (2 EUR)')
    .replaceAll('1 € al mes', '2 € al mes')
    .replaceAll('€1 al mese (1 EUR)', '€2 al mese (2 EUR)')
    .replaceAll('€1 al mese', '€2 al mese')
    .replaceAll('€1 por mês (1 EUR)', '€2 por mês (2 EUR)')
    .replaceAll('€1 por mês', '€2 por mês')
    .replaceAll('€1 ao mês (1 EUR)', '€2 ao mês (2 EUR)')
    .replaceAll('€1 ao mês', '€2 ao mês')
    .replaceAll('月額€1（1 EUR）', '月額€2（2 EUR）')
    .replaceAll('月額€1', '月額€2')
    .replaceAll('每月 1 €', '每月 2 €')
    .replaceAll('1 €/mois', '2 €/mois')
    .replaceAll('1 €/Monat', '2 €/Monat')
    .replaceAll('1 €/mes', '2 €/mes')
    .replaceAll('1 €/月', '2 €/月')
    .replaceAll('€1/month', '€2/month')
    .replaceAll('€1/mo', '€2/mo')
    .replaceAll('€1/mese', '€2/mese')
    .replaceAll('€1/mês', '€2/mês')
    .replaceAll('€1/月', '€2/月')
    .replaceAll('10x cheaper (€2/mo', '5x cheaper (€2/mo')
    .replaceAll('10x Cheaper (€2/mo', '5x Cheaper (€2/mo')
    .replaceAll('10x günstiger (2 €/Monat', '5x günstiger (2 €/Monat')
    .replaceAll('10x moins cher (2 €/mois', '5x moins cher (2 €/mois')
    .replaceAll('10x más económico (2 €/mes', '5x más económico (2 €/mes')
    .replaceAll('10 veces más barato (2 €/mes', '5 veces más barato (2 €/mes')
    .replaceAll('10 volte più economico (€2/mese', '5 volte più economico (€2/mese')
    .replaceAll('10x mais barato (€2/mês', '5x mais barato (€2/mês')
    .replaceAll('10 vezes mais barato (€2/mês', '5 vezes mais barato (€2/mês')
    .replaceAll('最高省 10 倍费用（€2/月', '最高省 5 倍费用（€2/月')
    .replaceAll('最大10分の1の価格（月額€2', '最大5分の1の価格（月額€2');
}

function normalizeMessages(value: unknown): unknown {
  if (typeof value === 'string') {
    return normalizeMonthlyPriceString(value);
  }
  if (Array.isArray(value)) {
    return value.map(normalizeMessages);
  }
  if (isPlainObject(value)) {
    const out: MessageRecord = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = normalizeMessages(v);
    }
    return out;
  }
  return value;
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

  const rawBase = (await import(`../messages/${locale}.json`)).default as MessageRecord;
  const baseMessages = normalizeMessages(rawBase) as MessageRecord;
  const localeOverrides = (overrides as Record<string, MessageRecord>)[locale];

  return {
    locale,
    messages: localeOverrides ? deepMerge(baseMessages, localeOverrides) : baseMessages
  };
});
