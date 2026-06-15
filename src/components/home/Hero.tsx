import * as React from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '@/lib/config/site';

export function Hero() {
  const t = useTranslations('Hero');
  const locale = useLocale();

  return (
    <section className="relative overflow-hidden bg-hero-gradient text-white">
      {/* Decorative wave pattern overlay */}
      <div className="pointer-events-none absolute inset-0 bg-wave-pattern opacity-60" />
      {/* Soft glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber-warm/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-brand-300/20 blur-3xl" />

      <div className="container-content relative py-24 sm:py-32">
        <div className="max-w-3xl">
          <p className="eyebrow text-amber-warm">{t('eyebrow')}</p>
          <h1 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl md:leading-[1.15]">
            {t('title')}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {t('subtitle')}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href={`/${locale}/join`} className="btn bg-amber-warm text-brand-800 shadow-soft hover:bg-amber-300 hover:-translate-y-0.5">
              {t('ctaPrimary')}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href={`/${locale}/services`} className="btn-light">
              {t('ctaSecondary')}
            </Link>
          </div>

          {/* Stats */}
          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-white/15 pt-8">
            {([
              ['stat1Value', 'stat1Label'],
              ['stat2Value', 'stat2Label'],
              ['stat3Value', 'stat3Label'],
            ] as const).map(([v, l]) => (
              <div key={v}>
                <dt className="text-2xl font-bold text-white sm:text-3xl">{t(v)}</dt>
                <dd className="mt-1 text-xs text-white/70 sm:text-sm">{t(l)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
