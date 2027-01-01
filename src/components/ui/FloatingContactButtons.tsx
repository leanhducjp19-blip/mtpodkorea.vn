const FACEBOOK_URL = 'https://www.facebook.com/share/19QEdkxf1u/?mibextid=wwXIfr';
const ZALO_URL = 'https://zalo.me/0765427777';

/** Biểu tượng chữ "f" chính thức của Facebook (màu trắng trên nền tròn đen) */
function FacebookGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-[22px] w-[22px] sm:h-6 sm:w-6"
    >
      <path d="M13.6 21v-8.1h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.7V21h3.4Z" />
    </svg>
  );
}

/** Biểu tượng Zalo chính thức dạng bong bóng chat kèm chữ "Zalo" (đồng bộ tông đen trắng) */
function ZaloGlyph() {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="h-[30px] w-[30px] sm:h-[32px] sm:w-[32px]"
    >
      <path
        fill="#FFFFFF"
        d="M24 6C13.5 6 5 13.4 5 22.6c0 5.1 2.7 9.7 7 12.7-.2 2.2-1.1 4.6-2.5 6.4 3.4-.3 6.9-1.5 9.6-3.2 1.6.4 3.2.6 4.9.6 10.5 0 19-7.4 19-16.5S34.5 6 24 6Z"
      />
      <text
        x="24.2"
        y="26.4"
        textAnchor="middle"
        fill="#000000"
        style={{
          fontFamily: "'Manrope', 'Inter', Arial, sans-serif",
          fontSize: '11.4px',
          fontWeight: 800,
          letterSpacing: '-0.02em',
        }}
      >
        Zalo
      </text>
    </svg>
  );
}

/**
 * Floating Contact Buttons cố định ở cạnh trái, căn giữa theo chiều dọc màn hình.
 * Được render duy nhất 1 lần tại Layout.tsx để xuất hiện đồng bộ trên mọi trang.
 */
export function FloatingContactButtons() {
  const buttonClass =
    'group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#000000]/90 text-white shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-all duration-200 ease-out hover:scale-110 hover:border-white/75 hover:shadow-[0_12px_28px_rgba(255,255,255,0.16)] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 lg:h-12 lg:w-12';

  return (
    <aside
      aria-label="Liên hệ nhanh"
      className="fixed left-[max(0.5rem,env(safe-area-inset-left))] top-1/2 z-30 flex -translate-y-1/2 flex-col gap-3 sm:left-[max(1rem,env(safe-area-inset-left))] lg:left-[max(1.25rem,env(safe-area-inset-left))]"
    >
      <a
        href={FACEBOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Liên hệ qua Facebook"
        title="Facebook"
        className={buttonClass}
      >
        <FacebookGlyph />
      </a>

      <a
        href={ZALO_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Liên hệ qua Zalo 076542.7777"
        title="Zalo"
        className={buttonClass}
      >
        <ZaloGlyph />
      </a>
    </aside>
  );
}
