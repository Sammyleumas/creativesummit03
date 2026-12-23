import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroCarousel } from '../components/HeroCarousel';
import { FounderFeatureCard } from '../components/FounderFeatureCard';
import {
  AnimatedCounter,
  LineReveal,
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../components/motion';
import {
  AgendaDayToggleSection,
  EssentialFaqSection,
  InlineInterestCard,
  SummitPassCard,
} from '../components/SummitSections';
import { TrackVisualPlate } from '../components/TrackArtwork';
import {
  HOME_HERO_SLIDES,
  LEARNING_TRACKS,
  SUMMIT_1_GALLERY,
  SUMMIT_2_GALLERY,
  SUMMIT_BRAND,
  VOLUNTEER_TEAMS,
} from '../data/summit';

interface HomePageProps {
  onOpenInterest: (track?: string) => void;
}

const EXPECTATIONS = [
  {
    num: '01',
    title: 'Practical Learning That Builds Confidence',
    body: 'Move past theory with guided Day 1 workshops across digital and hands-on craft disciplines designed to produce tangible progress.',
  },
  {
    num: '02',
    title: 'Creative Business Perspective',
    body: 'Connect creative talent with sustainable habits—pricing awareness, presentation, storytelling, and turning craft into opportunity.',
  },
  {
    num: '03',
    title: 'Meaningful Collaboration',
    body: 'Meet fellow designers, developers, editors, bakers, barbers, strategists, and organisers who value execution over noise.',
  },
  {
    num: '04',
    title: 'Fresh Direction for What Comes Next',
    body: 'Step away with clearer focus, practical connections, and momentum tailored to your next creative level.',
  },
];

export function HomePage({ onOpenInterest }: HomePageProps) {
  const featuredTracks = [
    LEARNING_TRACKS[0], // Web Development
    LEARNING_TRACKS[1], // Artificial Intelligence
    LEARNING_TRACKS[4], // Graphic Design
    LEARNING_TRACKS[5], // Barbing
    LEARNING_TRACKS[6], // Cake Production
  ];

  return (
    <PageTransition>
      {/* 1. Independent Homepage Hero Carousel */}
      <HeroCarousel
        slides={HOME_HERO_SLIDES}
        ariaLabel="Creative Summit 3.0 featured highlights"
        renderActions={(slide, index) => {
          const meta = HOME_HERO_SLIDES[index];
          return (
            <>
              {meta.primaryAction === 'interest' ? (
                <button
                  type="button"
                  onClick={() => onOpenInterest()}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FFDF00] px-7 text-[14px] sm:text-[15px] font-bold text-[#000E7A] transition-transform duration-150 hover:bg-[#F2D100] active:scale-[0.98] cursor-pointer"
                >
                  <span>{meta.primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <Link
                  to={meta.primaryTo || '/tracks'}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FFDF00] px-7 text-[14px] sm:text-[15px] font-bold text-[#000E7A] transition-transform duration-150 hover:bg-[#F2D100] active:scale-[0.98]"
                >
                  <span>{meta.primaryLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}

              {meta.secondaryAction === 'interest' ? (
                <button
                  type="button"
                  onClick={() => onOpenInterest()}
                  className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-white/14 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-white/24 cursor-pointer"
                >
                  {meta.secondaryLabel}
                </button>
              ) : (
                <Link
                  to={meta.secondaryTo || '/experience'}
                  className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-white/14 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-white/24"
                >
                  {meta.secondaryLabel}
                </Link>
              )}
              <span className="sr-only">{slide.headline}</span>
            </>
          );
        }}
      />

      {/* 2. Summit Introduction & Structural Facts Strip */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-end">
            <div className="lg:col-span-7">
              <LineReveal>
                <p className="text-[14px] font-semibold tracking-wide text-[#005AC6]">
                  About Creative Summit 3.0
                </p>
              </LineReveal>
              <TextReveal
                as="h2"
                className="mt-4 font-display text-[clamp(2.1rem,3.8vw,3.4rem)] font-bold tracking-[-0.025em] leading-[1.08] text-[#000E7A]"
              >
                A focused two-day gathering built for creatives ready to treat craft like a business.
              </TextReveal>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <LineReveal delay={0.14}>
                <p className="text-[18px] leading-relaxed text-[#3A4465]">
                  {SUMMIT_BRAND.tagline} Bringing together emerging talent and experienced makers
                  across digital and non-digital disciplines for hands-on learning, honest dialogue,
                  and real collaboration.
                </p>
              </LineReveal>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-[16px] font-semibold text-[#000E7A] hover:text-[#005AC6] transition-colors"
              >
                <span>Read the summit vision</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <StaggerGroup className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: 2, label: 'Summit Days', sub: 'Workshops + Main Summit' },
              { value: 7, label: 'Learning Tracks', sub: '5 Digital · 2 Non-Digital' },
              { value: 4, label: 'Volunteer Teams', sub: 'Open for applications' },
              { value: 2, label: 'Past Editions', sub: '1.0 · 2.0 Archive' },
            ].map((item) => (
              <StaggerItem key={item.label} className="rounded-[1.5rem] bg-[#F5F7FC] p-6 sm:p-7">
                <p className="font-display text-4xl sm:text-5xl font-bold text-[#000E7A]">
                  <AnimatedCounter value={item.value} />
                </p>
                <p className="mt-2 text-[16px] font-semibold text-[#070E3B]">{item.label}</p>
                <p className="mt-0.5 text-[14px] text-[#3A4465]">{item.sub}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 3. What to Expect — Editorial Numbered Rows */}
      <section className="bg-[#F5F7FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start space-y-4">
              <LineReveal>
                <p className="text-[14px] font-semibold tracking-wide text-[#005AC6]">
                  What to Expect
                </p>
              </LineReveal>
              <TextReveal
                as="h2"
                className="font-display text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold tracking-tight leading-[1.1] text-[#000E7A]"
              >
                Purpose over hype. Substance over clutter.
              </TextReveal>
              <LineReveal delay={0.12}>
                <p className="text-[17px] leading-relaxed text-[#3A4465]">
                  Every element of Creative Summit 3.0 is structured to give attendees useful
                  skills, new perspective, and room to connect meaningfully.
                </p>
              </LineReveal>
            </div>

            <StaggerGroup className="lg:col-span-8 space-y-5">
              {EXPECTATIONS.map((item) => (
                <StaggerItem key={item.num}>
                  <div className="rounded-[1.75rem] bg-white p-7 sm:p-9 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 shadow-[0_12px_36px_-24px_rgba(0,14,122,0.12)]">
                    <span className="sm:col-span-2 font-mono text-[15px] font-medium text-[#005AC6] tabular-nums pt-1">
                      {item.num}
                    </span>
                    <div className="sm:col-span-10">
                      <h3 className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-[#000E7A]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 max-w-xl text-[17px] leading-relaxed text-[#3A4465]">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* 4. Two-Day Experience — Interactive Agenda Day Toggle */}
      <AgendaDayToggleSection onOpenInterest={() => onOpenInterest()} />

      {/* 5. Featured Learning Tracks — Asymmetric Editorial Showcase */}
      <section className="bg-[#F5F7FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
            <div>
              <LineReveal>
                <p className="text-[14px] font-semibold tracking-wide text-[#005AC6]">
                  Day 1 Simultaneous Workshops
                </p>
              </LineReveal>
              <TextReveal
                as="h2"
                className="mt-2 font-display text-[clamp(2rem,3.4vw,3.1rem)] font-bold tracking-tight text-[#000E7A]"
              >
                Learning Tracks
              </TextReveal>
            </div>
            <Reveal delay={0.1}>
              <Link
                to="/tracks"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#000E7A] hover:text-[#005AC6] transition-colors whitespace-nowrap"
              >
                <span>Explore all 7 tracks</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTracks.map((track, idx) => (
              <StaggerItem
                key={track.id}
                className={idx === 0 ? 'lg:col-span-2' : 'lg:col-span-1'}
              >
                <Link
                  to={`/tracks?selected=${track.id}`}
                  className="group block h-full rounded-[1.75rem] bg-white overflow-hidden shadow-[0_14px_40px_-24px_rgba(0,14,122,0.14)] transition-transform duration-300 hover:-translate-y-1"
                >
                  <div
                    className={`overflow-hidden ${
                      idx === 0 ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[16/10]'
                    }`}
                  >
                    <TrackVisualPlate
                      trackId={track.id}
                      className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <p className="text-[13px] font-semibold text-[#005AC6]">
                      {track.category} · {track.index}
                    </p>
                    <h3 className="mt-2 font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#000E7A] group-hover:text-[#005AC6] transition-colors">
                      {track.title}
                    </h3>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#3A4465] max-w-lg">
                      {track.shortDescription}
                    </p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 6. Previous Editions Preview */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
            <Reveal>
              <p className="text-[13px] font-semibold tracking-wide text-[#005AC6]">
                Visual Archive
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.2vw,3rem)] font-bold tracking-tight text-[#000E7A]">
                Previous Editions
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                to="/editions"
                className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#000E7A] hover:text-[#005AC6] transition-colors whitespace-nowrap"
              >
                <span>Open editions gallery</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl">
            <StaggerItem>
              <Link to="/editions?edition=1.0" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#000E7A] p-3">
                  <div className="grid h-full grid-cols-12 gap-2">
                    <div className="col-span-7 h-full overflow-hidden rounded-2xl -rotate-1 transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.03]">
                      <img
                        src={SUMMIT_1_GALLERY[1].src}
                        alt={SUMMIT_1_GALLERY[1].alt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="col-span-5 flex flex-col gap-2">
                      <div className="h-1/2 overflow-hidden rounded-2xl rotate-2 transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.04]">
                        <img
                          src={SUMMIT_1_GALLERY[2].src}
                          alt={SUMMIT_1_GALLERY[2].alt}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="h-1/2 overflow-hidden rounded-2xl -rotate-2 transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.04]">
                        <img
                          src={SUMMIT_1_GALLERY[0].src}
                          alt={SUMMIT_1_GALLERY[0].alt}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                  <span className="absolute left-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#000E7A]/88 backdrop-blur-[4px] px-3 py-1 text-[11px] font-semibold text-[#FFDF00]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
                    <span>14 Real Photos</span>
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#000E7A] group-hover:text-[#005AC6] transition-colors">
                  Creative Summit 1.0
                </h3>
                <p className="mt-1 text-[14px] text-[#4A5578]">
                  FUW Designers Hangout — explore the interactive 3D slides.
                </p>
              </Link>
            </StaggerItem>

            <StaggerItem>
              <Link to="/editions?edition=2.0" className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#000E7A] p-3">
                  <div className="grid h-full grid-cols-12 gap-2">
                    <div className="col-span-7 h-full overflow-hidden rounded-2xl rotate-1 transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.03]">
                      <img
                        src={SUMMIT_2_GALLERY[1].src}
                        alt={SUMMIT_2_GALLERY[1].alt}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="col-span-5 flex flex-col gap-2">
                      <div className="h-1/2 overflow-hidden rounded-2xl -rotate-2 transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.04]">
                        <img
                          src={SUMMIT_2_GALLERY[3].src}
                          alt={SUMMIT_2_GALLERY[3].alt}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="h-1/2 overflow-hidden rounded-2xl rotate-2 transition-transform duration-500 ease-out group-hover:rotate-0 group-hover:scale-[1.04]">
                        <img
                          src={SUMMIT_2_GALLERY[0].src}
                          alt={SUMMIT_2_GALLERY[0].alt}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>
                  <span className="absolute left-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#000E7A]/88 backdrop-blur-[4px] px-3 py-1 text-[11px] font-semibold text-[#FFDF00]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
                    <span>15 Real Photos</span>
                  </span>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#000E7A] group-hover:text-[#005AC6] transition-colors">
                  Creative Summit 2.0
                </h3>
                <p className="mt-1 text-[14px] text-[#4A5578]">
                  Imagination to Execution — explore the 3D slides &amp; grid gallery.
                </p>
              </Link>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* 7. Speakers & Facilitators Preview — Honest Coming Soon */}
      <section className="bg-[#F5F7FC] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <LineReveal>
              <p className="text-[14px] font-semibold tracking-wide text-[#005AC6]">
                Lineup Announcement · Coming Soon
              </p>
            </LineReveal>
            <TextReveal
              as="h2"
              className="mt-3 font-display text-[clamp(2rem,3.4vw,3rem)] font-bold tracking-tight text-[#000E7A]"
            >
              Speakers &amp; Facilitators
            </TextReveal>
            <LineReveal delay={0.12}>
              <p className="mt-4 max-w-xl text-[18px] leading-relaxed text-[#3A4465]">
                Confirmed keynote speakers and workshop facilitators will be unveiled here soon.
                We only publish officially confirmed names, roles, and sessions.
              </p>
            </LineReveal>
          </div>
          <Reveal delay={0.1} className="lg:col-span-5 lg:text-right">
            <Link
              to="/speakers"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#000E7A] px-7 text-[15px] font-semibold text-white transition-colors hover:bg-[#005AC6]"
            >
              <span>View Speakers Page</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 7.5. Founder Profile Feature Card */}
      <FounderFeatureCard />

      {/* 8. Volunteer Recruitment CTA */}
      <section className="bg-[#000E7A] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <LineReveal>
              <p className="text-[14px] font-semibold tracking-wide text-[#FFDF00]">
                Join the Organising Crew
              </p>
            </LineReveal>
            <TextReveal
              as="h2"
              className="mt-3 font-display text-[clamp(2.1rem,3.9vw,3.5rem)] font-bold tracking-tight leading-[1.06]"
            >
              Be Part of Something Creative.
            </TextReveal>
            <LineReveal delay={0.12}>
              <p className="mt-5 max-w-xl text-[18px] leading-relaxed text-white/88">
                Your skills. Your energy. Your contribution. Explore our four volunteer teams and
                apply directly through our official WhatsApp link or quick online form.
              </p>
            </LineReveal>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/volunteer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FFDF00] px-7 text-[14px] sm:text-[15px] font-bold text-[#000E7A] hover:bg-[#F2D100] transition-colors"
              >
                <span>Apply to Volunteer</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <StaggerGroup className="lg:col-span-5 space-y-3">
            {VOLUNTEER_TEAMS.map((team) => (
              <StaggerItem key={team.id}>
                <div className="rounded-2xl bg-white/8 px-6 py-4 flex items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-[13px] text-[#FFDF00] mr-3 tabular-nums">
                      {team.index}
                    </span>
                    <span className="text-[16px] font-medium text-white">{team.name}</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 9. Two-Day Summit Pass Card & Inline Interest Registration */}
      <SummitPassCard onOpenInterest={() => onOpenInterest()} />
      <InlineInterestCard />

      {/* 10. Essential Questions (FAQ) */}
      <EssentialFaqSection backgroundClass="bg-white" />
    </PageTransition>
  );
}
