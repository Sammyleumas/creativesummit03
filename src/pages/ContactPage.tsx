import { ArrowUpRight, CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { LineReveal, PageTransition, Reveal, TextReveal } from '../components/motion';
import { EssentialFaqSection } from '../components/SummitSections';
import { SUMMIT_BRAND } from '../data/summit';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const resp = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          email,
          subject,
          message,
        }),
      });
      const data = (await resp.json()) as { error?: string };
      if (!resp.ok) {
        setError(data.error || 'Could not send message. Please check your details.');
        return;
      }
      setSent(true);
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setError('Connection error. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <section className="bg-[#000E7A] text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <LineReveal immediate>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#FFDF00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
              <span>Contact &amp; Inquiries</span>
            </span>
          </LineReveal>
          <TextReveal
            as="h1"
            immediate
            className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.3rem)] font-bold tracking-[-0.03em] leading-[1.04]"
          >
            Let&apos;s start a conversation.
          </TextReveal>
          <LineReveal immediate delay={0.14}>
            <p className="mt-5 max-w-2xl text-[18px] sm:text-[20px] leading-relaxed text-white/90">
              Reach the {SUMMIT_BRAND.name} organising team directly via WhatsApp or send an
              inquiry using the form below.
            </p>
          </LineReveal>
        </div>
      </section>

      <section className="bg-[#F5F7FC] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Contact Details */}
          <Reveal className="lg:col-span-5 space-y-6">
            <div className="rounded-[2rem] bg-gradient-to-br from-[#005AC6] via-[#00319E] to-[#000E7A] p-8 text-white space-y-5 shadow-[0_24px_60px_-24px_rgba(0,14,122,0.3)]">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/14 px-3.5 py-1 text-[12px] font-semibold text-[#FFDF00]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
                <span>Official WhatsApp Contact</span>
              </p>
              <p className="font-mono text-2xl sm:text-3xl font-medium text-white tabular-nums">
                {SUMMIT_BRAND.whatsappDisplay}
              </p>
              <p className="text-[15px] text-white/88 leading-relaxed">
                Fastest way to reach our team for attendee inquiries, volunteering questions, and
                confirmed event updates.
              </p>
              <a
                href={SUMMIT_BRAND.whatsappUrl(
                  'Hello Creative Summit 3.0 team, I have a question about the summit.',
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-[#FFDF00] px-7 text-[14px] font-bold text-[#000E7A] hover:bg-[#F2D100] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="rounded-[1.75rem] bg-white p-7 space-y-5 text-[16px]">
              <div>
                <p className="text-[12px] font-semibold tracking-wide text-[#005AC6]">
                  Event Date
                </p>
                <p className="mt-1 font-semibold text-[#000E7A]">{SUMMIT_BRAND.eventDate}</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold tracking-wide text-[#005AC6]">Venue</p>
                <p className="mt-1 font-semibold text-[#000E7A]">{SUMMIT_BRAND.venue}</p>
              </div>
              <div>
                <p className="text-[12px] font-semibold tracking-wide text-[#005AC6]">
                  Official Email &amp; Social Media
                </p>
                <p className="mt-1 text-[15px] text-[#3A4465] leading-relaxed">
                  Official handles and dedicated press/support email addresses will be published
                  here once confirmed.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-[2.2rem] bg-white p-7 sm:p-11 shadow-[0_24px_64px_-24px_rgba(0,14,122,0.12)]">
              <p className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#005AC6]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                <span>Direct Inquiry</span>
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.6rem)] tracking-[-0.025em] leading-[1.1] text-[#000E7A]">
                <span className="font-bold">Send a </span>
                <span className="font-normal text-[#4A5578]">message.</span>
              </h2>
              <p className="mt-2 text-[16px] text-[#3A4465]">
                Messages are routed privately to the organising team.
              </p>

              {sent ? (
                <div className="mt-8 rounded-2xl bg-[#F5F7FC] py-12 px-6 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#005AC6]" />
                  <h3 className="font-display text-2xl font-bold text-[#000E7A]">
                    Message Received
                  </h3>
                  <p className="mx-auto max-w-md text-[16px] text-[#3A4465]">
                    Thank you for writing to us. A member of the team will follow up using the
                    email you provided.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="mt-2 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#000E7A] px-7 text-[14px] font-semibold text-white hover:bg-[#005AC6] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                      >
                        Full name
                      </label>
                      <input
                        id="contact-name"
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
                        htmlFor="contact-email"
                        className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] placeholder:text-[#3A4465]/60 focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="How can we help?"
                      className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] placeholder:text-[#3A4465]/60 focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[14px] font-semibold text-[#000E7A] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] placeholder:text-[#3A4465]/60 focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl bg-[#FFDF00]/30 px-4 py-3 text-[14px] font-semibold text-[#000E7A]"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#005AC6] px-8 text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(0,90,198,0.55)] hover:bg-[#000E7A] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>Send Message</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Section */}
      <EssentialFaqSection backgroundClass="bg-white" />
    </PageTransition>
  );
}
