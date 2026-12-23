import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Loader2, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { LEARNING_TRACKS, SUMMIT_BRAND } from '../data/summit';
import { EASE_OUT_EXPO } from './motion';

interface InterestModalProps {
  open: boolean;
  defaultTrack?: string;
  onClose: () => void;
}

export function InterestModal({ open, defaultTrack, onClose }: InterestModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [preferredTrack, setPreferredTrack] = useState(
    defaultTrack || LEARNING_TRACKS[0].title,
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (defaultTrack) setPreferredTrack(defaultTrack);
  }, [defaultTrack]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const resetAndClose = () => {
    setError(null);
    setSuccess(false);
    onClose();
  };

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
        setError(data.error || 'Could not register interest. Please check your details.');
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
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="interest-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#00084A]/72 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-[2rem] bg-white p-7 sm:p-9 text-[#070E3B] max-h-[90vh] overflow-y-auto shadow-[0_28px_72px_-20px_rgba(0,0,0,0.4)]"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-wide text-[#005AC6]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                  <span>{SUMMIT_BRAND.name} · Date {SUMMIT_BRAND.eventDate}</span>
                </p>
                <h2
                  id="interest-modal-title"
                  className="mt-2 font-display text-2xl sm:text-3xl tracking-tight text-[#000E7A]"
                >
                  <span className="font-bold">Register your </span>
                  <span className="font-normal text-[#4A5578]">interest.</span>
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close modal"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4F7FC] text-[#3A4465] hover:bg-[#000E7A] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {success ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl bg-[#F5F7FC] py-10 px-6 text-center space-y-4"
              >
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#005AC6]" />
                <h3 className="font-display text-2xl font-bold text-[#000E7A]">
                  Interest Recorded
                </h3>
                <p className="mx-auto max-w-sm text-[15px] text-[#3A4465] leading-relaxed">
                  We saved your preferred track (<strong className="text-[#000E7A]">{preferredTrack}</strong>) and will notify you as
                  soon as the official summit date, venue, and registration details are confirmed.
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-2 inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#000E7A] px-7 text-[14px] font-semibold text-white hover:bg-[#005AC6] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <p className="text-[15px] text-[#3A4465] leading-relaxed">
                  Be first to hear when confirmed dates and venue details are announced. Day 1
                  workshops run simultaneously, so please select one preferred track.
                </p>

                <div>
                  <label
                    htmlFor="interest-name"
                    className="block text-[14px] font-semibold text-[#000E7A] mb-1.5"
                  >
                    Full name
                  </label>
                  <input
                    id="interest-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] placeholder:text-[#3A4465]/60 focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="interest-email"
                      className="block text-[14px] font-semibold text-[#000E7A] mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="interest-email"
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
                      htmlFor="interest-phone"
                      className="block text-[14px] font-semibold text-[#000E7A] mb-1.5"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="interest-phone"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+234 800 000 0000"
                      className="w-full rounded-xl bg-[#F4F7FC] px-4 py-3.5 text-[16px] text-[#000E7A] placeholder:text-[#3A4465]/60 focus:bg-[#EAF0FA] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <p className="text-[14px] font-semibold text-[#000E7A] mb-2.5">
                    Preferred Day 1 workshop (select one)
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {LEARNING_TRACKS.map((t) => {
                      const active = preferredTrack === t.title;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setPreferredTrack(t.title)}
                          className={`rounded-full px-3.5 py-2 text-[13px] font-semibold transition-all cursor-pointer ${
                            active
                              ? 'bg-[#000E7A] text-white'
                              : 'bg-[#F2F5FC] text-[#000E7A] hover:bg-[#E4ECF9]'
                          }`}
                        >
                          {t.title}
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

                <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="inline-flex min-h-[48px] items-center justify-center rounded-full px-6 text-[14px] font-semibold text-[#3A4465] hover:bg-[#F5F7FC] hover:text-[#000E7A] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#005AC6] px-7 text-[14px] font-semibold text-white hover:bg-[#000E7A] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    <span>Save Your Interest</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
