import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ASSETS } from '../data/assets';
import { COLLECTION_TILES, HERO_SLIDES } from '../data/catalog';
import { RevealSection } from '../components/RevealSection';
import { SmartImage } from '../components/SmartImage';

/**
 * Gentle, optional ambient tanpura-inspired warm chord drone created purely via Web Audio API
 * only when the user explicitly clicks Unmute. Muted by default with zero external media dependencies.
 */
function useAmbientAudio() {
  const [muted, setMuted] = useState(true);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggleMute = () => {
    try {
      if (muted) {
        if (!ctxRef.current) {
          const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          if (!AudioCtx) {
            setMuted(false);
            return;
          }
          const ctx = new AudioCtx();
          const master = ctx.createGain();
          master.gain.setValueAtTime(0.0001, ctx.currentTime);
          master.connect(ctx.destination);

          // Soft Indian Sa-Pa-Sa harmonic pad (C3, G3, C4) through lowpass filter
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(420, ctx.currentTime);
          filter.connect(master);

          [130.81, 196.0, 261.63].forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            osc.type = idx === 1 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            const g = ctx.createGain();
            g.gain.setValueAtTime(idx === 0 ? 0.035 : 0.02, ctx.currentTime);
            osc.connect(g);
            g.connect(filter);
            osc.start();
          });

          ctxRef.current = ctx;
          gainRef.current = master;
        }
        if (ctxRef.current.state === 'suspended') {
          void ctxRef.current.resume();
        }
        gainRef.current?.gain.setTargetAtTime(0.45, ctxRef.current.currentTime, 0.4);
        setMuted(false);
      } else {
        if (ctxRef.current && gainRef.current) {
          gainRef.current.gain.setTargetAtTime(0.0001, ctxRef.current.currentTime, 0.25);
        }
        setMuted(true);
      }
    } catch {
      setMuted((prev) => !prev);
    }
  };

  useEffect(() => {
    return () => {
      if (ctxRef.current) {
        void ctxRef.current.close();
        ctxRef.current = null;
      }
    };
  }, []);

  return { muted, toggleMute };
}

