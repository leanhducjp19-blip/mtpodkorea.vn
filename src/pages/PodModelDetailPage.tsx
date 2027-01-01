import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { getPodBrandBySlug } from '../data/podCollections';
import { useCatalog } from '../context/ContentContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSwipeGesture } from '../hooks/useSwipeGesture';
import { PodModelCard } from '../components/ui/PodModelCard';
import { DetailLightbox } from '../components/ui/DetailLightbox';

function isValidSpecValue(value?: string): value is string {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return Boolean(normalized) && normalized !== 'đang cập nhật' && normalized !== 'chưa cập nhật';
}

function extractColorVariants(description?: string): string[] {
  if (!description) return [];
  const colonIdx = description.indexOf(':');
  if (colonIdx < 0) return [];
  const raw = description.slice(colonIdx + 1).replace(/\.$/, '').trim();
  if (!raw || raw.length > 260) return [];
  return raw
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 1 && item.length <= 42);
}

/**
 * Trang chi tiết POD — Luxury Minimalism dành riêng cho THIẾT BỊ:
 * - Không hiển thị tên file gốc, tên thư mục, mã nội bộ hay trường "Đang cập nhật".
 * - Chỉ hiển thị thông tin thiết bị xác thực từ catalog (thương hiệu, dòng, công suất, công nghệ, màu sắc).
 */
