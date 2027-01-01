import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, ShieldCheck, Truck } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';
import { BrandLogo } from '../components/ui/BrandLogo';
import { BrandImageCarousel, type BrandCarouselSlide } from '../components/ui/BrandImageCarousel';
import { CatalogCard } from '../components/ui/CatalogCard';
import { HotVideoShowcase } from '../components/ui/HotVideoShowcase';
import { useCatalog } from '../context/ContentContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CATEGORY_META, HERO_BANNER_SLIDES } from '../data/catalog';
import type { ArchiveCategory } from '../types/content';

const HOME_CATALOG_SECTIONS: ArchiveCategory[] = ['POD', 'JUICE', 'PHỤ KIỆN'];
const HERO_SLIDE_INTERVAL_MS = 5000;

const BRAND_CAROUSEL_SLIDES: readonly BrandCarouselSlide[] = [
  {
    src: './images/brand-carousel/01-icy-fruity-poster-1.jpg',
    alt: 'ICY FRUITY Salt Nicotine 80MG — Soursop Kiwi, Lychee, Mangosteen Strawberry Yogurt',
    objectPosition: 'center center',
  },
  {
    src: './images/brand-carousel/02-icy-fruity-poster-2.jpg',
    alt: 'ICY FRUITY Salt Nicotine 80MG — Passion Fruity Green Mango, Lychee Jasmine Tea, Honey Dew',
    objectPosition: 'center center',
  },
  {
    src: './images/brand-carousel/03-icy-fruity-poster-3.jpg',
    alt: 'ICY FRUITY Salt Nicotine 80MG — Blueberry, Peach Orange Lemongrass Tea, Ambarella Tamirind',
    objectPosition: 'center center',
  },
];

interface PolicyItem {
  number: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
}

const WARRANTY_POLICY_ITEMS: readonly PolicyItem[] = [
  {
    number: '01',
    title: 'Thời gian & chính sách bảo hành',
    paragraphs: [
      'Hỗ trợ bảo hành 1 đổi 1, đổi mới sản phẩm trong vòng 7 ngày kể từ ngày nhận hàng nếu phát hiện lỗi từ nhà sản xuất.',
    ],
  },
  {
    number: '02',
    title: 'Các trường hợp được bảo hành',
    bullets: [
      'Máy không lên nguồn khi vừa mở hộp.',
      'Máy không nhận sạc hoặc không sạc được pin.',
      'Màn hình bị lỗi hiển thị hoặc không lên màn hình.',
      'Các lỗi kỹ thuật khác được xác định do nhà sản xuất.',
    ],
  },
  {
    number: '03',
    title: 'Chi phí đổi trả',
    paragraphs: [
      'MT POD KOREA chịu 100% phí vận chuyển đổi trả đối với các sản phẩm bị lỗi thuộc phạm vi bảo hành.',
    ],
  },
  {
    number: '04',
    title: 'Hỗ trợ & chăm sóc khách hàng',
    paragraphs: [
      'Hỗ trợ tư vấn 24/7, luôn đảm bảo quyền lợi của khách hàng cả trước và sau khi mua hàng.',
      'Nếu sản phẩm gặp bất kỳ vấn đề gì, anh em cứ thoải mái liên hệ với bên mình nhé!',
    ],
  },
] as const;

