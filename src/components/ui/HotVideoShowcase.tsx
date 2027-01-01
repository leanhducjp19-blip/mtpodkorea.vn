import { useRef, useState } from 'react';
import { ExternalLink, Play, RotateCcw } from 'lucide-react';
import { Reveal } from './Reveal';
import { BrandLogo } from './BrandLogo';

interface HotVideoShowcaseProps {
  videoSrc?: string;
  posterSrc?: string;
  durationLabel?: string;
}

/**
 * Section video dọc 9:16 nổi bật ("HOT") theo phong cách Premium Minimalist:
 * - Lazy-load tuyệt đối: chỉ tải file video (7.5 MB MP4 H.264) sau khi người dùng nhấn Play.
 * - Giữ nguyên tỷ lệ gốc 1080×1920 (9:16) bằng object-contain, không cắt/kéo giãn.
 * - Bố cục Desktop 3 khu vực (Trái: tiêu đề & giới thiệu / Giữa: video dọc / Phải: trải nghiệm),
 *   Tablet thu hẹp ưu tiên video, Mobile 1 cột (Tiêu đề → Video → Mô tả).
 */
export function HotVideoShowcase({
  videoSrc = './videos/hot-pod.mp4',
  posterSrc,
  durationLabel = '00:22',
}: HotVideoShowcaseProps) {
  const [hasStarted, setHasStarted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlayClick = () => {
    setHasError(false);
    setHasEnded(false);
    setHasStarted(true);
  };

  const handleReplay = () => {
    setHasEnded(false);
    const el = videoRef.current;
    if (el) {
      el.currentTime = 0;
      void el.play().catch(() => {
        // User can press native play button if browser blocks replay
      });
    }
  };

  return (
    <section
      id="khu-vuc-hot"
      aria-labelledby="hot-video-heading"
      className="scroll-mt-24 overflow-x-clip border-t border-[#222222] bg-[#0B0B0D] py-14 sm:py-20 lg:py-28"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_minmax(250px,300px)_1fr] md:gap-6 lg:grid-cols-[1fr_340px_1fr] lg:gap-14">
          {/* LEFT: Heading & Brand Intro */}
          <Reveal className="order-1 min-w-0 text-center md:text-left">
            <div className="mb-4 inline-flex items-center gap-3 text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#8E8E93]">
              <span>FEATURED VIDEO</span>
              <span className="h-px w-6 bg-[#3A3A3E]" />
              <span className="text-white">2027</span>
            </div>

            <h2
              id="hot-video-heading"
              className="text-5xl font-light tracking-[0.12em] text-white sm:text-6xl lg:text-[72px] lg:leading-[1.02]"
            >
              HOT
            </h2>

            <div className="mx-auto mt-6 h-px w-12 bg-white/30 md:mx-0" />
          </Reveal>

          {/* CENTER: Vertical 9:16 Video Frame (Click-to-Load, zero crop) */}
          <Reveal delay={0.08} className="order-2 flex min-w-0 justify-center">
            <div className="relative mx-auto aspect-[9/16] w-full max-w-[320px] overflow-hidden border border-[#292929] bg-[#000000] shadow-[0_24px_80px_rgba(0,0,0,0.65)] md:max-w-full lg:w-[340px]">
              {!hasStarted ? (
                <button
                  type="button"
                  onClick={handlePlayClick}
                  aria-label="Phát video nổi bật MT POD KOREA"
                  className="group relative flex h-full w-full flex-col items-center justify-center bg-[#050507] p-6 text-white transition-colors duration-300 hover:bg-[#09090C] focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
                >
                  {posterSrc ? (
                    <img
                      src={posterSrc}
                      alt="Xem trước video nổi bật MT POD KOREA"
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-contain object-center"
                    />
                  ) : (
                    <>
                      {/* Subtle minimalist frame geometry when no decoded poster frame is supplied */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background:
                            'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0) 62%)',
                        }}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-4 top-4 h-5 w-5 border-l border-t border-white/25"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-4 top-4 h-5 w-5 border-r border-t border-white/25"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-4 left-4 h-5 w-5 border-b border-l border-white/25"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-4 right-4 h-5 w-5 border-b border-r border-white/25"
                      />

                      <div className="mb-10 opacity-85">
                        <BrandLogo size="sm" />
                      </div>
                    </>
                  )}

                  {/* Refined circular Play trigger */}
                  <span className="relative z-10 inline-flex h-[68px] w-[68px] items-center justify-center rounded-full border border-white/70 bg-black/70 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-105 group-hover:border-white group-hover:bg-white group-hover:text-black">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>

                  <span className="relative z-10 mt-5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#D4D4D8] transition-colors group-hover:text-white">
                    Nhấn để phát
                  </span>

                  <span className="tabular-nums relative z-10 mt-2 text-[10.5px] tracking-[0.2em] text-[#8E8E93]">
                    {durationLabel} · 9:16
                  </span>
                </button>
              ) : hasError ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#050507] px-6 text-center">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#8E8E93]">
                    Thông báo phát video
                  </p>
                  <p className="text-[13.5px] leading-relaxed text-[#D4D4D8]">
                    Trình duyệt hiện tại chưa phát được video trực tiếp. Bạn có thể nhấn nút bên
                    dưới để mở video trong tab mới.
                  </p>
                  <a
                    href={videoSrc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition-colors hover:bg-[#D4D4D8]"
                  >
                    <span>Mở video</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : (
                <>
                  <video
                    ref={videoRef}
                    controls
                    playsInline
                    autoPlay
                    preload="auto"
                    onEnded={() => setHasEnded(true)}
                    onError={() => setHasError(true)}
                    aria-label="Video sản phẩm nổi bật MT POD KOREA"
                    className="block h-full w-full bg-[#000000] object-contain object-center"
                  >
                    <source src={videoSrc} type="video/mp4" />
                    Trình duyệt của bạn không hỗ trợ phát video HTML5.
                  </video>

                  {hasEnded && (
                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/65 backdrop-blur-[2px]">
                      <button
                        type="button"
                        onClick={handleReplay}
                        className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white bg-black/80 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-white hover:text-black active:scale-95"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>Phát lại</span>
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </Reveal>

          {/* Empty right spacer keeps the vertical video perfectly centered on tablet/desktop */}
          <div aria-hidden="true" className="order-3 hidden md:block" />
        </div>
      </div>
    </section>
  );
}
