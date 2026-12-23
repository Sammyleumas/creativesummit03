import { ArrowLeft, ArrowRight, ArrowUpRight, Award, Sparkles, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  LineReveal,
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
  TextReveal,
} from '../components/motion';
import { FOUNDER_PROFILE, SUMMIT_BRAND } from '../data/summit';

interface FounderPageProps {
  onOpenInterest: () => void;
}

export function FounderPage({ onOpenInterest }: FounderPageProps) {
  return (
    <PageTransition>
      {/* Editorial Split Hero */}
      <section className="bg-[#000E7A] text-white pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-[14px] font-medium text-white/90 hover:bg-white/20 hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Portrait Column */}
            <Reveal className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[2rem] bg-[#00084A] shadow-[0_28px_72px_-20px_rgba(0,0,0,0.45)] max-w-[440px] mx-auto lg:mx-0">
                <div className="aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={FOUNDER_PROFILE.photo}
                    alt={FOUNDER_PROFILE.photoAlt}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#00084A]/85 via-[#00084A]/35 to-transparent"
                />
                <div className="absolute inset-x-6 bottom-5 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#FFDF00] px-4 py-1.5 text-[12px] font-bold tracking-wide text-[#000E7A]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#000E7A]" />
                    <span>FOUNDER &amp; CONVENER</span>
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Bio Lead Column */}
            <div className="lg:col-span-7 space-y-6">
              <LineReveal immediate>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#FFDF00]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
                  <span>{SUMMIT_BRAND.name} · Founder Profile</span>
                </span>
              </LineReveal>

              <div>
                <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.35rem)] tracking-[-0.03em] leading-[1.03] text-white">
                  <span className="font-normal text-white/90">{FOUNDER_PROFILE.firstNames} </span>
                  <span className="font-bold">{FOUNDER_PROFILE.lastName}.</span>
                </h1>
                <p className="mt-4 text-[18px] sm:text-[20px] font-semibold text-[#FFDF00]">
                  {FOUNDER_PROFILE.role}
                </p>
              </div>

              <LineReveal immediate delay={0.14}>
                <p className="max-w-2xl text-[18px] sm:text-[19px] leading-relaxed text-white/90">
                  {FOUNDER_PROFILE.intro}
                </p>
              </LineReveal>

              <div className="pt-2 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={onOpenInterest}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FFDF00] px-7 text-[14px] sm:text-[15px] font-bold text-[#000E7A] hover:bg-[#F2D100] transition-colors cursor-pointer"
                >
                  <span>Register Summit Interest</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <Link
                  to="/volunteer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-white/14 px-7 text-[15px] font-semibold text-white hover:bg-white/24 transition-colors"
                >
                  <span>Volunteer With Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Credentials Strip */}
      <section className="bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem className="rounded-[1.75rem] bg-[#F5F7FC] p-7">
              <p className="font-display text-4xl font-bold text-[#000E7A]">5+</p>
              <p className="mt-2 text-[17px] font-bold text-[#000E7A]">Years Experience</p>
              <p className="mt-1 text-[15px] text-[#3A4465]">
                Graphic design, visual communication, creative direction, and brand presentation.
              </p>
            </StaggerItem>
            <StaggerItem className="rounded-[1.75rem] bg-[#F5F7FC] p-7">
              <p className="font-display text-4xl font-bold text-[#005AC6]">SMC 2025</p>
              <p className="mt-2 text-[17px] font-bold text-[#000E7A]">Certified Professional</p>
              <p className="mt-1 text-[15px] text-[#3A4465]">
                Certified Graphic Designer &amp; Social Media Manager via Mega Skills Training.
              </p>
            </StaggerItem>
            <StaggerItem className="rounded-[1.75rem] bg-[#F5F7FC] p-7">
              <p className="font-display text-4xl font-bold text-[#000E7A]">2</p>
              <p className="mt-2 text-[17px] font-bold text-[#000E7A]">Community Platforms</p>
              <p className="mt-1 text-[15px] text-[#3A4465]">
                Initiator of Creatives Hangout and Founder of Creative Summit.
              </p>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Professional Background */}
      <section className="bg-white pb-20 lg:pb-28 pt-4">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
            <LineReveal>
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                <span>Professional Background</span>
              </p>
            </LineReveal>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] tracking-[-0.025em] leading-[1.08] text-[#000E7A]">
              <span className="font-normal text-[#3A4465]">Visual craft built for </span>
              <span className="font-bold">brand impact.</span>
            </h2>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {FOUNDER_PROFILE.disciplines.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center rounded-full bg-[#F2F5FC] px-4 py-2 text-[13px] font-semibold text-[#000E7A]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            {FOUNDER_PROFILE.professionalBackground.map((paragraph, idx) => (
              <Reveal key={idx} delay={idx * 0.08}>
                <p className="text-[18px] leading-[1.75] text-[#3A4465]">{paragraph}</p>
              </Reveal>
            ))}

            <StaggerGroup className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {FOUNDER_PROFILE.certifications.map((cert) => (
                <StaggerItem
                  key={cert.title}
                  className="rounded-[1.75rem] bg-[#F5F7FC] p-6 space-y-3"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#000E7A] text-[#FFDF00]">
                    <Award className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#000E7A]">{cert.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#3A4465]">{cert.detail}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Industry Experience */}
      <section className="bg-[#F5F7FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl mb-12">
            <LineReveal>
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                <span>Industry Experience</span>
              </p>
            </LineReveal>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] tracking-[-0.025em] leading-[1.08] text-[#000E7A]">
              <span className="font-normal text-[#3A4465]">Roles &amp; </span>
              <span className="font-bold">collaborations.</span>
            </h2>
            <LineReveal delay={0.1}>
              <p className="mt-4 text-[18px] leading-relaxed text-[#3A4465]">
                {FOUNDER_PROFILE.industryIntro}
              </p>
            </LineReveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FOUNDER_PROFILE.industryRoles.map((role) => (
              <StaggerItem
                key={role.index}
                className="rounded-[1.75rem] bg-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_14px_40px_-24px_rgba(0,14,122,0.14)]"
              >
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#EEF2FA] px-3.5 py-1 font-mono text-[13px] font-semibold text-[#005AC6] tabular-nums">
                    {role.index}
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-[#000E7A]">
                    {role.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] font-semibold text-[#005AC6]">
                    {role.organisation}
                  </p>
                  <p className="mt-4 text-[16px] leading-relaxed text-[#3A4465]">
                    {role.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Community Impact */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal className="rounded-[2.2rem] bg-gradient-to-br from-[#005AC6] via-[#00319E] to-[#000E7A] text-white p-8 sm:p-12 lg:p-16">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/14 px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#FFDF00]">
                <Users className="h-3.5 w-3.5" />
                <span>Community Impact</span>
              </p>
              <TextReveal
                as="h2"
                className="mt-4 font-display text-[clamp(2rem,3.8vw,3.2rem)] font-bold tracking-tight leading-[1.08]"
              >
                Equipping the next generation of creatives.
              </TextReveal>
              <p className="mt-4 text-[18px] leading-relaxed text-white/90">
                {FOUNDER_PROFILE.communityIntro}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {FOUNDER_PROFILE.communityInitiatives.map((init) => (
                <div
                  key={init.index}
                  className="rounded-[1.75rem] bg-white/10 p-7 sm:p-8 space-y-3"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFDF00] text-[#000E7A]">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-white">{init.title}</h3>
                  <p className="text-[16px] leading-relaxed text-white/88">{init.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenInterest}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FFDF00] px-7 text-[15px] font-bold text-[#000E7A] hover:bg-[#F2D100] transition-colors cursor-pointer"
              >
                <span>Join Creative Summit 3.0</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <Link
                to="/about"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-white/14 px-7 text-[15px] font-semibold text-white hover:bg-white/24 transition-colors"
              >
                <span>Read Summit Vision</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
