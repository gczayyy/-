import * as React from 'react';
import Link from 'next/link';
import { useTranslations, useLocale } from 'next-intl';
import { ArrowUpRight } from 'lucide-react';
import { SocialIcon } from '@/components/SocialIcon';
import { socialChannels } from '@/lib/social';

export function ConnectPreview() {
  const t = useTranslations('Connect');
  const locale = useLocale();
  const platforms = t.raw('platforms') as Record<string, string>;

  // Show a curated subset on the homepage (max 6)
  const featured = socialChannels.slice(0, 6);

  return (
    <section className="section bg-brand-50">
      <div className="container-content">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">{t('eyebrow')}</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{t('title')}</h2>
            <p className="mt-4 text-ink/70">{t('subtitle')}</p>
          </div>
          <Link
            href={`/${locale}/connect`}
            className="shrink-0 inline-flex items-center gap-1 text-sm font-semibold text-brand-deep transition hover:gap-2"
          >
            {t('visitBtn')}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {featured.map((ch) => (
            <a
              key={ch.id}
              href={ch.url}
              target={ch.url.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="card card-hover group flex flex-col items-center justify-center gap-3 py-7 text-center"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-deep transition group-hover:bg-brand-deep group-hover:text-white">
                <SocialIcon platform={ch.platform} className="h-6 w-6" />
              </span>
              <span className="text-xs font-semibold text-ink/80">
                {platforms[ch.platform]}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
