import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  Mail,
  MapPin,
  MessageSquareHeart,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { MEDIA, SITE } from '../data/site';
import { Eyebrow, WhatsAppIcon } from '../components/ui';
import { Reveal } from '../components/Reveal';

const SIDEBAR_STEPS = [
  {
    number: '01',
    title: 'Share your goals & timing',
    description: 'Pick a program track and preferred time of day to stop by.',
  },
  {
    number: '02',
    title: 'Quick coach confirmation',
    description: 'We reply by email or WhatsApp to lock in your walkthrough.',
  },
  {
    number: '03',
    title: 'Walk the floor',
    description: 'Tour the racks, meet a coach, and try a complimentary session.',
  },
];

const REASSURANCES = [
  { icon: Clock, text: SITE.location },
  { icon: Compass, text: 'No pushy sales scripts — just a genuine conversation.' },
  { icon: MessageSquareHeart, text: 'Direct reply from a real coach on the floor.' },
  { icon: ShieldCheck, text: 'Your contact info stays strictly private.' },
];

export function EnquiryPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappHref = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    SITE.whatsappMessage
  )}`;

  useEffect(() => {
    document.title = 'Book a Visit | Forge Athletic House';
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero Split — exact same layout & proportions as other pages */}
      <section className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 animate-fade-up">
            <Eyebrow>Start with a conversation</Eyebrow>
            <h1 className="mt-5 font-display text-[62px] sm:text-[82px] lg:text-[98px] font-extrabold uppercase leading-[0.87] tracking-[-0.02em] text-navy">
              <span className="block">BOOK</span>
              <span className="block">YOUR</span>
              <span className="block text-terracotta">VISIT.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[16.5px] leading-[1.68] text-ink-muted">
              Drop your details below or message us directly on WhatsApp. We
              will set up a relaxed walkthrough and answer every question.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#enquiry-form"
                className="inline-flex items-center gap-2.5 rounded-[6px] bg-terracotta px-7 py-4 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_12px_28px_rgba(184,74,39,0.28)]"
              >
                <span>Fill enquiry form</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-[6px] border border-line-strong bg-surface px-6 py-4 text-[14.5px] font-semibold text-navy transition-colors hover:border-navy hover:bg-cream-subtle"
              >
                <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 animate-fade-up">
            <div className="relative overflow-hidden rounded-[12px] aspect-[4/3] bg-navy shadow-[0_20px_50px_rgba(18,30,43,0.12)]">
              <img
                src={MEDIA.groupClasses}
                alt="Welcoming training community inside Forge Athletic House"
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1722]/65 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
                <span className="h-px w-8 bg-white/60" />
                <span>Connaught Place · {SITE.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form + Sidebar Section */}
      <section
        id="enquiry-form"
        className="border-t border-line bg-cream-subtle/60 py-20 lg:py-24 scroll-mt-20"
      >
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
        {/* Left Form Card */}
        <div className="lg:col-span-8 flex flex-col rounded-[14px] border border-line bg-surface p-7 sm:p-11 lg:p-12 shadow-[0_14px_38px_rgba(18,30,43,0.04)]">
          <div className="flex flex-col gap-1 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-display text-[28px] font-extrabold uppercase leading-none tracking-[0.015em] text-navy">
              TELL US A LITTLE ABOUT YOU
            </p>
            <span className="text-[12.5px] font-medium text-ink-muted">
              Reply within 24 hours
            </span>
          </div>

          {submitted ? (
            <div className="mt-8 flex flex-1 flex-col items-center justify-center rounded-[12px] border border-line bg-cream-subtle p-10 text-center">
              <CheckCircle2
                className="h-12 w-12 text-terracotta"
                strokeWidth={1.75}
              />
              <h2 className="mt-4 font-display text-[36px] font-extrabold uppercase leading-none text-navy">
                GOT IT, {name || 'FRIEND'}.
              </h2>
              <p className="mx-auto mt-3 max-w-md text-[15.5px] leading-[1.65] text-ink-muted">
                We received your walkthrough request for{' '}
                <span className="font-semibold text-navy">
                  {interest || 'Forge Athletic House'}
                </span>
                {visitTime ? (
                  <>
                    {' '}
                    ({visitTime})
                  </>
                ) : null}
                . A coach will reply to{' '}
                <span className="font-semibold text-navy">{email}</span> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setPhone('');
                  setInterest('');
                  setVisitTime('');
                  setMessage('');
                }}
                className="mt-7 inline-flex items-center gap-2 rounded-[6px] border border-line-strong bg-surface px-6 py-3 text-[14px] font-semibold text-navy transition-colors hover:bg-cream"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-7 flex flex-1 flex-col justify-between gap-5"
            >
              <div className="space-y-5">
                {/* Row 1 */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col">
                    <label
                      htmlFor="enquiry-name"
                      className="text-[13px] font-semibold text-navy"
                    >
                      Your name <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="mt-2 h-[50px] w-full rounded-[6px] border border-line bg-cream-subtle px-4 text-[14.5px] text-navy placeholder:text-ink-muted/65 transition-colors focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label
                      htmlFor="enquiry-email"
                      className="text-[13px] font-semibold text-navy"
                    >
                      Email address <span className="text-terracotta">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 h-[50px] w-full rounded-[6px] border border-line bg-cream-subtle px-4 text-[14.5px] text-navy placeholder:text-ink-muted/65 transition-colors focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15"
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="flex flex-col">
                    <label
                      htmlFor="enquiry-phone"
                      className="text-[13px] font-semibold text-navy"
                    >
                      Phone / WhatsApp{' '}
                      <span className="font-normal text-ink-muted">(optional)</span>
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="mt-2 h-[50px] w-full rounded-[6px] border border-line bg-cream-subtle px-4 text-[14.5px] text-navy placeholder:text-ink-muted/65 transition-colors focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label
                      htmlFor="enquiry-interest"
                      className="text-[13px] font-semibold text-navy"
                    >
                      Program interest <span className="text-terracotta">*</span>
                    </label>
                    <select
                      id="enquiry-interest"
                      required
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="mt-2 h-[50px] w-full rounded-[6px] border border-line bg-cream-subtle px-4 text-[14.5px] text-navy transition-colors focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15"
                    >
                      <option value="">Choose a track</option>
                      <option value="Strength training">Strength training</option>
                      <option value="1-on-1 Personal training">
                        1-on-1 Personal training
                      </option>
                      <option value="Group classes">Group classes</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>
                </div>

                {/* Row 3: Preferred Visit Time */}
                <div className="flex flex-col">
                  <span className="text-[13px] font-semibold text-navy">
                    Preferred visit time{' '}
                    <span className="font-normal text-ink-muted">(optional)</span>
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {[
                      'Morning (6–10 AM)',
                      'Midday (11 AM–4 PM)',
                      'Evening (5–9 PM)',
                    ].map((slot) => {
                      const active = visitTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setVisitTime(active ? '' : slot)}
                          className={`h-[44px] rounded-[6px] border text-[13px] font-semibold transition-all ${
                            active
                              ? 'border-navy bg-navy text-white'
                              : 'border-line bg-cream-subtle text-navy/80 hover:border-line-strong hover:bg-cream'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Row 4: Message */}
                <div className="flex flex-col">
                  <label
                    htmlFor="enquiry-message"
                    className="text-[13px] font-semibold text-navy"
                  >
                    What are you hoping to work toward?{' '}
                    <span className="text-terracotta">*</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Your schedule, goals, experience level, or any questions..."
                    className="mt-2 w-full resize-y rounded-[6px] border border-line bg-cream-subtle px-4 py-3.5 text-[14.5px] leading-[1.6] text-navy placeholder:text-ink-muted/65 transition-colors focus:border-terracotta focus:bg-surface focus:outline-none focus:ring-2 focus:ring-terracotta/15"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex h-[54px] w-full items-center justify-center gap-2.5 rounded-[6px] bg-terracotta px-6 text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_12px_28px_rgba(184,74,39,0.28)]"
                >
                  <span>Request my walkthrough</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
                </button>
                <p className="mt-3 text-center text-[12.5px] text-ink-muted">
                  Your details are only used to respond to this enquiry.
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Right Dark Navy Sidebar (Equal Height) */}
        <aside className="lg:col-span-4 flex flex-col justify-between rounded-[14px] bg-navy p-8 sm:p-10 text-white shadow-[0_20px_50px_rgba(18,30,43,0.16)]">
          <div>
            <Eyebrow inverted>What happens next</Eyebrow>
            <h2 className="mt-4 font-display text-[42px] font-extrabold uppercase leading-[0.92]">
              SIMPLE & PERSONAL.
            </h2>

            <div className="mt-8 space-y-6">
              {SIDEBAR_STEPS.map((step) => (
                <div key={step.number} className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-navy-border font-display text-[14px] font-bold text-terracotta">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="text-[14.5px] font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-[13.5px] leading-[1.55] text-navy-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 border-t border-navy-border pt-6 space-y-3.5">
              {REASSURANCES.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3">
                  <Icon
                    className="mt-0.5 h-4 w-4 shrink-0 text-terracotta"
                    strokeWidth={1.75}
                  />
                  <span className="text-[13.5px] leading-[1.5] text-navy-body">
                    {text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex h-[54px] w-full items-center justify-center gap-2.5 rounded-[6px] border border-white/20 bg-white/10 px-5 text-[14px] font-semibold text-white transition-colors hover:bg-white/20"
          >
            <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
            <span>Prefer WhatsApp? Message us</span>
          </a>
            </aside>
          </div>
        </div>
      </section>

      {/* Location & Embedded Map Section */}
      <section className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 py-20 lg:py-24">
        <Reveal>
          <div className="overflow-hidden rounded-[14px] border border-line bg-surface shadow-[0_14px_38px_rgba(18,30,43,0.05)]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Location Info Left */}
            <div className="lg:col-span-5 flex flex-col justify-between p-8 sm:p-11 lg:p-12">
              <div>
                <Eyebrow>Find the house</Eyebrow>
                <h2 className="mt-4 font-display text-[42px] sm:text-[50px] font-extrabold uppercase leading-[0.92] text-navy">
                  VISIT US <span className="text-terracotta">IN PERSON.</span>
                </h2>
                <p className="mt-3 text-[15px] leading-[1.65] text-ink-muted">
                  Stop by anytime during staffed hours — grab a look at the
                  sunlit strength floor and meet the coaches on shift.
                </p>

                <div className="mt-8 space-y-5 text-[14.5px]">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-terracotta-soft text-terracotta">
                      <MapPin className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                    <div>
                      <p className="font-bold text-navy">Forge Athletic House</p>
                      <p className="mt-0.5 text-ink-muted">
                        124 Connaught Place Inner Circle, New Delhi 110001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-terracotta-soft text-terracotta">
                      <Clock className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                    <div>
                      <p className="font-bold text-navy">Opening Hours</p>
                      <p className="mt-0.5 text-ink-muted">{SITE.location}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-terracotta-soft text-terracotta">
                      <Phone className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                    <div>
                      <p className="font-bold text-navy">Phone & WhatsApp</p>
                      <p className="mt-0.5 text-ink-muted">+91 98765 43210</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-terracotta-soft text-terracotta">
                      <Mail className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                    <div>
                      <p className="font-bold text-navy">Email</p>
                      <p className="mt-0.5 text-ink-muted">
                        hello@forgeathletichouse.com
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-terracotta-soft text-terracotta">
                      <Car className="h-5 w-5" strokeWidth={1.85} />
                    </span>
                    <div>
                      <p className="font-bold text-navy">Parking</p>
                      <p className="mt-0.5 text-ink-muted">
                        Dedicated member parking available right outside.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <a
                href="https://maps.google.com/?q=Connaught+Place+New+Delhi"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex w-fit items-center gap-2 rounded-[6px] bg-navy px-6 py-3.5 text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </div>

            {/* Embedded Interactive Map Right */}
            <div className="lg:col-span-7 relative min-h-[380px] lg:min-h-[480px] bg-cream-subtle border-t lg:border-t-0 lg:border-l border-line">
              <iframe
                title="Forge Athletic House Location Map"
                src="https://www.google.com/maps?q=Connaught+Place,+New+Delhi&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[380px] lg:min-h-[480px] border-0"
              />
            </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
