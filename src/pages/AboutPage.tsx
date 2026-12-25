import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { MEDIA } from '../data/site';
import { Eyebrow } from '../components/ui';
import { Reveal } from '../components/Reveal';

const VALUES = [
  {
    number: '01',
    title: 'DESIGNED FOR FOCUS',
    description:
      'Sunlit rooms, clean acoustics, and capped capacity so you walk in ready to concentrate — never waiting in line for equipment.',
  },
  {
    number: '02',
    title: 'COACHING WITH CARE',
    description:
      'No shouting, no gimmicks. Clear cues, thoughtful progressions, and honest feedback tailored to how your body moves.',
  },
  {
    number: '03',
    title: 'STRENGTH FOR LIFE',
    description:
      'We measure wins in energy, resilience, and consistency over months and years — not just one exhausting workout.',
  },
];

export function AboutPage() {
  useEffect(() => {
    document.title = 'Our House | Forge Athletic House';
  }, []);

  return (
    <div>
      {/* Hero Split */}
      <section className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <Eyebrow>Our philosophy</Eyebrow>
            <h1 className="mt-5 font-display text-[60px] sm:text-[78px] lg:text-[94px] font-extrabold uppercase leading-[0.88] tracking-[-0.015em] text-navy">
              <span className="block">A BETTER</span>
              <span className="block">PLACE TO</span>
              <span className="block text-terracotta">TRAIN.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[16.5px] leading-[1.68] text-ink-muted">
              Forge Athletic House was built as the antidote to crowded box gyms.
              A calm, capable space where serious coaching feels human and every
              member has room to grow.
            </p>
            <Link
              to="/enquiry"
              className="mt-8 inline-flex items-center gap-2.5 rounded-[6px] bg-terracotta px-7 py-4 text-[14.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark"
            >
              <span>Visit the space</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-[12px] aspect-[4/3] bg-navy shadow-[0_20px_50px_rgba(18,30,43,0.12)]">
              <img
                src={MEDIA.aboutHero}
                alt="Coaches reviewing a training plan inside Forge Athletic House"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1722]/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
                <span className="h-px w-8 bg-white/60" />
                <span>Coaching that starts with listening</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-line bg-cream-subtle/60 py-20 lg:py-24">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20">
          <Eyebrow>What guides us</Eyebrow>
          <h2 className="mt-5 font-display text-[48px] sm:text-[60px] font-extrabold uppercase leading-[0.92] text-navy">
            GOOD TRAINING FEELS INTENTIONAL.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUES.map((item, idx) => (
              <Reveal key={item.number} delay={idx * 90}>
                <div className="h-full rounded-[10px] border border-line bg-surface p-8 sm:p-10 transition-all duration-300 hover:-translate-y-1 hover:border-line-strong">
                  <span className="font-display text-[24px] font-bold text-terracotta">
                    {item.number}
                  </span>
                  <h3 className="mt-5 font-display text-[30px] font-bold uppercase leading-none text-navy">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.68] text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Feature Block */}
      <section className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 py-20 lg:py-24">
        <Reveal>
          <div className="overflow-hidden rounded-[12px] bg-navy p-8 sm:p-14 lg:p-20 text-white">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <Eyebrow inverted>The Forge standard</Eyebrow>
                <h2 className="mt-5 font-display text-[46px] sm:text-[60px] font-extrabold uppercase leading-[0.9]">
                  <span className="block">SHOW UP.</span>
                  <span className="block">DO THE WORK.</span>
                  <span className="block text-terracotta">GROW STRONGER.</span>
                </h2>
              </div>

              <div className="lg:col-span-5">
                <ul className="space-y-4 text-[15.5px] text-white/90">
                  {[
                    'Calibrated barbells, racks & turf lane',
                    'Small group classes capped at 12 members',
                    'Direct coach access for questions & form checks',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Check
                        className="h-4 w-4 shrink-0 text-terracotta"
                        strokeWidth={2.5}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/training"
                  className="mt-9 inline-flex items-center gap-2.5 rounded-[6px] bg-terracotta px-7 py-4 text-[14.5px] font-semibold text-white transition-colors hover:bg-terracotta-dark"
                >
                  <span>Explore programs</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
