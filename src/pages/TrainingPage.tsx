import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { MEDIA, PROGRAM_TABS } from '../data/site';
import { CtaBand, Eyebrow } from '../components/ui';
import { Reveal } from '../components/Reveal';

export function TrainingPage() {
  useEffect(() => {
    document.title = 'Programs | Forge Athletic House';
  }, []);

  return (
    <div>
      {/* Hero Split */}
      <section className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Eyebrow>Our training programs</Eyebrow>
            <h1 className="mt-5 font-display text-[60px] sm:text-[78px] lg:text-[94px] font-extrabold uppercase leading-[0.88] tracking-[-0.015em] text-navy">
              <span className="block">BUILT FOR</span>
              <span className="block">STEADY</span>
              <span className="block text-terracotta">PROGRESS.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[16.5px] leading-[1.68] text-ink-muted">
              Every track inside Forge Athletic House combines smart structure,
              clean mechanics, and coaching that adapts to your real week.
            </p>
            <Link
              to="/enquiry"
              className="mt-8 inline-flex items-center gap-2.5 rounded-[6px] bg-terracotta px-7 py-4 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark"
            >
              <span>Book a trial session</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[12px] aspect-[4/3] bg-navy shadow-[0_20px_50px_rgba(18,30,43,0.12)]">
              <img
                src={MEDIA.trainingHero}
                alt="Sunlit athletic turf lane and conditioning equipment at Forge Athletic House"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1722]/65 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
                <span className="h-px w-8 bg-white/60" />
                <span>Calibrated racks · Warm natural light</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Program Rows */}
      <section className="border-t border-line bg-cream-subtle/60 py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 space-y-10">
          {PROGRAM_TABS.map((program, idx) => (
            <Reveal key={program.id}>
              <article className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[12px] border border-line bg-surface">
                <div
                  className={`relative lg:col-span-5 min-h-[300px] bg-navy overflow-hidden ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={program.pageImage}
                    alt={program.title}
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-terracotta">
                      {program.eyebrow}
                    </span>
                    <span className="font-display text-[22px] font-bold text-ink-muted/60">
                      {program.number}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-[40px] sm:text-[50px] font-extrabold uppercase leading-[0.94] text-navy">
                    {program.title}
                  </h2>

                  <p className="mt-4 text-[15.5px] leading-[1.68] text-ink-muted">
                    {program.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {program.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-[14.5px] text-navy"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                          strokeWidth={2.5}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    <Link
                      to="/enquiry"
                      className="inline-flex items-center gap-2 rounded-[6px] bg-terracotta px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-terracotta-dark"
                    >
                      <span>{program.cta}</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </Link>
                    <span className="text-[13px] font-medium text-ink-muted">
                      {program.schedule}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand
        eyebrow="Not sure which fits?"
        titleLines={['TALK WITH', 'A COACH FIRST.']}
        description="Tell us about your week and goals — we will recommend the simplest track to start strong."
        ctaLabel="Book a walkthrough"
        ctaTo="/enquiry"
      />
    </div>
  );
}
