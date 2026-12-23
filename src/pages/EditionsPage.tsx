import { motion } from 'framer-motion';
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EditionOneCollage } from '../components/EditionOneCollage';
import { EASE_OUT_EXPO, LineReveal, PageTransition, TextReveal } from '../components/motion';
import { SUMMIT_1_GALLERY, SUMMIT_2_GALLERY } from '../data/summit';

type EditionFilter = 'All' | '1.0' | '2.0';

export function EditionsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('edition');
  const validInitial: EditionFilter =
    initialParam === '1.0' || initialParam === '2.0' ? initialParam : 'All';

  const [filter, setFilter] = useState<EditionFilter>(validInitial);

  const showSummitOne = filter === 'All' || filter === '1.0';
  const showSummitTwo = filter === 'All' || filter === '2.0';

  const handleFilterChange = (next: EditionFilter) => {
    setFilter(next);
    if (next === 'All') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ edition: next }, { replace: true });
    }
  };

  return (
    <PageTransition>
      <section className="bg-[#000E7A] text-white pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <LineReveal immediate>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-4 py-1.5 text-[13px] font-semibold tracking-wide text-[#FFDF00]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
              <span>Photographic Archive · Editions 1.0 &amp; 2.0</span>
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
              Explore official photographs from Creative Summit 1.0 (FUW Designers Hangout) and
              Creative Summit 2.0 (Imagination to Execution) in 3D slides or grid view.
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
              {(['All', '1.0', '2.0'] as EditionFilter[]).map((ed) => {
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
          </div>

          {/* Creative Summit 2.0 — 15 Real Photographs */}
          {showSummitTwo && (
            <div className="mt-12">
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#005AC6]/10 px-3.5 py-1 text-[12px] font-semibold text-[#005AC6]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                    <span>Real Event Photography · 15 Moments</span>
                  </span>
                  <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#000E7A]">
                    Creative Summit 2.0 — Imagination to Execution
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-[15px] sm:text-[16px] text-[#3A4465]">
                    Sat. 4th July, 2026 · MPH 3 FUW. Convened by Ignatius Miracle with speakers
                    Francisco Ezemma, Yusuf Nengyin, Enoch Adepeju, and Femi Abiola.
                  </p>
                </div>
              </div>

              <EditionOneCollage
                photos={SUMMIT_2_GALLERY}
                editionLabel="Creative Summit 2.0"
                instanceId="cs2"
                defaultActiveIndex={1}
              />
            </div>
          )}

          {/* Creative Summit 1.0 — 14 Real Photographs */}
          {showSummitOne && (
            <div className={showSummitTwo ? 'mt-24' : 'mt-12'}>
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#005AC6]/10 px-3.5 py-1 text-[12px] font-semibold text-[#005AC6]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#005AC6]" />
                    <span>Real Event Photography · 14 Moments</span>
                  </span>
                  <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-[#000E7A]">
                    Creative Summit 1.0 — FUW Designers Hangout
                  </h2>
                  <p className="mt-1.5 max-w-2xl text-[15px] sm:text-[16px] text-[#3A4465]">
                    Sat. 24th Jan, 2026 · FUW Basketball Court. Hosted by Ignatius Miracle alongside
                    guest speakers Adejo Godswill, Egahi Divine, and Adepeju Adeyemi.
                  </p>
                </div>
              </div>

              <EditionOneCollage
                photos={SUMMIT_1_GALLERY}
                editionLabel="Creative Summit 1.0"
                instanceId="cs1"
                defaultActiveIndex={1}
              />
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
