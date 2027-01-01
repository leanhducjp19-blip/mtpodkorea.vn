import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { useCatalog } from '../context/ContentContext';
import { getCategoryLabel } from '../data/catalog';
import { getBrandCollectionByBrandId } from '../data/flavors';
import { getPodBrandByBrandId } from '../data/podCollections';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useSwipeGesture } from '../hooks/useSwipeGesture';
import { CatalogCard } from '../components/ui/CatalogCard';
import { DetailLightbox } from '../components/ui/DetailLightbox';

function isValidSpecValue(value?: string): value is string {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  return Boolean(normalized) && normalized !== 'đang cập nhật' && normalized !== 'chưa cập nhật';
}

const HIDDEN_SPEC_LABELS = new Set(['mã hồ sơ', 'số lượng ảnh']);

/**
 * Trang chi tiết OCC & PHỤ KIỆN — Luxury Minimalism dành riêng cho LINH KIỆN & PHỤ KIỆN:
 * - Ưu tiên nhận diện thương hiệu, loại linh kiện, thiết bị tương thích, điện trở, dung tích và quy cách.
 * - Ẩn hoàn toàn trường "Đang cập nhật", mã nội bộ và ghi chú kỹ thuật dành cho nhà phát triển.
 * - Giữ trọn thư viện thumbnail, chuyển ảnh trước/sau và Lightbox phóng to.
 */
