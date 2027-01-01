import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '../ui/BrandLogo';
import { useSearchActions } from '../../context/ContentContext';
import { scrollToTopSmooth } from '../../utils/scroll';

interface DropdownLink {
  label: string;
  to: string;
}

interface NavItem {
  key: string;
  label: string;
  to: string;
  end?: boolean;
  children?: DropdownLink[];
}

const PRIMARY_NAV: NavItem[] = [
  { key: 'home', label: 'Trang chủ', to: '/', end: true },
  {
    key: 'pod',
    label: 'Pod',
    to: '/thu-vien?category=POD',
    children: [
      {
        label: 'Tất cả sản phẩm',
        to: '/thu-vien?category=POD',
      },
      {
        label: 'Sản phẩm nổi bật',
        to: '/thu-vien?category=POD&featured=1',
      },
    ],
  },
  {
    key: 'juice',
    label: 'Juice',
    to: '/thu-vien?category=JUICE',
    children: [
      {
        label: 'Tất cả sản phẩm',
        to: '/thu-vien?category=JUICE',
      },
      {
        label: 'Sản phẩm nổi bật',
        to: '/thu-vien?category=JUICE&featured=1',
      },
    ],
  },
  {
    key: 'accessories',
    label: 'OCC & Phụ kiện',
    to: '/thu-vien?category=PH%E1%BB%A4+KI%E1%BB%86N',
    children: [
      {
        label: 'Tất cả sản phẩm',
        to: '/thu-vien?category=PH%E1%BB%A4+KI%E1%BB%86N',
      },
      {
        label: 'Sản phẩm nổi bật',
        to: '/thu-vien?category=PH%E1%BB%A4+KI%E1%BB%86N&featured=1',
      },
    ],
  },
  { key: 'contact', label: 'Liên hệ', to: '/lien-he' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>('pod');
  const { setSearchOpen } = useSearchActions();
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      setOpenDropdown(null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isNavItemActive = (item: NavItem) => {
    const activeCat =
      location.pathname === '/thu-vien'
        ? new URLSearchParams(location.search).get('category')
        : null;
    if (item.key === 'home') return location.pathname === '/';
    if (item.key === 'contact') return location.pathname === '/lien-he';
    if (item.key === 'pod') {
      return location.pathname.startsWith('/pod') || activeCat === 'POD';
    }
    if (item.key === 'juice') {
      return location.pathname.startsWith('/juice') || activeCat === 'JUICE';
    }
    if (item.key === 'accessories') {
      return activeCat === 'PHỤ KIỆN';
    }
    return false;
  };

  // Đảm bảo bấm Logo hoặc "Trang chủ" luôn đóng menu và cuộn mượt về đầu trang nếu đang ở "/"
  const handleHomeNavigation = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    setOpenDropdown(null);
    if (location.pathname === '/' && !location.search && !location.hash) {
      e.preventDefault();
      scrollToTopSmooth(400);
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b bg-[#000000]/95 backdrop-blur-md transition-[padding,border-color] duration-200 lg:bg-[#000000] lg:backdrop-blur-none ${
          scrolled
            ? 'border-[#222222] pb-2.5 pt-[calc(0.625rem+env(safe-area-inset-top))] lg:py-3'
            : 'border-[#111111] pb-3 pt-[calc(0.75rem+env(safe-area-inset-top))] lg:py-4'
        }`}
      >
        <div
          ref={navRef}
          className="editorial-container flex items-center justify-between gap-3 sm:gap-4"
        >
          {/* Left: Circular Logo + Brand Name */}
          <Link
            to="/"
            onClick={handleHomeNavigation}
            aria-label="MT POD KOREA Trang chủ"
            className="min-w-0 shrink-0 transition-opacity hover:opacity-90"
          >
            <BrandLogo size="md" />
          </Link>

          {/* Right: 5 Primary Navigation Items + subtle search utility */}
          <div className="hidden items-center gap-7 lg:flex xl:gap-9">
            <nav className="flex items-center gap-7 xl:gap-9" aria-label="Điều hướng chính">
              {PRIMARY_NAV.map((item) => {
                const active = isNavItemActive(item);
                const hasDropdown = Boolean(item.children?.length);
                const isOpen = openDropdown === item.key;

                if (!hasDropdown) {
                  return (
                    <NavLink
                      key={item.key}
                      to={item.to}
                      end={item.end}
                      onClick={item.key === 'home' ? handleHomeNavigation : undefined}
                      className={`relative whitespace-nowrap py-2 text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                        active ? 'text-white' : 'text-white hover:text-[#BDBDBD]'
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-0 -bottom-0.5 h-px bg-white transition-transform duration-300 ${
                          active ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </NavLink>
                  );
                }

                return (
                  <div
                    key={item.key}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.key)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="relative inline-flex items-center gap-1.5 whitespace-nowrap py-2">
                      <Link
                        to={item.to}
                        onClick={() => setOpenDropdown(null)}
                        className={`text-[12px] font-medium uppercase tracking-[0.18em] transition-colors duration-200 ${
                          active || isOpen ? 'text-[#BDBDBD]' : 'text-white hover:text-[#BDBDBD]'
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(isOpen ? null : item.key)}
                        aria-label={`Mở menu con ${item.label}`}
                        aria-expanded={isOpen}
                        className="inline-flex items-center justify-center"
                      >
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-white' : 'text-[#BDBDBD]'
                          }`}
                        />
                      </button>
                      <span
                        className={`absolute inset-x-0 -bottom-0.5 h-px bg-white transition-transform duration-300 ${
                          active ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </div>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute right-0 top-full w-[224px] pt-3"
                        >
                          <div className="overflow-hidden border border-[#222222] bg-[#111111] shadow-2xl">
                            <div className="divide-y divide-[#222222]">
                              {item.children?.map((child) => (
                                <Link
                                  key={child.label}
                                  to={child.to}
                                  className="block whitespace-nowrap px-4 py-3 text-[12px] font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#222222]"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            <span className="h-4 w-px bg-[#222222]" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Tìm kiếm nội dung"
              title="Tìm kiếm (Ctrl+K)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#222222] bg-[#111111] text-white transition-colors duration-200 hover:border-white hover:text-[#BDBDBD]"
            >
              <Search className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile & Tablet Actions (minimum 44x44px tap targets) */}
          <div className="flex shrink-0 items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Tìm kiếm nội dung"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#222222] bg-[#111111] text-white transition-colors hover:border-white active:scale-95"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#222222] bg-[#111111] text-white transition-colors hover:border-white active:scale-95"
            >
              {mobileOpen ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Hamburger Drawer (safe-area aware, one-hand friendly) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex h-[100dvh] flex-col justify-between overflow-y-auto bg-[#000000] pb-[calc(2rem+env(safe-area-inset-bottom))] pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] pt-[calc(5.25rem+env(safe-area-inset-top))] lg:hidden"
          >
            <nav className="border-t border-[#222222]" aria-label="Điều hướng di động">
              {PRIMARY_NAV.map((item, idx) => {
                const hasDropdown = Boolean(item.children?.length);
                const isExpanded = mobileExpanded === item.key;

                return (
                  <div key={item.key} className="border-b border-[#222222]">
                    {hasDropdown ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setMobileExpanded(isExpanded ? null : item.key)}
                          aria-expanded={isExpanded}
                          className="flex min-h-[54px] w-full items-center justify-between py-4 text-left text-[15px] font-medium uppercase tracking-[0.18em] text-white active:bg-white/[0.04]"
                        >
                          <span>{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 text-[#BDBDBD] transition-transform duration-200 ${
                              isExpanded ? 'rotate-180 text-white' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="mb-3 space-y-1 border-l border-[#2A2A2E] pl-4">
                                {item.children?.map((child) => (
                                  <Link
                                    key={child.label}
                                    to={child.to}
                                    onClick={() => setMobileOpen(false)}
                                    className="flex min-h-[44px] items-center py-2.5 text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#D4D4D8] transition-colors hover:text-white active:text-white"
                                  >
                                    {child.label}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <NavLink
                        to={item.to}
                        end={item.end}
                        onClick={
                          item.key === 'home'
                            ? handleHomeNavigation
                            : () => setMobileOpen(false)
                        }
                        className="flex min-h-[54px] items-center justify-between py-4 text-[15px] font-medium uppercase tracking-[0.18em] text-white transition-colors hover:text-[#BDBDBD] active:bg-white/[0.04]"
                      >
                        <span>{item.label}</span>
                        <span className="tabular-nums text-[11px] text-[#BDBDBD]/60">
                          0{idx + 1}
                        </span>
                      </NavLink>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="mt-8 space-y-1.5 border-t border-[#222222] pt-5 text-[11px] uppercase tracking-[0.18em] text-[#BDBDBD]">
              <p>MT POD KOREA · Based in South Korea</p>
              <p className="text-white">MTPODKOREA.COM</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
