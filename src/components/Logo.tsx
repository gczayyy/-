import * as React from 'react';
import Image from 'next/image';

/**
 * Logo component — 使用官方茜帆 Logo 图片
 */
export interface LogoProps {
  /** Render the wordmark "HKMARISE" beside the mark. Default true. */
  withWordmark?: boolean;
  /** Use light variant (for dark backgrounds, e.g. hero/footer). */
  variant?: 'dark' | 'light';
  /** Additional classes */
  className?: string;
}

export function LogoMark({ className = '' }: Omit<LogoProps, 'withWordmark' | 'variant'>) {
  return (
    <Image
      src="/images/logo.jpg"
      alt="SINFAAN Logo"
      width={48}
      height={48}
      className={`h-9 w-9 shrink-0 rounded-lg object-contain ${className}`}
      priority
    />
  );
}

export function Logo({
  withWordmark = true,
  variant = 'dark',
  className = '',
}: LogoProps) {
  const wordColor = variant === 'light' ? 'text-white' : 'text-brand-deep';
  const subColor = variant === 'light' ? 'text-white/70' : 'text-ink/55';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span className={`text-lg font-bold tracking-tight ${wordColor}`}>
            HKMARISE
          </span>
          <span className={`mt-0.5 text-[10px] font-medium tracking-[0.15em] ${subColor}`}>
            香港移民公義共融與社會平等協會
          </span>
        </span>
      )}
    </span>
  );
}
