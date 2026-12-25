import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Dumbbell,
  HeartHandshake,
  Pause,
  Play,
  Quote,
  Star,
  UsersRound,
} from 'lucide-react';
import {
  HERO_STATS,
  HOME_PILLARS,
  MEDIA,
  PROGRAM_TABS,
  TESTIMONIALS,
} from '../data/site';
import { CtaBand, Eyebrow } from '../components/ui';
import { Reveal } from '../components/Reveal';

function ProgramIcon({ name }: { name: 'dumbbell' | 'heart' | 'users' }) {
  if (name === 'dumbbell') return <Dumbbell className="h-4 w-4" strokeWidth={1.9} />;
  if (name === 'heart') return <HeartHandshake className="h-4 w-4" strokeWidth={1.9} />;
  return <UsersRound className="h-4 w-4" strokeWidth={1.9} />;
}

export function HomePage() {
  const [motionPaused, setMotionPaused] = useState(false);
  const [activeTabId, setActiveTabId] = useState(PROGRAM_TABS[0].id);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const activeProgram =
    PROGRAM_TABS.find((tab) => tab.id === activeTabId) ?? PROGRAM_TABS[0];

  const currentTestimonial = TESTIMONIALS[activeTestimonial];

  useEffect(() => {
    document.title = 'Forge Athletic House | Strength, Built to Last';
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [activeTestimonial]);

  return (
    <div>
      {/* Section 1: Full Screen-Height Hero */}
      <section className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-navy text-white">
        {/* Background photo with subtle Ken Burns zoom */}
        <img
          src={MEDIA.heroImage}
          alt="Focused athlete preparing for a barbell deadlift inside Forge Athletic House"
          className={`absolute inset-0 h-full w-full object-cover object-right animate-hero-zoom ${
            motionPaused ? 'is-paused' : ''
          }`}
        />

        {/* Editorial left-to-right scrim for crisp text legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0d1722]/94 via-[#121e2b]/74 to-[#121e2b]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0d1722]/85 via-transparent to-[#0d1722]/35"
          aria-hidden="true"
        />

        {/* Top spacing for floating header */}
        <div className="h-[74px] shrink-0" />

        {/* Center Hero Copy */}
        <div className="relative z-10 mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 py-10 lg:py-12">
          <div className="max-w-[740px] animate-fade-up">
            <Eyebrow inverted>Strength & conditioning house</Eyebrow>

            <h1 className="mt-6 font-display text-[68px] sm:text-[92px] lg:text-[112px] xl:text-[124px] font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-white">
              <span className="block">BUILT</span>
              <span className="block">FOR REAL</span>
              <span className="block text-terracotta">STRENGTH.</span>
            </h1>

            <p className="mt-6 max-w-[500px] text-[16px] sm:text-[17.5px] leading-[1.62] text-navy-body">
              No overcrowded racks. No ego. Just sunlit space, sharp coaching,
              and structured training built to keep you strong outside these walls.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2.5 rounded-[6px] bg-terracotta px-7 py-4 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_14px_30px_rgba(184,74,39,0.34)]"
              >
                <span>Book a free walkthrough</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <a
                href="#programs"
                className="inline-flex items-center gap-2 rounded-[6px] border border-white/30 bg-white/10 px-6 py-4 text-[14.5px] font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:border-white/50"
              >
                Explore programs
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar anchored inside 100svh: Motion toggle + Glass Stats Strip */}
        <div className="relative z-10 mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 pb-7 pt-4">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 rounded-[12px] border border-white/15 bg-[#121e2b]/58 backdrop-blur-xl p-4 sm:p-5 max-w-3xl">
              {HERO_STATS.map((stat) => (
                <div key={stat.label} className="px-2 sm:border-r sm:last:border-r-0 border-white/12">
                  <div className="font-display text-[30px] sm:text-[34px] font-extrabold leading-none text-white">
                    {stat.value}
                  </div>
                  <div className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white/65">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between xl:justify-end gap-5">
              <button
                type="button"
                onClick={() => setMotionPaused((prev) => !prev)}
                aria-label={motionPaused ? 'Play background motion' : 'Pause background motion'}
                aria-pressed={motionPaused}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[12px] font-medium text-white/90 backdrop-blur-md transition-colors hover:bg-white/20"
              >
                {motionPaused ? (
                  <Play className="h-3.5 w-3.5" strokeWidth={2} />
                ) : (
                  <Pause className="h-3.5 w-3.5" strokeWidth={2} />
                )}
                <span>{motionPaused ? 'Play motion' : 'Pause motion'}</span>
              </button>

              <div className="hidden sm:flex items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-white/75">
                <span className="h-px w-8 bg-white/40" />
                <span>Scroll to explore</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Interactive Program Tabs */}
      <section
        id="programs"
        className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 py-20 lg:py-28"
      >
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Three ways to train</Eyebrow>
              <h2 className="mt-5 font-display text-[48px] sm:text-[60px] lg:text-[72px] font-extrabold uppercase leading-[0.91] tracking-[-0.015em] text-navy">
                <span className="block">PICK THE TRACK</span>
                <span className="block">THAT MATCHES</span>
                <span className="block text-terracotta">YOUR GOAL.</span>
              </h2>
            </div>

            {/* Interactive Tab Switcher */}
            <div
              role="tablist"
              aria-label="Training programs"
              className="inline-flex flex-wrap gap-2 rounded-[10px] border border-line bg-surface p-1.5 shadow-[0_6px_20px_rgba(18,30,43,0.04)]"
            >
              {PROGRAM_TABS.map((tab) => {
                const isActive = tab.id === activeProgram.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-[7px] px-4 py-2.5 text-[13.5px] font-semibold transition-all duration-300 ${
                      isActive
                        ? 'bg-navy text-white shadow-[0_8px_18px_rgba(18,30,43,0.2)]'
                        : 'text-ink-muted hover:bg-cream hover:text-navy'
                    }`}
                  >
                    <ProgramIcon name={tab.icon} />
                    <span>{tab.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Active Tab Showcase Panel */}
        <div
          key={activeProgram.id}
          role="tabpanel"
          className="animate-tab-in mt-10 grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-[12px] border border-line bg-surface shadow-[0_14px_40px_rgba(18,30,43,0.05)]"
        >
          <div className="relative lg:col-span-6 min-h-[320px] sm:min-h-[420px] lg:min-h-[500px] overflow-hidden bg-navy">
            <img
              src={activeProgram.image}
              alt={activeProgram.title}
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d1722]/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-navy/65 px-3.5 py-1.5 text-[12px] font-medium text-white backdrop-blur-md">
                <CalendarDays className="h-3.5 w-3.5 text-terracotta" />
                {activeProgram.schedule}
              </span>
              <span className="rounded-full bg-white/90 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-navy">
                {activeProgram.level}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center p-8 sm:p-12 lg:p-14">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta">
                {activeProgram.eyebrow}
              </span>
              <span className="font-display text-[26px] font-bold text-ink-muted/45">
                {activeProgram.number}
              </span>
            </div>

            <h3 className="mt-4 font-display text-[44px] sm:text-[54px] font-extrabold uppercase leading-[0.92] text-navy">
              {activeProgram.title}
            </h3>

            <p className="mt-3 text-[16.5px] font-medium text-navy/90">
              {activeProgram.tagline}
            </p>

            <p className="mt-4 text-[15px] leading-[1.68] text-ink-muted">
              {activeProgram.description}
            </p>

            <ul className="mt-7 space-y-3 border-t border-line pt-6">
              {activeProgram.highlights.map((item) => (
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

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={activeProgram.to}
                className="inline-flex items-center gap-2.5 rounded-[6px] bg-terracotta px-6 py-3.5 text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark"
              >
                <span>{activeProgram.cta}</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <Link
                to="/training"
                className="inline-flex items-center gap-2 text-[14px] font-semibold text-navy transition-colors hover:text-terracotta"
              >
                <span>Compare all programs</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>

        {/* 3-Column Clean Full-Image Overlay Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROGRAM_TABS.map((card, index) => {
            const isSelected = card.id === activeProgram.id;
            return (
              <Reveal key={card.id} delay={index * 90} className="h-full">
                <article
                  onClick={() => setActiveTabId(card.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveTabId(card.id);
                    }
                  }}
                  className={`group relative flex h-[340px] sm:h-[370px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[12px] bg-navy p-6 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(18,30,43,0.22)] ${
                    isSelected
                      ? 'ring-2 ring-terracotta ring-offset-2 ring-offset-cream'
                      : ''
                  }`}
                >
                  {/* Full-bleed background photo */}
                  <img
                    src={card.image}
                    alt={card.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Frosted dark bottom gradient directly over the image */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#0d1722]/90 via-[#0d1722]/38 to-transparent"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[48%] backdrop-blur-[6px] [mask-image:linear-gradient(to_top,black_45%,transparent_100%)]"
                    aria-hidden="true"
                  />

                  {/* Subtle top-right number */}
                  <div className="relative z-10 flex justify-end">
                    <span
                      className={`font-display text-[17px] font-bold tracking-[0.06em] ${
                        isSelected ? 'text-[#ff9c7d]' : 'text-white/85'
                      }`}
                    >
                      {card.number}
                    </span>
                  </div>

                  {/* Text directly on top of the image */}
                  <div className="relative z-10">
                    <h3 className="font-display text-[32px] font-extrabold uppercase leading-[0.94] tracking-[0.01em] text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 max-w-sm text-[14px] leading-[1.55] text-white/85">
                      {card.tagline}
                    </p>
                    <span
                      className={`mt-4 inline-flex items-center gap-2 text-[13.5px] font-semibold transition-transform duration-300 group-hover:translate-x-1 ${
                        isSelected ? 'text-[#ff9c7d]' : 'text-white'
                      }`}
                    >
                      <span>{isSelected ? 'Viewing details above' : 'Preview program'}</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Section 3: 50/50 Editorial Split */}
      <section className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 overflow-hidden rounded-[12px] bg-navy shadow-[0_24px_60px_rgba(18,30,43,0.14)]">
            <div className="relative min-h-[380px] lg:min-h-[600px] overflow-hidden">
              <img
                src={MEDIA.trainingFloor}
                alt="Sunlit strength training floor at Forge Athletic House"
                className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-14 lg:p-20 text-white">
              <Eyebrow inverted>The environment matters</Eyebrow>

              <h2 className="mt-5 font-display text-[48px] sm:text-[62px] lg:text-[70px] font-extrabold uppercase leading-[0.89] tracking-[-0.015em] text-white">
                <span className="block">QUIET</span>
                <span className="block">FOCUS.</span>
                <span className="block">SERIOUS</span>
                <span className="block text-terracotta">RESULTS.</span>
              </h2>

              <p className="mt-6 max-w-lg text-[15.5px] leading-[1.68] text-navy-body">
                We designed Forge Athletic House like an architectural studio —
                natural light, calibrated steel, capped floor numbers, and coaches
                who know every member by name.
              </p>

              <ul className="mt-8 space-y-4 text-[15px] text-white/90">
                {[
                  'Capped membership so racks and platforms stay open',
                  'Coaches actively present on the floor every morning & evening',
                  'Thoughtful programming that adapts as your strength grows',
                ].map((line) => (
                  <li key={line} className="flex items-center gap-3">
                    <Check
                      className="h-4 w-4 shrink-0 text-terracotta"
                      strokeWidth={2.5}
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/about"
                className="mt-10 inline-flex w-full sm:w-fit items-center justify-center gap-3 rounded-[6px] bg-terracotta px-8 py-4 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark"
              >
                <span>Step inside our house</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Section 4: 3-Step Journey */}
      <section className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 py-20 lg:py-28">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>How it starts</Eyebrow>
              <h2 className="mt-5 font-display text-[48px] sm:text-[60px] lg:text-[72px] font-extrabold uppercase leading-[0.91] tracking-[-0.015em] text-navy">
                <span className="block">THREE SIMPLE</span>
                <span className="block">STEPS TO DAY ONE.</span>
              </h2>
            </div>

            <p className="max-w-md text-[15.5px] leading-[1.68] text-ink-muted lg:pb-1">
              Starting at a new gym should feel energizing, not overwhelming.
              We keep your first week clear, personal, and completely pressure-free.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOME_PILLARS.map((step, index) => (
            <Reveal key={step.number} delay={index * 100}>
              <div className="group h-full rounded-[10px] border border-line bg-surface p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_16px_34px_rgba(18,30,43,0.06)]">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-terracotta-soft font-display text-[18px] font-bold text-terracotta transition-colors duration-300 group-hover:bg-terracotta group-hover:text-white">
                  {step.number}
                </div>

                <h3 className="mt-7 font-display text-[29px] font-bold uppercase leading-tight tracking-[0.01em] text-navy">
                  {step.title}
                </h3>

                <p className="mt-3.5 text-[15px] leading-[1.68] text-ink-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="border-t border-line" />
      </div>

      {/* Section 5: Final CTA Band */}
      <CtaBand
        eyebrow="Ready when you are"
        titleLines={['STEP ONTO', 'THE FLOOR', 'THIS WEEK.']}
        description="Send us a note or drop a WhatsApp message. We will schedule your walkthrough and match you with the right training track."
        ctaLabel="Explore membership"
        ctaTo="/membership"
      />

      {/* Section 6: Single Auto-Rotating Testimonial Spotlight (Before Footer) */}
      <section className="border-t border-line bg-cream-subtle/75 py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <Eyebrow>Member stories</Eyebrow>
                <h2 className="mt-5 font-display text-[48px] sm:text-[60px] lg:text-[68px] font-extrabold uppercase leading-[0.91] tracking-[-0.015em] text-navy">
                  <span className="block">REAL PEOPLE.</span>
                  <span className="block text-terracotta">REAL PROGRESS.</span>
                </h2>
              </div>

              <div className="flex items-center gap-3 rounded-full border border-line bg-surface px-5 py-2.5 text-[13.5px] font-semibold text-navy shadow-[0_6px_20px_rgba(18,30,43,0.04)] w-fit">
                <div className="flex items-center gap-0.5 text-terracotta">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <span>4.9 / 5 from 140+ members</span>
              </div>
            </div>
          </Reveal>

          <div className="relative mt-12 overflow-hidden rounded-[14px] border border-line bg-surface p-8 sm:p-12 lg:p-16 shadow-[0_14px_40px_rgba(18,30,43,0.05)]">
            {/* Live auto-advance progress bar */}
            <div className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-line/60">
              <div
                key={`progress-${activeTestimonial}`}
                className="h-full w-full bg-terracotta animate-testimonial-progress"
              />
            </div>

            <div key={activeTestimonial} className="animate-tab-in">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-terracotta">
                  {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <Quote
                  className="h-9 w-9 text-terracotta/25"
                  strokeWidth={1.6}
                />
              </div>

              <blockquote className="mt-8 max-w-4xl font-display text-[30px] sm:text-[40px] lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.005em] text-navy">
                “{currentTestimonial.quote}”
              </blockquote>

              <div className="mt-10 flex flex-col gap-6 border-t border-line pt-7 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy font-display text-[18px] font-bold text-white">
                    {currentTestimonial.initials}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-bold text-navy">
                      {currentTestimonial.name}
                    </h3>
                    <p className="text-[13.5px] font-medium text-ink-muted">
                      {currentTestimonial.track}
                    </p>
                  </div>
                </div>

                {/* Controls: Counter + Dots + Prev/Next */}
                <div className="flex items-center gap-4">
                  <span className="font-display text-[17px] font-bold tracking-[0.06em] text-ink-muted">
                    0{activeTestimonial + 1} / 0{TESTIMONIALS.length}
                  </span>

                  <div className="flex items-center gap-2">
                    {TESTIMONIALS.map((item, idx) => (
                      <button
                        key={item.name}
                        type="button"
                        aria-label={`View testimonial from ${item.name}`}
                        aria-current={idx === activeTestimonial ? 'true' : undefined}
                        onClick={() => setActiveTestimonial(idx)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          idx === activeTestimonial
                            ? 'w-7 bg-terracotta'
                            : 'w-2 bg-line-strong hover:bg-navy/40'
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setActiveTestimonial(
                          (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
                        )
                      }
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-cream-subtle text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={2} />
                    </button>
                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={() =>
                        setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length)
                      }
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-cream-subtle text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={2} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
