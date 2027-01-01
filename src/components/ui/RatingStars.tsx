import { Star } from 'lucide-react';

interface RatingStarsProps {
  /** Giá trị đánh giá từ 1 đến 5. Nếu undefined thì hiển thị trạng thái chưa cập nhật. */
  value?: number;
  max?: number;
  size?: 'xs' | 'sm' | 'md';
  tone?: 'light' | 'dark';
  showValue?: boolean;
  label?: string;
}

/**
 * Thang đánh giá trực quan 1–5 ngôi sao theo phong cách Black & White Luxury.
 * Không tự sinh số liệu nếu thiếu dữ liệu gốc.
 */
export function RatingStars({
  value,
  max = 5,
  size = 'sm',
  tone = 'light',
  showValue = true,
  label,
}: RatingStarsProps) {
  const hasValue = typeof value === 'number' && Number.isFinite(value) && value >= 1;
  const clamped = hasValue ? Math.max(1, Math.min(max, Math.round(value))) : 0;

  if (!hasValue) {
    return (
      <span
        className={`text-[11px] font-normal ${
          tone === 'light' ? 'text-[#8A8A90]' : 'text-[#8E8E8E]'
        }`}
      >
        Chưa cập nhật
      </span>
    );
  }

  const iconClass =
    size === 'xs'
      ? 'h-[12px] w-[12px]'
      : size === 'sm'
        ? 'h-3 w-3'
        : 'h-3.5 w-3.5';

  const activeColor =
    tone === 'light'
      ? 'fill-[#111111] text-[#111111]'
      : 'fill-white text-white';
  const inactiveColor =
    tone === 'light'
      ? 'fill-transparent text-[#2B2B2E]'
      : 'fill-transparent text-[#3A3A3F]';

  return (
    <span
      className="inline-flex items-center gap-1.5"
      aria-label={label ? `${label}: ${clamped} trên ${max}` : `${clamped} trên ${max}`}
    >
      <span className="inline-flex items-center gap-[2px]">
        {Array.from({ length: max }, (_, idx) => {
          const filled = idx < clamped;
          return (
            <Star
              key={idx}
              strokeWidth={1.6}
              className={`${iconClass} ${filled ? activeColor : inactiveColor}`}
            />
          );
        })}
      </span>
      {showValue && (
        <span
          className={`tabular-nums text-[10px] font-semibold ${
            tone === 'light' ? 'text-[#55555A]' : 'text-[#BDBDBD]'
          }`}
        >
          {clamped}/{max}
        </span>
      )}
    </span>
  );
}
