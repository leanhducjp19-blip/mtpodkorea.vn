import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Image as ImageIcon, RotateCcw, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { getPodBrandBySlug } from '../data/podCollections';
import { useCatalog } from '../context/ContentContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { PodModelCard } from '../components/ui/PodModelCard';

export function PodBrandPage() {
  const { brandSlug } = useParams<{ brandSlug: string }>();
  const archiveItems = useCatalog();

  const brand = brandSlug ? getPodBrandBySlug(brandSlug) : undefined;
  const archiveBrand = brand
    ? archiveItems.find((entry) => entry.id === brand.brandId)
    : undefined;

  const [query, setQuery] = useState('');
  const [posterOpen, setPosterOpen] = useState(false);

  useEffect(() => {
    setQuery('');
    setPosterOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [brandSlug]);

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
    brand ? `${brand.collectionTitle} — MT POD KOREA` : 'Không tìm thấy dòng POD — MT POD KOREA',
    brand ? `Bộ sưu tập ${brand.models.length} mẫu ảnh của ${brand.brandName}.` : undefined
  );

  const filteredModels = useMemo(() => {
    if (!brand) return [];
    const q = query.trim().toLowerCase();
    if (!q) return brand.models;
    return brand.models.filter(
      (model) =>
        model.name.toLowerCase().includes(q) ||
        model.fileName.toLowerCase().includes(q) ||
        model.code.toLowerCase().includes(q)
    );
  }, [brand, query]);

  if (!brand) {
    return (
      <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#000000] px-6 pt-28 text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#BDBDBD]">404 / POD</p>
        <h1 className="mt-4 text-3xl font-light text-white">Không tìm thấy hãng POD này</h1>
        <p className="mt-3 max-w-md text-sm text-[#BDBDBD]">
          Đường dẫn dòng POD không tồn tại hoặc chưa được cập nhật.
        </p>
        <Link
          to="/thu-vien?category=POD"
          className="mt-8 inline-flex items-center gap-2 border border-white bg-white px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#000000] transition-colors hover:bg-[#BDBDBD]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Quay lại danh sách POD</span>
        </Link>
      </div>
    );
  }

  const hasFilters = Boolean(query.trim());
  const overviewPoster = archiveBrand?.detailImage || archiveBrand?.image;

  return (
    <div className="min-h-screen bg-[#000000] pb-20 pt-[calc(5.25rem+env(safe-area-inset-top))] text-white sm:pb-24 sm:pt-[104px]">
      <div className="mx-auto w-full max-w-[1440px] pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] sm:px-5 lg:px-[18px]">
        {/* Breadcrumb & Back link */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1D1D20] pb-3.5 sm:pb-4">
          <Link
            to="/thu-vien?category=POD"
            className="inline-flex min-h-[44px] items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#BDBDBD] transition-colors hover:text-white sm:min-h-0"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Quay lại danh sách POD</span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.14em] text-[#8E8E8E]"
          >
            <Link to="/thu-vien?category=POD" className="hover:text-white">
              POD
            </Link>
            <span>/</span>
            <span className="text-white">{brand.brandName}</span>
          </nav>
        </div>

        {/* Collection Header */}
        <div className="mt-7 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-[#9A9AA0]">
              <span>POD</span>
              <span className="h-px w-5 bg-[#4A4A50]" />
              <span className="text-white">{brand.brandName}</span>
            </div>

            <h1 className="text-3xl font-light tracking-[-0.03em] text-white sm:text-4xl lg:text-[46px]">
              {brand.collectionTitle}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px]">
              <span className="tabular-nums rounded-[3px] border border-[#2A2A2E] bg-[#0E0E10] px-3 py-1.5 text-[#E4E4E7]">
                <span className="text-[#8E8E8E]">Số mẫu ảnh: </span>
                <strong className="font-semibold text-white">{brand.models.length}</strong>
              </span>
            </div>
          </div>

          {overviewPoster && brand.models.length > 0 && (
            <button
              type="button"
              onClick={() => setPosterOpen(true)}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-[4px] border border-[#2E2E33] bg-[#0E0E10] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:border-white lg:self-end"
            >
              <ImageIcon className="h-3.5 w-3.5" />
              <span>Xem ảnh đại diện</span>
            </button>
          )}
        </div>

        {/* Search Toolbar */}
        <div className="mt-8 flex flex-col gap-3 border-y border-[#1D1D20] py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-[11.5px] uppercase tracking-[0.08em] text-[#9A9AA0]">
            <span>
              HIỂN THỊ{' '}
              <span className="tabular-nums font-medium text-white">{filteredModels.length}</span>{' '}
              / <span className="tabular-nums font-medium text-white">{brand.models.length}</span>{' '}
              MẪU
            </span>
            {hasFilters && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="inline-flex items-center gap-1 text-[11px] text-white hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Đặt lại tìm kiếm</span>
              </button>
            )}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9A9AA0]" />
            <input
              type="text"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Tìm mẫu trong ${brand.brandName}...`}
              aria-label={`Tìm mẫu trong ${brand.brandName}`}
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

        {/* Model Grid: Desktop 5 cols / Tablet 3 cols / Mobile 2 cols */}
        {filteredModels.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-lg font-light text-white">
              Không tìm thấy mẫu phù hợp trong {brand.brandName}.
            </p>
            <p className="mt-2 text-sm text-[#9A9AA0]">
              Thử từ khóa khác hoặc đặt lại để xem đủ {brand.models.length} mẫu.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-6 rounded-[4px] border border-white bg-white px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#000000] transition-colors hover:bg-[#D4D4D8]"
            >
              Xem toàn bộ mẫu
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-x-2.5 gap-y-3 sm:mt-6 sm:gap-x-[15px] sm:gap-y-[18px] md:grid-cols-3 lg:grid-cols-5">
            {filteredModels.map((model) => (
              <div key={model.id} className="h-full min-w-0">
                <PodModelCard brand={brand} model={model} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Overview Image Lightbox */}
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
                  {brand.brandName} — Ảnh đại diện
                </p>
                <button
                  type="button"
                  onClick={() => setPosterOpen(false)}
                  aria-label="Đóng ảnh đại diện"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#2E2E33] text-[#BDBDBD] hover:border-white hover:text-white sm:h-9 sm:w-9"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={overviewPoster}
                alt={`${brand.brandName} — Ảnh đại diện`}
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