const SHIPPING_POLICY_ITEMS: readonly PolicyItem[] = [
  {
    number: '01',
    title: 'Hình thức giao hàng',
    paragraphs: [
      'Anh em ở gần, bên mình ship trực tiếp. Với anh em ở xa, bên mình gửi 택배 trên toàn Hàn Quốc 🇰🇷. Bên mình cũng hỗ trợ một phần phí 택배 tùy theo đơn hàng.',
    ],
  },
  {
    number: '02',
    title: 'Thời gian giao hàng',
    paragraphs: [
      'Đơn hàng chốt trước 4 giờ chiều sẽ được gửi ngay trong ngày. Anh em nhận hàng vào ngày hôm sau, chậm nhất là 2 ngày.',
    ],
  },
  {
    number: '03',
    title: 'Kiểm tra & đóng gói',
    paragraphs: [
      'Trước khi gửi, bên mình đều kiểm tra kỹ sản phẩm, chụp hình hàng gửi cho anh em xem và đóng gói cẩn thận để anh em yên tâm.',
    ],
  },
  {
    number: '04',
    title: 'Theo dõi đơn hàng',
    paragraphs: [
      'Sau khi gửi hàng, bên mình sẽ gửi mã vận đơn để anh em tiện theo dõi và chủ động thời gian nhận hàng.',
    ],
  },
  {
    number: '05',
    title: 'Hỗ trợ & trách nhiệm',
    paragraphs: [
      'Nếu có vấn đề gì trong quá trình vận chuyển như thất lạc, hư hỏng hay giao nhầm hàng, anh em cứ nhắn trực tiếp cho bên mình nhé.',
      'Bên mình sẽ hỗ trợ và xử lý nhanh chóng, không để anh em phải tự giải quyết.',
    ],
  },
] as const;

const BRAND_IDENTITY_ITEMS = [
  { label: 'FOUNDER & OWNER', value: 'Lương Mạnh Tiến' },
  { label: 'BASED IN', value: 'Gwangju, South Korea 🇰🇷' },
  { label: 'ESTABLISHED', value: '2023' },
  { label: 'WEBSITE', value: 'MTPODKOREA.COM' },
] as const;

