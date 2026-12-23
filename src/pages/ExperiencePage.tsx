import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LineReveal, PageTransition, Reveal, StaggerGroup, StaggerItem, TextReveal } from '../components/motion';
import { AgendaDayToggleSection, SummitPassCard } from '../components/SummitSections';
import { TrackVisualPlate } from '../components/TrackArtwork';
import { LEARNING_TRACKS, SUMMIT_BRAND } from '../data/summit';

interface ExperiencePageProps {
  onOpenInterest: () => void;
}

export function ExperiencePage({ onOpenInterest }: ExperiencePageProps) {
  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-[#000E7A] text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <LineReveal immediate>
            <p className="text-[14px] font-semibold tracking-wide text-[#FFDF00]">
              Event Date: {SUMMIT_BRAND.eventDate} · Venue: {SUMMIT_BRAND.venue}
            </p>
          </LineReveal>
          <TextReveal
            as="h1"
            immediate
            className="mt-4 max-w-4xl font-display text-[clamp(2.5rem,5vw,4.3rem)] font-bold tracking-[-0.03em] leading-[1.04]"
          >
            Two-Day Experience
          </TextReveal>
          <LineReveal immediate delay={0.16}>
            <p className="mt-5 max-w-2xl text-[18px] sm:text-[20px] leading-relaxed text-white/90">
              One day dedicated to focused practical skill acquisition. One day dedicated to the
              main summit experience, connections, and creative opportunities.
            </p>
          </LineReveal>
        </div>
      </section>

      {/* Day 1 — Practical Workshops */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <LineReveal>
                <p className="font-mono text-[14px] font-medium text-[#005AC6]">
                  DAY 1 · PRACTICAL WORKSHOPS
                </p>
              </LineReveal>
              <TextReveal
                as="h2"
                className="font-display text-[clamp(2rem,3.5vw,3.15rem)] font-bold tracking-tight leading-[1.08] text-[#000E7A]"
              >
                Choose one skill track. Go hands-on all day.
              </TextReveal>
              <LineReveal delay={0.1}>
                <p className="text-[18px] leading-relaxed text-[#3A4465]">
                  Day 1 is designed for focused execution. Because all seven workshops run
                  simultaneously, participants select one preferred workshop track during
                  registration so they gain genuine practical depth.
                </p>
              </LineReveal>

              <div className="pt-4 space-y-3">
                <p className="text-[15px] font-semibold text-[#000E7A]">
                  Simultaneous Digital &amp; Non-Digital Tracks
                </p>
                <p className="text-[16px] leading-relaxed text-[#3A4465]">
                  Digital Skills: Web Development · Artificial Intelligence · Prompt Engineering ·
                  Video Editing · Graphic Design
                </p>
                <p className="text-[16px] leading-relaxed text-[#3A4465]">
                  Non-Digital Skills: Barbing · Cake Production
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <Link
                  to="/tracks"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#000E7A] px-7 text-[14px] font-semibold text-white hover:bg-[#005AC6] transition-colors"
                >
                  <span>Explore Learning Tracks</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={onOpenInterest}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-[#FFDF00] px-7 text-[14px] font-semibold text-[#000E7A] hover:bg-[#F2D100] transition-colors cursor-pointer"
                >
                  Register Interest
                </button>
              </div>
            </div>

            <Reveal delay={0.1} className="lg:col-span-6 grid grid-cols-2 gap-4">
              {LEARNING_TRACKS.slice(0, 4).map((t) => (
                <div key={t.id} className="space-y-2">
                  <div className="aspect-[4/3] overflow-hidden">
                    <TrackVisualPlate trackId={t.id} className="h-full w-full" />
                  </div>
                  <p className="text-[13px] font-semibold text-[#000E7A]">{t.title}</p>
                </div>
              ))}
            </Reveal>
          </div>

        </div>
      </section>

      {/* Interactive Two-Day Agenda Toggle */}
      <AgendaDayToggleSection showFooterLink={false} onOpenInterest={onOpenInterest} />

      {/* Day 2 — Main Summit */}
      <section className="bg-[#000E7A] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="font-mono text-[13px] font-medium text-[#FFDF00]">
                DAY 2 · MAIN SUMMIT
              </p>
              <h2 className="font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold tracking-tight leading-[1.08]">
                Connections, inspiration, and creative opportunities.
              </h2>
              <p className="text-[16px] leading-relaxed text-white/80">
                On Day 2, all workshop participants and summit attendees come together in one room
                for main-stage perspectives, thoughtful conversations, and intentional networking
                built around the business of creativity.
              </p>
              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={onOpenInterest}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#FFDF00] px-7 text-[14px] font-semibold text-[#000E7A] hover:bg-[#F2D100] transition-colors cursor-pointer"
                >
                  <span>Reserve Update Alert</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/speakers"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-white/14 px-7 text-[15px] font-semibold text-white hover:bg-white/24 transition-colors"
                >
                  Speakers Lineup
                </Link>
              </div>
            </Reveal>

            <StaggerGroup className="lg:col-span-6 space-y-4">
              {[
                { idx: '01', title: 'Main Stage Perspectives', desc: 'Confirmed speakers and keynote topics will be announced soon.' },
                { idx: '02', title: 'Creative Business Dialogue', desc: 'Honest conversations about craft, clients, collaboration, and growth.' },
                { idx: '03', title: 'Intentional Networking', desc: 'Dedicated space to connect with peers across digital and non-digital tracks.' },
                { idx: '04', title: 'Event Date & Venue', desc: 'Official schedule, timing, and venue location: Coming Soon.' },
              ].map((item) => (
                <StaggerItem key={item.idx}>
                  <div className="bg-white/8 p-6 flex items-start gap-5">
                    <span className="font-mono text-[13px] text-[#FFDF00] pt-1 tabular-nums">
                      {item.idx}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">{item.title}</h3>
                      <p className="mt-1 text-[14px] text-white/75 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Two-Day Summit Pass Summary */}
      <SummitPassCard onOpenInterest={onOpenInterest} />
    </PageTransition>
  );
}
