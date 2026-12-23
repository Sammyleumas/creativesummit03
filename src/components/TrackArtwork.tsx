// Real editorial photography for all 7 Day 1 Learning Tracks and Edition Archive previews.
// Note: Edition visuals are explicitly labeled as editorial atmosphere previews pending official archive uploads.

const TRACK_IMAGES: Record<string, { src: string; alt: string }> = {
  'web-development': {
    src: '/src/assets/images/track_web_dev_1798022254412.jpg',
    alt: 'Young software developer building a responsive website on a laptop during a practical workshop',
  },
  'artificial-intelligence': {
    src: '/src/assets/images/track_ai_workflow_1798022255656.jpg',
    alt: 'Two creative professionals collaborating over a laptop and tablet exploring modern AI workflows',
  },
  'prompt-engineering': {
    src: '/src/assets/images/track_prompt_eng_1798022254926.jpg',
    alt: 'Creative strategist writing structured briefs on a laptop beside an open sketchbook',
  },
  'video-editing': {
    src: '/src/assets/images/track_video_edit_1798022256621.jpg',
    alt: 'Video editor color-grading footage on a dual-monitor editing suite inside a creative studio',
  },
  'graphic-design': {
    src: '/src/assets/images/track_graphic_design_1798022272416.jpg',
    alt: 'Graphic designer refining typography systems and brand color swatches in a sunlit studio',
  },
  barbing: {
    src: '/src/assets/images/track_barbing_1798022271030.jpg',
    alt: 'Skilled barber crafting a precision fade haircut inside a modern minimalist barbershop',
  },
  'cake-production': {
    src: '/src/assets/images/track_cake_production_1798022272305.jpg',
    alt: 'Pastry chef finishing a tiered buttercream cake on a turntable in a sunlit bakery workshop',
  },
};

const EDITION_IMAGES: Record<'1.0' | '2.0' | '3.0', { src: string; alt: string }> = {
  '1.0': {
    src: '/src/assets/images/edition_atmosphere_one_1798022272518.jpg',
    alt: 'Creative conference auditorium with blue stage lighting illuminating a speaker and attentive audience',
  },
  '2.0': {
    src: '/src/assets/images/edition_atmosphere_two_1798022272164.jpg',
    alt: 'Young creatives collaborating around sketchbooks, cameras, and laptops during a sunlit workshop',
  },
  '3.0': {
    src: '/src/assets/images/edition_atmosphere_three_1798022273668.jpg',
    alt: 'Creative community members conversing and networking in a modern sunlit summit foyer',
  },
};

export function TrackVisualPlate({
  trackId,
  className = '',
}: {
  trackId: string;
  className?: string;
}) {
  const media = TRACK_IMAGES[trackId] ?? TRACK_IMAGES['web-development'];

  return (
    <div className={`relative overflow-hidden bg-[#000E7A] ${className}`}>
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        className="h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#000E7A]/22 via-transparent to-transparent"
      />
    </div>
  );
}

export function EditionArchiveVisual({
  edition,
  plateNumber,
}: {
  edition: '1.0' | '2.0' | '3.0';
  plateNumber: string;
}) {
  const media = EDITION_IMAGES[edition];

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#000E7A] flex flex-col justify-between p-5 sm:p-6">
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#00084A]/88 via-[#000E7A]/32 to-[#00084A]/45"
      />

      <div className="relative z-10 flex items-center justify-between text-[12px] font-mono text-white/90 tabular-nums">
        <span className="rounded-full bg-[#00084A]/55 backdrop-blur-[2px] px-3 py-1">
          {plateNumber}
        </span>
        <span className="rounded-full bg-[#005AC6]/85 px-3 py-1 font-semibold text-white">
          CS {edition}
        </span>
      </div>

      <div className="relative z-10">
        <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Summit {edition}
        </p>
        <p className="mt-1 text-[12px] font-semibold text-[#FFDF00]">
          Preview Image · Official Archive Photo Pending
        </p>
      </div>
    </div>
  );
}