export function CatalogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const archiveItems = useCatalog();

  const item = archiveItems.find((entry) => entry.id === id);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveImageIdx(0);
    setLightboxOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [id]);

  const galleryImages = item
    ? Array.from(
        new Set(
          item.gallery && item.gallery.length > 0
            ? [item.image, ...item.gallery]
            : [item.detailImage || item.image]
        )
      )
    : [];
  const hasGallery = galleryImages.length > 1;
  const safeActiveIdx = activeImageIdx < galleryImages.length ? activeImageIdx : 0;
  const activeImageSrc = galleryImages[safeActiveIdx] ?? item?.detailImage ?? item?.image ?? '';

  const showPrevImage = () => {
    if (!hasGallery) return;
    setActiveImageIdx((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  };

  const showNextImage = () => {
    if (!hasGallery) return;
    setActiveImageIdx((prev) => (prev + 1) % galleryImages.length);
  };

  const stageSwipe = useSwipeGesture({
    onSwipeLeft: showNextImage,
    onSwipeRight: showPrevImage,
  });

  useDocumentTitle(
    item
      ? `${item.name} — ${getCategoryLabel(item.category)} | MT POD KOREA`
      : 'Không tìm thấy sản phẩm — MT POD KOREA',
    item?.description
  );

  if (!item) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#000000] px-6 pt-28 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#8E8E93]">404</p>
        <h1 className="mt-4 text-3xl font-light text-white">Không tìm thấy sản phẩm này</h1>
        <Link
          to="/thu-vien"
          className="mt-8 inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000] transition-colors hover:bg-[#D4D4D8]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại sản phẩm</span>
        </Link>
      </div>
    );
  }

  const brandCollection =
    item.category === 'JUICE' ? getBrandCollectionByBrandId(item.id) : undefined;
  if (brandCollection) {
    return <Navigate to={`/juice/${encodeURIComponent(brandCollection.slug)}`} replace />;
  }
  const podCollection = item.category === 'POD' ? getPodBrandByBrandId(item.id) : undefined;
  if (podCollection) {
    return <Navigate to={`/pod/${encodeURIComponent(podCollection.slug)}`} replace />;
  }

  const categoryItems = archiveItems.filter((entry) => entry.category === item.category);
  const itemIdx = categoryItems.findIndex((entry) => entry.id === item.id);
  const prevItem = itemIdx > 0 ? categoryItems[itemIdx - 1] : undefined;
  const nextItem =
    itemIdx >= 0 && itemIdx < categoryItems.length - 1 ? categoryItems[itemIdx + 1] : undefined;
  const related = categoryItems.filter((entry) => entry.id !== item.id).slice(0, 5);

  const categoryLabel = getCategoryLabel(item.category);

  // Extract compatibility highlight if present in verified specs
  const compatibilitySpec = item.specs.find((s) =>
    s.label.toLowerCase().includes('tương thích')
  );

  // Build deduplicated, verified-only spec rows
  const specRows: { label: string; value: string }[] = [];
  const seenLabels = new Set<string>();
  const pushSpec = (label: string, value?: string) => {
    const key = label.trim().toLowerCase();
    if (HIDDEN_SPEC_LABELS.has(key) || seenLabels.has(key) || !isValidSpecValue(value)) return;
    seenLabels.add(key);
    specRows.push({ label, value: value.trim() });
  };

  pushSpec('Thương hiệu', item.brand);
  for (const spec of item.specs) {
    pushSpec(spec.label, spec.value);
  }
  pushSpec('Vật liệu', item.material);
  pushSpec('Hoàn thiện', item.finish);
  pushSpec('Kích thước', item.dimensions);
  pushSpec('Trọng lượng', item.weight);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#000000] pb-20 pt-[calc(5.25rem+env(safe-area-inset-top))] text-white sm:pb-24 sm:pt-32">
      <div className="editorial-container">
        {/* Top Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1D20] pb-4 sm:gap-4 sm:pb-5">
          <Link
            to={`/thu-vien?category=${encodeURIComponent(item.category)}`}
            className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#BDBDBD] transition-colors hover:text-white sm:min-h-0 sm:tracking-[0.18em]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Quay lại sản phẩm {categoryLabel}</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-[#7E7E85]"
          >
            <Link
              to={`/thu-vien?category=${encodeURIComponent(item.category)}`}
              className="hover:text-white"
            >
              {categoryLabel}
            </Link>
            <span>/</span>
            <span className="text-white">{item.name}</span>
          </nav>
        </div>

        {/* Main 2-Column Editorial Layout */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left: Product Image Stage + Multi-Image Thumbnails */}
          <div className="min-w-0 lg:col-span-6">
            <div
              {...(hasGallery ? stageSwipe : {})}
              className="product-image-frame aspect-square w-full touch-pan-y select-none border border-[#1E1E22] bg-[#0A0A0C]"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label="Xem ảnh kích thước lớn"
                className="absolute inset-0 flex h-full w-full cursor-zoom-in items-center justify-center p-3 focus:outline-none sm:p-5"
              >
                <img
                  src={activeImageSrc}
                  alt={`${item.name} — ảnh ${safeActiveIdx + 1}`}
                  decoding="async"
                  draggable={false}
                  className="product-image-fit"
                />
              </button>

              {hasGallery && (
                <>
                  <button
                    type="button"
                    onClick={showPrevImage}
                    aria-label="Ảnh trước"
                    className="absolute left-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/90 active:scale-95 sm:left-3 sm:h-10 sm:w-10"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={showNextImage}
                    aria-label="Ảnh tiếp theo"
                    className="absolute right-2 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/90 active:scale-95 sm:right-3 sm:h-10 sm:w-10"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </>
              )}

              <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                {hasGallery ? (
                  <span className="tabular-nums border border-white/15 bg-black/70 px-2.5 py-1 text-[10.5px] font-medium tracking-[0.14em] text-white backdrop-blur-sm">
                    {safeActiveIdx + 1} / {galleryImages.length}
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

            {hasGallery && (
              <div
                aria-label="Danh sách ảnh sản phẩm"
                className="mt-3 flex w-full max-w-full gap-2 overflow-x-auto pb-1.5"
              >
                {galleryImages.map((src, idx) => {
                  const active = idx === safeActiveIdx;
                  return (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`Chọn ảnh ${idx + 1}`}
                      aria-current={active ? 'true' : undefined}
                      className={`h-[68px] w-[68px] shrink-0 overflow-hidden border bg-[#0A0A0C] p-1 transition-all sm:h-[76px] sm:w-[76px] ${
                        active
                          ? 'border-white opacity-100'
                          : 'border-[#222226] opacity-55 hover:border-[#8E8E93] hover:opacity-100'
                      }`}
                    >
                      <img
                        src={src}
                        alt={`${item.name} — ảnh ${idx + 1}`}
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

          {/* Right: Component Identity, Compatibility Highlight & Verified Specs */}
          <div className="min-w-0 lg:col-span-6 lg:pt-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8E8E93]">
              {item.brand ? `${categoryLabel} · ${item.brand}` : categoryLabel}
            </p>
            <h1 className="mt-3 text-3xl font-light tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px] lg:leading-[1.1]">
              {item.name}
            </h1>

            {isValidSpecValue(item.description) && (
              <p className="mt-5 max-w-xl text-[15px] leading-[1.75] text-[#BDBDBD]">
                {item.description}
              </p>
            )}

            {/* Compatibility Callout for OCC & Replacement Parts */}
            {compatibilitySpec && isValidSpecValue(compatibilitySpec.value) && (
              <div className="mt-7 border border-[#242428] bg-[#0A0A0C] px-5 py-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8E8E93]">
                  Dòng thiết bị tương thích
                </p>
                <p className="mt-1.5 text-[16px] font-light tracking-[0.01em] text-white">
                  {compatibilitySpec.value}
                </p>
              </div>
            )}

            <div className="my-8 h-px w-full bg-[#1E1E22]" />

            {/* Verified Component Spec Table */}
            {specRows.length > 0 && (
              <div>
                <h2 className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#8E8E93]">
                  Thông số kỹ thuật
                </h2>
                <dl className="mt-4 divide-y divide-[#1D1D20] border-y border-[#1D1D20]">
                  {specRows.map((spec) => (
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
            )}

            {/* Minimal Prev / Next & Back Controls */}
            <div className="mt-10 space-y-3">
              {(prevItem || nextItem) && (
                <div className="flex flex-wrap items-center gap-3">
                  {prevItem && (
                    <Link
                      to={`/thu-vien/${encodeURIComponent(prevItem.id)}`}
                      className="inline-flex h-11 items-center gap-2 border border-[#2A2A2E] bg-[#0A0A0C] px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-white"
                    >
                      <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
                      <span className="max-w-[180px] truncate">{prevItem.name}</span>
                    </Link>
                  )}
                  {nextItem && (
                    <Link
                      to={`/thu-vien/${encodeURIComponent(nextItem.id)}`}
                      className="inline-flex h-11 items-center gap-2 border border-[#2A2A2E] bg-[#0A0A0C] px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-white"
                    >
                      <span className="max-w-[180px] truncate">{nextItem.name}</span>
                      <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                    </Link>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/thu-vien?category=${encodeURIComponent(item.category)}`}
                  className="inline-flex h-11 items-center gap-2 border border-white bg-white px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000] transition-colors hover:bg-[#D4D4D8]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Tất cả {categoryLabel}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Related Items */}
        {related.length > 0 && (
          <section className="mt-24 border-t border-[#1D1D20] pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#8E8E93]">
                  Cùng danh mục
                </p>
                <h2 className="mt-2 text-2xl font-light text-white sm:text-3xl">
                  Sản phẩm {categoryLabel} khác
                </h2>
              </div>
              <Link
                to={`/thu-vien?category=${encodeURIComponent(item.category)}`}
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#BDBDBD] transition-colors hover:text-white"
              >
                Xem tất cả ({categoryItems.length}) →
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {related.map((rel) => (
                <div key={rel.id} className="h-full min-w-0">
                  <CatalogCard item={rel} />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      <DetailLightbox
        open={lightboxOpen}
        images={galleryImages}
        activeIndex={safeActiveIdx}
        title={item.name}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setActiveImageIdx}
      />
    </div>
  );
}
