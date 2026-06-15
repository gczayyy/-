import * as React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHeader } from '@/components/PageHeader';
import { Mission as MissionSection } from '@/components/home/Mission';
import { siteConfig } from '@/lib/config/site';
import {
  ShieldCheck,
  MapPin,
  CalendarDays,
  Building2,
  Footprints,
  Sparkles,
  Users,
} from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'About' });
  return { title: t('title'), description: t('lead') };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('About');
  const reg = t.raw('registrationItems') as Record<string, string>;
  const approaches = t.raw('approach') as Array<{ title: string; desc: string }>;

  const regCards = [
    { icon: ShieldCheck, label: reg.law, value: reg.lawValue },
    { icon: MapPin, label: reg.address, value: reg.addressValue },
    { icon: CalendarDays, label: reg.founded, value: reg.foundedValue },
    { icon: Building2, label: reg.nature, value: reg.natureValue },
  ];

  const approachIcons = [Footprints, Sparkles, Users];

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} subtitle={t('lead')} />

      {/* Story */}
      <section className="section bg-cream">
        <div className="container-content">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-brand-deep sm:text-3xl">
              {t('storyTitle')}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/75 sm:text-lg">
              {t('story')}
            </p>
          </div>
        </div>
      </section>

      {/* Beliefs / approach */}
      <section className="section bg-white">
        <div className="container-content">
          <div className="max-w-2xl">
            <p className="eyebrow">{t('approachTitle')}</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">{t('approachTitle')}</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {approaches.map((a, idx) => {
              const Icon = approachIcons[idx % approachIcons.length];
              return (
                <article key={idx} className="card card-hover">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-deep">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-brand-deep">{a.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/65">{a.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mission (reuses home section) */}
      <MissionSection />

      {/* Registration */}
      <section className="section bg-brand-50">
        <div className="container-content">
          <div className="max-w-2xl">
            <p className="eyebrow">{t('registrationTitle')}</p>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              {siteConfig.shortName}
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {regCards.map(({ icon: Icon, label, value }) => (
              <div key={label} className="card">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-deep">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink/45">
                  {label}
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-ink/85">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