export function PodModelDetailPage() {
  const { brandSlug, modelSlug } = useParams<{ brandSlug: string; modelSlug: string }>();
  const navigate = useNavigate();
  const archiveItems = useCatalog();

  const brand = brandSlug ? getPodBrandBySlug(brandSlug) : undefined;
  const modelIndex = brand ? brand.models.findIndex((entry) => entry.id === modelSlug) : -1;
  const model = brand && modelIndex >= 0 ? brand.models[modelIndex] : undefined;
  const archiveBrand = brand
    ? archiveItems.find((entry) => entry.id === brand.brandId)
    : undefined;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const thumbStripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [brandSlug, modelSlug]);

  // Keep the active thumbnail centered/visible inside the horizontal strip without scrolling the window
  useEffect(() => {
    const strip = thumbStripRef.current;
    if (!strip || modelIndex < 0) return;
    const activeThumb = strip.children[modelIndex] as HTMLElement | undefined;
    if (!activeThumb) return;
    const targetLeft =
      activeThumb.offsetLeft - strip.clientWidth / 2 + activeThumb.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
  }, [modelIndex, brandSlug]);

  useDocumentTitle(
    brand && model ? `${brand.brandName} — MT POD KOREA` : 'Không tìm thấy sản phẩm POD — MT POD KOREA',
    archiveBrand?.description
  );

  const galleryImages = useMemo(() => (brand ? brand.models.map((m) => m.image) : []), [brand]);

  const stageSwipe = useSwipeGesture({
    onSwipeLeft: () => {
      if (brand && modelIndex >= 0 && modelIndex < brand.models.length - 1) {
        navigate(
          `/pod/${encodeURIComponent(brand.slug)}/${encodeURIComponent(brand.models[modelIndex + 1].id)}`
        );
      }
    },
    onSwipeRight: () => {
      if (brand && modelIndex > 0) {
        navigate(
          `/pod/${encodeURIComponent(brand.slug)}/${encodeURIComponent(brand.models[modelIndex - 1].id)}`
        );
      }
    },
  });

  if (!brand || !model) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#000000] px-6 pt-28 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#8E8E93]">404 / POD</p>
        <h1 className="mt-4 text-3xl font-light text-white">Không tìm thấy thiết bị này</h1>
        <Link
          to={brand ? `/pod/${encodeURIComponent(brand.slug)}` : '/thu-vien?category=POD'}
          className="mt-8 inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000] transition-colors hover:bg-[#D4D4D8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{brand ? `Quay lại ${brand.brandName}` : 'Quay lại sản phẩm POD'}</span>
        </Link>
      </div>
    );
  }

  const manufacturer =
    archiveBrand?.specs.find((s) => s.label === 'Thương hiệu')?.value ??
    brand.brandName.split(' ')[0];

  const deviceSpecs: { label: string; value: string }[] = [];
  if (isValidSpecValue(manufacturer)) {
    deviceSpecs.push({ label: 'Thương hiệu', value: manufacturer });
  }
  deviceSpecs.push({ label: 'Dòng sản phẩm', value: brand.brandName });

  const powerSpec = archiveBrand?.specs.find((s) =>
    s.label.toLowerCase().includes('công suất')
  )?.value;
  if (isValidSpecValue(powerSpec)) {
    deviceSpecs.push({ label: 'Công suất', value: powerSpec });
  }

  const techSpec = archiveBrand?.specs.find((s) =>
    s.label.toLowerCase().includes('công nghệ')
  )?.value;
  if (isValidSpecValue(techSpec)) {
    deviceSpecs.push({ label: 'Công nghệ', value: techSpec });
  }

  const colorCountSpec = archiveBrand?.specs.find((s) =>
    s.label.toLowerCase().includes('màu')
  )?.value;
  if (isValidSpecValue(colorCountSpec)) {
    deviceSpecs.push({ label: 'Phiên bản màu', value: colorCountSpec });
  }

  if (isValidSpecValue(archiveBrand?.material)) {
    deviceSpecs.push({ label: 'Chất liệu', value: archiveBrand!.material });
  }
  if (isValidSpecValue(archiveBrand?.dimensions)) {
    deviceSpecs.push({ label: 'Kích thước', value: archiveBrand!.dimensions });
  }
  if (isValidSpecValue(archiveBrand?.weight)) {
    deviceSpecs.push({ label: 'Trọng lượng', value: archiveBrand!.weight });
  }

  const colorVariants = extractColorVariants(archiveBrand?.description);

  const prevModel = modelIndex > 0 ? brand.models[modelIndex - 1] : undefined;
  const nextModel =
    modelIndex < brand.models.length - 1 ? brand.models[modelIndex + 1] : undefined;
  const related = brand.models.filter((entry) => entry.id !== model.id).slice(0, 5);
  const hasMultipleImages = brand.models.length > 1;

  const handleSelectImageIndex = (index: number) => {
    const target = brand.models[index];
    if (target) {
      navigate(`/pod/${encodeURIComponent(brand.slug)}/${encodeURIComponent(target.id)}`);
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#000000] pb-20 pt-[calc(5.25rem+env(safe-area-inset-top))] text-white sm:pb-24 sm:pt-32">
      <div className="editorial-container">
        {/* Top Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1D20] pb-4 sm:gap-4 sm:pb-5">
          <Link
            to={`/pod/${encodeURIComponent(brand.slug)}`}
            className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#BDBDBD] transition-colors hover:text-white sm:min-h-0 sm:tracking-[0.18em]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Quay lại bộ sưu tập {brand.brandName}</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-[#7E7E85]"
          >
            <Link to="/thu-vien?category=POD" className="hover:text-white">
              POD
            </Link>
            <span>/</span>
            <Link to={`/pod/${encodeURIComponent(brand.slug)}`} className="text-white hover:underline">
              {brand.brandName}
            </Link>
          </nav>
        </div>

        {/* Main 2-Column Editorial Layout (Desktop/Tablet: 2 cols, Mobile: 1 col) */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:mt-12 md:grid-cols-12 md:items-start md:gap-8 lg:gap-14">
          {/* Left: Product Image Stage + Thumbnail Strip (min-w-0 prevents grid blowout from wide thumbnail strips) */}
          <div className="min-w-0 md:col-span-6">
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
                  src={model.image}
                  alt={brand.brandName}
                  decoding="async"
                  draggable={false}
                  className="product-image-fit"
                />
              </button>

              {hasMultipleImages && (
                <>
                  {prevModel && (
                    <Link
                      to={`/pod/${encodeURIComponent(brand.slug)}/${encodeURIComponent(prevModel.id)}`}
                      aria-label="Ảnh trước"
                      className="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/90 active:scale-95 sm:left-3 sm:h-10 sm:w-10"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Link>
                  )}
                  {nextModel && (
                    <Link
                      to={`/pod/${encodeURIComponent(brand.slug)}/${encodeURIComponent(nextModel.id)}`}
                      aria-label="Ảnh tiếp theo"
                      className="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/90 active:scale-95 sm:right-3 sm:h-10 sm:w-10"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  )}
                </>
              )}

              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                {hasMultipleImages ? (
                  <span className="tabular-nums border border-white/15 bg-black/70 px-2.5 py-1 text-[10.5px] font-medium tracking-[0.14em] text-white backdrop-blur-sm">
                    {modelIndex + 1} / {brand.models.length}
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

            {/* Thumbnail Strip */}
            {hasMultipleImages && (
              <div
                ref={thumbStripRef}
                aria-label="Thư viện ảnh thiết bị"
                className="mt-3 flex w-full max-w-full gap-2 overflow-x-auto pb-2"
              >
                {brand.models.map((entry, idx) => {
                  const active = idx === modelIndex;
                  return (
                    <Link
                      key={entry.id}
                      to={`/pod/${encodeURIComponent(brand.slug)}/${encodeURIComponent(entry.id)}`}
                      aria-label={`Xem ảnh ${idx + 1}`}
                      aria-current={active ? 'true' : undefined}
                      className={`relative h-[64px] w-[64px] shrink-0 overflow-hidden border bg-[#0A0A0C] p-1 transition-all sm:h-[72px] sm:w-[72px] lg:h-[76px] lg:w-[76px] ${
                        active
                          ? 'border-white opacity-100'
                          : 'border-[#222226] opacity-55 hover:border-[#8E8E93] hover:opacity-100'
                      }`}
                    >
                      <img
                        src={entry.image}
                        alt={`${brand.brandName} — ảnh ${idx + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="product-image-fit"
                      />
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Device Identity & Verified Technical Specs */}
          <div className="min-w-0 md:col-span-6 lg:pt-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8E8E93]">
              POD · {manufacturer}
            </p>
            <h1 className="mt-3 text-3xl font-light tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px] lg:leading-[1.1]">
              {brand.brandName}
            </h1>

            {isValidSpecValue(archiveBrand?.summary) && (
              <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[#BDBDBD]">
                {archiveBrand!.summary}
              </p>
            )}

            <div className="my-8 h-px w-full bg-[#1E1E22]" />

            {/* Clean Hairline Spec Table (only verified attributes) */}
            <div>
              <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#8E8E93]">
                Thông số thiết bị
              </h2>
              <dl className="mt-4 divide-y divide-[#1D1D20] border-y border-[#1D1D20]">
                {deviceSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-0.5 py-3 text-[13.5px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:py-3.5 sm:text-[14px]"
                  >
                    <dt className="shrink-0 text-[#8E8E93]">{spec.label}</dt>
                    <dd className="min-w-0 break-words font-light text-white sm:text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Verified Color Editions */}
            {colorVariants.length > 0 && (
              <div className="mt-8">
                <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#8E8E93]">
                  Các phiên bản màu
                </h2>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {colorVariants.map((color) => (
                    <span
                      key={color}
                      className="border border-[#242428] bg-[#0A0A0C] px-3 py-1.5 text-[12px] font-light text-[#D4D4D8]"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Minimal Prev / Next & Back Controls */}
            <div className="mt-10 space-y-3">
              {(prevModel || nextModel) && (
                <div className="flex flex-wrap items-center gap-3">
                  {prevModel && (
                    <Link
                      to={`/pod/${encodeURIComponent(brand.slug)}/${encodeURIComponent(prevModel.id)}`}
                      className="inline-flex h-11 items-center gap-2 border border-[#2A2A2E] bg-[#0A0A0C] px-5 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-white"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>Ảnh trước</span>
                    </Link>
                  )}
                  {nextModel && (
                    <Link
                      to={`/pod/${encodeURIComponent(brand.slug)}/${encodeURIComponent(nextModel.id)}`}
                      className="inline-flex h-11 items-center gap-2 border border-[#2A2A2E] bg-[#0A0A0C] px-5 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-white"
                    >
                      <span>Ảnh tiếp theo</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/pod/${encodeURIComponent(brand.slug)}`}
                  className="inline-flex h-11 items-center gap-2 border border-white bg-white px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000] transition-colors hover:bg-[#D4D4D8]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Tất cả {brand.brandName}</span>
                </Link>
                <Link
                  to="/thu-vien?category=POD"
                  className="inline-flex h-11 items-center gap-2 border border-[#26262A] bg-transparent px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#D4D4D8] transition-colors hover:border-white hover:text-white"
                >
                  <span>Danh sách POD</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Images in the Same Device Collection */}
        {related.length > 0 && (
          <section className="mt-24 border-t border-[#1D1D20] pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#8E8E93]">
                  Cùng dòng sản phẩm
                </p>
                <h2 className="mt-2 text-2xl font-light text-white sm:text-3xl">
                  {brand.brandName}
                </h2>
              </div>
              <Link
                to={`/pod/${encodeURIComponent(brand.slug)}`}
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#BDBDBD] transition-colors hover:text-white"
              >
                Xem tất cả ({brand.models.length}) →
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-2.5 gap-y-3 sm:mt-7 sm:gap-x-[15px] sm:gap-y-[18px] md:grid-cols-3 lg:grid-cols-5">
              {related.map((rel) => (
                <div key={rel.id} className="h-full min-w-0">
                  <PodModelCard brand={brand} model={rel} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <DetailLightbox
        open={lightboxOpen}
        images={galleryImages}
        activeIndex={modelIndex}
        title={brand.brandName}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={handleSelectImageIndex}
      />
    </div>
  );
}
