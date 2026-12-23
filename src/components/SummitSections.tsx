import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Minus,
  Plus,
  UserRound,
} from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_FAQS, LEARNING_TRACKS, SUMMIT_BRAND } from '../data/summit';
import { BrandLogo } from './BrandLogo';
import { EASE_OUT_EXPO, LineReveal, Reveal, TextReveal } from './motion';

interface AgendaSession {
  slot: string;
  tag: string;
  title: string;
  description: string;
  hostLabel: string;
  hostSub: string;
}

const DAY_1_SESSIONS: AgendaSession[] = [
  {
    slot: 'Morning Block',
    tag: 'Orientation',
    title: 'Check-In & Track Room Orientation',
    description:
      'Arrive early, meet fellow participants in your chosen discipline, and get set up for a focused day of hands-on execution.',
    hostLabel: 'Facilitators',
    hostSub: 'Announcing Soon',
  },
  {
    slot: 'Core Session',
    tag: 'Practical Workshops',
    title: 'Simultaneous Digital & Non-Digital Labs',
    description:
      'All seven tracks run concurrently — Web Development, AI, Prompt Engineering, Video Editing, Graphic Design, Barbing, and Cake Production.',
    hostLabel: 'Track Leads',
    hostSub: 'Announcing Soon',
  },
  {
    slot: 'Afternoon Wrap',
    tag: 'Guided Review',
    title: 'Output Showcase, Feedback & Q&A',
    description:
      'Review what you built during the workshop, ask practical workflow questions, and leave with clear next steps for your craft.',
    hostLabel: 'Mentors',
    hostSub: 'Announcing Soon',
  },
];

const DAY_2_SESSIONS: AgendaSession[] = [
  {
    slot: 'Opening Stage',
    tag: 'Keynote Session',
    title: 'The Creatives Business: Next-Level Perspective',
    description:
      'Main-stage talks focused on turning creative talent into sustainable work, stronger positioning, and consistent opportunity.',
    hostLabel: 'Speakers',
    hostSub: 'Announcing Soon',
  },
  {
    slot: 'Midday Panel',
    tag: 'Honest Dialogue',
    title: 'Craft, Clients, Pricing & Growth',
    description:
      'Candid conversations on pricing creative work fairly, building client trust, collaborating across disciplines, and navigating growth.',
    hostLabel: 'Panelists',
    hostSub: 'Announcing Soon',
  },
  {
    slot: 'Closing Experience',
    tag: 'Networking',
    title: 'Intentional Connections & Community Showcase',
    description:
      'Dedicated space to connect with designers, developers, editors, barbers, bakers, strategists, and organisers across the summit.',
    hostLabel: 'All Attendees',
    hostSub: 'Open Floor',
  },
];

interface AgendaDayToggleSectionProps {
  showFooterLink?: boolean;
  onOpenInterest?: () => void;
}

