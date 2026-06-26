import * as React from 'react';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { LogoMark } from './Logo';
import { siteConfig } from '@/lib/config/site';
import { socialChannels } from '@/lib/social';
import { ShieldCheck } from 'lucide-react';

export function Footer() {
  const t = useTranslations('Footer');
  const tNav = useTranslations('Nav');
  const locale = useLocale() as 'zh-HK' | 'zh-CN' | 'en';
  const year = new Date().getFullYear();

  const navLinks = [
    { href: `/${locale}`, label: tNav('home') },
    { href: `/${locale}/about`, label: tNav('about') },
    { href: `/${locale}/services`, label: tNav('services') },
    { href: `/${locale}/connect`, label: tNav('connect') },
    { href: `/${locale}/news`, label: tNav('news') },
    { href: `/${locale}/join`, label: tNav('join') },
    { href: `/${locale}/contact`, label: tNav('contact') },
  ];

  return (
    <footer className="bg-brand-700 text-cream/90">
      <div className="container-content py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <LogoMark className="h-9 w-9" />
              <span className="text-lg font-bold text-white">HKMARISE</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/70">
              {t('tagline')}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-amber-warm">
              {t('navTitle')}
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-cream/75 transition hover:text-white"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-amber-warm">
              {t('contactTitle')}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              <li className="leading-relaxed">{siteConfig.address[locale]}</li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Registration */}
          <div>
            <h4 className="flex items-center gap-1.5 text-sm font-semibold uppercase tracking-wider text-amber-warm">
              <ShieldCheck className="h-4 w-4" />
              {t('legalTitle')}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              <li className="leading-relaxed">{siteConfig.registrationBasis[locale]}</li>
              <li>{siteConfig.foundedDate}</li>
            </ul>
          </div>
        </div>

        {/* Compliance notice */}
        <p className="mt-12 border-t border-white/10 pt-6 text-xs leading-relaxed text-cream/55">
          {t('compliance')}
        </p>

        {/* Copyright */}
        <p className="mt-3 text-xs text-cream/55">{t('copyright', { year })}</p>
      </div>
    </footer>
  );
}
