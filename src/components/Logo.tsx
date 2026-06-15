import * as React from 'react';

/**
 * Logo component — PLACEHOLDER.
 *
 * The HKMARISE charter & meeting notes indicate the official association
 * logo is still being finalized (based on the 「千帆」 concept: water element
 * + flow + gear/fist for strength). This SVG placeholder follows that brief:
 * flowing water waves + an abstract sail (千帆 = a thousand sails).
 *
 * 🔁 To replace: swap the SVG markup below with the official logo, keeping
 *    the `className` prop so sizing stays consistent across the site.
 */
export interface LogoProps extends React.SVGProps<SVGSVGElement> {
  /** Render the wordmark "HKMARISE" beside the mark. Default true. */
  withWordmark?: boolean;
  /** Use light variant (for dark backgrounds, e.g. hero/footer). */
  variant?: 'dark' | 'light';
}

export function LogoMark({ className = '', ...props }: LogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {/* Rounded badge background */}
      <rect width="48" height="48" rx="12" fill="#0E5C6B" />
      {/* Water waves (flow + inclusion) */}
      <path
        d="M8 31c3.5-2.2 7-2.2 10.5 0s7 2.2 10.5 0 7-2.2 10.5 0"
        stroke="#9CC8CF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M8 36.5c3.5-2.2 7-2.2 10.5 0s7 2.2 10.5 0 7-2.2 10.5 0"
        stroke="#E89B3C"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Sail (千帆 — a thousand sails; onward movement) */}
      <path
        d="M24 9L14 26h10V9z"
        fill="#FAF7F2"
      />
      <path
        d="M24 9l10 17H24V9z"
        fill="#E89B3C"
      />
      {/* Mast */}
      <rect x="23.2" y="9" width="1.6" height="26" rx="0.8" fill="#FAF7F2" />
    </svg>
  );
}

export function Logo({
  withWordmark = true,
  variant = 'dark',
  className = '',
  ...props
}: LogoProps) {
  const wordColor = variant === 'light' ? 'text-white' : 'text-brand-deep';
  const subColor = variant === 'light' ? 'text-white/70' : 'text-ink/55';

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" {...props} />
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
