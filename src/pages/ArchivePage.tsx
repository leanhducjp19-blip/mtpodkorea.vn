import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, RotateCcw, Search, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { Reveal } from '../components/ui/Reveal';
import { CatalogCard } from '../components/ui/CatalogCard';
import { useContent } from '../context/ContentContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CATALOG_CATEGORIES, CATEGORY_META, getCategoryLabel } from '../data/catalog';
import type { ArchiveCategory } from '../types/content';

const ITEMS_PER_PAGE = 12;
const ALL_FILTER = 'Tất cả';
const UNKNOWN_NIC_VALUE = '__unknown__';

export function ArchivePage() {
  const { archiveItems } = useContent();
  const [searchParams, setSearchParams] = useSearchParams();
  const gridTopRef = useRef<HTMLDivElement>(null);

  const paramCat = searchParams.get('category') || ALL_FILTER;
  const paramBrand = searchParams.get('brand') || ALL_FILTER;
  const paramNic = searchParams.get('nic') || ALL_FILTER;
  const paramQuery = searchParams.get('q') || '';
  const paramFeatured = searchParams.get('featured') === '1';
  const paramPage = Math.max(1, Number(searchParams.get('page')) || 1);

  const resolvedInitialCat = CATALOG_CATEGORIES.includes(
    paramCat as (typeof CATALOG_CATEGORIES)[number]
  )
    ? paramCat
    : ALL_FILTER;

  const [activeCategory, setActiveCategory] = useState<string>(resolvedInitialCat);
  const [activeBrand, setActiveBrand] = useState<string>(paramBrand);
  const [activeNicotine, setActiveNicotine] = useState<string>(paramNic);
  const [query, setQuery] = useState<string>(paramQuery);
  const [featuredOnly, setFeaturedOnly] = useState<boolean>(paramFeatured);
  const [currentPage, setCurrentPage] = useState<number>(paramPage);

  const isJuiceView = activeCategory === 'JUICE';
  const activeCategoryMeta =
    activeCategory !== ALL_FILTER ? CATEGORY_META[activeCategory as ArchiveCategory] : null;

  const pageHeading = activeCategoryMeta
    ? featuredOnly
      ? `Sản phẩm nổi bật · ${activeCategoryMeta.title}`
      : `Sản phẩm ${activeCategoryMeta.title}`
    : featuredOnly
      ? 'Sản phẩm nổi bật'
      : 'Sản phẩm';

  useDocumentTitle(
    `${pageHeading} — MT POD KOREA`,
    'Danh sách sản phẩm POD, JUICE và OCC & PHỤ KIỆN tại MT POD KOREA với tìm kiếm, bộ lọc và phân trang rõ ràng.'
  );

  // Sync local state when URL changes (e.g., clicking header nav links or back/forward)
  useEffect(() => {
    const c = searchParams.get('category') || ALL_FILTER;
    const nextCat = CATALOG_CATEGORIES.includes(c as (typeof CATALOG_CATEGORIES)[number])
      ? c
      : ALL_FILTER;
    setActiveCategory(nextCat);
    setActiveBrand(searchParams.get('brand') || ALL_FILTER);
    setActiveNicotine(searchParams.get('nic') || ALL_FILTER);
    setQuery(searchParams.get('q') || '');
    setFeaturedOnly(searchParams.get('featured') === '1');
    setCurrentPage(Math.max(1, Number(searchParams.get('page')) || 1));
  }, [searchParams]);

  const updateParams = (nextState: {
    category?: string;
    brand?: string;
    nic?: string;
    q?: string;
    featured?: boolean;
    page?: number;
  }) => {
    const category = nextState.category ?? activeCategory;
    const brand = nextState.brand ?? activeBrand;
    const nic = nextState.nic ?? activeNicotine;
    const q = nextState.q ?? query;
    const featured = nextState.featured ?? featuredOnly;
    const page = nextState.page ?? currentPage;

    const next = new URLSearchParams();
    if (category !== ALL_FILTER) next.set('category', category);
    if (brand !== ALL_FILTER) next.set('brand', brand);
    if (nic !== ALL_FILTER) next.set('nic', nic);
    if (q.trim()) next.set('q', q.trim());
    if (featured) next.set('featured', '1');
    if (page > 1) next.set('page', String(page));
    setSearchParams(next, { replace: true });
  };

  // Items in currently selected category (used to build real dynamic filter options)
  const categoryItems = useMemo(() => {
    if (activeCategory === ALL_FILTER) return archiveItems;
    return archiveItems.filter((item) => item.category === activeCategory);
  }, [archiveItems, activeCategory]);

  const brandOptions = useMemo(() => {
    const brands = new Set<string>();
    categoryItems.forEach((item) => {
      if (item.brand) brands.add(item.brand);
    });
    return Array.from(brands);
  }, [categoryItems]);

  const nicotineOptions = useMemo(() => {
    const nics = new Set<string>();
    let hasUnknown = false;
    categoryItems.forEach((item) => {
      if (item.nicotine) {
        nics.add(item.nicotine);
      } else if (activeCategory === 'JUICE') {
        hasUnknown = true;
      }
    });
    const list = Array.from(nics).map((value) => ({ value, label: value }));
    if (hasUnknown) {
      list.push({ value: UNKNOWN_NIC_VALUE, label: 'Chưa cập nhật' });
    }
    return list;
  }, [categoryItems, activeCategory]);

  const showSubFilters = brandOptions.length > 0 || nicotineOptions.length > 0;

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setActiveBrand(ALL_FILTER);
    setActiveNicotine(ALL_FILTER);
    setFeaturedOnly(false);
    setCurrentPage(1);
    updateParams({ category: cat, brand: ALL_FILTER, nic: ALL_FILTER, featured: false, page: 1 });
  };

  const handleBrandChange = (brand: string) => {
    setActiveBrand(brand);
    setCurrentPage(1);
    updateParams({ brand, page: 1 });
  };

  const handleNicotineChange = (nic: string) => {
    setActiveNicotine(nic);
    setCurrentPage(1);
    updateParams({ nic, page: 1 });
  };

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setCurrentPage(1);
    updateParams({ q: value, page: 1 });
  };

  const hasSubFilter =
    Boolean(query.trim()) || activeBrand !== ALL_FILTER || activeNicotine !== ALL_FILTER;
  const hasAnyFilter = hasSubFilter || featuredOnly || activeCategory !== ALL_FILTER;

  const handleResetFilters = () => {
    setQuery('');
    setActiveBrand(ALL_FILTER);
    setActiveNicotine(ALL_FILTER);
    setFeaturedOnly(false);
    setCurrentPage(1);
    if ((hasSubFilter || featuredOnly) && activeCategory !== ALL_FILTER) {
      updateParams({ brand: ALL_FILTER, nic: ALL_FILTER, q: '', featured: false, page: 1 });
    } else {
      setActiveCategory(ALL_FILTER);
      updateParams({
        category: ALL_FILTER,
        brand: ALL_FILTER,
        nic: ALL_FILTER,
        q: '',
        featured: false,
        page: 1,
      });
    }
  };

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categoryItems.filter((item) => {
      const matchFeatured = !featuredOnly || Boolean(item.isFeatured);
      const matchBrand = activeBrand === ALL_FILTER || item.brand === activeBrand;
      const matchNic =
        activeNicotine === ALL_FILTER ||
        (activeNicotine === UNKNOWN_NIC_VALUE
          ? !item.nicotine
          : item.nicotine === activeNicotine);
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.material.toLowerCase().includes(q) ||
        Boolean(item.brand?.toLowerCase().includes(q)) ||
        Boolean(item.nicotine?.toLowerCase().includes(q));
      return matchFeatured && matchBrand && matchNic && matchQuery;
    });
  }, [categoryItems, featuredOnly, activeBrand, activeNicotine, query]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const pagedItems = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredItems.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredItems, safePage]);

  const goToPage = (page: number) => {
    const target = Math.max(1, Math.min(totalPages, page));
    if (target === safePage) return;
    setCurrentPage(target);
    updateParams({ page: target });
    if (gridTopRef.current) {
      const offsetTop = gridTopRef.current.getBoundingClientRect().top + window.scrollY - 82;
      window.scrollTo({ top: Math.max(0, offsetTop), behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Unified Page Header & Controls shared across TẤT CẢ / POD / JUICE / OCC & PHỤ KIỆN
  return (
    <div className="min-h-screen bg-[#000000] pb-24 pt-28 sm:pt-36">
      <div className="editorial-container">
        {/* A. Main Page Title */}
        <Reveal>
          <h1 className="text-4xl font-light tracking-[-0.035em] text-white sm:text-5xl lg:text-[58px]">
            {pageHeading}
          </h1>
        </Reveal>

        {/* B. Horizontal Divider Line */}
        <div className="mt-7 h-px w-full bg-gradient-to-r from-[#BDBDBD]/60 via-[#222222] to-transparent" />

        {/* C. Category Filter Tabs, D. Search Box, Sub-filters & E. Result Summary */}
        <div ref={gridTopRef} className="flex flex-col gap-4 border-b border-[#222222] py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              {CATALOG_CATEGORIES.map((category) => {
                const active = activeCategory === category;
                const count =
                  category === ALL_FILTER
                    ? archiveItems.length
                    : archiveItems.filter((i) => i.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    className={`inline-flex items-center gap-2 border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? 'border-white bg-white text-[#000000]'
                        : 'border-[#222222] bg-[#111111] text-[#BDBDBD] hover:border-white hover:text-white'
                    }`}
                  >
                    <span>{getCategoryLabel(category)}</span>
                    <span
                      className={`tabular-nums text-[10px] ${
                        active ? 'text-[#000000]/70' : 'text-[#BDBDBD]/60'
                      }`}
                    >
                      ({count})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#BDBDBD]" />
              <input
                type="text"
                value={query}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={
                  isJuiceView ? 'Tìm tên Juice, hương vị, mã...' : 'Tìm tên sản phẩm, mã...'
                }
                aria-label={isJuiceView ? 'Tìm kiếm sản phẩm Juice' : 'Tìm kiếm sản phẩm'}
                className="h-10 w-full border border-[#222222] bg-[#111111] pl-10 pr-8 text-[13px] text-white placeholder:text-[#BDBDBD]/60 focus:border-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleSearchChange('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#BDBDBD] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {showSubFilters && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#1B1B1E] pt-3">
              {brandOptions.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#BDBDBD]/80">
                    Dòng:
                  </span>
                  {[ALL_FILTER, ...brandOptions].map((brand) => {
                    const active = activeBrand === brand;
                    return (
                      <button
                        key={brand}
                        type="button"
                        onClick={() => handleBrandChange(brand)}
                        className={`rounded-[2px] border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          active
                            ? 'border-white bg-white text-[#000000]'
                            : 'border-[#2A2A2E] bg-[#0D0D0F] text-[#BDBDBD] hover:border-white/70 hover:text-white'
                        }`}
                      >
                        {brand}
                      </button>
                    );
                  })}
                </div>
              )}

              {nicotineOptions.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10.5px] uppercase tracking-[0.16em] text-[#BDBDBD]/80">
                    Nicotine:
                  </span>
                  <button
                    type="button"
                    onClick={() => handleNicotineChange(ALL_FILTER)}
                    className={`rounded-[2px] border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                      activeNicotine === ALL_FILTER
                        ? 'border-white bg-white text-[#000000]'
                        : 'border-[#2A2A2E] bg-[#0D0D0F] text-[#BDBDBD] hover:border-white/70 hover:text-white'
                    }`}
                  >
                    Tất cả
                  </button>
                  {nicotineOptions.map((opt) => {
                    const active = activeNicotine === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleNicotineChange(opt.value)}
                        className={`tabular-nums rounded-[2px] border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                          active
                            ? 'border-white bg-white text-[#000000]'
                            : 'border-[#2A2A2E] bg-[#0D0D0F] text-[#BDBDBD] hover:border-white/70 hover:text-white'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#BDBDBD]">
            <span>
              {featuredOnly && (
                <span className="mr-2 font-medium text-white">SẢN PHẨM NỔI BẬT ·</span>
              )}
              Hiển thị <span className="tabular-nums text-white">{pagedItems.length}</span> /{' '}
              <span className="tabular-nums text-white">{filteredItems.length}</span> kết quả ·
              Trang <span className="tabular-nums text-white">{safePage}</span> /{' '}
              <span className="tabular-nums">{totalPages}</span>
            </span>
            {hasAnyFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-white underline-offset-4 hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Đặt lại bộ lọc</span>
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {pagedItems.length === 0 ? (
          <div className="py-24 text-center">
            <p className="text-lg font-light text-white">
              {featuredOnly && !hasSubFilter
                ? `Chưa có sản phẩm nổi bật trong ${activeCategoryMeta ? activeCategoryMeta.title : 'mục này'}.`
                : 'Không tìm thấy mẫu sản phẩm phù hợp.'}
            </p>
            <p className="mt-2 text-sm text-[#BDBDBD]">
              {featuredOnly && !hasSubFilter
                ? 'MT Pod korea sẽ cố gắng cập nhật sớm nhất cho ae nhé.'
                : 'Vui lòng thử từ khóa khác hoặc nhấn đặt lại bộ lọc.'}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-6 border border-white bg-white px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#000000] transition-colors hover:bg-[#BDBDBD]"
            >
              {featuredOnly && !hasSubFilter ? 'Xem tất cả sản phẩm' : 'Đặt lại bộ lọc'}
            </button>
          </div>
        ) : (
          <div
            className={
              isJuiceView
                ? 'mt-8 grid grid-cols-2 gap-x-[12px] gap-y-[14px] sm:gap-x-[15px] sm:gap-y-[18px] md:grid-cols-3 lg:grid-cols-5'
                : 'mt-10 grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
            }
          >
            {pagedItems.map((item, idx) => (
              <motion.div
                key={`${item.id}-${safePage}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.025, 0.25) }}
                className="h-full min-w-0"
              >
                <CatalogCard item={item} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label={`Phân trang ${pageHeading}`}
            className="mt-14 flex flex-wrap items-center justify-center gap-2 border-t border-[#222222] pt-8"
          >
            <button
              type="button"
              onClick={() => goToPage(safePage - 1)}
              disabled={safePage === 1}
              className="inline-flex h-10 items-center gap-1.5 border border-[#222222] bg-[#111111] px-4 text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:border-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Trước</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
              const active = pageNum === safePage;
              return (
                <button
                  key={pageNum}
                  type="button"
                  onClick={() => goToPage(pageNum)}
                  aria-current={active ? 'page' : undefined}
                  className={`tabular-nums flex h-10 w-10 items-center justify-center border text-[12px] font-medium transition-colors ${
                    active
                      ? 'border-white bg-white text-[#000000]'
                      : 'border-[#222222] bg-[#111111] text-[#BDBDBD] hover:border-white hover:text-white'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => goToPage(safePage + 1)}
              disabled={safePage === totalPages}
              className="inline-flex h-10 items-center gap-1.5 border border-[#222222] bg-[#111111] px-4 text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:border-white disabled:cursor-not-allowed disabled:opacity-35"
            >
              <span>Sau</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </nav>
        )}
      </div>
    </div>
  );
}
