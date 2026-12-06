import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_LOOKS, HeroLook } from '../data/brandData';

interface HeroShowcaseProps {
  onShopLook: (productId: string, shadeIndex: number) => void;
}

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({ onShopLook }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [pointer, setPointer] = useState({ x: 0, y: 0, px: 50, py: 50 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPrefersReducedMotion(reduced);

    if (isPaused || reduced) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_LOOKS.length);
    }, 6200);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentLook: HeroLook = HERO_LOOKS[activeIndex];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    setPointer({
      x: normY * -4.2,
      y: normX * 5.2,
      px: ((e.clientX - rect.left) / rect.width) * 100,
      py: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    setPointer({ x: 0, y: 0, px: 50, py: 50 });
  };

  return (
    <section
      id="hero"
      aria-label="Signature 3D Makeup Looks"
      className="relative w-full h-[calc(100vh-4rem)] min-h-[580px] max-h-[840px] overflow-hidden bg-gradient-to-br from-[#FF659A] via-[#FFB3CE] to-[#FFFFFF]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Saturated Pink-to-White Dynamic 3D Specular Light Field */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: `radial-gradient(circle at ${pointer.px}% ${pointer.py}%, rgba(255,255,255,0.68) 0%, rgba(255,150,190,0.42) 45%, rgba(255,95,150,0.75) 100%)`,
          transition: 'background 250ms ease-out',
        }}
      />

      {/* Five 3D CGI sculptural female faces — one face at a time */}
      {HERO_LOOKS.map((look, index) => {
        const isActive = index === activeIndex;
        const hasFailed = failedImages[look.id];

        return (
          <div
            key={look.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
            style={{
              transform: isActive
                ? `perspective(1200px) rotateX(${pointer.x}deg) rotateY(${pointer.y}deg) scale(1.04)`
                : 'perspective(1200px) scale(1.04)',
              transition:
                'opacity 850ms cubic-bezier(0.16, 1, 0.3, 1), transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {!hasFailed ? (
              <img
                src={look.image}
                alt={look.alt}
                referrerPolicy="no-referrer"
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={index === 0 ? 'high' : 'low'}
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [look.id]: true }))
                }
                className="w-full h-full object-cover object-[72%_22%] lg:object-[68%_20%]"
                style={{
                  filter: 'contrast(1.04) saturate(1.08)',
                }}
              />
            ) : (
              <div
                className={`w-full h-full bg-gradient-to-br ${look.ambientGlow}`}
              />
            )}

            {/* Dynamic 3D specular sheen overlay tracking pointer */}
            {!prefersReducedMotion && isActive && (
              <div
                className="absolute inset-0 pointer-events-none mix-blend-soft-light"
                style={{
                  background: `radial-gradient(circle 420px at ${pointer.px}% ${pointer.py}%, rgba(255,255,255,0.55) 0%, rgba(255,140,185,0.18) 50%, transparent 80%)`,
                }}
              />
            )}

            {/* Subtle vibrant pink saturation boost edge on far left — zero pale washout */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(90deg, rgba(255,94,152,0.34) 0%, rgba(255,130,176,0.12) 28%, rgba(255,255,255,0) 54%)',
              }}
            />
          </div>
        );
      })}

      {/* MacBook-optimized Editorial Typography Overlay — Zero Eyebrow Pills */}
      <div className="relative z-20 h-full max-w-[1440px] mx-auto px-6 md:px-12 pb-10 md:pb-12 flex flex-col justify-between pt-8 md:pt-12">
        <div className="hidden md:block" />

        {/* Left Typographic Anchor */}
        <div
          className="max-w-md lg:max-w-lg text-[#160B10] my-auto md:my-0"
          style={{
            transform: prefersReducedMotion
              ? 'none'
              : `translate3d(${pointer.y * -3.5}px, ${pointer.x * 3.5}px, 0)`,
            transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <h1
            key={currentLook.id}
            className="font-display text-[clamp(3.3rem,5.4vw,5.15rem)] leading-[0.92] font-light tracking-[-0.02em] text-[#160B10] text-balance"
          >
            {currentLook.headline}{' '}
            <span className="italic font-normal block sm:inline">
              {currentLook.italicWord}
            </span>
          </h1>

          <div className="mt-8 flex items-center gap-7">
            <a
              href="#collection"
              className="px-7 py-3 bg-[#160B10] text-[#FFF8FA] text-[12px] tracking-[0.09em] font-medium hover:bg-[#2F1821] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#160B10]"
            >
              Explore Collection
            </a>
            <button
              type="button"
              onClick={() =>
                onShopLook(
                  currentLook.featuredProductId,
                  currentLook.featuredShadeIndex
                )
              }
              className="text-[13px] tracking-[0.04em] text-[#160B10] hover:text-[#3A1C28] underline underline-offset-8 decoration-[#160B10]/45 hover:decoration-[#160B10] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer py-2"
            >
              Shop This Look
            </button>
          </div>
        </div>

        {/* Bottom 5-Face Selector Strip */}
        <div className="flex items-center justify-between gap-6 pt-4">
          <div
            role="tablist"
            aria-label="Select 3D editorial portrait"
            className="flex items-center gap-3"
          >
            {HERO_LOOKS.map((look, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={look.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Portrait ${index + 1}: ${look.lookName}`}
                  onClick={() => setActiveIndex(index)}
                  className={`group relative py-2 px-1.5 text-[12px] tracking-[0.12em] tabular-nums transition-colors duration-150 cursor-pointer min-w-[36px] min-h-[40px] flex flex-col items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#160B10] ${
                    isSelected
                      ? 'text-[#160B10] font-medium'
                      : 'text-[#3D1D29]/70 hover:text-[#160B10]'
                  }`}
                >
                  <span>0{index + 1}</span>
                  <span
                    className={`mt-1.5 block h-[1.5px] transition-all duration-300 ${
                      isSelected
                        ? 'w-full bg-[#160B10]'
                        : 'w-2 bg-[#160B10]/30 group-hover:w-4'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() =>
                setActiveIndex(
                  (prev) => (prev - 1 + HERO_LOOKS.length) % HERO_LOOKS.length
                )
              }
              aria-label="Previous face"
              className="w-9 h-9 flex items-center justify-center text-[#160B10]/75 hover:text-[#160B10] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#160B10]"
            >
              <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
              className="w-9 h-9 flex items-center justify-center text-[#160B10]/75 hover:text-[#160B10] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#160B10]"
            >
              {isPaused ? (
                <Play className="w-3.5 h-3.5 stroke-[1.5]" />
              ) : (
                <Pause className="w-3.5 h-3.5 stroke-[1.5]" />
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev + 1) % HERO_LOOKS.length)
              }
              aria-label="Next face"
              className="w-9 h-9 flex items-center justify-center text-[#160B10]/75 hover:text-[#160B10] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#160B10]"
            >
              <ChevronRight className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
