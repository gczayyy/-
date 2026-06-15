import * as React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHeader } from '@/components/PageHeader';
import { SocialIcon } from '@/components/SocialIcon';
import { socialChannels, type SocialRegion } from '@/lib/social';
import { ArrowUpRight } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Connect' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function ConnectPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Connect');
  const platforms = t.raw('platforms') as Record<string, string>;

  const regions: { key: SocialRegion; title: string }[] = [
    { key: 'mainland', title: t('regionMainland') },
    { key: 'hk', title: t('regionHK') },
  ];

  function ChannelCard({ ch }: { ch: (typeof socialChannels)[number] }) {
    const isLive = ch.url.startsWith('http');
    return (
      <a
        href={isLive ? ch.url : undefined}
        target={isLive ? '_blank' : undefined}
        rel="noopener noreferrer"
        className={`card group flex flex-col items-start gap-4 ${
          isLive ? 'card-hover cursor-pointer' : 'opacity-80'
        }`}
      >
        <div className="flex w-full items-center justify-between">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-deep transition group-hover:bg-brand-deep group-hover:text-white">
            <SocialIcon platform={ch.platform} className="h-6 w-6" />
          </span>
          {isLive ? (
            <ArrowUpRight className="h-4 w-4 text-amber-warm opacity-0 transition group-hover:opacity-100" />
          ) : (
            <span className="rounded-full bg-ink/5 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink/40">
              {t('comingSoon')}
            </span>
          )}
        </div>
        <div>
          <p className="text-sm font-bold text-brand-deep">
            {platforms[ch.platform]}
          </p>
          <p className="mt-0.5 text-xs text-ink/55">
            {ch.name}
            {ch.handle ? ` · ${ch.handle}` : ''}
          </p>
        </div>
      </a>
    );
  }

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

      <section className="section bg-cream">
        <div className="container-content space-y-14">
          {regions.map((region) => {
            const channels = socialChannels.filter((c) => c.region === region.key);
            return (
              <div key={region.key}>
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-px w-8 bg-amber-warm" />
                  <h2 className="text-lg font-bold text-brand-deep">{region.title}</h2>
                </div>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {channels.map((ch) => (
                    <ChannelCard key={ch.id} ch={ch} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
