import { useRef, type TouchEvent } from 'react';

interface UseSwipeGestureOptions {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  thresholdPx?: number;
}

/**
 * Hook vuốt ngang dùng chung cho carousel và gallery ảnh trên smartphone.
 * Chỉ kích hoạt khi người dùng vuốt ngang rõ rệt để không cản trở thao tác cuộn dọc trang.
 */
export function useSwipeGesture({
  onSwipeLeft,
  onSwipeRight,
  thresholdPx = 40,
}: UseSwipeGestureOptions) {
  const startXRef = useRef<number | null>(null);
  const startYRef = useRef<number | null>(null);

  const onTouchStart = (e: TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    startXRef.current = touch.clientX;
    startYRef.current = touch.clientY;
  };

  const onTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (startXRef.current === null || startYRef.current === null) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.clientX - startXRef.current;
    const deltaY = touch.clientY - startYRef.current;
    startXRef.current = null;
    startYRef.current = null;

    if (Math.abs(deltaX) >= thresholdPx && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        onSwipeLeft?.();
      } else {
        onSwipeRight?.();
      }
    }
  };

  return { onTouchStart, onTouchEnd };
}
