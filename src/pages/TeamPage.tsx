import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Dumbbell,
  HeartHandshake,
  MapPin,
  Sparkles,
  UsersRound,
} from 'lucide-react';
import { MEDIA, OPEN_ROLES, TEAM_PERKS } from '../data/site';
import { Eyebrow } from '../components/ui';
import { Reveal } from '../components/Reveal';

const ROLE_FILTERS = ['All', 'Coaching', 'Hospitality'] as const;
type RoleFilter = (typeof ROLE_FILTERS)[number];

const BENEFITS = [
  { icon: Dumbbell, title: 'Full house access', text: 'Train on the strength floor & join any team class free.' },
  { icon: Award, title: 'Annual cert stipend', text: 'Financial support for continuing education & courses.' },
  { icon: HeartHandshake, title: 'Zero sales quotas', text: 'Spend your hours coaching humans, not chasing leads.' },
  { icon: Clock, title: 'Sustainable shifts', text: 'Predictable morning or evening blocks with real rest.' },
];

const HIRING_STEPS = [
  {
    number: '01',
    icon: Sparkles,
    title: 'Quick intro call',
    time: '15 mins',
    description: 'A relaxed chat about your background, coaching philosophy, and what kind of floor brings out your best.',
  },
  {
    number: '02',
    icon: UsersRound,
    title: 'Floor walkthrough',
    time: '30 mins',
    description: 'Come see the space, meet the coaches on shift, and observe how our sessions flow.',
  },
  {
    number: '03',
    icon: CheckCircle2,
    title: 'Paid demo session',
    time: '60 mins',
    description: 'Coach one real workout so both sides feel the energy, clarity, and team fit firsthand.',
  },
];

