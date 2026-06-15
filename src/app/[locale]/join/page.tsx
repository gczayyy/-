import * as React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PageHeader } from '@/components/PageHeader';
import { EmbedForm } from '@/components/EmbedForm';
import { forms } from '@/lib/social';
import { HandHeart, UserPlus, Handshake, Sparkles } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Join' });
  return { title: t('title'), description: t('subtitle') };
}

export default async function JoinPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('Join');

  // Volunteer FIRST (primary call-to-action), then member, then partner.
  // Membership fee is intentionally understated — only a small note, no big number.
  const options: Array<{
    icon: typeof HandHeart;
    title: string;
    lead: string;
    desc: string;
    formSrc: string;
    featured: boolean;
    note?: string;
  }> = [
    {
      icon: HandHeart,
      title: t('volunteerTitle'),
      lead: t('volunteerLead'),
      desc: t('volunteerDesc'),
      formSrc: forms.volunteer,
      featured: true,
    },
    {
      icon: UserPlus,
      title: t('memberTitle'),
      lead: t('memberLead'),
      desc: t('memberDesc'),
      formSrc: forms.membership,
      featured: false,
      note: t('memberFeeNote'),
    },
    {
      icon: Handshake,
      title: t('partnerTitle'),
      lead: t('partnerLead'),
      desc: t('partnerDesc'),
      formSrc: forms.contact,
      featured: false,
    },
  ];

  return (
    <>
      <PageHeader eyebrow={t('eyebrow')} title={t('title')} subtitle={t('subtitle')} />

      <section className="section bg-cream">
        <div className="container-content space-y-16">
          {options.map((opt) => {
            const Icon = opt.icon;
            return (
              <div
                key={opt.title}
                className={`grid gap-8 rounded-3xl p-7 shadow-card sm:p-10 lg:grid-cols-2 ${
                  opt.featured ? 'bg-white ring-2 ring-amber-warm/40' : 'bg-white'
                }`}
              >
                {/* Left: info */}
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${
                        opt.featured
                          ? 'bg-clay-red text-white'
                          : 'bg-brand-50 text-brand-deep'
                      }`}
                    >
                      <Icon className="h-6 w-6" />
                    </span>
                    {opt.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-warm">
                        <Sparkles className="h-3 w-3" />
                        {/* small badge, locale-neutral star */}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-5 text-xl font-bold text-brand-deep sm:text-2xl">
                    {opt.title}
                  </h2>
                  <p className="mt-2 text-base font-semibold text-clay-red">
                    {opt.lead}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {opt.desc}
                  </p>

                  {/* Understated fee note (member only) */}
                  {opt.note && (
                    <p className="mt-5 text-xs text-ink/45">{opt.note}</p>
                  )}

                  <p className="mt-6 text-xs text-ink/45">{t('formNote')}</p>
                </div>

                {/* Right: form / placeholder */}
                <div className="lg:pl-4">
                  <EmbedForm
                    src={opt.formSrc}
                    placeholderText={t('formPlaceholder')}
                    className="h-full min-h-[420px]"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
