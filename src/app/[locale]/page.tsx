import * as React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Hero } from '@/components/home/Hero';
import { Mission } from '@/components/home/Mission';
import { Services } from '@/components/home/Services';
import { ConnectPreview } from '@/components/home/ConnectPreview';
import { News } from '@/components/home/News';
import { CTA } from '@/components/home/CTA';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Hero' });
  return {
    title: 'HKMARISE',
    description: t('subtitle'),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <Hero />
      <Mission />
      <Services />
      <ConnectPreview />
      <News locale={locale} />
      <CTA />
    </>
  );
}
