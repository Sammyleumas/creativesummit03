import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EASE_OUT_EXPO, LineReveal, PageTransition, TextReveal } from '../components/motion';
import { EditionArchiveVisual } from '../components/TrackArtwork';
import { EDITION_ARCHIVE_PLATES } from '../data/summit';

type EditionFilter = 'All' | '1.0' | '2.0' | '3.0';

export function EditionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('edition');
  const validInitial: EditionFilter =
    initialParam === '1.0' || initialParam === '2.0' || initialParam === '3.0'
      ? initialParam
      : 'All';

  const [filter, setFilter] = useState<EditionFilter>(validInitial);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePlates = useMemo(
    () =>
      filter === 'All'
        ? EDITION_ARCHIVE_PLATES
        : EDITION_ARCHIVE_PLATES.filter((p) => p.edition === filter),
    [filter],
  );

  const handleFilterChange = (next: EditionFilter) => {
    setFilter(next);
    setLightboxIndex(null);
    if (next === 'All') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ edition: next }, { replace: true });
    }
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePlates.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePlates.length) % visiblePlates.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, visiblePlates.length]);

  const activePlate = lightboxIndex !== null ? visiblePlates[lightboxIndex] : null;

  return (
    <PageTransition>
      <section className="bg-[#000E7A] text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <LineReveal immediate>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#FFDF00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
              <span>Photographic Archive · Editions 1.0, 2.0 &amp; 3.0</span>
            </span>
          </LineReveal>
          <TextReveal
            as="h1"
            immediate
            className="mt-5 max-w-3xl font-display text-[clamp(2.5rem,5vw,4.3rem)] font-bold tracking-[-0.03em] leading-[1.04]"
          >
            Previous Editions
          </TextReveal>
          <LineReveal immediate delay={0.14}>
            <p className="mt-5 max-w-2xl text-[18px] sm:text-[20px] leading-relaxed text-white/90">
              Preview frames prepared for the official Creative Summit archive. Each card will be
              replaced with verified event photographs as they are uploaded.
            </p>
          </LineReveal>
        </div>
      </section>

      <section className="bg-[#F5F7FC] py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter gallery by edition"
              className="inline-flex items-center rounded-full bg-white p-1.5 self-start overflow-x-auto max-w-full shadow-[0_8px_24px_-14px_rgba(0,14,122,0.16)]"
            >
              {(['All', '1.0', '2.0', '3.0'] as EditionFilter[]).map((ed) => {
                const active = filter === ed;
                return (
                  <button
                    key={ed}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => handleFilterChange(ed)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#000E7A]/80 hover:text-[#000E7A]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="editions-filter-pill"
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
                    <span className="relative z-10">
                      {ed === 'All' ? 'All Editions' : `Summit ${ed}`}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[14px] font-medium text-[#3A4465]">
              Select any frame to inspect inside the lightbox viewer
            </p>
          </div>

          <motion.div
            layout
            className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {visiblePlates.map((plate, index) => (
                <motion.button
                  key={plate.id}
                  layout
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                  className="group text-left rounded-[1.75rem] bg-white overflow-hidden shadow-[0_14px_40px_-24px_rgba(0,14,122,0.14)] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#005AC6]"
                >
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                      <EditionArchiveVisual
                        edition={plate.edition}
                        plateNumber={plate.plateNumber}
                      />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center rounded-full bg-[#EEF2FA] px-3 py-1 text-[12px] font-semibold text-[#005AC6]">
                        Summit {plate.edition} · {plate.category}
                      </span>
                      <span className="font-mono text-[12px] text-[#3A4465]">
                        {plate.plateNumber}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold text-[#000E7A] group-hover:text-[#005AC6] transition-colors">
                      {plate.title}
                    </h2>
                    <p className="mt-1 text-[14px] text-[#3A4465]">{plate.statusLabel}</p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activePlate && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Gallery lightbox: ${activePlate.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#00084A]/92 p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/22 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + visiblePlates.length) % visiblePlates.length,
                );
              }}
              aria-label="Previous image"
              className="hidden sm:inline-flex absolute left-6 h-12 w-12 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/22 cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <motion.div
              key={activePlate.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-3xl rounded-[2rem] bg-white overflow-hidden shadow-[0_28px_72px_-20px_rgba(0,0,0,0.45)]"
            >
              <EditionArchiveVisual
                edition={activePlate.edition}
                plateNumber={activePlate.plateNumber}
              />
              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="inline-flex items-center rounded-full bg-[#EEF2FA] px-3 py-1 text-[12px] font-semibold text-[#005AC6]">
                    Creative Summit {activePlate.edition} · {activePlate.category}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#000E7A]">
                    {activePlate.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-[#3A4465] max-w-lg">
                    {activePlate.caption}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono text-[13px] font-medium text-[#3A4465] tabular-nums">
                    {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                    {String(visiblePlates.length).padStart(2, '0')}
                  </span>
                  <div className="flex sm:hidden items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + visiblePlates.length) % visiblePlates.length,
                        )
                      }
                      aria-label="Previous"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FC] text-[#000E7A]"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % visiblePlates.length)
                      }
                      aria-label="Next"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FC] text-[#000E7A]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % visiblePlates.length);
              }}
              aria-label="Next image"
              className="hidden sm:inline-flex absolute right-6 h-12 w-12 items-center justify-center rounded-full bg-white/12 text-white hover:bg-white/22 cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
