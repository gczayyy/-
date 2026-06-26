import * as React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getAllSlugs } from '@/lib/news';

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: 'Not Found' };
  return {
    title: `${article.title} - HKMARISE`,
    description: article.description,
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { locale, slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <main>
      {/* Hero banner */}
      <section className="relative overflow-hidden bg-brand-deep text-white">
        <div className="pointer-events-none absolute inset-0 bg-wave-pattern opacity-40"></div>
        <div className="container-content relative py-12 sm:py-16">
          <Link
            href={`/${locale}/news`}
            className="inline-flex items-center gap-1.5 text-sm text-white/70 transition hover:text-white mb-4"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m12 19-7-7 7-7"/>
              <path d="M19 12H5"/>
            </svg>
            返回新聞中心
          </Link>
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="rounded-full bg-amber-warm/20 px-3 py-0.5 text-xs font-semibold text-amber-warm">
              {article.category}
            </span>
            <span className="text-sm text-white/60">{article.date}</span>
          </div>
          <h1 className="max-w-3xl text-2xl font-bold leading-snug sm:text-3xl md:text-4xl">
            {article.title}
          </h1>
        </div>
      </section>

      {/* Article body */}
      <section className="section bg-cream">
        <div className="container-content max-w-3xl">
          <article
            className="prose-custom"
            dangerouslySetInnerHTML={{ __html: article.bodyHtml }}
          />
        </div>
      </section>
    </main>
  );
}