export function HomePage() {
  useDocumentTitle(
    'MT POD KOREA — Black & White Luxury Catalog',
    'Website catalog trưng bày thiết kế tối giản theo phong cách Black & White Luxury. Phân loại thông tin POD, JUICE, OCC & PHỤ KIỆN hoàn toàn phi thương mại.'
  );

  const archiveItems = useCatalog();
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [openPolicyKeys, setOpenPolicyKeys] = useState<Record<string, boolean>>({
    'warranty-01': true,
    'shipping-01': true,
  });

  const togglePolicyItem = (key: string) => {
    setOpenPolicyKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  useEffect(() => {
    // Preload slides 2–4 shortly after mount so banner-01 keeps full initial bandwidth
    const preloadTimer = window.setTimeout(() => {
      HERO_BANNER_SLIDES.slice(1).forEach((slide) => {
        const img = new Image();
        img.src = slide.src;
      });
    }, 1500);
    return () => window.clearTimeout(preloadTimer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlideIndex((prev) => (prev + 1) % HERO_BANNER_SLIDES.length);
    }, HERO_SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_BANNER_SLIDES[activeSlideIndex];

  return (
    <div className="bg-[#000000] text-white">
      {/* 1. FULL-WIDTH CENTERED BLACK & WHITE LUXURY HERO BANNER */}
      <section className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#000000] pb-8 pt-[calc(4.75rem+env(safe-area-inset-top))] sm:pb-0 sm:pt-20">
        <div className="pointer-events-none absolute inset-0 bg-[#000000]">
          {HERO_BANNER_SLIDES.map((slide, index) => {
            const isActive = index === activeSlideIndex;
            return (
              <div
                key={slide.src}
                role="img"
                aria-label={slide.alt}
                aria-hidden={!isActive}
                className={`hero-slide-zoom absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
                  isActive ? 'opacity-80' : 'opacity-0'
                }`}
                style={{
                  backgroundImage: `url("${slide.src}")`,
                  backgroundSize: 'cover',
                  backgroundPosition: slide.position,
                  backgroundRepeat: 'no-repeat',
                  animationDelay: `${index * -3}s`,
                }}
              />
            );
          })}
          <div
            className={`absolute inset-0 transition-colors duration-[1500ms] ease-in-out ${currentSlide.overlayClass}`}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 56% 62% at 50% 50%, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.35) 60%, rgba(0,0,0,0.86) 100%)',
            }}
          />
        </div>

        {/* Heavy SVG turbulence smoke hidden on small smartphones to keep scrolling smooth */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1600 900"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
        >
          <defs>
            <filter id="smokeSoft" x="-30%" y="-30%" width="160%" height="160%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.008 0.014"
                numOctaves="4"
                seed="7"
                result="noise"
              />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="78" />
              <feGaussianBlur stdDeviation="24" />
            </filter>
          </defs>
          <g filter="url(#smokeSoft)" className="smoke-drift-left">
            <path
              d="M-60 760 C90 580, 140 460, 290 360 C190 500, 260 660, 410 820 Z"
              fill="#FFFFFF"
              fillOpacity="0.42"
            />
            <path
              d="M-40 160 C120 260, 190 380, 310 520 C170 430, 80 350, -60 280 Z"
              fill="#BDBDBD"
              fillOpacity="0.34"
            />
          </g>
          <g filter="url(#smokeSoft)" className="smoke-drift-right">
            <path
              d="M1660 120 C1480 300, 1410 430, 1290 540 C1430 410, 1380 230, 1230 90 Z"
              fill="#FFFFFF"
              fillOpacity="0.38"
            />
            <path
              d="M1640 780 C1480 620, 1420 510, 1280 410 C1420 540, 1510 660, 1660 710 Z"
              fill="#BDBDBD"
              fillOpacity="0.3"
            />
          </g>
        </svg>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#000000] to-transparent" />

        <div className="editorial-container relative z-10 flex flex-col items-center py-10 text-center sm:py-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center"
          >
            <BrandLogo size="lg" stacked />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14 }}
            className="mt-6 flex items-center gap-3 sm:mt-8 sm:gap-4"
          >
            <span className="h-px w-8 bg-[#222222] sm:w-16" />
            <span className="flex flex-col items-center gap-1.5 text-[11px] font-medium tracking-[0.22em] text-white sm:text-[12px] sm:tracking-[0.26em]">
              <span>Tuyển Sỉ &amp; CTV</span>
              <span className="text-[10px] tracking-[0.22em] text-[#BDBDBD] sm:text-[11px] sm:tracking-[0.28em]">
                Wholesale • Distribution
              </span>
            </span>
            <span className="h-px w-8 bg-[#222222] sm:w-16" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-5 max-w-3xl text-center leading-[1.15] text-white sm:mt-6"
          >
            <span
              style={{ fontFamily: "'Manrope', sans-serif" }}
              className="block text-[clamp(26px,7.5vw,32px)] font-normal uppercase tracking-[0.02em] text-white sm:text-[46px] lg:text-[56px]"
            >
              LƯƠNG MẠNH TIẾN
            </span>
            <span className="mt-2.5 block text-sm font-normal tracking-[0.22em] text-white/90 sm:text-base">
              Founder &amp; Owner
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.48 }}
            className="mt-5 flex max-w-xl flex-col items-center gap-1.5 text-[10px] font-medium leading-relaxed tracking-[0.3em] text-white/90 sm:text-[11px]"
          >
            <span>MTPODKOREA.COM</span>
            <span className="text-[#BDBDBD]">BASED IN SOUTH KOREA</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-8 flex w-full max-w-[360px] flex-col items-stretch justify-center gap-3 sm:mt-10 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-4"
          >
            <button
              type="button"
              onClick={() =>
                document.getElementById('khu-vuc-catalog')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-white bg-white px-5 py-3.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#000000] transition-colors duration-200 hover:border-[#BDBDBD] hover:bg-[#BDBDBD] sm:px-7 sm:text-[12px] sm:tracking-[0.18em]"
            >
              <span>TÌM KIẾM SẢN PHẨM BẠN CẦN</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </button>
            <Link
              to="/thu-vien"
              className="inline-flex min-h-[48px] items-center justify-center gap-3 border border-[#323236] bg-[#111111]/90 px-6 py-3.5 text-[11.5px] font-medium uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:border-white hover:text-[#BDBDBD] sm:border-[#222222] sm:px-7 sm:text-[12px] sm:tracking-[0.18em]"
            >
              <span>POD &amp; JUICE</span>
            </Link>
          </motion.div>

          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            onClick={() =>
              document.getElementById('khu-vuc-hot')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="mt-10 inline-flex min-h-[44px] flex-col items-center justify-center gap-1.5 px-4 text-[10px] uppercase tracking-[0.26em] text-[#BDBDBD] transition-colors hover:text-white sm:mt-16 sm:gap-2"
          >
            <span>Cuộn xuống</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </motion.button>
        </div>
      </section>

      {/* 2. FEATURED VERTICAL VIDEO SHOWCASE ("HOT") */}
      <HotVideoShowcase videoSrc="./videos/hot-pod.mp4" durationLabel="00:22" />

      {/* 3. RESTORED PRODUCT CATEGORIES SHOWCASE (POD / JUICE / OCC & PHỤ KIỆN) */}
      <section
        id="khu-vuc-catalog"
        className="scroll-mt-24 border-t border-[#222222] bg-[#111111] py-14 sm:py-20 lg:py-28"
      >
        <div className="editorial-container">
          <div className="space-y-14 sm:space-y-20">
            {HOME_CATALOG_SECTIONS.map((category) => {
              const meta = CATEGORY_META[category];
              const categoryItems = archiveItems.filter((item) => item.category === category);
              const featuredFive = categoryItems.slice(0, 5);

              return (
                <div key={category}>
                  {/* Category Header + Decorative Silver Divider */}
                  <Reveal className="mb-5 flex flex-col gap-3.5 sm:mb-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <span className="tabular-nums text-[11px] font-semibold tracking-[0.22em] text-[#BDBDBD]">
                          {meta.index}
                        </span>
                        <h2 className="text-[22px] font-light tracking-[0.12em] text-white sm:text-3xl sm:tracking-[0.14em]">
                          {meta.title}
                        </h2>
                        <span className="hidden h-px flex-1 bg-gradient-to-r from-[#BDBDBD]/70 via-[#BDBDBD]/25 to-transparent sm:block" />
                      </div>
                    </div>

                    <Link
                      to={`/thu-vien?category=${encodeURIComponent(category)}`}
                      className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start border border-[#BDBDBD]/40 bg-[#000000] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white hover:text-[#000000] sm:self-auto sm:px-5 sm:tracking-[0.18em]"
                    >
                      <span>Xem thêm {meta.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </Reveal>

                  {/* Silver decorative line visible on mobile too */}
                  <div className="mb-4 h-px w-full bg-gradient-to-r from-[#BDBDBD]/60 via-[#222222] to-transparent sm:mb-6 sm:hidden" />

                  {/* Responsive Grid: Mobile 2 cols / Tablet 3 cols / Laptop 4 cols / Desktop 5 cols */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                    {featuredFive.map((item, idx) => (
                      <Reveal
                        key={item.id}
                        delay={Math.min(idx * 0.04, 0.16)}
                        y={14}
                        className="h-full min-w-0"
                      >
                        <CatalogCard item={item} />
                      </Reveal>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SECTION 04 — EVENT TẾT 2027 */}
      <section
        id="uu-dai"
        className="scroll-mt-24 border-t border-[#292929] bg-[#050505] py-16 sm:py-24 lg:py-32"
      >
        <div className="editorial-container">
          <Reveal>
            <div className="mb-10 max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A0A0A0]">
                <span className="tabular-nums text-[#E5B869]/80">04</span>
                <span className="h-px w-6 bg-[#E5B869]/35" />
                <span>SỰ KIỆN ĐẶC BIỆT • TẾT 2027</span>
              </div>
              <h2 className="text-3xl font-light leading-[1.15] tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px]">
                Tri ân khách hàng.
              </h2>
            </div>

            <div className="relative overflow-hidden border border-[#E5B869]/30 bg-[#000000] shadow-[0_24px_80px_rgba(0,0,0,0.65)] lg:aspect-[1645/956]">
              {/* Exact user-provided Tet 2027 frame rendered uncropped on both desktop and mobile */}
              <img
                src="./images/tet-2027-frame.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                decoding="async"
                className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full select-none object-cover object-top lg:inset-0 lg:h-full lg:object-center"
              />
              {/* Subtle dark radial overlay to keep center text crisp while preserving all 4 corner decorations */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(ellipse 52% 72% at 50% 50%, rgba(0,0,0,0.66) 0%, rgba(0,0,0,0.28) 62%, rgba(0,0,0,0.04) 100%)',
                }}
              />
              {/* Smooth bottom fade into pure black on mobile so the image edge never looks hard */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[48vw] h-16 bg-gradient-to-b from-transparent to-[#000000] lg:hidden"
              />

              <div className="relative z-10 flex h-full items-center justify-center px-3.5 pb-8 pt-[38vw] sm:px-14 sm:pb-10 sm:pt-44 lg:px-44 lg:py-8">
                <div className="mx-auto flex w-full max-w-[580px] flex-col items-center text-center font-tet-sans">
                  <p className="font-tet-serif text-[26px] font-medium uppercase tracking-[0.12em] text-[#F5D08A] drop-shadow-[0_2px_18px_rgba(229,184,105,0.3)] sm:text-4xl sm:tracking-[0.16em] lg:text-[42px] lg:leading-[1.1]">
                    EVENT TẾT 2027
                  </p>

                  <p className="mt-2 font-tet-serif text-base italic tracking-[0.02em] text-[#F7F0E1] sm:text-xl lg:text-[21px]">
                    Tri ân khách hàng
                  </p>

                  <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-full border border-[#E5B869]/45 bg-[#050505]/75 px-3.5 py-1.5 text-center backdrop-blur-sm sm:px-5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#E5B869]" />
                    <span className="text-[11px] font-medium tracking-[0.02em] text-[#F5D08A] sm:whitespace-nowrap sm:text-[12.5px] sm:tracking-[0.03em]">
                      Thời gian: 01/01/2027 – Hết Tết Âm Lịch
                    </span>
                  </div>

                  <div className="my-4 h-px w-24 bg-gradient-to-r from-transparent via-[#E5B869]/75 to-transparent sm:w-28" />

                  <div className="w-full rounded-[4px] border border-[#E5B869]/25 bg-[#050505]/68 px-4 py-4 text-left backdrop-blur-sm sm:px-7 sm:py-5">
                    <p className="text-center text-[13px] leading-[1.68] text-[#F7F0E1]/95 sm:text-[13.5px]">
                      Món quà nhỏ gửi tặng tất cả ace trước khi về VN đón Tết thay lời cảm ơn vì đã luôn đồng hành và ủng hộ em trong thời gian qua ^ ^


                    </p>
                    <p className="text-center text-[#F5D08A]">
  Quà sẽ được gửi khi anh em đặt hàng trong thời gian diễn ra sự kiện
</p>
                    <div className="mt-3.5 border-t border-[#E5B869]/20 pt-3.5">
                      <p className="text-center text-[12px] font-semibold uppercase tracking-[0.14em] text-[#F5D08A] sm:text-[12.5px]">
                        Những món quà Tết sẽ bao gồm:
                      </p>
                      <ul className="mx-auto mt-2.5 grid max-w-lg gap-x-5 gap-y-1.5 text-[13px] leading-[1.6] text-[#F7F0E1] sm:grid-cols-2 sm:text-[13px]">
                        <li>🧧 Bao lì xì đầu năm.</li>
                        <li>🍬 Bánh kẹo mang hương vị Tết Việt.</li>
                        <li>🎁 Thẻ cào lì xì may mắn.</li>
                        <li>💌 Thiệp postcard viết tay &nbsp;^^</li>
                      </ul>
                    </div>

                    <div className="mt-3.5 space-y-1.5 border-t border-[#E5B869]/20 pt-3.5 text-center text-[12.5px] leading-[1.65] text-[#E5D9C3] sm:text-[13px]">
                      <p>
                        Hy vọng những món quà này sẽ mang lại một chút niềm vui trong những ngày cận kề Tết xa nhà 
                      </p>
                      <p className="text-[#F7F0E1]/95">
                        Chúc ace năm 2027 thật nhiều sức khỏe, tài lộc, luôn gặp nhiều may mắn và đạt được những mục tiêu mình mong muốn.
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-0.5 text-center">
                    <p className="font-tet-serif text-base italic tracking-[0.02em] text-[#F5D08A] sm:text-[17px]">
                      Luôn biết ơn &amp; trân trọng..!!!
                    </p>
                    <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#F7F0E1]/90">
                      MTPODKOREA.COM
                    </p>
                  </div>

                  <Link
                    to="/lien-he"
                    className="group mt-4 inline-flex min-h-[44px] items-center gap-2.5 border border-[#E5B869] bg-[#E5B869] px-7 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.22em] text-[#050505] transition-colors duration-200 hover:bg-transparent hover:text-[#F5D08A]"
                  >
                    <span>LIÊN HỆ</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom brand info bar kept intact underneath the event card */}
            <div className="mt-6 grid gap-4 border border-[#292929] bg-[#0A0A0A] px-6 py-6 text-center sm:grid-cols-2 lg:grid-cols-4">
              <div className="px-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                  MT POD KOREA
                </p>
              </div>
              <div className="px-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                  FOUNDER &amp; OWNER:{' '}
                  <span className="font-medium text-white">LƯƠNG MẠNH TIẾN</span>
                </p>
              </div>
              <div className="px-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                  BASED IN:{' '}
                  <span className="font-medium text-white">GWANGJU, SOUTH KOREA</span>
                </p>
              </div>
              <div className="px-2">
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                  WEBSITE:{' '}
                  <span className="font-medium text-white">MTPODKOREA.COM</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. SECTION 05 — CHÍNH SÁCH & DỊCH VỤ */}
      <section className="border-t border-[#292929] bg-[#050505] py-16 sm:py-24 lg:py-32">
        <div className="editorial-container">
          <Reveal className="max-w-3xl">
            <div className="mb-5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A0A0A0]">
              <span className="tabular-nums text-white/60">05</span>
              <span className="h-px w-6 bg-[#292929]" />
              <span>CHÍNH SÁCH &amp; DỊCH VỤ</span>
            </div>
            <h2 className="text-3xl font-light leading-[1.15] tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px]">
              Minh bạch trong từng chính sách.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Block A: Bảo hành */}
            <Reveal className="h-full">
              <div
                id="chinh-sach-bao-hanh"
                className="flex h-full scroll-mt-28 flex-col border border-[#292929] bg-[#0A0A0A] transition-colors duration-300 hover:border-white/30"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#292929] px-6 py-5 sm:px-8 sm:py-6">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#A0A0A0]">
                      A
                    </p>
                    <h3 className="mt-1 text-lg font-medium uppercase tracking-[0.14em] text-white sm:text-xl">
                      CHÍNH SÁCH BẢO HÀNH
                    </h3>
                  </div>
                  <ShieldCheck className="h-5 w-5 shrink-0 text-[#A0A0A0]" />
                </div>

                <div className="flex-1 divide-y divide-[#292929]">
                  {WARRANTY_POLICY_ITEMS.map((item) => {
                    const key = `warranty-${item.number}`;
                    const isOpen = !!openPolicyKeys[key];
                    return (
                      <div
                        key={key}
                        className="px-6 py-5 transition-colors duration-200 hover:bg-white/[0.02] sm:px-8 sm:py-6"
                      >
                        <button
                          type="button"
                          onClick={() => togglePolicyItem(key)}
                          aria-expanded={isOpen}
                          className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left md:min-h-0 md:cursor-default md:items-start"
                        >
                          <div className="flex items-baseline gap-3.5">
                            <span className="tabular-nums shrink-0 text-[12px] font-semibold tracking-[0.18em] text-[#A0A0A0]">
                              {item.number}.
                            </span>
                            <h4 className="text-[15px] font-medium leading-snug text-white sm:text-[16px]">
                              {item.title}
                            </h4>
                          </div>
                          <ChevronDown
                            className={`mt-0.5 h-4 w-4 shrink-0 text-[#A0A0A0] transition-transform duration-200 md:hidden ${
                              isOpen ? 'rotate-180 text-white' : ''
                            }`}
                          />
                        </button>

                        <div className={`${isOpen ? 'block' : 'hidden'} mt-3 pl-7 md:block`}>
                          {item.paragraphs?.map((text, idx) => (
                            <p
                              key={idx}
                              className={`${idx > 0 ? 'mt-2.5' : ''} text-[14px] leading-[1.72] text-[#A0A0A0]`}
                            >
                              {text}
                            </p>
                          ))}
                          {item.bullets && (
                            <ul className="space-y-2 text-[14px] leading-[1.7] text-[#A0A0A0]">
                              {item.bullets.map((bullet) => (
                                <li key={bullet} className="flex items-start gap-2.5">
                                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white/70" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* Block B: Vận chuyển */}
            <Reveal delay={0.08} className="h-full">
              <div
                id="giao-hang-van-chuyen"
                className="flex h-full scroll-mt-28 flex-col border border-[#292929] bg-[#0A0A0A] transition-colors duration-300 hover:border-white/30"
              >
                <div className="flex items-center justify-between gap-4 border-b border-[#292929] px-6 py-5 sm:px-8 sm:py-6">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#A0A0A0]">
                      B
                    </p>
                    <h3 className="mt-1 text-lg font-medium uppercase tracking-[0.14em] text-white sm:text-xl">
                      VẬN CHUYỂN &amp; GIAO HÀNG
                    </h3>
                  </div>
                  <Truck className="h-5 w-5 shrink-0 text-[#A0A0A0]" />
                </div>

                <div className="flex-1 divide-y divide-[#292929]">
                  {SHIPPING_POLICY_ITEMS.map((item) => {
                    const key = `shipping-${item.number}`;
                    const isOpen = !!openPolicyKeys[key];
                    return (
                      <div
                        key={key}
                        className="px-6 py-5 transition-colors duration-200 hover:bg-white/[0.02] sm:px-8 sm:py-6"
                      >
                        <button
                          type="button"
                          onClick={() => togglePolicyItem(key)}
                          aria-expanded={isOpen}
                          className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left md:min-h-0 md:cursor-default md:items-start"
                        >
                          <div className="flex items-baseline gap-3.5">
                            <span className="tabular-nums shrink-0 text-[12px] font-semibold tracking-[0.18em] text-[#A0A0A0]">
                              {item.number}.
                            </span>
                            <h4 className="text-[15px] font-medium leading-snug text-white sm:text-[16px]">
                              {item.title}
                            </h4>
                          </div>
                          <ChevronDown
                            className={`mt-0.5 h-4 w-4 shrink-0 text-[#A0A0A0] transition-transform duration-200 md:hidden ${
                              isOpen ? 'rotate-180 text-white' : ''
                            }`}
                          />
                        </button>

                        <div className={`${isOpen ? 'block' : 'hidden'} mt-3 pl-7 md:block`}>
                          {item.paragraphs?.map((text, idx) => (
                            <p
                              key={idx}
                              className={`${idx > 0 ? 'mt-2.5' : ''} text-[14px] leading-[1.72] text-[#A0A0A0]`}
                            >
                              {text}
                            </p>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Closing line */}
          <Reveal className="mt-10 border border-[#292929] bg-[#0A0A0A] px-6 py-7 text-center sm:px-10">
            <p className="text-[14.5px] font-normal text-white sm:text-[15.5px]">
              Cảm ơn tất cả anh em đã luôn tin tưởng và ủng hộ MT POD KOREA! ❤️
            </p>
            <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.28em] text-[#A0A0A0]">
              MT POD KOREA <span className="mx-2 text-[#292929]">|</span> EST. 2023
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6. SECTION 06 — GIỚI THIỆU THƯƠNG HIỆU */}
      <section
        id="gioi-thieu-thuong-hieu"
        className="scroll-mt-24 border-t border-[#292929] bg-[#050505] py-16 sm:py-24 lg:py-32"
      >
        <div className="editorial-container grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="mb-5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A0A0A0]">
                <span className="tabular-nums text-white/60">06</span>
                <span className="h-px w-6 bg-[#292929]" />
                <span>GIỚI THIỆU THƯƠNG HIỆU</span>
              </div>
              <h2 className="text-3xl font-light leading-[1.16] tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px]">
                Chất lượng tạo uy tín. Tận tâm giữ trọn niềm tin.
              </h2>

              <p className="mt-5 inline-flex items-center gap-3 border-b border-[#292929] pb-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#A0A0A0]">
                <span className="text-white">MT POD KOREA</span>
                <span className="text-[#292929]">|</span> 
                <span className="tabular-nums">EST. 2023</span>
              </p>

              <div className="mt-7 space-y-4 text-[14.5px] leading-[1.78] text-[#A0A0A0] sm:text-[15.5px]">
                <p>
                  Có mặt tại Hàn Quốc từ năm 2023, MT POD KOREA luôn mong muốn mang đến cho cộng
                  đồng người Việt tại Hàn những trải nghiệm dịch vụ tốt nhất.
                </p>
                <p>
                  Chúng tôi luôn chú trọng sự đa dạng về mẫu mã, chất lượng sản phẩm và chính sách
                  chăm sóc khách hàng.
                </p>
                <p>
                  Bên mình luôn kiểm tra kỹ sản phẩm trước khi gửi, hỗ trợ khách hàng nhiệt tình và
                  áp dụng chính sách bảo hành 1 đổi 1 đối với các lỗi thuộc phạm vi bảo hành.
                </p>
                <p>
                  Dù là khách hàng mới hay khách hàng đã đồng hành lâu năm, bên mình luôn dành sự
                  quan tâm và hỗ trợ tận tình, kể cả sau khi mua hàng.
                </p>
                <p>
                  Nếu có bất kỳ thắc mắc hay vấn đề gì, mọi người cứ thoải mái trao đổi với bên mình
                  nhé. MT POD KOREA luôn sẵn sàng lắng nghe, tiếp thu ý kiến và hoàn thiện dịch vụ
                  hơn mỗi ngày!
                </p>
              </div>

              <div className="mt-7 border-t border-[#292929] pt-5">
                <p className="text-[14.5px] font-medium tracking-[0.02em] text-white sm:text-[15.5px]">
                  Biết ơn &amp; Trân trọng - MT POD KOREA! ❤️
                </p>
              </div>

              {/* Brand Identity Tiles */}
              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-[#292929] pt-7 sm:grid-cols-2">
                {BRAND_IDENTITY_ITEMS.map((info) => (
                  <div
                    key={info.label}
                    className="border border-[#292929] bg-[#0A0A0A] px-5 py-4 transition-colors duration-300 hover:border-white/35"
                  >
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A0A0A0]">
                      {info.label}
                    </p>
                    <p className="mt-1.5 text-[14.5px] font-normal tracking-[0.02em] text-white sm:text-[15px]">
                      {info.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <Reveal delay={0.1}>
              <BrandImageCarousel
                slides={BRAND_CAROUSEL_SLIDES}
                captionLeft="MT POD KOREA"
                captionRight="EST. 2023"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
