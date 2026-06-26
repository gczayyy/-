import { defineRouting } from 'next-intl/routing';

// All supported locales. zh-HK is the default (association is registered in Hong Kong;
// charter Article 39 states the Traditional Chinese version is authoritative).
export const routing = defineRouting({
  locales: ['zh-HK', 'zh-CN', 'en', 'id'],
  defaultLocale: 'zh-HK',
  localePrefix: 'always',
});

export type Locale = (typeof routing.locales)[number];

// Display metadata for the language switcher
export const localeNames: Record<string, { label: string; short: string; full: string }> = {
  'zh-HK': { label: '繁體', short: '繁', full: '繁體中文' },
  'zh-CN': { label: '简体', short: '简', full: '简体中文' },
  en: { label: 'EN', short: 'EN', full: 'English' },
  id: { label: 'ID', short: 'ID', full: 'Bahasa Indonesia' },
};
