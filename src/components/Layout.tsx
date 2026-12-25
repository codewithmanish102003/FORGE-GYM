import { useEffect, useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  CreditCard,
  Dumbbell,
  Home,
  Info,
  Menu,
  MessageSquareText,
  UsersRound,
  X,
} from 'lucide-react';
import { FOOTER_LINKS, NAV_LINKS, SITE } from '../data/site';
import { BrandMark, WhatsAppIcon } from './ui';

type NavIconName = 'home' | 'dumbbell' | 'info' | 'card' | 'users' | 'message';

function NavIcon({ name }: { name: NavIconName }) {
  switch (name) {
    case 'home':
      return <Home className="h-[18px] w-[18px]" strokeWidth={1.9} />;
    case 'dumbbell':
      return <Dumbbell className="h-[18px] w-[18px]" strokeWidth={1.9} />;
    case 'info':
      return <Info className="h-[18px] w-[18px]" strokeWidth={1.9} />;
    case 'card':
      return <CreditCard className="h-[18px] w-[18px]" strokeWidth={1.9} />;
    case 'users':
      return <UsersRound className="h-[18px] w-[18px]" strokeWidth={1.9} />;
    case 'message':
      return <MessageSquareText className="h-[18px] w-[18px]" strokeWidth={1.9} />;
  }
}

export function Layout({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  const whatsappHref = `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(
    SITE.whatsappMessage
  )}`;

  useEffect(() => {
    window.scrollTo(0, 0);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  return (
    <div className="min-h-screen flex flex-col bg-cream text-navy">
      {/* Slim Top Bar: overlays cleanly on Home Hero, frosted on scroll / subpages */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isHome && !scrolled
            ? 'bg-transparent border-b border-transparent'
            : 'bg-cream/78 backdrop-blur-xl border-b border-line/80 shadow-[0_6px_30px_rgba(18,30,43,0.06)]'
        }`}
      >
        <div className="mx-auto flex h-[74px] w-full max-w-[1520px] items-center justify-between px-5 sm:px-8 lg:px-14 xl:px-20">
          <div className="flex items-center gap-4">
            {/* Glass Side Nav Toggle */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open side navigation"
              aria-expanded={drawerOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-300 hover:scale-105 ${
                isHome && !scrolled
                  ? 'border-white/25 bg-white/12 text-white hover:bg-white/22'
                  : 'border-line-strong/80 bg-white/70 text-navy hover:bg-white'
              }`}
            >
              <Menu className="h-[18px] w-[18px]" strokeWidth={2} />
            </button>

            <BrandMark inverted={isHome && !scrolled} />
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/enquiry"
              className="inline-flex items-center gap-2 rounded-[6px] bg-terracotta px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-terracotta-dark hover:shadow-[0_10px_24px_rgba(184,74,39,0.3)]"
            >
              <span>Book a visit</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
            </Link>
          </div>
        </div>
      </header>

      {/* Glassmorphic Slide-Out Side Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ${
          drawerOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!drawerOpen}
      >
        {/* Backdrop blur overlay */}
        <div
          className="absolute inset-0 bg-navy/45 backdrop-blur-sm transition-opacity duration-300"
          onClick={() => setDrawerOpen(false)}
        />

        {/* Drawer Panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Side navigation menu"
          className={`absolute left-0 top-0 h-full w-[min(92vw,390px)] glass-nav-dark text-white p-7 sm:p-9 flex flex-col justify-between transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <BrandMark inverted />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close side navigation"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <X className="h-5 w-5" strokeWidth={2} />
              </button>
            </div>

            <nav aria-label="Primary side navigation" className="mt-12 space-y-2">
              {NAV_LINKS.map((link, idx) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `group flex items-center justify-between rounded-[10px] px-4 py-3.5 transition-all duration-250 ${
                      isActive
                        ? 'bg-terracotta/90 text-white shadow-[0_10px_24px_rgba(184,74,39,0.3)]'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <div className="flex items-center gap-3.5">
                    <NavIcon name={link.icon} />
                    <span className="font-display text-[28px] font-bold uppercase tracking-[0.02em] leading-none">
                      {link.label}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold tracking-[0.16em] opacity-60">
                    0{idx + 1}
                  </span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="space-y-4 border-t border-white/12 pt-6">
            <div className="flex items-center gap-2.5 text-[13px] text-white/75">
              <Clock className="h-4 w-4 text-terracotta" strokeWidth={2} />
              <span>{SITE.location}</span>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <Link
                to="/enquiry"
                className="inline-flex items-center justify-center gap-2 rounded-[6px] bg-terracotta px-5 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-terracotta-dark"
              >
                <span>Book a free walkthrough</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-white/20 bg-white/8 px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-white/15"
              >
                <WhatsAppIcon className="h-4 w-4 text-whatsapp" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </aside>
      </div>

      {/* Main Content */}
      <main className={`flex-1 ${isHome ? '' : 'pt-[74px]'}`}>{children}</main>

      {/* Footer */}
      <footer className="bg-navy text-white">
        <div className="mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-14 xl:px-20 py-16 lg:py-20">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <div className="max-w-md">
              <BrandMark inverted />
              <p className="mt-5 text-[14.5px] leading-[1.68] text-navy-muted">
                {SITE.tagline}
              </p>
              <p className="mt-4 text-[13px] font-medium text-white/70">
                {SITE.location}
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-9 gap-y-3 md:pt-2"
            >
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-[14.5px] font-medium text-navy-body transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-navy-border pt-6 text-[13px] text-navy-muted sm:flex-row sm:items-center sm:justify-between">
            <span>{SITE.copyright}</span>
            <span>{SITE.footerSignoff}</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Icon Button (Bottom-Right Only) */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Chat on WhatsApp"
        className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_14px_34px_rgba(37,211,102,0.42)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_18px_40px_rgba(37,211,102,0.5)]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
