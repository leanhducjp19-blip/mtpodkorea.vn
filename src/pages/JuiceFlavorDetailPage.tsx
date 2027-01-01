import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { getBrandCollectionBySlug } from '../data/flavors';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSwipeGesture } from '../hooks/useSwipeGesture';
import { FlavorCard } from '../components/ui/FlavorCard';
import { RatingStars } from '../components/ui/RatingStars';
import { DetailLightbox } from '../components/ui/DetailLightbox';

/**
 * Trang chi tiết JUICE — Luxury Minimalism dành riêng cho TINH DẦU:
 * - Ưu tiên nhận diện hương vị (tên tiếng Việt chính, tên tiếng Anh phụ) và thông số xác thực.
 * - Ẩn hoàn toàn các trường chưa có dữ liệu (không hiển thị "Chưa cập nhật" / "Đang cập nhật").
 * - Không hiển thị mã nội bộ hoặc tiêu đề kỹ thuật.
 */
export function JuiceFlavorDetailPage() {
  const { brandSlug, flavorSlug } = useParams<{ brandSlug: string; flavorSlug: string }>();

  const brand = brandSlug ? getBrandCollectionBySlug(brandSlug) : undefined;
  const flavorIndex = brand
    ? brand.flavors.findIndex((entry) => entry.id === flavorSlug)
    : -1;
  const flavor = brand && flavorIndex >= 0 ? brand.flavors[flavorIndex] : undefined;

  const images = flavor ? Array.from(new Set([flavor.image, ...(flavor.gallery ?? [])])) : [];
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [brandSlug, flavorSlug]);

  useDocumentTitle(
    brand && flavor
      ? `${flavor.name} — ${brand.brandName} | MT POD KOREA`
      : 'Không tìm thấy hương vị — MT POD KOREA',
    brand && flavor ? `${brand.brandName} · ${flavor.name}` : undefined
  );

  if (!brand || !flavor) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#000000] px-6 pt-28 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#8E8E93]">404 / JUICE</p>
        <h1 className="mt-4 text-3xl font-light text-white">Không tìm thấy hương vị này</h1>
        <Link
          to={brand ? `/juice/${encodeURIComponent(brand.slug)}` : '/thu-vien?category=JUICE'}
          className="mt-8 inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000] transition-colors hover:bg-[#D4D4D8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{brand ? `Quay lại ${brand.brandName}` : 'Quay lại sản phẩm JUICE'}</span>
        </Link>
      </div>
    );
  }

  const brandLabel = flavor.group ?? brand.brandName;
  const nicotine = flavor.nicotine ?? brand.defaultNicotine;
  const volume = flavor.volume ?? brand.defaultVolume;
  const ratio = flavor.ratio ?? brand.defaultRatio;
  const cooling = flavor.cooling ?? brand.defaultCooling;
  const sweetness = flavor.sweetness ?? brand.defaultSweetness;
  const hasMultipleImages = images.length > 1;
  const safeImageIdx = activeImageIdx < images.length ? activeImageIdx : 0;

  const stageSwipe = useSwipeGesture({
    onSwipeLeft: () => {
      if (hasMultipleImages) {
        setActiveImageIdx((prev) => (prev + 1) % images.length);
      }
    },
    onSwipeRight: () => {
      if (hasMultipleImages) {
        setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length);
      }
    },
  });

  const highlightStats: { label: string; value: string }[] = [];
  if (volume) highlightStats.push({ label: 'Dung tích', value: volume });
  if (nicotine) highlightStats.push({ label: 'Nicotine', value: nicotine });
  if (ratio) highlightStats.push({ label: 'Tỷ lệ VG/PG', value: ratio });

  const prevFlavor = flavorIndex > 0 ? brand.flavors[flavorIndex - 1] : undefined;
  const nextFlavor =
    flavorIndex < brand.flavors.length - 1 ? brand.flavors[flavorIndex + 1] : undefined;
  const related = brand.flavors.filter((entry) => entry.id !== flavor.id).slice(0, 5);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#000000] pb-20 pt-[calc(5.25rem+env(safe-area-inset-top))] text-white sm:pb-24 sm:pt-32">
      <div className="editorial-container">
        {/* Top Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1D20] pb-4 sm:gap-4 sm:pb-5">
          <Link
            to={`/juice/${encodeURIComponent(brand.slug)}`}
            className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#BDBDBD] transition-colors hover:text-white sm:min-h-0 sm:tracking-[0.18em]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Quay lại bộ sưu tập {brand.brandName}</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-[#7E7E85]"
          >
            <Link to="/thu-vien?category=JUICE" className="hover:text-white">
              JUICE
            </Link>
            <span>/</span>
            <Link to={`/juice/${encodeURIComponent(brand.slug)}`} className="hover:text-white">
              {brand.brandName}
            </Link>
            <span>/</span>
            <span className="text-white">{flavor.name}</span>
          </nav>
        </div>

        {/* Main 2-Column Editorial Layout */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Product Image Stage + Optional Thumbnail Strip */}
          <div className="min-w-0 lg:col-span-6">
            <div
              {...(hasMultipleImages ? stageSwipe : {})}
              className="product-image-frame aspect-square w-full touch-pan-y select-none border border-[#1E1E22] bg-[#0A0A0C]"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Xem ảnh kích thước lớn"
                className="absolute inset-0 flex h-full w-full cursor-zoom-in items-center justify-center p-3 focus:outline-none sm:p-5"
              >
                <img
                  src={images[safeImageIdx] ?? flavor.image}
                  alt={`${brandLabel} — ${flavor.name}`}
                  decoding="async"
                  draggable={false}
                  className="product-image-fit"
                />
              </button>

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveImageIdx((prev) => (prev - 1 + images.length) % images.length)
                    }
                    aria-label="Ảnh trước"
                    className="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/90 active:scale-95 sm:left-3 sm:h-10 sm:w-10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveImageIdx((prev) => (prev + 1) % images.length)}
                    aria-label="Ảnh tiếp theo"
                    className="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/90 active:scale-95 sm:right-3 sm:h-10 sm:w-10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}

              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                {hasMultipleImages ? (
                  <span className="tabular-nums border border-white/15 bg-black/70 px-2.5 py-1 text-[10.5px] font-medium tracking-[0.14em] text-white backdrop-blur-sm">
                    {safeImageIdx + 1} / {images.length}
                  </span>
                ) : (
                  <span />
                )}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Phóng to ảnh"
                  className="pointer-events-auto inline-flex items-center gap-1.5 border border-white/15 bg-black/70 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/90"
                >
                  <Maximize2 className="h-3 w-3" />
                  <span>Phóng to</span>
                </button>
              </div>
            </div>

            {hasMultipleImages && (
              <div
                aria-label="Thư viện ảnh hương vị"
                className="mt-3 flex w-full max-w-full gap-2 overflow-x-auto pb-1.5"
              >
                {images.map((src, idx) => {
                  const active = idx === safeImageIdx;
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`Xem góc ảnh ${idx + 1}`}
                      aria-current={active ? 'true' : undefined}
                      className={`h-[68px] w-[68px] shrink-0 overflow-hidden border bg-[#0A0A0C] p-1 transition-all sm:h-[76px] sm:w-[76px] ${
                        active
                          ? 'border-white opacity-100'
                          : 'border-[#222226] opacity-55 hover:border-[#8E8E93] hover:opacity-100'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${flavor.name} — góc ảnh ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="product-image-fit"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Flavor Identity & Verified E-Liquid Specs */}
          <div className="min-w-0 lg:col-span-6 lg:pt-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8E8E93]">
              JUICE · {brandLabel}
            </p>
            <h1 className="mt-3 text-3xl font-light tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px] lg:leading-[1.1]">
              {flavor.name}
            </h1>
            {flavor.englishName && (
              <p className="mt-2.5 text-lg font-light tracking-[0.01em] text-[#A0A0A8]">
                {flavor.englishName}
              </p>
            )}

            <div className="my-8 h-px w-full bg-[#1E1E22]" />

            {/* Highlight Stat Strip (only populated with verified values) */}
            {highlightStats.length > 0 && (
              <div
                className={`mb-8 grid gap-3 ${
                  highlightStats.length === 3
                    ? 'grid-cols-2 sm:grid-cols-3'
                    : highlightStats.length === 2
                      ? 'grid-cols-2'
                      : 'grid-cols-1 sm:max-w-[240px]'
                }`}
              >
                {highlightStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border border-[#1E1E22] bg-[#0A0A0C] px-4 py-3.5"
                  >
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#8E8E93]">
                      {stat.label}
                    </p>
                    <p className="tabular-nums mt-1.5 text-[15px] font-normal text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Minimal Flavor Information Table */}
            <div>
              <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#8E8E93]">
                Thông tin sản phẩm
              </h2>
              <dl className="mt-4 divide-y divide-[#1D1D20] border-y border-[#1D1D20]">
                <div className="flex flex-col gap-0.5 py-3 text-[13.5px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-3.5 sm:text-[14px]">
                  <dt className="shrink-0 text-[#8E8E93]">Thương hiệu</dt>
                  <dd className="min-w-0 break-words font-light text-white sm:text-right">{brandLabel}</dd>
                </div>
                <div className="flex flex-col gap-0.5 py-3 text-[13.5px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-3.5 sm:text-[14px]">
                  <dt className="shrink-0 text-[#8E8E93]">Hương vị</dt>
                  <dd className="min-w-0 break-words font-light text-white sm:text-right">{flavor.name}</dd>
                </div>
                {flavor.englishName && (
                  <div className="flex flex-col gap-0.5 py-3 text-[13.5px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-3.5 sm:text-[14px]">
                    <dt className="shrink-0 text-[#8E8E93]">Tên tiếng Anh</dt>
                    <dd className="min-w-0 break-words font-light text-white sm:text-right">{flavor.englishName}</dd>
                  </div>
                )}
                {volume && (
                  <div className="flex flex-col gap-0.5 py-3 text-[13.5px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-3.5 sm:text-[14px]">
                    <dt className="shrink-0 text-[#8E8E93]">Dung tích</dt>
                    <dd className="tabular-nums min-w-0 break-words font-light text-white sm:text-right">{volume}</dd>
                  </div>
                )}
                {nicotine && (
                  <div className="flex flex-col gap-0.5 py-3 text-[13.5px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-3.5 sm:text-[14px]">
                    <dt className="shrink-0 text-[#8E8E93]">Nồng độ nicotine</dt>
                    <dd className="tabular-nums min-w-0 break-words font-light text-white sm:text-right">{nicotine}</dd>
                  </div>
                )}
                {ratio && (
                  <div className="flex flex-col gap-0.5 py-3 text-[13.5px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-3.5 sm:text-[14px]">
                    <dt className="shrink-0 text-[#8E8E93]">Tỷ lệ VG/PG</dt>
                    <dd className="tabular-nums min-w-0 break-words font-light text-white sm:text-right">{ratio}</dd>
                  </div>
                )}
                {typeof cooling === 'number' && (
                  <div className="flex items-center justify-between gap-4 py-3 text-[13.5px] sm:gap-6 sm:py-3.5 sm:text-[14px]">
                    <dt className="shrink-0 text-[#8E8E93]">Độ lạnh</dt>
                    <dd className="text-right">
                      <RatingStars value={cooling} size="md" tone="dark" label="Độ lạnh" />
                    </dd>
                  </div>
                )}
                {typeof sweetness === 'number' && (
                  <div className="flex items-center justify-between gap-4 py-3 text-[13.5px] sm:gap-6 sm:py-3.5 sm:text-[14px]">
                    <dt className="shrink-0 text-[#8E8E93]">Độ ngọt</dt>
                    <dd className="text-right">
                      <RatingStars value={sweetness} size="md" tone="dark" label="Độ ngọt" />
                    </dd>
                  </div>
                )}
              </dl>
            </div>

            {flavor.note && (
              <p className="mt-5 text-[12.5px] font-light leading-relaxed text-[#8E8E93]">
                {flavor.note}
              </p>
            )}

            {/* Minimal Prev / Next & Back Controls */}
            <div className="mt-10 space-y-3">
              {(prevFlavor || nextFlavor) && (
                <div className="flex flex-wrap items-center gap-3">
                  {prevFlavor && (
                    <Link
                      to={`/juice/${encodeURIComponent(brand.slug)}/${encodeURIComponent(prevFlavor.id)}`}
                      className="inline-flex h-11 items-center gap-2 border border-[#2A2A2E] bg-[#0A0A0C] px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-white"
                    >
                      <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
                      <span className="max-w-[180px] truncate">{prevFlavor.name}</span>
                    </Link>
                  )}
                  {nextFlavor && (
                    <Link
                      to={`/juice/${encodeURIComponent(brand.slug)}/${encodeURIComponent(nextFlavor.id)}`}
                      className="inline-flex h-11 items-center gap-2 border border-[#2A2A2E] bg-[#0A0A0C] px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-white"
                    >
                      <span className="max-w-[180px] truncate">{nextFlavor.name}</span>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/juice/${encodeURIComponent(brand.slug)}`}
                  className="inline-flex h-11 items-center gap-2 border border-white bg-white px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000] transition-colors hover:bg-[#D4D4D8]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Tất cả vị {brand.brandName}</span>
                </Link>
                <Link
                  to="/thu-vien?category=JUICE"
                  className="inline-flex h-11 items-center gap-2 border border-[#26262A] bg-transparent px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#D4D4D8] transition-colors hover:border-white hover:text-white"
                >
                  <span>Danh sách hãng JUICE</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Flavors from the Same Brand */}
        {related.length > 0 && (
          <section className="mt-24 border-t border-[#1D1D20] pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#8E8E93]">
                  Cùng thương hiệu
                </p>
                <h2 className="mt-2 text-2xl font-light text-white sm:text-3xl">
                  Hương vị khác từ {brand.brandName}
                </h2>
              </div>
              <Link
                to={`/juice/${encodeURIComponent(brand.slug)}`}
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#BDBDBD] transition-colors hover:text-white"
              >
                Xem tất cả ({brand.flavors.length}) →
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-2.5 gap-y-3 sm:mt-7 sm:gap-x-[15px] sm:gap-y-[18px] md:grid-cols-3 lg:grid-cols-5">
              {related.map((rel) => (
                <div key={rel.id} className="h-full min-w-0">
                  <FlavorCard brand={brand} flavor={rel} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <DetailLightbox
        open={lightboxOpen}
        images={images}
        activeIndex={safeImageIdx}
        title={`${brandLabel} — ${flavor.name}`}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setActiveImageIdx}
      />
    </div>
  );
}