export const HomePage: React.FC = () => {
  const { navigate } = useStore();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const { muted, toggleMute } = useAmbientAudio();

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div className="bg-[#FAF8F5] dark:bg-[#141210] text-[#1A1816] dark:text-[#FAF8F5]">
      {/* SECTION 1 — Full-Bleed Editorial Hero Carousel (100vh desktop / 88vh mobile) */}
      <section
        aria-label="Featured Heritage Showcase"
        className="relative w-full h-[88vh] min-h-[580px] lg:h-screen lg:min-h-[700px] overflow-hidden bg-[#1A1816]"
      >
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-luxury ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <SmartImage
                src={slide.image}
                alt={slide.imageAlt}
                style={{ objectPosition: slide.objectPosition ?? 'center center' }}
                className={`w-full h-full object-cover ${isActive ? 'animate-ken-burns' : ''}`}
              />
            </div>
          );
        })}

        {/* Dark bottom-up gradient scrim + gentle left & top readability vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(26,24,22,0.82) 0%, rgba(26,24,22,0.44) 40%, rgba(26,24,22,0.12) 66%, rgba(26,24,22,0.38) 100%), linear-gradient(to right, rgba(26,24,22,0.42) 0%, transparent 55%)',
          }}
        />

        {/* Hero Foreground Overlay */}
        <div className="relative z-30 h-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 flex flex-col justify-end pb-12 sm:pb-16 lg:pb-20">
          <div className="flex items-end justify-between gap-6">
            {/* Bottom-Left Editorial Copy + Controls */}
            <div className="max-w-2xl">
              <div key={currentSlide.id} className="animate-editorial-in">
                <p className="font-eyebrow text-[11px] sm:text-xs text-[#E6C55A] mb-3 sm:mb-4">
                  {currentSlide.eyebrow}
                </p>
                <h1 className="font-display font-normal text-[36px] sm:text-[48px] lg:text-[64px] leading-[1.06] text-[#FAF8F5]">
                  {currentSlide.headline}
                </h1>
                <p className="mt-4 sm:mt-5 text-sm sm:text-base text-[#FAF8F5]/88 leading-relaxed max-w-xl">
                  {currentSlide.subtitle}
                </p>
                <div className="mt-7 sm:mt-8">
                  <button
                    type="button"
                    onClick={() => navigate(currentSlide.targetRoute)}
                    className="luxury-cta text-[11px] sm:text-xs text-[#FAF8F5] hover:text-[#E6C55A] transition-colors cursor-pointer"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* Bottom-Left Translucent 1px Circular Controls (Play/Pause & Mute/Unmute) */}
              <div className="mt-8 sm:mt-10 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause hero slideshow' : 'Play hero slideshow'}
                  aria-pressed={!isPlaying}
                  className="w-10 h-10 rounded-full border border-[#FAF8F5]/45 bg-[#1A1816]/35 backdrop-blur-sm text-[#FAF8F5] hover:border-[#E6C55A] hover:text-[#E6C55A] flex items-center justify-center transition-colors duration-300 cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" strokeWidth={1.6} />
                  ) : (
                    <Play className="w-3.5 h-3.5 ml-0.5" strokeWidth={1.6} />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? 'Unmute ambient sound' : 'Mute ambient sound'}
                  aria-pressed={!muted}
                  className="w-10 h-10 rounded-full border border-[#FAF8F5]/45 bg-[#1A1816]/35 backdrop-blur-sm text-[#FAF8F5] hover:border-[#E6C55A] hover:text-[#E6C55A] flex items-center justify-center transition-colors duration-300 cursor-pointer"
                >
                  {muted ? (
                    <VolumeX className="w-3.5 h-3.5" strokeWidth={1.6} />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" strokeWidth={1.6} />
                  )}
                </button>
              </div>
            </div>

            {/* Bottom-Right Vertical Stack of 4 Diamond-Shaped Pagination Indicators */}
            <div
              role="tablist"
              aria-label="Hero showcase slides"
              className="flex flex-col items-center gap-4 pb-16 sm:pb-20 lg:pb-14 shrink-0"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`View slide ${idx + 1}: ${slide.headline}`}
                    onClick={() => setActiveSlide(idx)}
                    className="p-1.5 group cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D4AF37]"
                  >
                    <span
                      className={`block w-2.5 h-2.5 rotate-45 border transition-all duration-300 ease-luxury ${
                        isSelected
                          ? 'bg-[#FAF8F5] border-[#D4AF37] scale-110'
                          : 'bg-transparent border-[#FAF8F5]/75 group-hover:border-[#D4AF37]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — "Explore our Collection" Responsive Grid */}
      <section
        aria-labelledby="explore-collection-heading"
        className="bg-[#FAF8F5] dark:bg-[#141210] py-20 sm:py-24 lg:py-32"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
          <RevealSection className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <p className="font-eyebrow text-[11px] sm:text-xs text-[#C59B27] mb-3">FEATURED</p>
            <h2
              id="explore-collection-heading"
              className="font-display font-normal text-[34px] sm:text-[44px] lg:text-[54px] leading-[1.1] text-[#1A1816] dark:text-[#FAF8F5]"
            >
              Explore our Collection
            </h2>
          </RevealSection>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {COLLECTION_TILES.map((tile, idx) => (
              <RevealSection
                key={tile.slug}
                delayClass={idx % 3 === 1 ? 'delay-100' : idx % 3 === 2 ? 'delay-200' : ''}
              >
                <button
                  type="button"
                  onClick={() => navigate({ page: 'shop', category: tile.slug })}
                  className="group w-full text-left flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden bg-[#EFEAE2] dark:bg-[#1C1917]">
                    <SmartImage
                      src={tile.image}
                      alt={tile.title}
                      fallbackTitle={tile.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-4 sm:pt-5">
                    <h3 className="font-display font-normal text-[19px] sm:text-[24px] lg:text-[26px] leading-snug text-[#1A1816] dark:text-[#FAF8F5] group-hover:text-[#9E7B1E] dark:group-hover:text-[#D4AF37] transition-colors duration-300">
                      {tile.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#6B645C] dark:text-[#B3AAA0] mt-1">
                      {tile.subtitle}
                    </p>
                  </div>
                </button>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — Exclusive Artisan & Designer Collaborations Feature */}
      <section
        aria-labelledby="collaborations-heading"
        className="bg-[#FFFFFF] dark:bg-[#1C1917] border-t border-[#E8E2D9] dark:border-[#2E2924]"
      >
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
          {/* Left 50%: Framed Editorial Portrait */}
          <RevealSection className="p-5 sm:p-10 lg:p-14 bg-[#FAF8F5] dark:bg-[#141210] flex items-center justify-center">
            <div className="w-full aspect-[3/4] lg:aspect-auto lg:h-full lg:min-h-[600px] overflow-hidden bg-[#EFEAE2] dark:bg-[#1C1917]">
              <SmartImage
                src={ASSETS.collabArtisanStudio}
                alt="Master Indian weaver and contemporary textile designer examining an antique gold brocade silk swatch inside a sunlit atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </RevealSection>

          {/* Right 50%: Ivory Storytelling Block */}
          <RevealSection
            delayClass="delay-150"
            className="bg-[#FAF8F5] dark:bg-[#141210] lg:bg-[#FFFFFF] lg:dark:bg-[#1C1917] px-6 sm:px-12 lg:px-20 py-14 sm:py-20 lg:py-28 flex flex-col justify-center"
          >
            <div className="max-w-lg">
              <p className="font-eyebrow text-[11px] sm:text-xs text-[#C59B27] mb-4">
                EXCLUSIVE
              </p>
              <h2
                id="collaborations-heading"
                className="font-display font-normal text-[34px] sm:text-[44px] lg:text-[52px] leading-[1.1] text-[#1A1816] dark:text-[#FAF8F5]"
              >
                Artisan &amp; Designer Collaborations
              </h2>
              <p className="mt-6 text-[15px] sm:text-base text-[#6B645C] dark:text-[#B3AAA0] leading-[1.75]">
                Step into a world of master weavers and designer collaborations, thoughtfully
                curated for those who seek beauty in every thread.
              </p>
              <div className="mt-9 sm:mt-10">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'collaborations' })}
                  className="px-8 py-4 border border-[#1A1816] dark:border-[#FAF8F5] font-eyebrow text-[11px] sm:text-xs text-[#1A1816] dark:text-[#FAF8F5] hover:bg-[#1A1816] hover:text-[#FAF8F5] dark:hover:bg-[#FAF8F5] dark:hover:text-[#1A1816] transition-colors duration-300 cursor-pointer"
                >
                  EXPLORE COLLECTIONS
                </button>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>
    </div>
  );
};
