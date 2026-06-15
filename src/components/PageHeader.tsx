import * as React from 'react';

/**
 * Shared sub-page header banner. Used by About/Services/Connect/Join/Contact.
 */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-brand-700 text-white">
      <div className="pointer-events-none absolute inset-0 bg-wave-pattern opacity-40" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-warm/15 blur-3xl" />
      <div className="container-content relative py-16 sm:py-20">
        <p className="eyebrow text-amber-warm">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
