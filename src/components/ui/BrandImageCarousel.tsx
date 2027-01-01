import { useEffect, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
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

const SWIPE_THRESHOLD_PX = 40;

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
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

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

  if (total === 0) return null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.clientX - touchStartXRef.current;
    const deltaY = touch.clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    // Only switch slides on intentional horizontal swipe so vertical scrolling stays smooth
    if (Math.abs(deltaX) >= SWIPE_THRESHOLD_PX && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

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

        {/* Left Arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Ảnh trước"
            className="absolute left-2 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#000000]/65 text-white backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-[#000000]/90 active:scale-95 sm:left-2.5 sm:h-9 sm:w-9"
          >
            <ChevronLeft className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </button>
        )}

        {/* Right Arrow */}
        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Ảnh tiếp theo"
            className="absolute right-2 top-1/2 z-10 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#000000]/65 text-white backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-[#000000]/90 active:scale-95 sm:right-2.5 sm:h-9 sm:w-9"
          >
            <ChevronRight className="h-4 w-4 sm:h-[18px] sm:w-[18px]" />
          </button>
        )}
      </div>

      {/* 3 Indicator Dots placed cleanly above the footer caption (never covers image content) */}
      {total > 1 && (
        <div
          className="flex items-center justify-center gap-2.5 border-t border-[#1E1E1E] bg-[#0A0A0A] py-2.5"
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
                className={`h-2 rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-5 bg-white'
                    : 'w-2 bg-white/30 hover:bg-white/65'
                }`}
              />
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
