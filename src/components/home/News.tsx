import * as React from 'react';
import { useTranslations } from 'next-intl';

export function News() {
  const t = useTranslations('News');
  const items = t.raw('items') as Array<{
    tag: string;
    title: string;
    desc: string;
    date: string;
  }>;

  return (
    <section className="section bg-cream">
      <div className="container-content">
        <div className="max-w-2xl">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{t('title')}</h2>
          <p className="mt-4 text-ink/70">{t('subtitle')}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {items.map((item, idx) => (
            <article
              key={idx}
              className="card card-hover flex gap-5"
            >
              {/* Date block */}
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
                  {item.tag}
                </span>
                <h3 className="mt-2 text-base font-bold text-brand-deep">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
