import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Expand,
  LayoutGrid,
  Shuffle,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SUMMIT_1_GALLERY, type EditionGalleryPhoto } from '../data/summit';
import { EASE_OUT_EXPO } from './motion';

type GalleryCategory = 'All' | 'Stage & Talks' | 'Community' | 'Portraits' | 'Official Flyer';
type GalleryViewMode = '3d' | 'grid';

interface EditionOneCollageProps {
  photos?: EditionGalleryPhoto[];
  editionLabel?: string;
  instanceId?: string;
  defaultActiveIndex?: number;
  compactPreview?: boolean;
}

/** Computes shortest circular signed distance from activeIndex to idx. */
function getCircularOffset(idx: number, activeIndex: number, length: number): number {
  if (length <= 1) return 0;
  let diff = idx - activeIndex;
  const half = Math.floor(length / 2);
  if (diff > half) diff -= length;
  if (diff < -half) diff += length;
  return diff;
}

const SLIDE_SPRING = {
  type: 'spring' as const,
  stiffness: 170,
  damping: 26,
  mass: 0.9,
};

export function EditionOneCollage({
  photos: sourcePhotos = SUMMIT_1_GALLERY,
  editionLabel = 'Creative Summit 1.0',
  instanceId = 'cs1',
  defaultActiveIndex = 1,
  compactPreview = false,
}: EditionOneCollageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [viewMode, setViewMode] = useState<GalleryViewMode>('3d');
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [photos, setPhotos] = useState<EditionGalleryPhoto[]>(sourcePhotos);
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
  const [isHoveringStage, setIsHoveringStage] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [stageWidth, setStageWidth] = useState(1024);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const pointerMoved = useRef(false);

  useEffect(() => {
    setPhotos(sourcePhotos);
    setActiveIndex(defaultActiveIndex);
    setCategory('All');
    setLightboxIndex(null);
  }, [sourcePhotos, defaultActiveIndex]);

  const visiblePhotos = useMemo(() => {
    const base =
      category === 'All' ? photos : photos.filter((item) => item.category === category);
    return compactPreview ? base.slice(0, 6) : base;
  }, [category, photos, compactPreview]);

  const safeIndex =
    visiblePhotos.length > 0 ? activeIndex % visiblePhotos.length : 0;

  useEffect(() => {
    if (viewMode !== '3d') return;
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => setStageWidth(el.clientWidth || 1024);
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, [viewMode]);

  const stepSlide = useCallback(
    (delta: number) => {
      if (visiblePhotos.length <= 1) return;
      setActiveIndex((prev) => (prev + delta + visiblePhotos.length) % visiblePhotos.length);
      setTilt({ rotateX: 0, rotateY: 0 });
    },
    [visiblePhotos.length],
  );

  // Smooth auto-advance in 3D view paused during hover, lightbox, or reduced motion
  useEffect(() => {
    if (
      viewMode !== '3d' ||
      prefersReducedMotion ||
      isHoveringStage ||
      lightboxIndex !== null ||
      visiblePhotos.length <= 1
    ) {
      return;
    }
    const timer = window.setInterval(() => stepSlide(1), 4200);
    return () => window.clearInterval(timer);
  }, [viewMode, prefersReducedMotion, isHoveringStage, lightboxIndex, visiblePhotos.length, stepSlide]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length,
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length,
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, visiblePhotos.length]);

  const shufflePhotos = () => {
    setPhotos((prev) => {
      const next = [...prev];
      for (let i = next.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [next[i], next[j]] = [next[j], next[i]];
      }
      return next;
    });
    setActiveIndex(0);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleCategoryChange = (cat: GalleryCategory) => {
    setCategory(cat);
    setActiveIndex(0);
    setLightboxIndex(null);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
    pointerMoved.current = false;
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current !== null && Math.abs(e.clientX - pointerStartX.current) > 12) {
      pointerMoved.current = true;
    }
    if (!prefersReducedMotion && stageRef.current && stageWidth >= 640) {
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({
        rotateY: nx * 9,
        rotateX: -ny * 7,
      });
    }
  };

  const handleStagePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current !== null) {
      const dx = e.clientX - pointerStartX.current;
      if (Math.abs(dx) > 48) {
        stepSlide(dx < 0 ? 1 : -1);
      }
    }
    pointerStartX.current = null;
  };

  const handleStagePointerLeave = () => {
    setIsHoveringStage(false);
    pointerStartX.current = null;
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const isMobile = stageWidth < 640;
  const isTablet = stageWidth >= 640 && stageWidth < 1024;
  const maxVisibleOffset = isMobile ? 1 : isTablet ? 2 : 3;

  const baseStepX = isMobile ? 148 : isTablet ? 220 : 285;
  const activePhoto = lightboxIndex !== null ? visiblePhotos[lightboxIndex] : null;
  const currentSlide = visiblePhotos[safeIndex];

  if (visiblePhotos.length === 0) return null;

  return (
    <div>
      {/* Category Filters + 3D / Grid View Switcher + Shuffle */}
      {!compactPreview && (
        <div className="mb-8 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div
            role="tablist"
            aria-label={`Filter ${editionLabel} photos`}
            className="inline-flex flex-wrap items-center gap-1 rounded-full bg-white p-1.5 shadow-[0_8px_24px_-14px_rgba(0,14,122,0.16)]"
          >
            {(
              ['All', 'Stage & Talks', 'Community', 'Portraits', 'Official Flyer'] as GalleryCategory[]
            ).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] sm:text-[14px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#000E7A]/80 hover:text-[#000E7A]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={`${instanceId}-filter-pill`}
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

          <div className="flex flex-wrap items-center gap-2.5">
            {/* 3D / Grid View Switcher */}
            <div
              role="group"
              aria-label={`Choose ${editionLabel} gallery layout`}
              className="inline-flex items-center rounded-full bg-white p-1.5 shadow-[0_8px_24px_-14px_rgba(0,14,122,0.16)]"
            >
              {(
                [
                  { id: '3d', label: '3D Slides', Icon: Box },
                  { id: 'grid', label: 'Grid', Icon: LayoutGrid },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = viewMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setViewMode(id);
                      setTilt({ rotateX: 0, rotateY: 0 });
                    }}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active ? 'text-white' : 'text-[#000E7A]/80 hover:text-[#000E7A]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId={`${instanceId}-view-mode-pill`}
                        transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#005AC6]"
                      />
                    )}
                    <Icon
                      className={`relative z-10 h-3.5 w-3.5 ${
                        active ? 'text-[#FFDF00]' : 'text-[#005AC6]'
                      }`}
                    />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={shufflePhotos}
              className="inline-flex items-center gap-2 rounded-full bg-[#000E7A] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#005AC6] transition-colors cursor-pointer"
            >
              <Shuffle className="h-3.5 w-3.5 text-[#FFDF00]" />
              <span>Shuffle</span>
            </button>
          </div>
        </div>
      )}

      {/* Animated Mode Switch between 3D Slides and Grid */}
      <AnimatePresence mode="wait">
        {viewMode === '3d' ? (
          <motion.div
            key={`${instanceId}-3d-view`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
          >
            {/* 3D Perspective Coverflow Stage */}
            <div
              ref={stageRef}
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label={`${editionLabel} interactive 3D slides`}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  stepSlide(1);
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  stepSlide(-1);
                }
              }}
              onPointerEnter={() => setIsHoveringStage(true)}
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerLeave={handleStagePointerLeave}
              className="relative mx-auto w-full select-none touch-pan-y overflow-hidden rounded-[2.25rem] bg-gradient-to-b from-[#000B61] via-[#000E7A] to-[#00073E] px-2 pt-10 pb-8 sm:pt-14 sm:pb-10 shadow-[0_32px_80px_-28px_rgba(0,14,122,0.5)] focus-visible:outline-2 focus-visible:outline-[#005AC6]"
              style={{ perspective: isMobile ? 950 : 1450 }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#005AC6]/35 blur-[90px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#000633] via-[#000633]/50 to-transparent"
              />

              {/* Interactive 3D Card Deck */}
              <div
                className="relative mx-auto h-[350px] sm:h-[420px] lg:h-[470px] w-full flex items-center justify-center"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {visiblePhotos.map((photo, idx) => {
                  const offset = getCircularOffset(idx, safeIndex, visiblePhotos.length);
                  const absOffset = Math.abs(offset);
                  const isCenter = offset === 0;
                  const isHidden = absOffset > maxVisibleOffset;

                  const direction = Math.sign(offset);
                  const xOffset =
                    absOffset === 0
                      ? 0
                      : direction *
                        (baseStepX +
                          (absOffset - 1) * (isMobile ? 90 : isTablet ? 145 : 175));
                  const zOffset = isCenter
                    ? 0
                    : absOffset === 1
                      ? -150
                      : absOffset === 2
                        ? -290
                        : -420;
                  const rotateY = isCenter
                    ? tilt.rotateY
                    : direction * -(absOffset === 1 ? 30 : absOffset === 2 ? 42 : 50);
                  const rotateX = isCenter ? tilt.rotateX : 0;
                  const scale = isCenter
                    ? 1
                    : absOffset === 1
                      ? 0.84
                      : absOffset === 2
                        ? 0.71
                        : 0.6;
                  const opacity = isHidden
                    ? 0
                    : isCenter
                      ? 1
                      : absOffset === 1
                        ? 0.86
                        : absOffset === 2
                          ? 0.56
                          : 0.3;

                  const useContain = photo.fitContain || photo.category === 'Official Flyer';

                  return (
                    <motion.button
                      key={photo.id}
                      type="button"
                      aria-hidden={isHidden}
                      tabIndex={isHidden ? -1 : 0}
                      aria-label={
                        isCenter
                          ? `Open full photo: ${photo.title}`
                          : `Bring slide into focus: ${photo.title}`
                      }
                      onClick={() => {
                        if (pointerMoved.current) return;
                        if (isCenter) {
                          setLightboxIndex(idx);
                        } else {
                          setActiveIndex(idx);
                          setTilt({ rotateX: 0, rotateY: 0 });
                        }
                      }}
                      initial={false}
                      animate={{
                        x: xOffset,
                        z: prefersReducedMotion ? 0 : zOffset,
                        rotateY: prefersReducedMotion ? 0 : rotateY,
                        rotateX: prefersReducedMotion ? 0 : rotateX,
                        scale,
                        opacity,
                      }}
                      transition={
                        prefersReducedMotion ? { duration: 0.2 } : SLIDE_SPRING
                      }
                      style={{
                        zIndex: 40 - absOffset * 8,
                        transformStyle: 'preserve-3d',
                        pointerEvents: isHidden ? 'none' : 'auto',
                      }}
                      className={`group absolute h-[320px] w-[260px] sm:h-[390px] sm:w-[430px] lg:h-[440px] lg:w-[540px] overflow-hidden rounded-[2rem] text-left bg-[#00084A] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#FFDF00] ${
                        isCenter
                          ? 'shadow-[0_36px_72px_-16px_rgba(0,0,0,0.65)] ring-1 ring-white/15'
                          : 'shadow-[0_24px_50px_-20px_rgba(0,0,0,0.55)]'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        draggable={false}
                        className={`h-full w-full transition-transform duration-700 ease-out ${
                          isCenter ? 'group-hover:scale-[1.04]' : 'brightness-75'
                        } ${
                          useContain
                            ? 'object-contain bg-[#00084A] p-2'
                            : photo.category === 'Portraits'
                              ? 'object-cover object-top'
                              : 'object-cover object-center'
                        }`}
                      />

                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000633]/92 via-[#000633]/18 to-transparent transition-opacity duration-300 ${
                          isCenter ? 'opacity-90 group-hover:opacity-100' : 'opacity-65'
                        }`}
                      />

                      {isCenter && !prefersReducedMotion && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-20 mix-blend-screen"
                          style={{
                            background: `radial-gradient(circle at ${50 + tilt.rotateY * 5}% ${50 - tilt.rotateX * 5}%, rgba(255,255,255,0.65), transparent 55%)`,
                          }}
                        />
                      )}

                      <span
                        className={`absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#000E7A]/82 backdrop-blur-[6px] px-3.5 py-1 text-[11px] sm:text-[12px] font-semibold text-[#FFDF00] transition-opacity duration-300 ${
                          isCenter ? 'opacity-100' : 'opacity-70'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
                        <span>{photo.category}</span>
                      </span>

                      {isCenter && (
                        <span
                          aria-hidden="true"
                          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/18 backdrop-blur-[6px] text-white transition-all duration-200 group-hover:bg-[#FFDF00] group-hover:text-[#000E7A]"
                        >
                          <Expand className="h-4 w-4" />
                        </span>
                      )}

                      <div
                        className={`absolute inset-x-0 bottom-0 p-5 sm:p-6 transition-all duration-300 ${
                          isCenter ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                        }`}
                      >
                        <p className="font-mono text-[11px] font-medium tracking-wide text-[#FFDF00]/90 tabular-nums">
                          {String(idx + 1).padStart(2, '0')} /{' '}
                          {String(visiblePhotos.length).padStart(2, '0')}
                        </p>
                        <h3 className="mt-1 font-display text-lg sm:text-2xl font-bold tracking-tight text-white leading-snug">
                          {photo.title}
                        </h3>
                        <p className="mt-1 text-[13px] sm:text-[14px] text-white/85 line-clamp-2">
                          {photo.caption}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Left / Right Floating 3D Controls */}
              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    aria-label={`Previous ${editionLabel} 3D slide`}
                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-[65%] z-50 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/14 backdrop-blur-md text-white hover:bg-[#FFDF00] hover:text-[#000E7A] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepSlide(1)}
                    aria-label={`Next ${editionLabel} 3D slide`}
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-[65%] z-50 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/14 backdrop-blur-md text-white hover:bg-[#FFDF00] hover:text-[#000E7A] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                  </button>
                </>
              )}

              {/* Bottom Slide Counter + Interactive Thumbnail Strip */}
              <div className="relative z-40 mt-6 flex flex-col items-center gap-4 px-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-[12px] font-semibold text-[#FFDF00] tabular-nums">
                  <span>
                    Slide {String(safeIndex + 1).padStart(2, '0')} of{' '}
                    {String(visiblePhotos.length).padStart(2, '0')}
                  </span>
                </span>

                <div className="flex max-w-full items-center gap-2 overflow-x-auto px-2 py-1">
                  {visiblePhotos.map((thumb, idx) => {
                    const selected = idx === safeIndex;
                    return (
                      <button
                        key={thumb.id}
                        type="button"
                        onClick={() => {
                          setActiveIndex(idx);
                          setTilt({ rotateX: 0, rotateY: 0 });
                        }}
                        aria-label={`Jump to slide ${idx + 1}: ${thumb.title}`}
                        className={`relative h-11 w-14 sm:h-12 sm:w-16 shrink-0 overflow-hidden rounded-xl transition-all duration-300 cursor-pointer ${
                          selected
                            ? 'scale-110 opacity-100 ring-2 ring-[#FFDF00] shadow-[0_8px_20px_-6px_rgba(255,223,0,0.5)]'
                            : 'opacity-45 hover:opacity-85 hover:scale-105'
                        }`}
                      >
                        <img
                          src={thumb.src}
                          alt=""
                          draggable={false}
                          className={`h-full w-full object-cover ${
                            thumb.category === 'Portraits' ? 'object-top' : 'object-center'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {!compactPreview && currentSlide && (
              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-white px-5 py-4 shadow-[0_12px_32px_-20px_rgba(0,14,122,0.16)]">
                <div>
                  <p className="text-[12px] font-semibold text-[#005AC6]">
                    Now Viewing · {currentSlide.category}
                  </p>
                  <p className="font-display text-[17px] font-bold text-[#000E7A]">
                    {currentSlide.title}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(safeIndex)}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EEF2FA] px-5 py-2.5 text-[13px] font-semibold text-[#000E7A] hover:bg-[#005AC6] hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <Expand className="h-3.5 w-3.5" />
                  <span>Open Fullscreen</span>
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          /* Clean Responsive Grid View */
          <motion.div
            key={`${instanceId}-grid-view`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6"
          >
            {visiblePhotos.map((photo, idx) => {
              const useContain = photo.fitContain || photo.category === 'Official Flyer';
              return (
                <motion.button
                  key={photo.id}
                  layout
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setLightboxIndex(idx);
                  }}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.32,
                    delay: Math.min(idx * 0.03, 0.24),
                    ease: EASE_OUT_EXPO,
                  }}
                  className="group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white text-left shadow-[0_14px_40px_-24px_rgba(0,14,122,0.16)] transition-transform duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#005AC6]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#00084A]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.06] ${
                        useContain
                          ? 'object-contain p-2 bg-[#00084A]'
                          : photo.category === 'Portraits'
                            ? 'object-cover object-top'
                            : 'object-cover object-center'
                      }`}
                    />
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#000E7A]/82 backdrop-blur-[4px] px-3 py-1 text-[11px] font-semibold text-[#FFDF00]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
                      <span>{photo.category}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/18 backdrop-blur-[4px] text-white opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-[17px] font-bold tracking-tight text-[#000E7A] group-hover:text-[#005AC6] transition-colors">
                        {photo.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#3A4465] line-clamp-2">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Full-Screen Lightbox with Thumbnail Filmstrip */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${editionLabel} photo viewer: ${activePhoto.title}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#00073A]/95 backdrop-blur-md p-4 sm:p-6 lg:p-8"
          >
            <div className="flex items-center justify-between gap-4 text-white">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#005AC6] px-4 py-1.5 text-[12px] font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFDF00]" />
                  <span>
                    {editionLabel} · {activePhoto.category}
                  </span>
                </span>
                <span className="hidden sm:inline font-mono text-[13px] text-white/75 tabular-nums">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(visiblePhotos.length).padStart(2, '0')}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/14 text-white hover:bg-[#FFDF00] hover:text-[#000E7A] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative my-4 flex-1 min-h-0 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const nextIdx =
                    (lightboxIndex - 1 + visiblePhotos.length) % visiblePhotos.length;
                  setLightboxIndex(nextIdx);
                  setActiveIndex(nextIdx);
                }}
                aria-label="Previous photo"
                className="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/12 text-white hover:bg-[#FFDF00] hover:text-[#000E7A] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <motion.div
                key={activePhoto.id}
                initial={{ opacity: 0, scale: 0.96, y: 8 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col items-center max-h-full max-w-4xl"
              >
                <img
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  className="max-h-[60vh] sm:max-h-[65vh] w-auto rounded-[1.5rem] object-contain shadow-[0_28px_72px_-18px_rgba(0,0,0,0.6)]"
                />
                <div className="mt-4 text-center max-w-xl">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-1 text-[14px] sm:text-[15px] text-white/80">
                    {activePhoto.caption}
                  </p>
                </div>
              </motion.div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const nextIdx = (lightboxIndex + 1) % visiblePhotos.length;
                  setLightboxIndex(nextIdx);
                  setActiveIndex(nextIdx);
                }}
                aria-label="Next photo"
                className="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/12 text-white hover:bg-[#FFDF00] hover:text-[#000E7A] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-4xl items-center justify-center gap-2 overflow-x-auto pb-1"
            >
              {visiblePhotos.map((thumb, idx) => {
                const selected = idx === lightboxIndex;
                return (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => {
                      setLightboxIndex(idx);
                      setActiveIndex(idx);
                    }}
                    aria-label={`View ${thumb.title}`}
                    className={`relative h-12 w-16 sm:h-14 sm:w-20 shrink-0 overflow-hidden rounded-xl transition-all cursor-pointer ${
                      selected
                        ? 'scale-105 opacity-100 ring-2 ring-[#FFDF00]'
                        : 'opacity-50 hover:opacity-85'
                    }`}
                  >
                    <img
                      src={thumb.src}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
