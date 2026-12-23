import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { EASE_OUT_EXPO } from './motion';

export interface CarouselSlide {
  id: string;
  image: string;
  alt: string;
  objectPosition?: string;
  kicker: string;
  headline: string;
  subheadline?: string;
  description: string;
}

interface HeroCarouselProps {
  slides: CarouselSlide[];
  intervalMs?: number;
  ariaLabel: string;
  renderActions: (slide: CarouselSlide, index: number) => ReactNode;
  minHeightClass?: string;
}

export function HeroCarousel({
  slides,
  intervalMs = 6800,
  ariaLabel,
  renderActions,
  minHeightClass = 'min-h-[92svh]',
}: HeroCarouselProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (prefersReducedMotion || slides.length <= 1) return;
    const timer = window.setInterval(goNext, intervalMs);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, slides.length, intervalMs, goNext]);

  const activeSlide = slides[activeIndex];

  return (
    <section
      aria-label={ariaLabel}
      aria-roledescription="carousel"
      className={`relative w-full ${minHeightClass} overflow-hidden bg-[#000E7A] text-white outline-none flex flex-col justify-end`}
    >
      {/* Background image layer with crossfade + subtle Ken Burns zoom & pan */}
      <div className="absolute inset-0">
        <AnimatePresence mode="sync">
          <motion.div
            key={activeSlide.id}
            initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.07 }}
            animate={{
              opacity: 1,
              scale: prefersReducedMotion ? 1 : 1.0,
              x: prefersReducedMotion ? 0 : [0, -8],
            }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.95, ease: 'easeInOut' },
              scale: { duration: intervalMs / 1000 + 1, ease: 'linear' },
              x: { duration: intervalMs / 1000 + 1, ease: 'linear' },
            }}
            className="absolute inset-0"
          >
            {!failedImages[activeSlide.id] ? (
              <img
                src={activeSlide.image}
                alt={activeSlide.alt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [activeSlide.id]: true }))
                }
                className={`h-full w-full object-cover ${activeSlide.objectPosition || 'object-center'}`}
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-[#000E7A] via-[#00319E] to-[#005AC6]" />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Measured navy contrast scrim ensuring WCAG AA readability across every frame */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#00084A]/92 via-[#000E7A]/58 to-[#00084A]/42"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#00084A]/88 via-[#000E7A]/40 to-transparent"
        />
      </div>

      {/* Foreground content */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12 pt-32 pb-16 sm:pb-20 lg:pb-24">
        <div className="max-w-2xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.52, ease: EASE_OUT_EXPO }}
            >
              <p className="text-[13px] sm:text-[14px] font-semibold tracking-wide text-[#FFDF00] mb-3.5">
                {activeSlide.kicker}
              </p>

              <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.04] text-white text-[clamp(2.25rem,4.6vw,3.9rem)]">
                {activeSlide.headline}
              </h1>

              {activeSlide.subheadline && (
                <p className="mt-3 font-display text-[clamp(1.2rem,2vw,1.6rem)] font-medium text-white">
                  {activeSlide.subheadline}
                </p>
              )}

              <p className="mt-4 max-w-xl text-[17px] sm:text-[19px] leading-relaxed text-white/90">
                {activeSlide.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                {renderActions(activeSlide, activeIndex)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