export function TeamPage() {
  const [filter, setFilter] = useState<RoleFilter>('All');
  const [expandedRoleId, setExpandedRoleId] = useState<string>(OPEN_ROLES[0].id);
  const [selectedRole, setSelectedRole] = useState(OPEN_ROLES[0].title);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('');
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const filteredRoles =
    filter === 'All'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.category === filter);

  useEffect(() => {
    document.title = 'Join Our Team | Forge Athletic House';
  }, []);

  const handleApplyClick = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    const el = document.getElementById('apply-form');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Editorial Photo Collage Hero */}
      <section className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 pt-10 pb-16 lg:pt-14 lg:pb-20 min-h-[calc(100svh-74px)] flex items-center">
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 animate-fade-up">
            <Eyebrow>Careers at Forge Athletic House</Eyebrow>
            <h1 className="mt-5 font-display text-[64px] sm:text-[82px] lg:text-[96px] font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-navy">
              <span className="block">COACH</span>
              <span className="block">WITH REAL</span>
              <span className="block text-terracotta">INTENT.</span>
            </h1>
            <p className="mt-6 max-w-md text-[16.5px] leading-[1.66] text-ink-muted">
              Build your coaching career inside a calm, sunlit house where every
              hour goes into real members — zero loud sales floors, zero ego.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#open-roles"
                className="inline-flex items-center gap-2.5 rounded-[6px] bg-terracotta px-7 py-4 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_12px_28px_rgba(184,74,39,0.28)]"
              >
                <span>View {OPEN_ROLES.length} open roles</span>
                <ArrowDown className="h-4 w-4" strokeWidth={2} />
              </a>
              <button
                type="button"
                onClick={() => handleApplyClick('Open application')}
                className="inline-flex items-center gap-2 rounded-[6px] border border-line-strong bg-surface px-6 py-4 text-[14.5px] font-semibold text-navy transition-colors hover:border-navy hover:bg-cream-subtle"
              >
                <span>Open application</span>
              </button>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-[13px] font-semibold text-navy/80">
              <span>
                <strong className="text-terracotta">12</strong> max per class
              </span>
              <span>
                <strong className="text-terracotta">0</strong> sales quotas
              </span>
              <span>
                <strong className="text-terracotta">Paid</strong> demo shifts
              </span>
            </div>
          </div>

          {/* Right 3-Photo Editorial Collage */}
          <div className="lg:col-span-7 animate-fade-up">
            <div className="grid grid-cols-12 gap-4 h-[440px] sm:h-[520px] lg:h-[580px]">
              {/* Tall primary photo */}
              <div className="group relative col-span-7 overflow-hidden rounded-[14px] bg-navy shadow-[0_18px_44px_rgba(18,30,43,0.12)]">
                <img
                  src={MEDIA.aboutHero}
                  alt="Coaches planning sessions together"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1722]/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="font-display text-[26px] sm:text-[30px] font-extrabold uppercase leading-none">
                    Mentor-Led Team
                  </p>
                  <p className="mt-1.5 text-[13px] text-white/80">
                    Weekly coaching labs & real growth.
                  </p>
                </div>
              </div>

              {/* Stacked right column */}
              <div className="col-span-5 grid grid-rows-2 gap-4">
                <div className="group relative overflow-hidden rounded-[14px] bg-navy shadow-[0_14px_34px_rgba(18,30,43,0.1)]">
                  <img
                    src={MEDIA.programsPersonal}
                    alt="One-on-one coaching session"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1722]/72 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 font-display text-[22px] font-bold uppercase leading-none text-white">
                    1-on-1 Craft
                  </p>
                </div>

                <div className="group relative overflow-hidden rounded-[14px] bg-navy shadow-[0_14px_34px_rgba(18,30,43,0.1)]">
                  <img
                    src={MEDIA.programsGroup}
                    alt="Small group conditioning class"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1722]/72 via-transparent to-transparent" />
                  <p className="absolute bottom-4 left-4 right-4 font-display text-[22px] font-bold uppercase leading-none text-white">
                    Capped Energy
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Strip */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {BENEFITS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-4 py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-terracotta-soft text-terracotta">
                  <Icon className="h-5 w-5" strokeWidth={1.85} />
                </span>
                <div>
                  <h3 className="text-[14.5px] font-bold text-navy">{title}</h3>
                  <p className="mt-1 text-[13.5px] leading-[1.5] text-ink-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Forge Pillars */}
      <section className="bg-cream-subtle/60 py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <Eyebrow>Why coach here</Eyebrow>
          <h2 className="mt-5 font-display text-[48px] sm:text-[60px] font-extrabold uppercase leading-[0.91] text-navy">
            BUILT FOR COACHES WHO CARE.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TEAM_PERKS.map((perk, idx) => (
              <Reveal key={perk.number} delay={idx * 90} className="h-full">
                <div className="card-arc relative overflow-hidden h-full rounded-[12px] border border-line bg-surface p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_16px_34px_rgba(18,30,43,0.06)]">
                  <span className="font-display text-[24px] font-bold text-terracotta">
                    {perk.number}
                  </span>
                  <h3 className="mt-5 font-display text-[30px] font-bold uppercase leading-none text-navy">
                    {perk.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.68] text-ink-muted">
                    {perk.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles with Filter Tabs & Expandable Cards */}
      <section
        id="open-roles"
        className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 py-20 lg:py-24"
      >
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow>Open positions</Eyebrow>
              <h2 className="mt-5 font-display text-[48px] sm:text-[60px] font-extrabold uppercase leading-[0.91] text-navy">
                CURRENT ROLES.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter open roles"
              className="inline-flex w-fit gap-1.5 rounded-[10px] border border-line bg-surface p-1.5"
            >
              {ROLE_FILTERS.map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab)}
                    className={`rounded-[7px] px-4 py-2 text-[13.5px] font-semibold transition-all ${
                      active
                        ? 'bg-navy text-white shadow-sm'
                        : 'text-ink-muted hover:bg-cream hover:text-navy'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        <div className="mt-10 space-y-4">
          {filteredRoles.map((role) => {
            const isOpen = expandedRoleId === role.id;
            return (
              <article
                key={role.id}
                className={`overflow-hidden rounded-[12px] border bg-surface transition-all duration-300 ${
                  isOpen
                    ? 'border-terracotta/55 shadow-[0_16px_38px_rgba(18,30,43,0.06)]'
                    : 'border-line hover:border-line-strong'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedRoleId(isOpen ? '' : role.id)}
                  className="flex w-full flex-col gap-4 p-7 sm:p-9 text-left lg:flex-row lg:items-center lg:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 text-[12px] font-semibold">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta-soft px-3 py-1 text-terracotta">
                        <MapPin className="h-3.5 w-3.5" />
                        {role.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-cream-subtle px-3 py-1 text-navy/80">
                        <Clock className="h-3.5 w-3.5" />
                        {role.schedule}
                      </span>
                      <span className="rounded-full bg-navy/6 px-3 py-1 text-navy/75">
                        {role.perk}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-[32px] sm:text-[38px] font-extrabold uppercase leading-[0.95] text-navy">
                      {role.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-[13px] font-semibold text-ink-muted">
                      {isOpen ? 'Hide details' : 'View details'}
                    </span>
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-line transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-navy text-white border-navy' : 'text-navy'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" strokeWidth={2.2} />
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="animate-tab-in border-t border-line bg-cream-subtle/40 px-7 py-7 sm:px-9 sm:py-8">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                      <div className="max-w-3xl">
                        <p className="text-[15.5px] leading-[1.68] text-ink-muted">
                          {role.summary}
                        </p>

                        <p className="mt-5 text-[11.5px] font-bold uppercase tracking-[0.16em] text-navy">
                          What we look for
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {role.requirements.map((req) => (
                            <li
                              key={req}
                              className="flex items-start gap-2.5 text-[14.5px] text-navy/90"
                            >
                              <Check
                                className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                                strokeWidth={2.5}
                              />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleApplyClick(role.title)}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[6px] bg-terracotta px-7 py-4 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark"
                      >
                        <span>Apply for this role</span>
                        <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* Hiring Process Timeline */}
      <section className="border-t border-line bg-navy py-20 lg:py-24 text-white">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <Eyebrow inverted>Our hiring process</Eyebrow>
          <h2 className="mt-5 font-display text-[48px] sm:text-[60px] font-extrabold uppercase leading-[0.91]">
            THREE STEPS. <span className="text-terracotta">NO HOOPS.</span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {HIRING_STEPS.map(({ number, icon: Icon, title, time, description }, idx) => (
              <Reveal key={number} delay={idx * 90} className="h-full">
                <div className="flex h-full flex-col rounded-[12px] border border-white/12 bg-white/5 p-8 backdrop-blur-sm">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-terracotta/20 text-terracotta">
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75">
                      {time}
                    </span>
                  </div>
                  <div className="mt-6 font-display text-[15px] font-bold tracking-[0.14em] text-terracotta">
                    STEP {number}
                  </div>
                  <h3 className="mt-1.5 font-display text-[29px] font-bold uppercase leading-none text-white">
                    {title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-navy-body">
                    {description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section
        id="apply-form"
        className="bg-cream-subtle/60 py-20 lg:py-24"
      >
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="mx-auto max-w-4xl rounded-[14px] border border-line bg-surface p-7 sm:p-12 lg:p-14 shadow-[0_14px_40px_rgba(18,30,43,0.05)]">
            <div className="text-center">
              <Eyebrow>Apply directly</Eyebrow>
              <h2 className="mt-4 font-display text-[42px] sm:text-[54px] font-extrabold uppercase leading-[0.92] text-navy">
                INTRODUCE YOURSELF.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-[15.5px] text-ink-muted">
                Every application is read directly by our head coach. Expect a
                personal reply within 48 hours.
              </p>
            </div>

            {submitted ? (
              <div className="mt-9 rounded-[10px] border border-line bg-cream-subtle p-10 text-center">
                <CheckCircle2
                  className="mx-auto h-11 w-11 text-terracotta"
                  strokeWidth={1.75}
                />
                <h3 className="mt-4 font-display text-[34px] font-bold uppercase text-navy">
                  THANKS, {name || 'COACH'}.
                </h3>
                <p className="mx-auto mt-2 max-w-md text-[15.5px] leading-[1.65] text-ink-muted">
                  We received your application for{' '}
                  <span className="font-semibold text-navy">{selectedRole}</span>.
                  Our head coach will reach out at{' '}
                  <span className="font-semibold text-navy">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setPhone('');
                    setExperience('');
                    setNote('');
                  }}
                  className="mt-7 inline-flex items-center gap-2 rounded-[6px] border border-line-strong bg-surface px-5 py-2.5 text-[14px] font-semibold text-navy hover:bg-cream"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-9 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="team-name"
                      className="block text-[13px] font-semibold text-navy"
                    >
                      Full name
                    </label>
                    <input
                      id="team-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full rounded-[6px] border border-line bg-cream-subtle px-4 py-3.5 text-[15px] text-navy placeholder:text-ink-muted/65 focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="team-email"
                      className="block text-[13px] font-semibold text-navy"
                    >
                      Email address
                    </label>
                    <input
                      id="team-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-[6px] border border-line bg-cream-subtle px-4 py-3.5 text-[15px] text-navy placeholder:text-ink-muted/65 focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="team-phone"
                      className="block text-[13px] font-semibold text-navy"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="team-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-2 w-full rounded-[6px] border border-line bg-cream-subtle px-4 py-3.5 text-[15px] text-navy placeholder:text-ink-muted/65 focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="team-role"
                      className="block text-[13px] font-semibold text-navy"
                    >
                      Role applying for
                    </label>
                    <select
                      id="team-role"
                      required
                      value={selectedRole}
                      onChange={(e) => setSelectedRole(e.target.value)}
                      className="mt-2 w-full rounded-[6px] border border-line bg-cream-subtle px-4 py-3.5 text-[15px] text-navy focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15"
                    >
                      {OPEN_ROLES.map((r) => (
                        <option key={r.id} value={r.title}>
                          {r.title}
                        </option>
                      ))}
                      <option value="Open application">Open application</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="team-exp"
                    className="block text-[13px] font-semibold text-navy"
                  >
                    Experience, certifications, or CV / Instagram link
                  </label>
                  <input
                    id="team-exp"
                    type="text"
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="e.g. 3 years coaching, CSCS / ACE, instagram.com/..."
                    className="mt-2 w-full rounded-[6px] border border-line bg-cream-subtle px-4 py-3.5 text-[15px] text-navy placeholder:text-ink-muted/65 focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="team-note"
                    className="block text-[13px] font-semibold text-navy"
                  >
                    Tell us about your coaching style
                  </label>
                  <textarea
                    id="team-note"
                    rows={4}
                    required
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="What kind of gym environment brings out your best coaching?"
                    className="mt-2 w-full resize-y rounded-[6px] border border-line bg-cream-subtle px-4 py-3.5 text-[15px] text-navy placeholder:text-ink-muted/65 focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-[6px] bg-terracotta px-6 py-4 text-[15px] font-semibold text-white transition-all duration-300 hover:bg-terracotta-dark"
                >
                  <span>Send my application</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
