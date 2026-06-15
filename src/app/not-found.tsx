import * as React from 'react';
import Link from 'next/link';
import { routing } from '@/i18n/routing';

export default function NotFound() {
  return (
    <html lang={routing.defaultLocale}>
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
          <p className="font-mono text-7xl font-bold text-brand-100">404</p>
          <h1 className="mt-4 text-2xl font-bold text-brand-deep">
            Page not found / 找不到頁面
          </h1>
          <p className="mt-3 max-w-md text-sm text-ink/60">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link href={`/${routing.defaultLocale}`} className="btn-primary mt-8">
            ← HKMARISE
          </Link>
        </div>
      </body>
    </html>
  );
}
