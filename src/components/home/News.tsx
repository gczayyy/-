import * as React from 'react';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { getArticleList } from '@/lib/news';

type Props = {
  locale: string;
};

export async function News({ locale }: Props) {
  const t = await getTranslations('News');
  const articles = getArticleList().slice(0, 4);

  return (
    <section className="section bg-cream">
      <div className="container-content">
        <div className="max-w-2xl">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{t('title')}</h2>
          <p className="mt-4 text-ink/70">{t('subtitle')}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {articles.map((item) => (
            <Link
              key={item.slug}
              href={`/${locale}/news/${item.slug}`}
              className="card card-hover flex gap-5"
            >
              <div className="flex w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-deep py-3 text-white">
                <span className="text-[10px] font-semibold uppercase tracking-wider opacity-70">
                  {item.date.split('-')[0]}
                </span>
                <span className="text-xl font-bold leading-none">
                  {item.date.split('-')[1]}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <span className="inline-block rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-warm">
                  {item.category}
                </span>
                <h3 className="mt-2 text-base font-bold text-brand-deep">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href={`/${locale}/news`}
            className="inline-flex items-center gap-2 rounded-full border-2 border-brand-deep px-6 py-2.5 text-sm font-semibold text-brand-deep transition hover:bg-brand-deep hover:text-white"
          >
            {t('viewAll')}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"/>
              <path d="m12 5 7 7-7 7"/>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
