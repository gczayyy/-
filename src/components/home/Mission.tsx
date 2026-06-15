import * as React from 'react';
import { useTranslations } from 'next-intl';
import { Waves } from 'lucide-react';

export function Mission() {
  const t = useTranslations('Mission');
  // items is an array; pull each field explicitly for type-safety
  const items = t.raw('items') as Array<{ title: string; desc: string }>;

  return (
    <section className="section bg-cream">
      <div className="container-content">
        <div className="max-w-2xl">
          <p className="eyebrow">{t('eyebrow')}</p>
          <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{t('title')}</h2>
          <p className="mt-4 text-ink/70">{t('subtitle')}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((item, idx) => (
            <article key={idx} className="card card-hover group relative overflow-hidden">
              {/* Numbered accent */}
              <div className="mb-5 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-deep">
                  <Waves className="h-5 w-5" />
                </span>
                <span className="font-mono text-3xl font-bold text-brand-50 transition group-hover:text-amber-100">
                  0{idx + 1}
                </span>
              </div>
              <h3 className="text-lg font-bold text-brand-deep">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