export function AgendaDayToggleSection({
  showFooterLink = true,
  onOpenInterest,
}: AgendaDayToggleSectionProps) {
  const [activeDay, setActiveDay] = useState<'day1' | 'day2'>('day1');
  const sessions = activeDay === 'day1' ? DAY_1_SESSIONS : DAY_2_SESSIONS;

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top split header echoing reset2027 */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <LineReveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F2F5FC] px-4 py-1.5 text-[12px] sm:text-[13px] font-semibold tracking-wide text-[#000E7A]">
                <ArrowUpRight className="h-3.5 w-3.5 text-[#005AC6]" />
                <span>DATE: {SUMMIT_BRAND.eventDate.toUpperCase()}</span>
              </span>
            </LineReveal>
            <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.35rem)] tracking-[-0.03em] leading-[1.08] text-[#000E7A]">
              <span className="font-normal text-[#3A4465]">Two days, </span>
              <span className="font-bold">structured for clarity.</span>
            </h2>
          </div>

          {/* Segmented pill toggle */}
          <div
            role="tablist"
            aria-label="Summit schedule days"
            className="inline-flex self-start lg:self-auto items-center rounded-full bg-[#EEF2FA] p-1.5 shrink-0"
          >
            {(
              [
                { id: 'day1', label: 'Day 1 · Workshops' },
                { id: 'day2', label: 'Day 2 · Main Summit' },
              ] as const
            ).map((tab) => {
              const selected = activeDay === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveDay(tab.id)}
                  className={`relative inline-flex items-center gap-2 rounded-full px-5 sm:px-6 py-3 text-[13px] sm:text-[14px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    selected ? 'text-white' : 'text-[#000E7A]/80 hover:text-[#000E7A]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="agenda-day-active-pill"
                      transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#005AC6] shadow-[0_6px_18px_-4px_rgba(0,90,198,0.45)]"
                    />
                  )}
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#FFDF00]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sub-bar context */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-[17px] sm:text-[18px] font-bold text-[#000E7A]">
              {activeDay === 'day1'
                ? 'Practical Skill Building & Focused Track Labs'
                : 'Connections, Perspectives & Creative Business'}
            </p>
            <p className="mt-0.5 text-[14px] text-[#3A4465]">
              {activeDay === 'day1'
                ? 'Seven simultaneous workshops · Official times pending confirmation'
                : 'All tracks reunite · Official venue & schedule pending confirmation'}
            </p>
          </div>
          {onOpenInterest ? (
            <button
              type="button"
              onClick={onOpenInterest}
              className="inline-flex items-center gap-2 self-start sm:self-auto text-[14px] font-semibold text-[#005AC6] hover:text-[#000E7A] transition-colors cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              <span>Notify me when dates drop</span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-2 text-[14px] font-medium text-[#3A4465]">
              <Clock className="h-4 w-4 text-[#005AC6]" />
              <span>Schedule: Coming Soon</span>
            </span>
          )}
        </div>

        {/* Borderless 3-column schedule rows */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDay}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="mt-6 space-y-3"
          >
            {sessions.map((item, idx) => (
              <div
                key={item.title}
                className={`rounded-2xl px-6 py-7 sm:px-8 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start lg:items-center transition-colors ${
                  idx % 2 === 0 ? 'bg-[#F5F7FC]' : 'bg-[#EEF2FA]/65'
                }`}
              >
                {/* Left slot + pill tag */}
                <div className="lg:col-span-3 space-y-2.5">
                  <p className="font-mono text-[14px] font-semibold text-[#000E7A]">
                    {item.slot}
                  </p>
                  <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 text-[12px] font-semibold text-[#005AC6]">
                    {item.tag}
                  </span>
                </div>

                {/* Center title + description */}
                <div className="lg:col-span-6">
                  <h3 className="font-display text-[20px] sm:text-[23px] font-bold tracking-tight text-[#000E7A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-[#3A4465] max-w-2xl">
                    {item.description}
                  </p>
                </div>

                {/* Right honest host placeholder */}
                <div className="lg:col-span-3 flex items-center lg:justify-end gap-3.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#000E7A] text-[#FFDF00]"
                  >
                    <UserRound className="h-5 w-5" />
                  </span>
                  <div className="text-left">
                    <p className="text-[15px] font-bold text-[#000E7A]">{item.hostLabel}</p>
                    <p className="text-[13px] text-[#3A4465]">{item.hostSub}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {showFooterLink && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="text-[14px] text-[#3A4465]">
              Official timings and confirmed speakers will be published here once finalised.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                to="/tracks"
                className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#005AC6] hover:text-[#000E7A] transition-colors"
              >
                <span>Explore all 7 tracks</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/experience"
                className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#000E7A] hover:text-[#005AC6] transition-colors"
              >
                <span>Full experience overview</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

interface SummitPassCardProps {
  onOpenInterest: () => void;
}

export function SummitPassCard({ onOpenInterest }: SummitPassCardProps) {
  const details = [
    { label: 'Dates', value: SUMMIT_BRAND.eventDate },
    { label: 'Format', value: '2-Day Experience' },
    { label: 'Venue', value: SUMMIT_BRAND.venue },
    { label: 'Admission', value: 'Details Coming Soon' },
  ];

  return (
    <section className="bg-[#F5F7FC] py-20 lg:py-28">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[2.2rem] bg-white p-4 sm:p-6 shadow-[0_28px_72px_-28px_rgba(0,14,122,0.18)]">
            <div className="relative overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-[#005AC6] via-[#00319E] to-[#000E7A] p-7 sm:p-11 lg:p-12 text-white">
              {/* Subtle geometric background ring (clean, restrained) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-[#FFDF00]/10 blur-2xl"
              />

              {/* Top row */}
              <div className="relative flex flex-wrap items-center justify-between gap-4">
                <div className="inline-flex items-center gap-3">
                  <BrandLogo className="h-10 w-10 shrink-0" />
                  <span className="font-display text-[18px] font-bold tracking-tight text-white">
                    {SUMMIT_BRAND.name}
                  </span>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/14 px-4 py-1.5 text-[13px] font-semibold text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
                  <span>Official Overview</span>
                </span>
              </div>

              {/* Date pill */}
              <div className="relative mt-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-[12px] font-semibold tracking-wide text-white/95">
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#FFDF00]" />
                  <span>DATE: {SUMMIT_BRAND.eventDate.toUpperCase()}</span>
                </span>
              </div>

              {/* Dual-weight headline */}
              <h2 className="relative mt-5 font-display text-[clamp(2rem,4vw,3.15rem)] tracking-[-0.025em] leading-[1.08] text-white">
                <span className="font-normal text-white/90">Your two-day </span>
                <span className="font-bold">summit pass.</span>
              </h2>
              <p className="relative mt-3 max-w-xl text-[16px] sm:text-[17px] leading-relaxed text-white/88">
                Access to one hands-on Day 1 learning track and the full Day 2 main summit
                gathering. {SUMMIT_BRAND.tagline}
              </p>

              {/* Borderless translucent summary rows */}
              <div className="relative mt-8 space-y-2.5">
                {details.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 rounded-xl bg-white/8 px-5 py-3.5 text-[15px] sm:text-[16px]"
                  >
                    <span className="text-white/75">{row.label}</span>
                    <span className="font-semibold text-white text-right">{row.value}</span>
                  </div>
                ))}
              </div>

              {/* Action row */}
              <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={onOpenInterest}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFDF00] px-6 py-3 text-[14px] sm:text-[15px] font-bold text-[#000E7A] transition-colors hover:bg-[#F2D100] cursor-pointer"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Get notified when registration opens</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <Link
                  to="/tracks"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-white/90 hover:text-[#FFDF00] transition-colors"
                >
                  <span>Browse 7 workshop tracks</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function InlineInterestCard() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [preferredTrack, setPreferredTrack] = useState<string>(LEARNING_TRACKS[0].title);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const resp = await fetch('/api/interests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone_number: phoneNumber,
          preferred_track: preferredTrack,
        }),
      });
      const data = (await resp.json()) as { error?: string };
      if (!resp.ok) {
        setError(data.error || 'Could not save your interest. Please check your details.');
        return;
      }
      setSuccess(true);
      setFullName('');
      setEmail('');
      setPhoneNumber('');
    } catch {
      setError('Connection error. Please try again in a moment.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="register-interest" className="bg-[#F5F7FC] pb-20 lg:pb-28 pt-4">
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <Reveal>
          <div className="rounded-[2.2rem] bg-white p-7 sm:p-11 lg:p-12 shadow-[0_24px_64px_-24px_rgba(0,14,122,0.12)]">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
              <span>Summit Interest List</span>
            </p>

            <h2 className="mt-3 font-display text-[clamp(1.95rem,3.6vw,3rem)] tracking-[-0.025em] leading-[1.08] text-[#000E7A]">
              <span className="font-bold">Register your </span>
              <span className="font-normal text-[#4A5578]">summit interest.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-[16px] sm:text-[17px] leading-relaxed text-[#3A4465]">
              Enter your details below to receive official date, venue, and registration updates.
              Day 1 workshops run simultaneously — choose your single preferred track.
            </p>

            {success ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 rounded-2xl bg-[#F5F7FC] p-8 sm:p-10 text-center space-y-4"
              >
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#005AC6]" />
                <h3 className="font-display text-2xl font-bold text-[#000E7A]">
                  Interest Recorded
                </h3>
                <p className="mx-auto max-w-md text-[16px] text-[#3A4465] leading-relaxed">
                  We saved your preferred track (<strong className="text-[#000E7A]">{preferredTrack}</strong>)
                  and will notify you once official dates, venue, and registration details are confirmed.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#000E7A] px-7 text-[14px] font-semibold text-white hover:bg-[#005AC6] transition-colors cursor-pointer"
                >
                  Register another person
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <label
                      htmlFor="inline-interest-name"
                      className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                    >
                      Full name
                    </label>
                    <input
                      id="inline-interest-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] placeholder:text-[#3A4465]/60 focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inline-interest-email"
                      className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                    >
                      Email address
                    </label>
                    <input
                      id="inline-interest-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] placeholder:text-[#3A4465]/60 focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inline-interest-phone"
                      className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="inline-interest-phone"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] placeholder:text-[#3A4465]/60 focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Pill-chip track selector echoing reset2027 */}
                <div>
                  <p className="text-[14px] font-semibold text-[#000E7A] mb-3">
                    Preferred Day 1 learning track (select one)
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {LEARNING_TRACKS.map((track) => {
                      const active = preferredTrack === track.title;
                      return (
                        <button
                          key={track.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setPreferredTrack(track.title)}
                          className={`rounded-full px-4 py-2.5 text-[14px] font-semibold transition-all duration-200 cursor-pointer ${
                            active
                              ? 'bg-[#000E7A] text-white shadow-[0_8px_18px_-6px_rgba(0,14,122,0.45)]'
                              : 'bg-[#F2F5FC] text-[#000E7A] hover:bg-[#E4ECF9]'
                          }`}
                        >
                          {track.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl bg-[#FFDF00]/30 px-4 py-3 text-[14px] font-semibold text-[#000E7A]"
                  >
                    {error}
                  </p>
                )}

                <div className="pt-1 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#005AC6] px-8 text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(0,90,198,0.55)] transition-all hover:bg-[#000E7A] disabled:opacity-60 cursor-pointer"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>Save Your Interest</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                  <span className="text-[14px] text-[#3A4465]">
                    No payment collected · Official details coming soon.
                  </span>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

interface EssentialFaqSectionProps {
  backgroundClass?: string;
}

export function EssentialFaqSection({
  backgroundClass = 'bg-white',
}: EssentialFaqSectionProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className={`${backgroundClass} py-20 lg:py-28`}>
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
        <div>
          <LineReveal>
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
              <span>FAQ</span>
            </p>
          </LineReveal>
          <TextReveal
            as="h2"
            className="mt-3 font-display text-[clamp(2rem,4vw,3.3rem)] tracking-[-0.03em] leading-[1.08] text-[#000E7A]"
          >
            Essential questions.
          </TextReveal>
          <LineReveal delay={0.1}>
            <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-[#3A4465]">
              Everything you need to know about dates, simultaneous workshops, volunteering, and
              confirmed summit announcements.
            </p>
          </LineReveal>
        </div>

        {/* Borderless tonal accordion rows */}
        <div className="mt-10 space-y-3">
          {CONTACT_FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl px-6 sm:px-8 transition-colors duration-200 ${
                  isOpen ? 'bg-[#F5F7FC]' : 'bg-[#F9FAFD] hover:bg-[#F5F7FC]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-5 py-6 text-left cursor-pointer"
                >
                  <span className="font-display text-[19px] sm:text-[21px] font-semibold text-[#000E7A] leading-snug">
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                      isOpen
                        ? 'bg-[#005AC6] text-white'
                        : 'bg-[#E9EFF9] text-[#005AC6]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 text-[16px] sm:text-[17px] leading-relaxed text-[#3A4465] max-w-2xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
