import { ArrowRight, ArrowUpRight, CheckCircle2, Loader2, MessageCircle, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { HeroCarousel } from '../components/HeroCarousel';
import {
  LineReveal,
  PageTransition,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../components/motion';
import {
  SUMMIT_BRAND,
  VOLUNTEER_HERO_SLIDES,
  VOLUNTEER_TEAMS,
  type VolunteerTeamName,
} from '../data/summit';

export function VolunteerPage() {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [firstChoiceTeam, setFirstChoiceTeam] = useState<VolunteerTeamName>(
    VOLUNTEER_TEAMS[0].name,
  );
  const [secondChoiceTeam, setSecondChoiceTeam] = useState<VolunteerTeamName>(
    VOLUNTEER_TEAMS[1].name,
  );
  const [hasPriorExperience, setHasPriorExperience] = useState(false);
  const [roleTouched, setRoleTouched] = useState(false);
  const [previousExperience, setPreviousExperience] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFirstTeamChange = (next: VolunteerTeamName) => {
    setRoleTouched(true);
    setFirstChoiceTeam(next);
    if (next === secondChoiceTeam) {
      const alt = VOLUNTEER_TEAMS.find((t) => t.name !== next);
      if (alt) setSecondChoiceTeam(alt.name);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (firstChoiceTeam === secondChoiceTeam) {
      setFormError('Please select two different volunteer teams.');
      return;
    }
    setSubmitting(true);
    try {
      const resp = await fetch('/api/volunteers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          phone_number: phoneNumber,
          first_choice_team: firstChoiceTeam,
          second_choice_team: secondChoiceTeam,
          has_prior_experience: hasPriorExperience,
          previous_experience: hasPriorExperience ? previousExperience : '',
        }),
      });
      const data = (await resp.json()) as { error?: string };
      if (!resp.ok) {
        setFormError(data.error || 'Could not submit application. Please review your details.');
        return;
      }
      setSubmittedName(fullName.trim());
      setFullName('');
      setPhoneNumber('');
      setPreviousExperience('');
      setHasPriorExperience(false);
    } catch {
      setFormError('Unable to reach the server. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappPrefillUrl = SUMMIT_BRAND.volunteerWhatsappUrl(
    roleTouched || fullName.trim() ? firstChoiceTeam : undefined,
    fullName.trim() || undefined,
  );

  return (
    <PageTransition>
      {/* Independent Volunteer Hero Carousel — completely distinct photography from Home */}
      <HeroCarousel
        slides={VOLUNTEER_HERO_SLIDES}
        intervalMs={6400}
        ariaLabel="Creative Summit 3.0 volunteer recruitment showcase"
        renderActions={(slide, idx) => {
          const meta = VOLUNTEER_HERO_SLIDES[idx];
          return (
            <>
              <button
                type="button"
                onClick={() => scrollToSection(meta.primaryTarget)}
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FFDF00] px-7 text-[14px] sm:text-[15px] font-bold text-[#000E7A] transition-transform duration-150 hover:bg-[#F2D100] active:scale-[0.98] cursor-pointer"
              >
                <span>{meta.primaryLabel}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection(meta.secondaryTarget)}
                className="inline-flex min-h-[50px] items-center justify-center rounded-full bg-white/14 px-7 text-[15px] font-semibold text-white transition-colors hover:bg-white/24 cursor-pointer"
              >
                {meta.secondaryLabel}
              </button>
              <span className="sr-only">{slide.headline}</span>
            </>
          );
        }}
      />

      {/* Four Official Volunteer Teams */}
      <section id="teams-section" className="bg-white py-20 lg:py-28 scroll-mt-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl mb-14">
            <LineReveal>
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                <span>Official Volunteer Teams</span>
              </p>
            </LineReveal>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] tracking-[-0.025em] leading-[1.08] text-[#000E7A]">
              <span className="font-normal text-[#3A4465]">Four teams </span>
              <span className="font-bold">powering every moment.</span>
            </h2>
            <LineReveal delay={0.12}>
              <p className="mt-3 text-[17px] leading-relaxed text-[#3A4465]">
                When you apply, you will choose a first-choice team and a second-choice team so our
                organisers can match your strengths thoughtfully.
              </p>
            </LineReveal>
          </div>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {VOLUNTEER_TEAMS.map((team) => (
              <StaggerItem key={team.id}>
                <div className="h-full rounded-[1.75rem] bg-[#F5F7FC] p-7 sm:p-9 flex flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-white px-3.5 py-1 font-mono text-[12px] font-semibold text-[#005AC6] tabular-nums">
                      Team {team.index}
                    </span>
                    <h3 className="mt-4 font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#000E7A]">
                      {team.name}
                    </h3>
                    <p className="mt-3 text-[16px] leading-relaxed text-[#3A4465]">
                      {team.summary}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-[15px] text-[#070E3B]">
                      {team.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 rounded-full shrink-0 bg-[#005AC6]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      handleFirstTeamChange(team.name);
                      scrollToSection('apply-section');
                    }}
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-[#000E7A] hover:bg-[#000E7A] hover:text-white transition-colors self-start cursor-pointer"
                  >
                    <span>Choose as first preference</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Application Section — Official WhatsApp Flow + Direct Form */}
      <section id="apply-section" className="bg-[#F5F7FC] py-20 lg:py-28 scroll-mt-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Official WhatsApp Business Flow */}
          <Reveal className="lg:col-span-5 space-y-7">
            <div>
              <LineReveal>
                <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                  <span>Direct WhatsApp · No Account Required</span>
                </p>
              </LineReveal>
              <h2 className="mt-3 font-display text-[clamp(1.95rem,3.2vw,2.85rem)] tracking-[-0.025em] leading-[1.08] text-[#000E7A]">
                <span className="font-bold">Apply via </span>
                <span className="font-normal text-[#4A5578]">WhatsApp.</span>
              </h2>
              <LineReveal delay={0.1}>
                <p className="mt-3 text-[16px] leading-relaxed text-[#3A4465]">
                  Tap below to message Michael directly on our official WhatsApp line with a
                  ready-to-send volunteer message. Picking a team or entering your name fills in
                  the message automatically.
                </p>
              </LineReveal>
            </div>

            <div className="rounded-[2rem] bg-gradient-to-br from-[#005AC6] via-[#00319E] to-[#000E7A] text-white p-7 sm:p-8 space-y-6 shadow-[0_24px_60px_-24px_rgba(0,14,122,0.35)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] font-semibold tracking-wide text-[#FFDF00]">
                    Official WhatsApp Contact · {SUMMIT_BRAND.whatsappContactName}
                  </p>
                  <p className="mt-1 font-mono text-xl sm:text-2xl font-medium tracking-tight tabular-nums">
                    {SUMMIT_BRAND.whatsappDisplay}
                  </p>
                </div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/14 text-[#FFDF00] shrink-0">
                  <MessageCircle className="h-6 w-6" />
                </span>
              </div>

              <a
                href={whatsappPrefillUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#FFDF00] px-6 text-[15px] font-bold text-[#000E7A] hover:bg-[#F2D100] transition-colors"
              >
                <span>Apply on WhatsApp Now</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <p className="rounded-xl bg-white/10 p-4 text-[13px] leading-relaxed text-white/88">
                Pre-filled message: &ldquo;Hi Michael, I would love to volunteer for Creative Summit
                3.0 as a {roleTouched || fullName.trim() ? firstChoiceTeam : '[Role]'}. My name is{' '}
                {fullName.trim() || '[Your Name]'}. Thank you&rdquo;
              </p>
            </div>

            <div className="rounded-[1.75rem] bg-white p-6 space-y-3">
              <p className="text-[14px] font-bold text-[#000E7A]">
                Details collected in the application conversation
              </p>
              <ol className="space-y-2 text-[15px] text-[#3A4465]">
                <li>1. Full name</li>
                <li>2. Phone number</li>
                <li>3. First-choice volunteer team</li>
                <li>4. Second-choice volunteer team</li>
                <li>5. Have you volunteered at an event or worked with a team before?</li>
              </ol>
            </div>

            <div className="rounded-[1.5rem] bg-white/80 p-5 flex items-start gap-3 text-[14px] leading-relaxed text-[#3A4465]">
              <ShieldCheck className="h-5 w-5 text-[#005AC6] shrink-0 mt-0.5" />
              <p>
                <strong className="text-[#000E7A]">Privacy Notice:</strong> Your application details are stored privately and
                accessible only to authorised Creative Summit 3.0 organisers for volunteer
                placement, communication, and event coordination. We do not publish applicant data.
              </p>
            </div>
          </Reveal>

          {/* Right Column: Direct Online Application Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[2.2rem] bg-white p-7 sm:p-11 shadow-[0_24px_64px_-24px_rgba(0,14,122,0.12)]">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                <span>Online Form</span>
              </p>
              <h3 className="mt-3 font-display text-[clamp(1.8rem,3vw,2.5rem)] tracking-[-0.025em] leading-[1.1] text-[#000E7A]">
                <span className="font-bold">Or apply </span>
                <span className="font-normal text-[#4A5578]">directly online.</span>
              </h3>
              <p className="mt-2 text-[16px] text-[#3A4465]">
                Prefer submitting here instead? Complete the same five fields below — no account needed.
              </p>

              {submittedName ? (
                <div className="mt-8 rounded-2xl bg-[#F5F7FC] py-12 px-6 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#005AC6]" />
                  <h4 className="font-display text-2xl font-bold text-[#000E7A]">
                    Application Received
                  </h4>
                  <p className="mx-auto max-w-md text-[16px] text-[#3A4465] leading-relaxed">
                    Thank you, {submittedName}. Your volunteer application has been sent securely
                    to the Creative Summit 3.0 organising team for review.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedName(null)}
                    className="mt-3 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#000E7A] px-7 text-[14px] font-semibold text-white hover:bg-[#005AC6] transition-colors cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="vol-name"
                        className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                      >
                        Full name
                      </label>
                      <input
                        id="vol-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] placeholder:text-[#3A4465]/60 focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vol-phone"
                        className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                      >
                        Phone number (WhatsApp)
                      </label>
                      <input
                        id="vol-phone"
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="+234 800 000 0000"
                        className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] placeholder:text-[#3A4465]/60 focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="vol-first-team"
                        className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                      >
                        First-choice volunteer team
                      </label>
                      <select
                        id="vol-first-team"
                        value={firstChoiceTeam}
                        onChange={(e) =>
                          handleFirstTeamChange(e.target.value as VolunteerTeamName)
                        }
                        className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                      >
                        {VOLUNTEER_TEAMS.map((team) => (
                          <option key={team.id} value={team.name}>
                            {team.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="vol-second-team"
                        className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                      >
                        Second-choice volunteer team
                      </label>
                      <select
                        id="vol-second-team"
                        value={secondChoiceTeam}
                        onChange={(e) =>
                          setSecondChoiceTeam(e.target.value as VolunteerTeamName)
                        }
                        className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                      >
                        {VOLUNTEER_TEAMS.map((team) => (
                          <option
                            key={team.id}
                            value={team.name}
                            disabled={team.name === firstChoiceTeam}
                          >
                            {team.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <fieldset className="space-y-3">
                    <legend className="text-[14px] font-semibold text-[#000E7A]">
                      Have you volunteered at an event or worked with a team before?
                    </legend>
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setHasPriorExperience(true)}
                        className={`min-h-[44px] rounded-full px-5 text-[14px] font-semibold transition-all cursor-pointer ${
                          hasPriorExperience
                            ? 'bg-[#000E7A] text-white shadow-[0_8px_18px_-6px_rgba(0,14,122,0.45)]'
                            : 'bg-[#F2F5FC] text-[#000E7A] hover:bg-[#E4ECF9]'
                        }`}
                      >
                        Yes, I have
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasPriorExperience(false)}
                        className={`min-h-[44px] rounded-full px-5 text-[14px] font-semibold transition-all cursor-pointer ${
                          !hasPriorExperience
                            ? 'bg-[#000E7A] text-white shadow-[0_8px_18px_-6px_rgba(0,14,122,0.45)]'
                            : 'bg-[#F2F5FC] text-[#000E7A] hover:bg-[#E4ECF9]'
                        }`}
                      >
                        No, first time
                      </button>
                    </div>
                  </fieldset>

                  {hasPriorExperience && (
                    <div>
                      <label
                        htmlFor="vol-exp"
                        className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                      >
                        Briefly tell us about your experience
                      </label>
                      <textarea
                        id="vol-exp"
                        rows={4}
                        value={previousExperience}
                        onChange={(e) => setPreviousExperience(e.target.value)}
                        placeholder="Share roles you handled, events supported, or skills you bring to the team."
                        className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] placeholder:text-[#3A4465]/60 focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                      />
                    </div>
                  )}

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-xl bg-[#FFDF00]/30 px-4 py-3 text-[14px] font-semibold text-[#000E7A]"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#005AC6] px-8 text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(0,90,198,0.55)] hover:bg-[#000E7A] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>Submit Volunteer Application</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
