import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, RotateCcw, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { getBrandCollectionBySlug } from '../data/flavors';
import { useCatalog } from '../context/ContentContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { FlavorCard } from '../components/ui/FlavorCard';
import { RatingStars } from '../components/ui/RatingStars';

const ALL_GROUPS = 'Tất cả';

export function JuiceBrandPage() {
  const { brandSlug } = useParams<{ brandSlug: string }>();
  const archiveItems = useCatalog();

  const brand = brandSlug ? getBrandCollectionBySlug(brandSlug) : undefined;
  const archiveBrand = brand
    ? archiveItems.find((entry) => entry.id === brand.brandId)
    : undefined;

  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState<string>(ALL_GROUPS);
  const [posterOpen, setPosterOpen] = useState(false);

  // Reset local search/group when switching between brand URLs
  useEffect(() => {
    setQuery('');
    setActiveGroup(ALL_GROUPS);
    setPosterOpen(false);
  }, [brandSlug]);

  // Close overview poster lightbox on ESC and lock background scroll
  useEffect(() => {
    if (!posterOpen) return undefined;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPosterOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [posterOpen]);

  useDocumentTitle(
    brand ? `${brand.collectionTitle} — MT POD KOREA` : 'Không tìm thấy hãng JUICE — MT POD KOREA',
    brand?.summary
  );

  const filteredFlavors = useMemo(() => {
    if (!brand) return [];
    const q = query.trim().toLowerCase();
    return brand.flavors.filter((flavor) => {
      const matchGroup = activeGroup === ALL_GROUPS || flavor.group === activeGroup;
      const matchQuery =
        !q ||
        flavor.name.toLowerCase().includes(q) ||
        flavor.code.toLowerCase().includes(q) ||
        Boolean(flavor.englishName?.toLowerCase().includes(q)) ||
        Boolean(flavor.group?.toLowerCase().includes(q)) ||
        Boolean(flavor.note?.toLowerCase().includes(q));
      return matchGroup && matchQuery;
    });
  }, [brand, query, activeGroup]);

  if (!brand) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#000000] px-6 pt-28 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#BDBDBD]">404 / JUICE</p>
        <h1 className="mt-4 text-3xl font-light text-white">Không tìm thấy bộ sưu tập hãng này</h1>
        <p className="mt-3 max-w-md text-sm text-[#BDBDBD]">
          Đường dẫn hãng JUICE không tồn tại hoặc chưa được cập nhật.
        </p>
        <Link
          to="/thu-vien?category=JUICE"
          className="mt-8 inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#000000] transition-colors hover:bg-[#BDBDBD]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại 12 hãng JUICE</span>
        </Link>
      </div>
    );
  }

  const hasFilters = Boolean(query.trim()) || activeGroup !== ALL_GROUPS;
  const overviewPoster = archiveBrand?.detailImage || archiveBrand?.image;

  return (
    <div className="min-h-screen bg-[#000000] pb-20 pt-[calc(5.25rem+env(safe-area-inset-top))] text-white sm:pb-24 sm:pt-[104px]">
      <div className="mx-auto w-full max-w-[1440px] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-5 lg:px-[18px]">
        {/* Breadcrumb & Back link */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1D20] pb-3.5 sm:pb-4">
          <Link
            to="/thu-vien?category=JUICE"
            className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#BDBDBD] transition-colors hover:text-white sm:min-h-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Quay lại 12 hãng JUICE</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.14em] text-[#8E8E8E]"
          >
            <Link to="/thu-vien?category=JUICE" className="hover:text-white">
              JUICE
            </Link>
            <span>/</span>
            <span className="text-white">{brand.brandName}</span>
          </nav>
        </div>

        {/* Brand Collection Header */}
        <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#9A9AA0]">
              <span>JUICE</span>
              <span className="h-px w-5 bg-[#4A4A50]" />
              <span className="text-white">{brand.brandName}</span>
            </div>

            <h1 className="text-3xl font-light tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px]">
              {brand.collectionTitle}
            </h1>

            {brand.summary && (
              <p className="mt-3 text-[14px] leading-relaxed text-[#BDBDBD] sm:text-[15px]">
                {brand.summary}
              </p>
            )}

            {/* Verified brand specs strip */}
            <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px]">
              <span className="tabular-nums rounded-[3px] border border-[#2A2A2E] bg-[#0E0E10] px-3 py-1.5 text-[#E4E4E7]">
                <span className="text-[#8E8E8E]">Số hương vị: </span>
                <strong className="font-semibold text-white">{brand.flavors.length}</strong>
              </span>
              {brand.defaultNicotine && (
                <span className="tabular-nums rounded-[3px] border border-[#2A2A2E] bg-[#0E0E10] px-3 py-1.5 text-[#E4E4E7]">
                  <span className="text-[#8E8E8E]">Nicotine: </span>
                  <strong className="font-semibold text-white">{brand.defaultNicotine}</strong>
                </span>
              )}
              {brand.defaultVolume && (
                <span className="tabular-nums rounded-[3px] border border-[#2A2A2E] bg-[#0E0E10] px-3 py-1.5 text-[#E4E4E7]">
                  <span className="text-[#8E8E8E]">Dung tích: </span>
                  <strong className="font-semibold text-white">{brand.defaultVolume}</strong>
                </span>
              )}
              {brand.defaultRatio && (
                <span className="tabular-nums rounded-[3px] border border-[#2A2A2E] bg-[#0E0E10] px-3 py-1.5 text-[#E4E4E7]">
                  <span className="text-[#8E8E8E]">Tỷ lệ: </span>
                  <strong className="font-semibold text-white">{brand.defaultRatio}</strong>
                </span>
              )}
              {typeof brand.defaultCooling === 'number' && (
                <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#2A2A2E] bg-[#0E0E10] px-3 py-1.5 text-[#8E8E8E]">
                  <span>Độ lạnh:</span>
                  <RatingStars
                    value={brand.defaultCooling}
                    size="xs"
                    tone="dark"
                    showValue={false}
                    label="Độ lạnh"
                  />
                </span>
              )}
              {typeof brand.defaultSweetness === 'number' && (
                <span className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#2A2A2E] bg-[#0E0E10] px-3 py-1.5 text-[#8E8E8E]">
                  <span>Độ ngọt:</span>
                  <RatingStars
                    value={brand.defaultSweetness}
                    size="xs"
                    tone="dark"
                    showValue={false}
                    label="Độ ngọt"
                  />
                </span>
              )}
            </div>
          </div>

          {overviewPoster && brand.flavors.length > 0 && (
            <button
              type="button"
              onClick={() => setPosterOpen(true)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-[4px] border border-[#2E2E33] bg-[#0E0E10] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-white lg:self-end"
            >
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Xem bảng tổng hợp HD</span>
            </button>
          )}
        </div>

        {/* If brand has no individual flavor images yet (e.g. Usalt Super 60mg) */}
        {brand.flavors.length === 0 ? (
          <div className="mt-10 grid gap-8 border-t border-[#1D1D20] pt-10 lg:grid-cols-12 lg:items-start">
            {overviewPoster && (
              <div className="lg:col-span-6">
                <div className="overflow-hidden rounded-[8px] border border-[#222226] bg-[#0A0A0C]">
                  <img
                    src={overviewPoster}
                    alt={`${brand.brandName} — Bảng tổng hợp`}
                    decoding="async"
                    className="block h-auto w-full object-contain"
                  />
                </div>
              </div>
            )}
            <div className="lg:col-span-6">
              <div className="rounded-[6px] border border-[#26262A] bg-[#0D0D0F] p-6 sm:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9A9AA0]">
                  Đang cập nhật dữ liệu hương vị
                </p>
                <h2 className="mt-3 text-2xl font-light text-white">
                  Chưa có bộ ảnh lẻ từng hương vị của {brand.brandName}
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-[#BDBDBD]">
                  Hệ thống không tự tạo dữ liệu hoặc ảnh giả. Hiện trang này đang giữ nguyên bảng
                  tổng hợp gốc bạn đã cung cấp; ngay khi có ảnh từng vị, chỉ cần bổ sung vào{' '}
                  <code className="text-white">src/data/flavors.ts</code> là toàn bộ thẻ hương vị
                  sẽ tự hiển thị.
                </p>
                <Link
                  to="/thu-vien?category=JUICE"
                  className="mt-6 inline-flex items-center gap-2 rounded-[4px] border border-white bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#000000] transition-colors hover:bg-[#D4D4D8]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Quay lại 12 hãng JUICE</span>
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Search & Sub-group Toolbar */}
            <div className="mt-8 flex flex-col gap-3 border-y border-[#1D1D20] py-4">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                {/* Group tabs (only rendered when brand has multiple sub-lines) */}
                <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
                  {brand.groups && brand.groups.length > 0 ? (
                    [ALL_GROUPS, ...brand.groups].map((group) => {
                      const active = activeGroup === group;
                      const count =
                        group === ALL_GROUPS
                          ? brand.flavors.length
                          : brand.flavors.filter((f) => f.group === group).length;
                      return (
                        <button
                          key={group}
                          type="button"
                          onClick={() => setActiveGroup(group)}
                          className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[3px] border px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.1em] transition-colors sm:min-h-0 ${
                            active
                              ? 'border-white bg-white text-[#000000]'
                              : 'border-[#2A2A2E] bg-[#0B0B0D] text-[#BDBDBD] hover:border-white/70 hover:text-white'
                          }`}
                        >
                          <span>{group}</span>
                          <span
                            className={`tabular-nums text-[10px] ${
                              active ? 'text-[#000000]/70' : 'text-[#8E8E8E]'
                            }`}
                          >
                            ({count})
                          </span>
                        </button>
                      );
                    })
                  ) : (
                    <p className="text-[11.5px] uppercase tracking-[0.08em] text-[#9A9AA0]">
                      HIỂN THỊ{' '}
                      <span className="tabular-nums font-medium text-white">
                        {filteredFlavors.length}
                      </span>{' '}
                      / <span className="tabular-nums font-medium text-white">{brand.flavors.length}</span>{' '}
                      HƯƠNG VỊ
                    </p>
                  )}
                </div>

                {/* Search input scoped strictly to current brand (16px on mobile avoids iOS zoom) */}
                <div className="relative w-full lg:w-80">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9A9AA0]" />
                  <input
                    type="text"
                    enterKeyHint="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={`Tìm hương vị trong ${brand.brandName}...`}
                    aria-label={`Tìm hương vị trong ${brand.brandName}`}
                    className="h-11 w-full rounded-[3px] border border-[#2A2A2E] bg-[#0B0B0D] pl-9 pr-11 text-[16px] text-white placeholder:text-[#7E7E85] focus:border-white focus:outline-none sm:h-9 sm:pr-8 sm:text-[12.5px]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Xóa từ khóa tìm kiếm"
                      className="absolute right-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center text-[#9A9AA0] hover:text-white sm:h-9 sm:w-9"
                    >
                      <X className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {(hasFilters || (brand.groups && brand.groups.length > 0)) && (
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-[#9A9AA0]">
                  <span>
                    Hiển thị{' '}
                    <span className="tabular-nums text-white">{filteredFlavors.length}</span> /{' '}
                    <span className="tabular-nums text-white">{brand.flavors.length}</span> hương vị
                  </span>
                  {hasFilters && (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        setActiveGroup(ALL_GROUPS);
                      }}
                      className="inline-flex items-center gap-1 text-white hover:underline"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Đặt lại tìm kiếm</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Flavor Grid: Desktop 5 cols / Tablet 3 cols / Mobile 2 cols */}
            {filteredFlavors.length === 0 ? (
              <div className="py-24 text-center">
                <p className="text-lg font-light text-white">
                  Không tìm thấy hương vị phù hợp trong {brand.brandName}.
                </p>
                <p className="mt-2 text-sm text-[#9A9AA0]">
                  Thử từ khóa khác hoặc đặt lại để xem đủ {brand.flavors.length} hương vị.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setActiveGroup(ALL_GROUPS);
                  }}
                  className="mt-6 rounded-[4px] border border-white bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#000000] transition-colors hover:bg-[#D4D4D8]"
                >
                  Xem toàn bộ hương vị
                </button>
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-2 gap-x-2.5 gap-y-3 sm:mt-6 sm:gap-x-[15px] sm:gap-y-[18px] md:grid-cols-3 lg:grid-cols-5">
                {filteredFlavors.map((flavor) => (
                  <div key={flavor.id} className="h-full min-w-0">
                    <FlavorCard brand={brand} flavor={flavor} />
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Overview HD Poster Lightbox */}
      <AnimatePresence>
        {posterOpen && overviewPoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setPosterOpen(false)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/92 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-sm sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90dvh] w-full max-w-3xl overflow-auto rounded-[8px] border border-[#2E2E33] bg-[#0A0A0C]"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#222226] bg-[#0A0A0C]/95 px-4 py-2.5 backdrop-blur-sm">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white">
                  {brand.brandName} — Bảng tổng hợp HD
                </p>
                <button
                  type="button"
                  onClick={() => setPosterOpen(false)}
                  aria-label="Đóng bảng tổng hợp"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2E2E33] text-[#BDBDBD] hover:border-white hover:text-white sm:h-9 sm:w-9"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={overviewPoster}
                alt={`${brand.brandName} — Bảng tổng hợp HD`}
                decoding="async"
                className="block h-auto w-full object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
