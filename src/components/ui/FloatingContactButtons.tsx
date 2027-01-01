import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';

const FACEBOOK_URL = 'https://www.facebook.com/share/19QEdkxf1u/?mibextid=wwXIfr';
const ZALO_URL = 'https://zalo.me/0765427777';

/** Biểu tượng chữ "f" chính thức của Facebook (màu trắng trên nền tròn đen) */
function FacebookGlyph({ className = 'h-[22px] w-[22px] sm:h-6 sm:w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M13.6 21v-8.1h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.5v3.2h2.7V21h3.4Z" />
    </svg>
  );
}

/** Biểu tượng Zalo chính thức dạng bong bóng chat kèm chữ "Zalo" (đồng bộ tông đen trắng) */
function ZaloGlyph({ className = 'h-[30px] w-[30px] sm:h-[32px] sm:w-[32px]' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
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

interface FloatingContactButtonsProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Hệ thống nút liên hệ nhanh Facebook & Zalo đồng bộ MT POD KOREA:
 * - Mobile (<768px): thu gọn thành 1 nút tròn 50px ở góc dưới bên phải để không che ảnh sản phẩm.
 *   Nhấn để mở bảng lựa chọn Facebook / Zalo; tự đóng khi bấm ngoài, bấm ESC hoặc đổi trang.
 * - Tablet & Desktop (≥768px): giữ nguyên 2 nút Facebook & Zalo cố định ở cạnh trái màn hình.
 */
export function FloatingContactButtons({ open, onOpenChange }: FloatingContactButtonsProps) {
  const mobileWrapRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  // Tự đóng bảng liên hệ khi chuyển trang
  useEffect(() => {
    onOpenChange(false);
  }, [location.pathname, location.search, onOpenChange]);

  // Đóng bảng khi chạm ra ngoài hoặc nhấn phím ESC
  useEffect(() => {
    if (!open) return undefined;

    const onPointerDown = (event: PointerEvent) => {
      if (mobileWrapRef.current && !mobileWrapRef.current.contains(event.target as Node)) {
        onOpenChange(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onOpenChange(false);
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onOpenChange]);

  const desktopButtonClass =
    'group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#000000]/90 text-white shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-all duration-200 ease-out hover:scale-110 hover:border-white/75 hover:shadow-[0_12px_28px_rgba(255,255,255,0.16)] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 lg:h-12 lg:w-12';

  return (
    <>
      {/* Tablet & Desktop: giữ nguyên 2 nút Facebook & Zalo ở cạnh trái */}
      <aside
        aria-label="Liên hệ nhanh"
        className="fixed left-[max(1rem,env(safe-area-inset-left))] top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 md:flex lg:left-[max(1.25rem,env(safe-area-inset-left))]"
      >
        <a
          href={FACEBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Liên hệ qua Facebook"
          title="Facebook"
          className={desktopButtonClass}
        >
          <FacebookGlyph />
        </a>

        <a
          href={ZALO_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Liên hệ qua Zalo 076542.7777"
          title="Zalo"
          className={desktopButtonClass}
        >
          <ZaloGlyph />
        </a>
      </aside>

      {/* Mobile: 1 nút liên hệ thu gọn duy nhất ở góc dưới bên phải */}
      <div
        ref={mobileWrapRef}
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-30 flex flex-col items-end md:hidden"
      >
        <AnimatePresence>
          {open && (
            <motion.div
              key="mobile-contact-panel"
              role="menu"
              aria-label="Chọn kênh liên hệ"
              initial={{ opacity: 0, y: 10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 w-[236px] max-w-[calc(100vw-2rem)] origin-bottom-right overflow-hidden rounded-[12px] border border-white/20 bg-[#0A0A0C]/95 shadow-[0_18px_48px_rgba(0,0,0,0.85)] backdrop-blur-md"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#BDBDBD]">
                  Liên hệ nhanh
                </span>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Đóng bảng liên hệ"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#A0A0A8] transition-colors hover:bg-white/10 hover:text-white active:scale-95"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="divide-y divide-white/[0.08]">
                <a
                  role="menuitem"
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onOpenChange(false)}
                  className="flex min-h-[56px] items-center gap-3 px-4 py-3 text-white transition-colors hover:bg-white/[0.06] active:bg-white/10"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#000000]">
                    <FacebookGlyph className="h-[19px] w-[19px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-semibold leading-tight text-white">
                      Facebook
                    </span>
                    <span className="mt-0.5 block truncate text-[11px] text-[#A0A0A8]">
                      Lương Mạnh Tiến
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8E93]" aria-hidden="true" />
                </a>

                <a
                  role="menuitem"
                  href={ZALO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => onOpenChange(false)}
                  className="flex min-h-[56px] items-center gap-3 px-4 py-3 text-white transition-colors hover:bg-white/[0.06] active:bg-white/10"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#000000]">
                    <ZaloGlyph className="h-[26px] w-[26px]" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13.5px] font-semibold leading-tight text-white">
                      Zalo
                    </span>
                    <span className="tabular-nums mt-0.5 block truncate text-[11px] text-[#A0A0A8]">
                      076542.7777
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#8E8E93]" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => onOpenChange(!open)}
          aria-expanded={open}
          aria-label={open ? 'Đóng liên hệ nhanh' : 'Mở liên hệ nhanh Facebook & Zalo'}
          className={`inline-flex h-[50px] w-[50px] items-center justify-center rounded-full border shadow-[0_10px_28px_rgba(0,0,0,0.75)] backdrop-blur-md transition-all duration-200 ease-out active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 ${
            open
              ? 'border-white bg-white text-[#000000]'
              : 'border-white/30 bg-[#000000]/95 text-white hover:border-white/75'
          }`}
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  );
}
