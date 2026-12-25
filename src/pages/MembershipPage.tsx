import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  CalendarClock,
  Check,
  Dumbbell,
  MessageSquareHeart,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { MEDIA, MEMBERSHIP_FAQS } from '../data/site';
import { CtaBand, Eyebrow } from '../components/ui';
import { Reveal } from '../components/Reveal';

const MEMBERSHIP_PLANS = [
  {
    id: 'floor',
    badge: 'Independent',
    name: 'FLOOR ACCESS',
    tagline: 'Train on your own rhythm with full access to our sunlit strength floor.',
    monthlyPrice: '₹3,999',
    quarterlyPrice: '₹3,399',
    period: '/ month',
    featured: false,
    features: [
      'Unlimited daily access (6:00 AM – 10:00 PM)',
      'Calibrated racks, barbells & conditioning turf',
      'Capped floor capacity — zero rack waits',
      'Initial movement & goal walkthrough',
      'Open-floor technique cues during coached hours',
    ],
    cta: 'Start Floor Access',
  },
  {
    id: 'team',
    badge: 'Most Popular',
    name: 'TEAM SESSIONS',
    tagline: 'Everything in Floor Access plus structured small-group classes capped at 12.',
    monthlyPrice: '₹6,499',
    quarterlyPrice: '₹5,499',
    period: '/ month',
    featured: true,
    features: [
      'Everything included in Floor Access',
      'Unlimited small-group classes (max 12 athletes)',
      'Progressive 8-week strength & engine blocks',
      'Weekly mobility & recovery Sunday sessions',
      'Monthly progress check-in with a floor coach',
    ],
    cta: 'Join Team Sessions',
  },
  {
    id: 'coaching',
    badge: 'Tailored 1-on-1',
    name: 'PERSONAL COACHING',
    tagline: 'Private coaching built around your schedule, injury history, and goals.',
    monthlyPrice: '₹14,999',
    quarterlyPrice: '₹12,749',
    period: '/ month',
    featured: false,
    features: [
      'Everything included in Team Sessions',
      '12 private 1-on-1 coached sessions each month',
      'Custom strength, cardio & nutrition roadmap',
      'Direct WhatsApp coach check-ins & form review',
      'Flexible rescheduling when work or travel shifts',
    ],
    cta: 'Book Coach Consult',
  },
];

const INCLUDED_PERKS = [
  {
    icon: ShieldCheck,
    title: 'Zero long-term lock-ins',
    text: 'Clear monthly or quarterly billing with honest terms.',
  },
  {
    icon: Dumbbell,
    title: 'No overcrowded hours',
    text: 'Membership is capped so equipment is always ready.',
  },
  {
    icon: CalendarClock,
    title: 'Easy membership pause',
    text: 'Travelling for work? Freeze your plan with one message.',
  },
  {
    icon: MessageSquareHeart,
    title: 'Direct coach support',
    text: 'Real guidance on the floor whenever you have a question.',
  },
];

