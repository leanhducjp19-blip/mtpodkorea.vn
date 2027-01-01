let activeRafId: number | null = null;
let detachCancelListeners: (() => void) | null = null;

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/** Hủy ngay animation cuộn đang chạy (tránh xung đột khi bấm liên tiếp hoặc người dùng tự cuộn). */
export function cancelActiveScroll(): void {
  if (activeRafId !== null) {
    window.cancelAnimationFrame(activeRafId);
    activeRafId = null;
  }
  if (detachCancelListeners) {
    detachCancelListeners();
    detachCancelListeners = null;
  }
}

/** Cuộn về đầu trang ngay lập tức (dùng khi chuyển route sau khi exit animation hoàn tất). */
export function scrollToTopInstant(): void {
  if (typeof window === 'undefined') return;
  cancelActiveScroll();
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}

/**
 * Cuộn mượt về đầu trang (~400ms, easeOutCubic) tương thích mọi trình duyệt:
 * - Bỏ qua CSS `scroll-smooth` bằng `behavior: 'instant'` trên từng frame để không giật/xung đột.
 * - Tự hủy nếu người dùng chạm/cuộn tay hoặc bấm liên tiếp nhiều lần.
 * - Tôn trọng `prefers-reduced-motion` của hệ điều hành.
 */
export function scrollToTopSmooth(durationMs = 400): void {
  if (typeof window === 'undefined') return;
  cancelActiveScroll();

  const startY = window.scrollY || window.pageYOffset || 0;
  if (startY <= 1) {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    return;
  }

  if (prefersReducedMotion()) {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    return;
  }

  const onUserInteract = () => cancelActiveScroll();
  window.addEventListener('wheel', onUserInteract, { passive: true, once: true });
  window.addEventListener('touchstart', onUserInteract, { passive: true, once: true });
  window.addEventListener('pointerdown', onUserInteract, { passive: true, once: true });
  detachCancelListeners = () => {
    window.removeEventListener('wheel', onUserInteract);
    window.removeEventListener('touchstart', onUserInteract);
    window.removeEventListener('pointerdown', onUserInteract);
  };

  const startTime = performance.now();
  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / durationMs, 1);
    const nextY = Math.round(startY * (1 - easeOutCubic(progress)));

    window.scrollTo({ top: nextY, behavior: 'instant' as ScrollBehavior });

    if (progress < 1) {
      activeRafId = window.requestAnimationFrame(step);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      cancelActiveScroll();
    }
  };

  activeRafId = window.requestAnimationFrame(step);
}
