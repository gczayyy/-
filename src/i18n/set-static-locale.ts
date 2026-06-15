import { setRequestLocale } from 'next-intl/server';

/**
 * Call at the top of every page component in `app/[locale]/...` to enable
 * fully static rendering with next-intl under `output: 'export'`.
 *
 * Without this, next-intl falls back to reading the request headers to infer
 * the locale, which makes the route dynamic and breaks static export.
 */
export async function setStaticLocale(locale: string) {
  // `unstable_setRequestLocale` was renamed to `setRequestLocale` in next-intl v3.22+.
  await setRequestLocale(locale);
}
