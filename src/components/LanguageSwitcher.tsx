'use client';

import * as React from 'react';
import { Globe, Check } from 'lucide-react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { routing, localeNames } from '@/i18n/routing';

export function LanguageSwitcher() {
  const locale = useLocale() as string;
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  // Close on outside click
  React.useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  function switchTo(nextLocale: string) {
    // Replace the leading /<locale> segment of the pathname
    const segments = pathname.split('/');
    if (segments.length > 1 && routing.locales.includes(segments[1] as never)) {
      segments[1] = nextLocale;
      router.push(segments.join('/') || '/');
    } else {
      router.push(`/${nextLocale}`);
    }
    setOpen(false);
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 rounded-full border border-brand-deep/15 bg-white/70 px-3 py-1.5 text-sm font-medium text-brand-deep transition hover:bg-white"
        aria-label="Switch language"
      >
        <Globe className="h-4 w-4" />
        <span>{localeNames[locale]?.label ?? locale}</span>
      </button>

      {open && (
        <ul className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-xl border border-black/5 bg-white py-1 shadow-soft">
          {routing.locales.map((l) => (
            <li key={l}>
              <button
                type="button"
                onClick={() => switchTo(l)}
                className={`flex w-full items-center justify-between px-4 py-2 text-sm transition hover:bg-cream ${
                  l === locale ? 'font-semibold text-brand-deep' : 'text-ink/80'
                }`}
              >
                <span>{localeNames[l]?.full}</span>
                {l === locale && <Check className="h-3.5 w-3.5 text-amber-warm" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
