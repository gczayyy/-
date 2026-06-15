import * as React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import Link from 'next/link';
import { PageHeader } from '@/components/PageHeader';
import { ServiceIcon } from '@/components/ServiceIcon';
import { resources } from '@/lib/social';
import { Download } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'ServicesPage' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const localeKey = locale as 'zh-HK' | 'zh-CN' | 'en';

  const t = await getTranslations('ServicesPage');

  const items = (await getTranslations('Services')).raw('items') as Array<{
    id: string;
    title: string;
    desc: string;
    icon: string;
  }>;

  const sections = t.raw('sections') as Record<
    string,
    { title: string; desc: string }
  >;

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

      {/* Resource banner */}
      <section className="bg-amber-50">
        <div className="container-content flex flex-col items-start justify-between gap-4 py-6 sm:flex-row sm:items-center">
          <p className="text-sm font-medium text-ink/75">
            📖 {sections.migrant.title}
          </p>
          <Link
            href={resources.migrantGuide[localeKey]}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-clay-red px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-clay-500"
          >
            <Download className="h-4 w-4" />
            {t('resourceCta')}
          </Link>
        </div>
      </section>

      {/* Service detail sections */}
      <section className="section bg-cream">
        <div className="container-content space-y-16">
          {items.map((item, idx) => {
            const detail = sections[item.id];
            const isAlt = idx % 2 === 1;
            return (
              <div
                key={item.id}
                id={item.id}
                className="scroll-mt-24 grid items-center gap-8 lg:grid-cols-2"
              >
                {/* Visual */}
                <div
                  className={`relative flex aspect-[4/3] items-center justify-center rounded-3xl bg-gradient-to-br ${
                    isAlt
                      ? 'from-amber-50 to-brand-50'
                      : 'from-brand-50 to-amber-50'
                  } ${isAlt ? 'lg:order-2' : ''}`}
                >
                  <span className="flex h-24 w-24 items-center justify-center rounded-2xl bg-white text-brand-deep shadow-card">
                    <ServiceIcon name={item.icon} className="h-12 w-12" />
                  </span>
                  <span className="absolute right-6 top-5 font-mono text-6xl font-bold text-brand-100">
                    0{idx + 1}
                  </span>
                </div>

                {/* Text */}
                <div className={isAlt ? 'lg:order-1' : ''}>
                  <p className="eyebrow">{item.title}</p>
                  <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
                    {detail?.title ?? item.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-ink/75">
                    {detail?.desc ?? item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
