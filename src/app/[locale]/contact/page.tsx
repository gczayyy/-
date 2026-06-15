import * as React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHeader } from '@/components/PageHeader';
import { EmbedForm } from '@/components/EmbedForm';
import { SocialIcon } from '@/components/SocialIcon';
import { siteConfig } from '@/lib/config/site';
import { socialChannels, forms } from '@/lib/social';
import { MapPin, Mail, Share2 } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Contact' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const localeKey = locale as 'zh-HK' | 'zh-CN' | 'en';

  const t = await getTranslations('Contact');
  const platforms = (await getTranslations('Connect')).raw('platforms') as Record<
    string,
    string
  >;
  const liveSocials = socialChannels.filter((c) => c.url.startsWith('http'));

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

      <section className="section bg-cream">
        <div className="container-content grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          {/* Left: contact info */}
          <div className="space-y-6">
            <h2 className="text-lg font-bold text-brand-deep">{t('infoTitle')}</h2>

            <ul className="space-y-5">
              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-deep">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">
                    {t('addressLabel')}
                  </p>
                  <p className="mt-1 text-sm font-medium leading-relaxed text-ink/85">
                    {siteConfig.address[localeKey]}
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-deep">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">
                    {t('emailLabel')}
                  </p>
                  <p className="mt-1">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-sm font-medium text-brand-deep underline-offset-4 hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-deep">
                  <Share2 className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink/45">
                    {t('socialLabel')}
                  </p>
                  {liveSocials.length > 0 ? (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {liveSocials.map((c) => (
                        <a
                          key={c.id}
                          href={c.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-medium text-brand-deep shadow-card transition hover:bg-brand-deep hover:text-white"
                        >
                          <SocialIcon platform={c.platform} className="h-3.5 w-3.5" />
                          {platforms[c.platform]}
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-1 text-sm text-ink/55">
                      {t('formPlaceholder')}
                    </p>
                  )}
                </div>
              </li>
            </ul>
          </div>

          {/* Right: enquiry form */}
          <div>
            <h2 className="mb-4 text-lg font-bold text-brand-deep">{t('formTitle')}</h2>
            <p className="mb-4 text-sm text-ink/60">{t('formNote')}</p>
            <EmbedForm
              src={forms.contact}
              placeholderText={t('formPlaceholder')}
              className="min-h-[520px]"
            />
          </div>
        </div>
      </section>
    </>
  );
}
