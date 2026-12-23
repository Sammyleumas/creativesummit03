import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FOUNDER_PROFILE } from '../data/summit';
import { Reveal } from './motion';

export function FounderFeatureCard() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="rounded-[2.2rem] bg-[#F5F7FC] p-5 sm:p-7 lg:p-8 shadow-[0_24px_64px_-28px_rgba(0,14,122,0.14)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Portrait */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-[1.75rem] bg-[#00084A] aspect-[4/4.3] sm:aspect-[4/4.5] max-w-[460px] mx-auto lg:mx-0">
                  <img
                    src={FOUNDER_PROFILE.photo}
                    alt={FOUNDER_PROFILE.photoAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#00084A]/80 via-[#00084A]/25 to-transparent"
                  />
                  <span className="absolute left-5 bottom-5 inline-flex items-center gap-2 rounded-full bg-[#FFDF00] px-4 py-1.5 text-[12px] font-bold tracking-wide text-[#000E7A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#000E7A]" />
                    <span>FOUNDER &amp; CONVENER</span>
                  </span>
                </div>
              </div>

              {/* Copy & CTA */}
              <div className="lg:col-span-7 px-2 sm:px-4 lg:pr-6 space-y-5">
                <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                  <span>Meet the Founder</span>
                </p>

                <div>
                  <h2 className="font-display text-[clamp(2rem,3.6vw,3.15rem)] tracking-[-0.025em] leading-[1.08] text-[#000E7A]">
                    <span className="font-normal text-[#3A4465]">{FOUNDER_PROFILE.firstNames} </span>
                    <span className="font-bold">{FOUNDER_PROFILE.lastName}.</span>
                  </h2>
                  <p className="mt-2.5 text-[16px] sm:text-[17px] font-semibold text-[#005AC6]">
                    {FOUNDER_PROFILE.shortRole}
                  </p>
                </div>

                <p className="max-w-xl text-[17px] leading-relaxed text-[#3A4465]">
                  {FOUNDER_PROFILE.summary}
                </p>

                <div className="flex flex-wrap gap-2.5 pt-1">
                  {[
                    '5+ Years in Graphic Design',
                    'Certified Designer & SMM (SMC 2025)',
                    'Initiator, Creatives Hangout',
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="inline-flex items-center rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#000E7A]"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="pt-3">
                  <Link
                    to="/founder"
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#005AC6] px-8 text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(0,90,198,0.5)] hover:bg-[#000E7A] transition-colors"
                  >
                    <span>Read Founder Profile</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
