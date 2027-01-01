interface BrandLogoProps {
  compact?: boolean;
  size?: 'sm' | 'md' | 'lg';
  stacked?: boolean;
  className?: string;
}

export function BrandLogo({
  compact = false,
  size = 'md',
  stacked = false,
  className = '',
}: BrandLogoProps) {
  const circleSize =
    size === 'lg'
      ? 'h-20 w-20 sm:h-24 sm:w-24'
      : size === 'sm'
        ? 'h-8 w-8'
        : 'h-10 w-10';

  return (
    <div
      className={`inline-flex select-none ${
        stacked ? 'flex-col items-center gap-4 text-center' : 'items-center gap-3'
      } ${className}`}
    >
      <div
        className={`flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/80 bg-[#000000] transition-colors duration-300 ${circleSize}`}
        aria-hidden="true"
      >
        <img
          src="./images/mt-logo.png"
          alt=""
          decoding="async"
          className="h-full w-full scale-[1.38] object-contain object-center"
        />
      </div>

      {!compact && (
        <div className={`flex flex-col leading-none ${stacked ? 'items-center' : ''}`}>
          <span
            className={`font-semibold uppercase text-white ${
              size === 'lg'
                ? 'text-2xl tracking-[0.38em] sm:text-3xl lg:text-4xl'
                : 'text-[14px] tracking-[0.26em]'
            }`}
          >
            MT POD KOREA
          </span>
          <span
            className={`font-medium uppercase text-[#BDBDBD] ${
              size === 'lg'
                ? 'mt-2.5 text-[10px] tracking-[0.36em] sm:text-[11px]'
                : 'mt-1 text-[9px] tracking-[0.24em]'
            }`}
          >
            OFFICIAL WEBSITE
          </span>
        </div>
      )}
    </div>
  );
}
