import { ArrowRight, ArrowUpRight, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LineReveal, PageTransition, Reveal, StaggerGroup, StaggerItem, TextReveal } from '../components/motion';
import { SUMMIT_BRAND } from '../data/summit';

interface SpeakersPageProps {
  onOpenInterest: () => void;
}

export function SpeakersPage({ onOpenInterest }: SpeakersPageProps) {
  return (
    <PageTransition>
      <section className="bg-[#000E7A] text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <LineReveal immediate>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#FFDF00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
              <span>Announcement · Coming Soon</span>
            </span>
          </LineReveal>
          <TextReveal
            as="h1"
            immediate
            className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.3rem)] font-bold tracking-[-0.03em] leading-[1.04]"
          >
            Speakers &amp; Facilitators
          </TextReveal>
          <LineReveal immediate delay={0.14}>
            <p className="mt-5 max-w-2xl text-[18px] sm:text-[20px] leading-relaxed text-white/90">
              Our confirmed speaker lineup and practical workshop facilitators will be announced
              here as soon as details are finalised.
            </p>
          </LineReveal>
        </div>
      </section>

      <section className="bg-[#F5F7FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <LineReveal>
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                <span>Official Lineup Policy</span>
              </p>
            </LineReveal>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] tracking-[-0.025em] leading-[1.08] text-[#000E7A]">
              <span className="font-normal text-[#3A4465]">Lineup </span>
              <span className="font-bold">coming soon.</span>
            </h2>
            <LineReveal delay={0.12}>
              <p className="mt-3 text-[18px] leading-relaxed text-[#3A4465]">
                We never publish unconfirmed names, biographies, or credentials. Once speakers and
                workshop leads are confirmed for {SUMMIT_BRAND.name}, each profile will feature
                their photograph, title, short biography, and confirmed session details.
              </p>
            </LineReveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {[
              { label: 'Main Stage Speaker', session: 'Day 2 Main Summit · Coming Soon' },
              { label: 'Digital Skills Facilitator', session: 'Day 1 Practical Workshops · Coming Soon' },
              { label: 'Craft Skills Facilitator', session: 'Day 1 Practical Workshops · Coming Soon' },
            ].map((slot) => (
              <StaggerItem key={slot.label}>
                <div className="rounded-[1.75rem] bg-white p-7 sm:p-8 flex flex-col justify-between min-h-[300px] shadow-[0_14px_40px_-24px_rgba(0,14,122,0.14)]">
                  <div className="aspect-[4/3] w-full rounded-2xl bg-[#F5F7FC] flex flex-col items-center justify-center gap-3">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#000E7A] text-[#FFDF00]">
                      <UserRound className="h-7 w-7" />
                    </span>
                    <span className="font-mono text-[12px] font-medium tracking-wide text-[#005AC6]">
                      Portrait Coming Soon
                    </span>
                  </div>
                  <div className="mt-6">
                    <span className="inline-flex items-center rounded-full bg-[#EEF2FA] px-3 py-1 text-[12px] font-semibold text-[#005AC6]">
                      {slot.session}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-bold text-[#000E7A]">
                      {slot.label}
                    </h3>
                    <p className="mt-1.5 text-[15px] text-[#3A4465]">
                      Confirmed name &amp; bio will appear here once announced.
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.1} className="mt-14 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenInterest}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#005AC6] px-8 text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(0,90,198,0.5)] hover:bg-[#000E7A] transition-colors cursor-pointer"
            >
              <span>Get Speaker Announcements</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <Link
              to="/tracks"
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold text-[#000E7A] hover:bg-[#EEF2FA] transition-colors"
            >
              <span>Explore Day 1 Tracks</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
