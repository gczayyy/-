import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';
import { getArticleList, type NewsListItem } from '@/lib/news';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = await getTranslations({ locale: (await params).locale, namespace: 'News' });
  return { title: `${t('title')} - HKMARISE` };
}

export default async function NewsListPage({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'News' });
  const articles: NewsListItem[] = getArticleList();

  return (
    <main>
      {/* Hero banner */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div className="pointer-events-none absolute inset-0 bg-wave-pattern opacity-40"></div>
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-amber-warm/20 blur-3xl"></div>
        <div className="container-content relative py-16 sm:py-20">
          <p className="eyebrow text-amber-warm">{t('eyebrow')}</p>
          <h1 className="mt-3 text-2xl font-bold sm:text-3xl md:text-4xl">{t('title')}</h1>
          <p className="mt-4 max-w-2xl text-base text-white/80">{t('subtitle')}</p>
        </div>
      </section>

      {/* Articles grid */}
      <section className="section bg-cream">
        <div className="container-content">
          {articles.length === 0 ? (
            <p className="text-center text-ink/50">暫無文章</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((article) => (
                <Link
                  key={article.slug}
                  href={`/${locale}/news/${article.slug}`}
                  className="card card-hover flex flex-col"
                >
                  {/* Date + Category header */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center gap-1.5 rounded-lg bg-brand-deep px-3 py-1.5 text-white">
                      <span className="text-xs font-semibold opacity-70">
                        {article.date.split('-')[0]}
                      </span>
                      <span className="text-lg font-bold leading-none">
                        {article.date.split('-')[1]}
                      </span>
                    </div>
                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-warm">
                      {article.category}
                    </span>
                  </div>

                  <h2 className="text-base font-bold text-brand-deep leading-snug">
                    {article.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65 flex-1">
                    {article.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-deep">
                    {t('readMore')}
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14"/>
                      <path d="m12 5 7 7-7 7"/>
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
