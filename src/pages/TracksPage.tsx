import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EASE_OUT_EXPO, LineReveal, PageTransition, TextReveal } from '../components/motion';
import { TrackVisualPlate } from '../components/TrackArtwork';
import { LEARNING_TRACKS, type LearningTrack } from '../data/summit';

interface TracksPageProps {
  onOpenInterest: (track?: string) => void;
}

type FilterCategory = 'All' | 'Digital Skills' | 'Non-Digital Skills';

export function TracksPage({ onOpenInterest }: TracksPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [selectedTrack, setSelectedTrack] = useState<LearningTrack | null>(null);

  useEffect(() => {
    const id = searchParams.get('selected');
    if (id) {
      const found = LEARNING_TRACKS.find((t) => t.id === id);
      if (found) setSelectedTrack(found);
    }
  }, [searchParams]);

  const filteredTracks =
    filter === 'All'
      ? LEARNING_TRACKS
      : LEARNING_TRACKS.filter((t) => t.category === filter);

  const openTrack = (track: LearningTrack) => {
    setSelectedTrack(track);
    setSearchParams({ selected: track.id }, { replace: true });
  };

  const closeTrack = () => {
    setSelectedTrack(null);
    setSearchParams({}, { replace: true });
  };

  return (
    <PageTransition>
      {/* Header */}
      <section className="bg-[#000E7A] text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <LineReveal immediate>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#FFDF00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
              <span>Day 1 · Simultaneous Practical Workshops</span>
            </span>
          </LineReveal>
          <TextReveal
            as="h1"
            immediate
            className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.3rem)] font-bold tracking-[-0.03em] leading-[1.04]"
          >
            Learning Tracks
          </TextReveal>
          <LineReveal immediate delay={0.14}>
            <p className="mt-5 max-w-2xl text-[18px] sm:text-[20px] leading-relaxed text-white/90">
              Explore five digital skills and two non-digital craft tracks. Workshops run
              simultaneously, so please select <strong>one preferred skill</strong> when registering
              your interest.
            </p>
          </LineReveal>
        </div>
      </section>

      {/* Filter Bar & Track Grid */}
      <section className="bg-[#F5F7FC] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter learning tracks by category"
              className="inline-flex items-center rounded-full bg-white p-1.5 self-start shadow-[0_8px_24px_-14px_rgba(0,14,122,0.16)]"
            >
              {(['All', 'Digital Skills', 'Non-Digital Skills'] as FilterCategory[]).map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => setFilter(cat)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#000E7A]/80 hover:text-[#000E7A]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="tracks-filter-pill"
                        transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#005AC6]"
                      />
                    )}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="relative z-10 h-1.5 w-1.5 rounded-full bg-[#FFDF00]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-[14px] font-medium text-[#3A4465]">
              Showing {filteredTracks.length} of {LEARNING_TRACKS.length} tracks · One choice per participant
            </p>
          </div>

          <motion.div
            layout
            className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredTracks.map((track) => (
                <motion.article
                  key={track.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.36, ease: EASE_OUT_EXPO }}
                  className="group flex flex-col rounded-[1.75rem] bg-white overflow-hidden shadow-[0_16px_44px_-24px_rgba(0,14,122,0.14)]"
                >
                  <button
                    type="button"
                    onClick={() => openTrack(track)}
                    className="block w-full overflow-hidden text-left cursor-pointer"
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <TrackVisualPlate
                        trackId={track.id}
                        className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                  </button>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full bg-[#EEF2FA] px-3.5 py-1 text-[12px] font-semibold text-[#005AC6]">
                        {track.category}
                      </span>
                      <span className="font-mono text-[13px] font-semibold text-[#3A4465] tabular-nums">
                        {track.index}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#000E7A]">
                      {track.title}
                    </h2>
                    <p className="mt-2 text-[16px] leading-relaxed text-[#3A4465] flex-1">
                      {track.shortDescription}
                    </p>
                    <div className="mt-6 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => openTrack(track)}
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#000E7A] hover:text-[#005AC6] transition-colors cursor-pointer"
                      >
                        <span>Explore track</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenInterest(track.title)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#F2F5FC] px-4 py-2 text-[13px] font-semibold text-[#000E7A] hover:bg-[#000E7A] hover:text-white transition-colors cursor-pointer"
                      >
                        <span>Select</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Track Detail Modal */}
      <AnimatePresence>
        {selectedTrack && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="track-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeTrack}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#00084A]/72 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-white rounded-[2rem] overflow-hidden max-h-[90vh] overflow-y-auto shadow-[0_28px_72px_-20px_rgba(0,0,0,0.4)]"
            >
              <div className="relative aspect-[16/7] w-full">
                <TrackVisualPlate trackId={selectedTrack.id} className="h-full w-full" />
                <button
                  type="button"
                  onClick={closeTrack}
                  aria-label="Close track details"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#000E7A] hover:bg-[#FFDF00] transition-colors cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-9 space-y-6">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#EEF2FA] px-3.5 py-1 text-[12px] font-semibold text-[#005AC6]">
                    {selectedTrack.category} · {selectedTrack.formatNote}
                  </span>
                  <h2
                    id="track-modal-title"
                    className="mt-3 font-display text-3xl font-bold tracking-tight text-[#000E7A]"
                  >
                    {selectedTrack.title}
                  </h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-[#3A4465]">
                    {selectedTrack.fullDescription}
                  </p>
                </div>

                <div className="space-y-3">
                  <p className="text-[14px] font-bold text-[#000E7A]">What You Will Explore</p>
                  <ul className="space-y-2.5">
                    {selectedTrack.focusAreas.map((area) => (
                      <li key={area} className="flex items-start gap-3 text-[15px] text-[#3A4465]">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF2FA] text-[#005AC6]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="rounded-2xl bg-[#F5F7FC] p-4 text-[14px] text-[#3A4465]">
                  Because all Day 1 workshops run simultaneously, choosing{' '}
                  <strong className="text-[#000E7A]">{selectedTrack.title}</strong> registers your
                  preference for this single track.
                </p>

                <div className="flex flex-wrap justify-end gap-3">
                  <button
                    type="button"
                    onClick={closeTrack}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-full px-6 text-[14px] font-semibold text-[#3A4465] hover:bg-[#F5F7FC] hover:text-[#000E7A] cursor-pointer transition-colors"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedTrack.title;
                      closeTrack();
                      onOpenInterest(title);
                    }}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#005AC6] px-7 text-[14px] font-semibold text-white hover:bg-[#000E7A] transition-colors cursor-pointer"
                  >
                    <span>Register Interest for This Track</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