export function MembershipPage() {
  const [billing, setBilling] = useState<'monthly' | 'quarterly'>('monthly');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    document.title = 'Membership | Forge Athletic House';
  }, []);

  return (
    <div>
      {/* Editorial Split Hero */}
      <section className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 animate-fade-up">
            <Eyebrow>Memberships built around your week</Eyebrow>
            <h1 className="mt-5 font-display text-[62px] sm:text-[82px] lg:text-[98px] font-extrabold uppercase leading-[0.87] tracking-[-0.02em] text-navy">
              <span className="block">JOIN ON</span>
              <span className="block">YOUR</span>
              <span className="block text-terracotta">TERMS.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[16.5px] leading-[1.68] text-ink-muted">
              Simple, transparent plans with capped capacity and zero surprise
              fees. Walk the floor first, try a session, and choose the rhythm
              that fits your life.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#plans"
                className="inline-flex items-center gap-2.5 rounded-[6px] bg-terracotta px-7 py-4 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_12px_28px_rgba(184,74,39,0.28)]"
              >
                <span>Compare plans</span>
                <ArrowDown className="h-4 w-4" strokeWidth={2} />
              </a>
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 rounded-[6px] border border-line-strong bg-surface px-6 py-4 text-[14.5px] font-semibold text-navy transition-colors hover:border-navy hover:bg-cream-subtle"
              >
                <span>Book a free walkthrough</span>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-[13px] font-semibold text-navy/80">
              <span>No lock-in contracts</span>
              <span>•</span>
              <span>Capped peak hours</span>
              <span>•</span>
              <span>Complimentary first tour</span>
            </div>
          </div>

          <div className="lg:col-span-6 animate-fade-up">
            <div className="relative overflow-hidden rounded-[14px] aspect-[4/3] bg-navy shadow-[0_22px_54px_rgba(18,30,43,0.14)]">
              <img
                src={MEDIA.trainingFloor}
                alt="Sunlit strength floor at Forge Athletic House"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1722]/72 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-display text-[30px] font-extrabold uppercase leading-none">
                  Capped Membership
                </p>
                <p className="mt-1.5 text-[13.5px] text-white/80">
                  Open racks, calm lighting, and coaching support every single day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Included Perks Strip */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {INCLUDED_PERKS.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="flex items-start gap-4 py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-terracotta-soft text-terracotta">
                  <Icon className="h-5 w-5" strokeWidth={1.85} />
                </span>
                <div>
                  <h3 className="text-[14.5px] font-bold text-navy">{title}</h3>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-ink-muted">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Plans with Interactive Billing Toggle */}
      <section
        id="plans"
        className="bg-cream-subtle/60 py-20 lg:py-24"
      >
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <Reveal>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <Eyebrow>Transparent options</Eyebrow>
                <h2 className="mt-5 font-display text-[48px] sm:text-[60px] lg:text-[68px] font-extrabold uppercase leading-[0.91] text-navy">
                  CHOOSE YOUR <span className="text-terracotta">TRACK.</span>
                </h2>
              </div>

              {/* Billing Switcher */}
              <div
                role="tablist"
                aria-label="Billing cycle"
                className="inline-flex w-fit items-center gap-1.5 rounded-[10px] border border-line bg-surface p-1.5 shadow-[0_6px_18px_rgba(18,30,43,0.04)]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={billing === 'monthly'}
                  onClick={() => setBilling('monthly')}
                  className={`rounded-[7px] px-4 py-2.5 text-[13.5px] font-semibold transition-all ${
                    billing === 'monthly'
                      ? 'bg-navy text-white'
                      : 'text-ink-muted hover:text-navy'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={billing === 'quarterly'}
                  onClick={() => setBilling('quarterly')}
                  className={`inline-flex items-center gap-2 rounded-[7px] px-4 py-2.5 text-[13.5px] font-semibold transition-all ${
                    billing === 'quarterly'
                      ? 'bg-navy text-white'
                      : 'text-ink-muted hover:text-navy'
                  }`}
                >
                  <span>Quarterly</span>
                  <span className="rounded-full bg-terracotta px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] text-white">
                    Save 15%
                  </span>
                </button>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {MEMBERSHIP_PLANS.map((plan, idx) => (
              <Reveal key={plan.id} delay={idx * 90} className="h-full">
                <article
                  className={`flex h-full flex-col rounded-[14px] border p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1.5 ${
                    plan.featured
                      ? 'border-navy bg-navy text-white shadow-[0_24px_56px_rgba(18,30,43,0.2)]'
                      : 'border-line bg-surface text-navy hover:border-line-strong hover:shadow-[0_18px_38px_rgba(18,30,43,0.07)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${
                        plan.featured
                          ? 'bg-terracotta text-white'
                          : 'bg-terracotta-soft text-terracotta'
                      }`}
                    >
                      {plan.badge}
                    </span>
                    <span
                      className={`font-display text-[20px] font-bold ${
                        plan.featured ? 'text-white/45' : 'text-ink-muted/50'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </div>

                  <h3
                    className={`mt-6 font-display text-[36px] font-extrabold uppercase leading-none ${
                      plan.featured ? 'text-white' : 'text-navy'
                    }`}
                  >
                    {plan.name}
                  </h3>

                  <p
                    className={`mt-3 text-[14.5px] leading-[1.6] ${
                      plan.featured ? 'text-navy-body' : 'text-ink-muted'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <div className="mt-7 flex items-baseline gap-1.5 border-y border-current/12 py-5">
                    <span
                      key={`${plan.id}-${billing}`}
                      className="animate-tab-in font-display text-[48px] font-extrabold leading-none"
                    >
                      {billing === 'monthly' ? plan.monthlyPrice : plan.quarterlyPrice}
                    </span>
                    <span
                      className={`text-[14px] font-medium ${
                        plan.featured ? 'text-white/65' : 'text-ink-muted'
                      }`}
                    >
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-7 flex-1 space-y-3.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-3 text-[14.5px] ${
                          plan.featured ? 'text-white/90' : 'text-navy'
                        }`}
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                          strokeWidth={2.5}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to="/enquiry"
                    className={`mt-9 inline-flex w-full items-center justify-center gap-2 rounded-[6px] px-6 py-4 text-[14.5px] font-semibold transition-all duration-300 ${
                      plan.featured
                        ? 'bg-terracotta text-white hover:bg-terracotta-dark'
                        : 'bg-navy text-white hover:bg-terracotta'
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-7 text-center text-[13px] text-ink-muted">
            * Prices shown are indicative — ask during your walkthrough for student & couple options.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow>Frequently asked</Eyebrow>
            <h2 className="mt-5 font-display text-[48px] sm:text-[60px] font-extrabold uppercase leading-[0.91] text-navy">
              STRAIGHT <span className="text-terracotta">ANSWERS.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[15.5px] leading-[1.65] text-ink-muted">
              Still wondering about timing, trials, or starting fresh? Drop us a
              note and a coach will reply personally.
            </p>
            <Link
              to="/enquiry"
              className="mt-7 inline-flex items-center gap-2 text-[14px] font-semibold text-terracotta hover:translate-x-1 transition-transform"
            >
              <span>Ask a question</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>

          <div className="lg:col-span-7 divide-y divide-line border-y border-line">
            {MEMBERSHIP_FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div key={faq.question} className="py-6">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-[18px] font-semibold text-navy">
                      {faq.question}
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-terracotta transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                      strokeWidth={2}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-4 max-w-2xl text-[15.5px] leading-[1.68] text-ink-muted animate-tab-in">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="No pressure, just a walkthrough"
        titleLines={['COME SEE', 'FOR', 'YOURSELF.']}
        description="Book a quick visit to meet our coaches, tour the racks, and pick the track that fits your goals."
        ctaLabel="Book a visit"
        ctaTo="/enquiry"
      />
    </div>
  );
}
