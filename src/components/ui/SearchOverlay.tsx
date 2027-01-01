import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Layers, Search, X } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { getCategoryLabel } from '../../data/catalog';

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, archiveItems } = useContent();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) {
      document.body.style.overflow = 'hidden';
      const id = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => {
        window.clearTimeout(id);
        document.body.style.overflow = '';
      };
    }
    setQuery('');
    document.body.style.overflow = '';
    return undefined;
  }, [searchOpen]);

  const trimmed = query.trim().toLowerCase();

  const matchedArchive = useMemo(() => {
    if (!trimmed) return archiveItems.slice(0, 3);
    return archiveItems.filter(
      (item) =>
        item.name.toLowerCase().includes(trimmed) ||
        item.code.toLowerCase().includes(trimmed) ||
        item.category.toLowerCase().includes(trimmed) ||
        getCategoryLabel(item.category).toLowerCase().includes(trimmed) ||
        item.material.toLowerCase().includes(trimmed) ||
        Boolean(item.brand?.toLowerCase().includes(trimmed)) ||
        Boolean(item.nicotine?.toLowerCase().includes(trimmed))
    );
  }, [archiveItems, trimmed]);

  const totalMatches = matchedArchive.length;

  const go = (to: string) => {
    setSearchOpen(false);
    navigate(to);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          key="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-obsidian/85 px-4 pt-20 backdrop-blur-xl sm:pt-28"
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-sm border border-white/15 bg-charcoal shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-silver" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm kiếm sản phẩm, mã sản phẩm..."
                className="w-full bg-transparent text-[15px] text-white placeholder:text-silver/50 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-[11px] uppercase tracking-[0.14em] text-silver hover:text-white"
                >
                  Xóa
                </button>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Đóng tìm kiếm"
                className="rounded-sm border border-white/10 p-1.5 text-silver transition-colors hover:border-white/30 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="max-h-[62vh] overflow-y-auto p-5">
              {totalMatches === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm text-silver">
                    Không tìm thấy nội dung phù hợp với từ khóa{' '}
                    <span className="text-white">“{query}”</span>.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {matchedArchive.length > 0 && (
                    <div>
                      <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.22em] text-silver/70">
                        <span className="inline-flex items-center gap-2">
                          <Layers className="h-3.5 w-3.5" />
                          Thư viện tư liệu
                        </span>
                        <span className="tabular-nums">{matchedArchive.length} mục</span>
                      </div>
                      <div className="space-y-1.5">
                        {matchedArchive.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => go(`/thu-vien/${encodeURIComponent(item.id)}`)}
                            className="group flex w-full items-center gap-4 rounded-sm border border-transparent p-2.5 text-left transition-colors hover:border-white/10 hover:bg-white/[0.04]"
                          >
                            <div className="product-image-frame h-12 w-12 rounded-[2px] bg-[#F4F4F6]">
                              <img
                                src={item.image}
                                alt={item.name}
                                decoding="async"
                                className="product-image-fit p-0.5"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="tabular-nums text-[10px] uppercase tracking-[0.18em] text-silver/70">
                                  {item.code}
                                </span>
                                <span className="text-[10px] text-silver/40">•</span>
                                <span className="truncate text-[10px] uppercase tracking-[0.16em] text-silver/70">
                                  {getCategoryLabel(item.category)}
                                </span>
                              </div>
                              <p className="mt-0.5 truncate text-sm font-medium text-white">
                                {item.name}
                              </p>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-silver/40 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/10 bg-obsidian/50 px-5 py-3 text-[10px] uppercase tracking-[0.18em] text-silver/60">
              <span>Tra cứu lưu trữ phi thương mại</span>
              <span>ESC để đóng</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
