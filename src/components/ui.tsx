import { Link } from 'react-router-dom';
import { ArrowDownRight } from 'lucide-react';
import { SITE } from '../data/site';

export function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link
      to="/"
      className="inline-flex flex-col leading-none group focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta rounded-sm"
      aria-label="Forge Athletic House Home"
    >
      <span
        className={`font-display text-[29px] font-extrabold tracking-[0.04em] leading-[0.86] ${
          inverted ? 'text-white' : 'text-navy'
        }`}
      >
        {SITE.brandTop}
      </span>
      <span
        className={`mt-1 text-[9px] font-semibold tracking-[0.26em] uppercase ${
          inverted ? 'text-navy-muted' : 'text-ink-muted'
        }`}
      >
        {SITE.brandBottom}
      </span>
    </Link>
  );
}

export function Eyebrow({
  children,
  inverted = false,
  className = '',
}: {
  children: React.ReactNode;
  inverted?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] ${
        inverted ? 'text-white/80' : 'text-ink-muted'
      } ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-terracotta shrink-0" />
      <span>{children}</span>
    </div>
  );
}

export function CtaBand({
  eyebrow,
  titleLines,
  description,
  ctaLabel,
  ctaTo,
}: {
  eyebrow: string;
  titleLines: string[];
  description: string;
  ctaLabel: string;
  ctaTo: string;
}) {
  return (
    <section className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 py-16 lg:py-24">
      <div className="relative overflow-hidden rounded-[16px] bg-navy p-8 sm:p-14 lg:p-20 text-white shadow-[0_24px_60px_rgba(18,30,43,0.16)]">
        {/* Subtle ambient terracotta & slate radial glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-terracotta/25 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-white/8 blur-[80px]"
        />

        <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow inverted>{eyebrow}</Eyebrow>
            <h2 className="mt-5 font-display text-[50px] sm:text-[66px] lg:text-[78px] font-extrabold uppercase leading-[0.89] tracking-[-0.015em] text-white">
              {titleLines.map((line, idx) => (
                <span
                  key={line}
                  className={`block ${
                    idx === titleLines.length - 1 ? 'text-terracotta' : ''
                  }`}
                >
                  {line}
                </span>
              ))}
            </h2>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-white/12 lg:pl-12">
            <p className="text-[16px] leading-[1.68] text-navy-body">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                to={ctaTo}
                className="inline-flex items-center gap-2.5 rounded-[6px] bg-terracotta px-7 py-4 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_14px_30px_rgba(184,74,39,0.36)]"
              >
                <span>{ctaLabel}</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={2.2} />
              </Link>
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 rounded-[6px] border border-white/25 bg-white/8 px-6 py-4 text-[14.5px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/16"
              >
                <span>Book a visit</span>
              </Link>
            </div>

            <p className="mt-5 text-[12px] font-medium uppercase tracking-[0.16em] text-white/55">
              No lock-in · Complimentary floor tour
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
