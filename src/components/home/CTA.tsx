import * as React from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowRight } from 'lucide-react';

export function CTA() {
  const t = useTranslations('CTA');
  const locale = useLocale();

  return (
    <section className="relative overflow-hidden bg-brand-deep py-20 text-white sm:py-24">
      {/* Decorative waves */}
      <div className="pointer-events-none absolute inset-0 bg-wave-pattern opacity-40" />
      <div className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-amber-warm/15 blur-3xl" />

      <div className="container-content relative text-center">
        <h2 className="mx-auto max-w-2xl text-2xl font-bold text-white sm:text-3xl">
          {t('title')}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80">
          {t('subtitle')}
        </p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href={`/${locale}/join`} className="btn bg-amber-warm text-brand-800 shadow-soft hover:bg-amber-300 hover:-translate-y-0.5">
            {t('primaryBtn')}
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href={`/${locale}/contact`} className="btn-light">
            {t('secondaryBtn')}
          </Link>
        </div>
      </div>
    </section>
  );
}
