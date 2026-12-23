import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LEARNING_TRACKS, SUMMIT_BRAND } from '../data/summit';
import { BrandLogo } from './BrandLogo';
import { EASE_OUT_EXPO } from './motion';

const NAV_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Experience', to: '/experience' },
  { label: 'Tracks', to: '/tracks' },
  { label: 'Editions', to: '/editions' },
  { label: 'Speakers', to: '/speakers' },
  { label: 'Contact', to: '/contact' },
];

interface SubMenuItem {
  label: string;
  to: string;
  prefix?: string;
  external?: boolean;
}

interface MenuEntry {
  id: string;
  label: string;
  to?: string;
  children?: SubMenuItem[];
}

const DRAWER_MENU: MenuEntry[] = [
  { id: 'home', label: 'Home', to: '/' },
  {
    id: 'about',
    label: 'About',
    children: [
      { prefix: '01', label: 'Summit Overview & Vision', to: '/about' },
      { prefix: '02', label: 'Founder Profile', to: '/founder' },
      { prefix: '03', label: 'Speakers & Facilitators', to: '/speakers' },
    ],
  },
  {
    id: 'experience',
    label: 'Experience',
    children: [
      { prefix: 'Day 1', label: 'Practical Workshops', to: '/experience' },
      { prefix: 'Day 2', label: 'Main Summit Experience', to: '/experience' },
    ],
  },
  {
    id: 'tracks',
    label: 'Learning Tracks',
    children: LEARNING_TRACKS.map((track) => ({
      prefix: track.index,
      label: track.title,
      to: `/tracks?selected=${track.id}`,
    })),
  },
  {
    id: 'editions',
    label: 'Editions',
    children: [
      { prefix: '1.0', label: 'Creative Summit 1.0', to: '/editions?edition=1.0' },
      { prefix: '2.0', label: 'Creative Summit 2.0', to: '/editions?edition=2.0' },
      { prefix: '3.0', label: 'Creative Summit 3.0', to: '/editions?edition=3.0' },
    ],
  },
  {
    id: 'involved',
    label: 'Get Involved',
    children: [
      { prefix: '01', label: 'Volunteer Recruitment', to: '/volunteer' },
      {
        prefix: '02',
        label: 'Apply on WhatsApp',
        to: SUMMIT_BRAND.whatsappDefaultVolunteerLink,
        external: true,
      },
      { prefix: '03', label: 'Organiser Dashboard', to: '/admin/volunteers' },
    ],
  },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

function getDefaultExpandedId(pathname: string): string | null {
  if (pathname === '/about' || pathname === '/founder' || pathname === '/speakers') return 'about';
  if (pathname === '/experience') return 'experience';
  if (pathname === '/tracks') return 'tracks';
  if (pathname === '/editions') return 'editions';
  if (pathname === '/volunteer') return 'involved';
  return 'tracks';
}

export function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(() =>
    getDefaultExpandedId(pathname),
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setExpandedId(getDefaultExpandedId(pathname));
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  const toggleGroup = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      {/* Floating Rounded Deep-Navy Pill Navbar */}
      <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6 lg:px-10 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex h-[58px] sm:h-[64px] max-w-[1380px] items-center justify-between gap-4 rounded-full bg-[#000E7A] px-4 sm:px-6 transition-shadow duration-300 ${
            scrolled
              ? 'shadow-[0_18px_44px_-12px_rgba(0,14,122,0.48)]'
              : 'shadow-[0_12px_32px_-12px_rgba(0,14,122,0.34)]'
          }`}
        >
          {/* Zone 1: Brand Wordmark with subtle curved accent */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 group"
          >
            <BrandLogo className="h-9 w-9 shrink-0 transition-transform duration-200 group-hover:scale-105" />
            <span className="font-display text-[15px] sm:text-[17px] font-bold tracking-tight text-white">
              Creative Summit <span className="text-[#FFDF00]">3.0</span>
            </span>
          </Link>

          {/* Zone 2: Center Navigation with White Pill Active Indicator */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-[#000E7A]' : 'text-white/88 hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-white shadow-[0_4px_14px_rgba(0,0,0,0.16)]"
                    />
                  )}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#005AC6]"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Zone 3: Electric Blue CTA Pill with Summit Yellow Dot + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/volunteer"
              className="hidden sm:inline-flex items-center justify-center gap-2 rounded-full bg-[#005AC6] px-4 sm:px-5 py-2 text-[13px] sm:text-[14px] font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#0A6BE0] active:scale-[0.98]"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
              <span>Volunteer</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-white/90" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Side Menu Drawer (vertical timeline accordion layout) */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-[70] lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation menu"
          >
            {/* Dimmed backdrop revealing the page behind on the left */}
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="absolute inset-0 bg-[#00084A]/68 backdrop-blur-[3px] cursor-pointer"
            />

            {/* Right-aligned deep navy drawer */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
              className="absolute inset-y-0 right-0 flex w-[88%] max-w-[400px] flex-col bg-[#000A4D] text-white shadow-[-16px_0_48px_rgba(0,0,0,0.38)]"
            >
              {/* Drawer Header */}
              <div className="flex h-[76px] items-center justify-between px-6 sm:px-7 shrink-0">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-2.5 font-display text-[18px] font-bold tracking-tight text-white whitespace-nowrap"
                >
                  <BrandLogo className="h-9 w-9 shrink-0" />
                  <span>{SUMMIT_BRAND.name}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white/85 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Scrollable Timeline Menu Body */}
              <div className="flex-1 overflow-y-auto px-6 sm:px-7 pt-3 pb-6">
                <p className="mb-5 text-[12px] font-semibold tracking-[0.18em] text-white/55">
                  MENU
                </p>

                <nav aria-label="Mobile accordion navigation" className="relative pl-6">
                  {/* Continuous subtle background vertical rail */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-[5px] top-3 bottom-3 w-[1.5px] bg-white/18"
                  />

                  <ul className="space-y-1">
                    {DRAWER_MENU.map((entry) => {
                      const hasChildren = Boolean(entry.children && entry.children.length > 0);
                      const isExpanded = hasChildren && expandedId === entry.id;
                      const isDirectActive = Boolean(entry.to && pathname === entry.to);
                      const isGroupActive =
                        hasChildren &&
                        entry.children!.some(
                          (child) => !child.external && pathname === child.to.split('?')[0],
                        );
                      const isHighlighted = isDirectActive || isExpanded || isGroupActive;

                      return (
                        <li key={entry.id} className="relative">
                          {/* Active vertical rail highlight segment + dot marker */}
                          {isHighlighted && (
                            <>
                              <motion.span
                                layoutId="drawer-active-rail"
                                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                                aria-hidden="true"
                                className="pointer-events-none absolute -left-[19px] top-0 h-7 w-[2px] bg-[#FFDF00]"
                              />
                              <motion.span
                                layoutId="drawer-active-dot"
                                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                                aria-hidden="true"
                                className="pointer-events-none absolute -left-[22px] top-[23px] h-[8px] w-[8px] rounded-full bg-[#FFDF00]"
                              />
                            </>
                          )}

                          {hasChildren ? (
                            <>
                              <button
                                type="button"
                                aria-expanded={isExpanded}
                                onClick={() => toggleGroup(entry.id)}
                                className={`flex min-h-[52px] w-full items-center justify-between gap-3 py-2 text-left font-display text-[21px] font-semibold tracking-tight transition-colors cursor-pointer ${
                                  isExpanded || isGroupActive
                                    ? 'text-white'
                                    : 'text-white/78 hover:text-white'
                                }`}
                              >
                                <span>{entry.label}</span>
                                <ChevronDown
                                  className={`h-4 w-4 shrink-0 text-white/70 transition-transform duration-250 ${
                                    isExpanded ? 'rotate-180 text-[#FFDF00]' : ''
                                  }`}
                                />
                              </button>

                              <AnimatePresence initial={false}>
                                {isExpanded && (
                                  <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                                    className="overflow-hidden"
                                  >
                                    <div className="relative ml-1 pl-4 pb-3 pt-1">
                                      <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute left-0 top-1 bottom-3 w-[1.5px] bg-[#005AC6]/70"
                                      />
                                      <ul className="space-y-1">
                                        {entry.children!.map((sub) => {
                                          const subActive =
                                            !sub.external &&
                                            pathname === sub.to.split('?')[0] &&
                                            (!sub.to.includes('?') ||
                                              window.location.search === `?${sub.to.split('?')[1]}`);

                                          const inner = (
                                            <span className="flex items-baseline gap-3.5">
                                              {sub.prefix && (
                                                <span className="font-mono text-[12px] text-[#FFDF00]/80 tabular-nums shrink-0 min-w-[38px]">
                                                  {sub.prefix}
                                                </span>
                                              )}
                                              <span className="text-[16px] leading-snug">
                                                {sub.label}
                                              </span>
                                            </span>
                                          );

                                          return (
                                            <li key={sub.label}>
                                              {sub.external ? (
                                                <a
                                                  href={sub.to}
                                                  target="_blank"
                                                  rel="noopener noreferrer"
                                                  onClick={() => setMobileOpen(false)}
                                                  className="flex min-h-[42px] items-center rounded-sm py-1.5 text-white/78 hover:text-white transition-colors"
                                                >
                                                  {inner}
                                                </a>
                                              ) : (
                                                <Link
                                                  to={sub.to}
                                                  onClick={() => setMobileOpen(false)}
                                                  className={`flex min-h-[42px] items-center rounded-sm py-1.5 transition-colors ${
                                                    subActive
                                                      ? 'text-[#FFDF00] font-semibold'
                                                      : 'text-white/78 hover:text-white'
                                                  }`}
                                                >
                                                  {inner}
                                                </Link>
                                              )}
                                            </li>
                                          );
                                        })}
                                      </ul>
                                    </div>
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </>
                          ) : (
                            <Link
                              to={entry.to!}
                              onClick={() => setMobileOpen(false)}
                              className={`flex min-h-[52px] items-center py-2 font-display text-[21px] font-semibold tracking-tight transition-colors ${
                                isDirectActive
                                  ? 'text-white'
                                  : 'text-white/78 hover:text-white'
                              }`}
                            >
                              {entry.label}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              {/* Bottom Action Bar */}
              <div className="shrink-0 px-6 sm:px-7 py-5 bg-[#00073A] flex items-center gap-3">
                <a
                  href={SUMMIT_BRAND.whatsappUrl(
                    'Hello Creative Summit 3.0 team, I would like to make an inquiry.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-white/10 px-4 text-[14px] font-medium text-white hover:bg-white/18 transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4 text-[#FFDF00]" />
                  <span>WhatsApp</span>
                </a>

                <Link
                  to="/volunteer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center rounded-full bg-[#FFDF00] px-6 text-[15px] font-bold text-[#000E7A] hover:bg-[#F2D100] transition-colors whitespace-nowrap"
                >
                  Volunteer
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
