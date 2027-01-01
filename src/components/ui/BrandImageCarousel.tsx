import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface BrandCarouselSlide {
  src: string;
  alt: string;
  /** Tùy chỉnh vị trí ảnh nếu dùng object-cover; mặc định 'center' */
  objectPosition?: string;
}

interface BrandImageCarouselProps {
  slides: readonly BrandCarouselSlide[];
  captionLeft?: string;
  captionRight?: string;
}

import { useSwipeGesture } from '../../hooks/useSwipeGesture';

/**
 * Bộ chuyển ảnh tối giản phong cách Black & White Luxury cho mục "Giới thiệu thương hiệu":
 * - Giữ nguyên khung aspect-[4/5], viền mảnh #292929 và thanh chú thích MT POD KOREA | EST. 2023.
 * - Dùng object-contain để không cắt mất chữ, không kéo giãn và không làm nhảy bố cục khi chuyển ảnh.
 * - Chuyển ảnh vòng lặp 1 ↔ 2 ↔ 3 bằng nút mũi tên, 3 chấm chỉ báo, phím mũi tên hoặc vuốt trên điện thoại.
 * - Hiệu ứng crossfade mượt ~300 ms, không tự động chuyển ảnh.
 */
export function BrandImageCarousel({
  slides,
  captionLeft = 'MT POD KOREA',
  captionRight = 'EST. 2023',
}: BrandImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [shouldPreload, setShouldPreload] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const total = slides.length;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldPreload(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldPreload(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldPreload) return;
    slides.forEach((slide) => {
      const img = new Image();
      img.src = slide.src;
    });
  }, [shouldPreload, slides]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const { onTouchStart: handleTouchStart, onTouchEnd: handleTouchEnd } = useSwipeGesture({
    onSwipeLeft: goNext,
    onSwipeRight: goPrev,
  });

  if (total === 0) return null;

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Bộ ảnh giới thiệu thương hiệu MT POD KOREA"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="w-full overflow-hidden border border-[#292929] bg-[#0A0A0A] focus:outline-none focus-visible:border-white/60"
    >
      {/* Image Viewport: fixed aspect-[4/5], zero layout shift, object-contain so text is never cropped */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative aspect-[4/5] w-full touch-pan-y select-none overflow-hidden bg-[#000000]"
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              aria-hidden={!isActive}
              loading={isActive && shouldPreload ? 'eager' : 'lazy'}
              decoding="async"
              draggable={false}
              className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ease-out ${
                isActive ? 'z-[1] opacity-100' : 'pointer-events-none z-0 opacity-0'
              }`}
              style={{ objectPosition: slide.objectPosition ?? 'center center' }}
            />
          );
        })}

        {/* Left Arrow (44x44px hit target, compact visual circle) */}
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Ảnh trước"
            className="group absolute left-1 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full focus:outline-none focus-visible:ring-1 focus-visible:ring-white sm:left-2"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#000000]/70 text-white backdrop-blur-sm transition-colors duration-200 group-hover:border-white group-hover:bg-[#000000]/90 group-active:scale-95 sm:h-9 sm:w-9">
              <ChevronLeft className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </span>
          </button>
        )}

        {/* Right Arrow (44x44px hit target, compact visual circle) */}
        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Ảnh tiếp theo"
            className="group absolute right-1 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full focus:outline-none focus-visible:ring-1 focus-visible:ring-white sm:right-2"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#000000]/70 text-white backdrop-blur-sm transition-colors duration-200 group-hover:border-white group-hover:bg-[#000000]/90 group-active:scale-95 sm:h-9 sm:w-9">
              <ChevronRight className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
            </span>
          </button>
        )}
      </div>

      {/* 3 Indicator Dots placed cleanly above the footer caption (generous touch area) */}
      {total > 1 && (
        <div
          className="flex items-center justify-center border-t border-[#1E1E1E] bg-[#0A0A0A] py-0.5 sm:py-1.5"
          aria-label="Chọn ảnh"
        >
          {slides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Chuyển đến ảnh ${idx + 1} trên ${total}`}
                aria-current={isActive ? 'true' : undefined}
                className="inline-flex h-9 items-center justify-center px-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-white/60 sm:h-7"
              >
                <span
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-5 bg-white'
                      : 'w-2 bg-white/30 hover:bg-white/65'
                  }`}
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Existing Footer Caption kept unchanged */}
      <div className="flex items-center justify-between border-t border-[#292929] px-5 py-3.5 text-[10px] uppercase tracking-[0.22em] text-[#A0A0A0]">
        <span>{captionLeft}</span>
        <span className="tabular-nums text-white">{captionRight}</span>
      </div>
    </div>
  );
}
