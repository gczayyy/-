import * as React from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { ServiceIcon } from '@/components/ServiceIcon';

export function Services() {
  const t = useTranslations('Services');
  const locale = useLocale();
  const items = t.raw('items') as Array<{
    id: string;
    title: string;
    desc: string;
    icon: string;
  }>;

  return (
    <section className="section bg-white">
      <div className="container-content">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">{t('eyebrow')}</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{t('title')}</h2>
            <p className="mt-4 text-ink/70">{t('subtitle')}</p>
          </div>
          <Link
            href={`/${locale}/services`}
            className="shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-brand-deep transition hover:gap-2"
          >
            {t('learnMore')}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/${locale}/services#${item.id}`}
              className="card card-hover group flex flex-col"
            >
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-amber-50 text-brand-deep">
                <ServiceIcon name={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="text-base font-bold text-brand-deep">{item.title}</h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-ink/65">
                {item.desc}
              </p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-amber-warm opacity-0 transition group-hover:opacity-100">
                {t('learnMore')}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
