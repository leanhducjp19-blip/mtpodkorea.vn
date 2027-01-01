import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useSwipeGesture } from '../../hooks/useSwipeGesture';

interface DetailLightboxProps {
  open: boolean;
  images: string[];
  activeIndex: number;
  title: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

/**
 * Lightbox xem ảnh lớn dùng chung cho cả 3 trang chi tiết (POD / JUICE / OCC & PHỤ KIỆN).
 * Phong cách Luxury Minimalism đơn sắc, bảo toàn tỷ lệ gốc (object-contain).
 */
export function DetailLightbox({
  open,
  images,
  activeIndex,
  title,
  onClose,
  onChangeIndex,
}: DetailLightboxProps) {
  const hasMultiple = images.length > 1;
  const safeIndex = activeIndex >= 0 && activeIndex < images.length ? activeIndex : 0;
  const currentSrc = images[safeIndex] ?? '';

  const stageSwipe = useSwipeGesture({
    onSwipeLeft: () => {
      if (hasMultiple) onChangeIndex((safeIndex + 1) % images.length);
    },
    onSwipeRight: () => {
      if (hasMultiple) onChangeIndex((safeIndex - 1 + images.length) % images.length);
    },
  });

  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((safeIndex - 1 + images.length) % images.length);
      }
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((safeIndex + 1) % images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, hasMultiple, safeIndex, images.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {open && currentSrc && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[95] flex h-[100dvh] items-center justify-center bg-black/95 pb-[max(0.75rem,env(safe-area-inset-bottom))] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden border border-[#26262A] bg-[#08080A]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[#1E1E22] px-3.5 py-2.5 sm:gap-4 sm:px-5 sm:py-3">
              <div className="flex min-w-0 items-center gap-3 text-[11px] uppercase tracking-[0.18em]">
                <span className="truncate font-medium text-white">{title}</span>
                {hasMultiple && (
                  <span className="tabular-nums shrink-0 text-[#8E8E93]">
                    {safeIndex + 1} / {images.length}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng xem ảnh lớn"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2E2E33] text-[#BDBDBD] transition-colors hover:border-white hover:text-white active:scale-95 sm:h-9 sm:w-9"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Stage (supports horizontal swipe on mobile) */}
            <div
              {...(hasMultiple ? stageSwipe : {})}
              className="relative flex min-h-0 min-w-0 flex-1 touch-pan-y select-none items-center justify-center overflow-hidden bg-[#030304] p-2 sm:p-4"
            >
              <img
                src={currentSrc}
                alt={`${title} — ảnh ${safeIndex + 1}`}
                decoding="async"
                draggable={false}
                className="block max-h-[68dvh] w-auto max-w-full object-contain object-center sm:max-h-[72dvh]"
              />

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((safeIndex - 1 + images.length) % images.length)}
                    aria-label="Ảnh trước"
                    className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors hover:border-white hover:bg-black/95 active:scale-95 sm:left-3 sm:h-10 sm:w-10"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((safeIndex + 1) % images.length)}
                    aria-label="Ảnh tiếp theo"
                    className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors hover:border-white hover:bg-black/95 active:scale-95 sm:right-3 sm:h-10 sm:w-10"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnails */}
            {hasMultiple && (
              <div className="flex w-full max-w-full shrink-0 gap-2 overflow-x-auto border-t border-[#1E1E22] bg-[#08080A] px-4 py-3">
                {images.map((src, idx) => {
                  const active = idx === safeIndex;
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => onChangeIndex(idx)}
                      aria-label={`Chọn ảnh ${idx + 1}`}
                      className={`h-14 w-14 shrink-0 overflow-hidden border bg-[#111114] p-0.5 transition-all ${
                        active
                          ? 'border-white opacity-100'
                          : 'border-[#26262A] opacity-55 hover:border-[#8E8E93] hover:opacity-90'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`Ảnh ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="product-image-fit"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
