'use client';

import * as React from 'react';
import { AlertCircle } from 'lucide-react';

/**
 * Generic embedded-form wrapper (iframe).
 * Drop in a Feishu / Tencent Survey / Google Form share link via the `src` prop.
 *
 * Until a real form URL is provided (i.e. src is '#' or empty), this renders a
 * friendly placeholder so pages still look complete.
 */
export function EmbedForm({
  src,
  placeholderText,
  className = '',
}: {
  src: string;
  placeholderText: string;
  className?: string;
}) {
  const isLive = src && src !== '#' && src.startsWith('http');

  if (!isLive) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-deep/20 bg-white/60 px-6 py-16 text-center ${className}`}
      >
        <AlertCircle className="h-8 w-8 text-amber-warm" />
        <p className="mt-4 max-w-md text-sm leading-relaxed text-ink/70">
          {placeholderText}
        </p>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-black/5 bg-white shadow-card ${className}`}
    >
      <iframe
        src={src}
        title="form"
        className="h-[640px] w-full"
        frameBorder="0"
        marginHeight={0}
        marginWidth={0}
      >
        Loading…
      </iframe>
    </div>
  );
}
