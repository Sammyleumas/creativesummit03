import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LineReveal, PageTransition, Reveal, StaggerGroup, StaggerItem, TextReveal } from '../components/motion';
import { SUMMIT_BRAND } from '../data/summit';

interface AboutPageProps {
  onOpenInterest: () => void;
}

const WHO_SHOULD_ATTEND = [
  {
    index: '01',
    title: 'Emerging & Practicing Creatives',
    detail:
      'Designers, video editors, web builders, writers, barbers, bakers, and visual storytellers looking to sharpen practical craft.',
  },
  {
    index: '02',
    title: 'Creative Entrepreneurs & Freelancers',
    detail:
      'Independent makers ready to move from occasional gigs toward clearer positioning, stronger client experience, and steady work.',
  },
  {
    index: '03',
    title: 'Students & Career Transitioners',
    detail:
      'Curious minds exploring practical digital and non-digital skills in a focused, welcoming hands-on setting.',
  },
  {
    index: '04',
    title: 'Collaborators & Community Builders',
    detail:
      'People who want to meet committed peers, exchange perspective, and contribute to a thoughtful creative ecosystem.',
  },
];

export function AboutPage({ onOpenInterest }: AboutPageProps) {
  return (
    <PageTransition>
      {/* Editorial Hero */}
      <section className="bg-[#000E7A] text-white pt-36 pb-20 lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <LineReveal immediate>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#FFDF00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
              <span>About the Summit · Date: {SUMMIT_BRAND.eventDate}</span>
            </span>
          </LineReveal>
          <TextReveal
            as="h1"
            immediate
            className="mt-5 max-w-4xl font-display text-[clamp(2.4rem,5vw,4.2rem)] font-bold tracking-[-0.03em] leading-[1.06]"
          >
            Creativity deserves structure, skill, and a room built for growth.
          </TextReveal>
          <LineReveal immediate delay={0.18}>
            <p className="mt-6 max-w-2xl text-[18px] sm:text-[20px] leading-relaxed text-white/90">
              {SUMMIT_BRAND.name} brings the theme <strong>{SUMMIT_BRAND.headline}</strong> to life
              through two intentional days of practical learning, meaningful connections, and
              creative opportunity.
            </p>
          </LineReveal>
        </div>
      </section>

      {/* Vision & Purpose Split */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-5">
            <LineReveal>
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                <span>Our Vision</span>
              </p>
            </LineReveal>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] tracking-[-0.025em] leading-[1.08] text-[#000E7A]">
              <span className="font-normal text-[#3A4465]">The Next </span>
              <span className="font-bold">Creative Level.</span>
            </h2>
            <LineReveal delay={0.1}>
              <p className="text-[18px] leading-relaxed text-[#3A4465]">
                Creative Summit exists to bridge the distance between raw talent and sustainable
                creative work. Talent opens the first conversation; practical skill, discipline, and
                community keep the work moving forward.
              </p>
            </LineReveal>
            <LineReveal delay={0.16}>
              <p className="text-[18px] leading-relaxed text-[#3A4465]">
                Instead of overwhelming attendees with vague inspiration alone, the summit pairs
                focused, simultaneous Day 1 skill workshops with a collaborative Day 2 main summit
                experience.
              </p>
            </LineReveal>
          </div>

          <Reveal
            delay={0.1}
            className="lg:col-span-6 rounded-[2rem] bg-[#F5F7FC] p-8 sm:p-12 space-y-6"
          >
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
              <span>Why Practical Learning Matters</span>
            </p>
            <div className="space-y-5 text-[17px] leading-relaxed text-[#070E3B]">
              <p>
                Digital disciplines like Web Development, Artificial Intelligence, Prompt
                Engineering, Video Editing, and Graphic Design sit right alongside timeless
                non-digital crafts like Barbing and Cake Production.
              </p>
              <p className="text-[#3A4465]">
                Both deserve respect, serious practice, and business-minded thinking. Participants
                choose one dedicated Day 1 workshop track so they leave with focused clarity rather
                than scattered notes.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap gap-2.5">
              {['2 Days', '7 Simultaneous Tracks', '4 Volunteer Teams'].map((pill) => (
                <span
                  key={pill}
                  className="inline-flex items-center rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#000E7A]"
                >
                  {pill}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Who Should Attend */}
      <section className="bg-[#F5F7FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl mb-14">
            <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
              <span>Who Should Attend</span>
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] tracking-[-0.025em] leading-[1.08] text-[#000E7A]">
              <span className="font-normal text-[#3A4465]">Built for makers </span>
              <span className="font-bold">across disciplines.</span>
            </h2>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHO_SHOULD_ATTEND.map((item) => (
              <StaggerItem
                key={item.index}
                className="rounded-[1.75rem] bg-white p-7 sm:p-9 shadow-[0_14px_40px_-24px_rgba(0,14,122,0.14)]"
              >
                <span className="inline-flex items-center rounded-full bg-[#EEF2FA] px-3.5 py-1 font-mono text-[13px] font-semibold text-[#005AC6] tabular-nums">
                  {item.index}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#000E7A]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[17px] leading-relaxed text-[#3A4465] max-w-lg">
                  {item.detail}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Opportunities CTA */}
      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal className="rounded-[2.2rem] bg-gradient-to-br from-[#005AC6] via-[#00319E] to-[#000E7A] text-white p-9 sm:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/14 px-4 py-1.5 text-[12px] font-semibold tracking-wide text-[#FFDF00]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
                <span>Get Early Updates</span>
              </p>
              <h2 className="mt-4 font-display text-3xl sm:text-4xl tracking-tight leading-tight">
                <span className="font-normal text-white/90">Step into the </span>
                <span className="font-bold">room early.</span>
              </h2>
              <p className="mt-3 text-[17px] text-white/88 leading-relaxed">
                Register your interest for attendee updates or join one of our four volunteer teams
                helping deliver Creative Summit 3.0.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenInterest}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FFDF00] px-7 text-[14px] font-bold text-[#000E7A] hover:bg-[#F2D100] transition-colors cursor-pointer"
              >
                <span>Register Interest</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <Link
                to="/volunteer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-white/14 px-7 text-[15px] font-semibold text-white hover:bg-white/24 transition-colors"
              >
                <span>Apply to Volunteer</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
