import { useEffect, useRef, type MouseEvent as ReactMouseEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Globe, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { scrollToTopSmooth } from '../../utils/scroll';

export function Footer() {
  const navigate = useNavigate();
  const location = useLocation();
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
    };
  }, []);

  const handleSectionLink = (sectionId: string) => {
    const scrollToTarget = () => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    if (scrollTimerRef.current !== null) {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = null;
    }

    if (location.pathname === '/') {
      scrollToTarget();
    } else {
      navigate('/');
      scrollTimerRef.current = window.setTimeout(() => {
        scrollToTarget();
        scrollTimerRef.current = null;
      }, 320);
    }
  };

  const handleHomeNavigation = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/' && !location.search && !location.hash) {
      e.preventDefault();
      scrollToTopSmooth(400);
    }
  };

  return (
    <footer className="border-t border-[#292929] bg-[#050505] pb-[calc(2.5rem+env(safe-area-inset-bottom))] pt-14 text-white sm:pt-20">
      <div className="editorial-container">
        <div className="grid gap-12 pb-14 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" onClick={handleHomeNavigation} aria-label="MT POD KOREA">
              <BrandLogo size="md" />
            </Link>
            <p className="mt-6 text-[14px] tracking-[0.04em] text-[#A0A0A0]">
              Sỉ &amp; Lẻ Pod Juice Korea
            </p>
          </div>

          {/* Navigation, Info & Contact Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 lg:pl-8">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                Danh mục
              </h3>
              <ul className="mt-4 space-y-1 text-[13.5px] text-[#A0A0A0] sm:mt-5 sm:space-y-3">
                <li>
                  <Link
                    to="/"
                    onClick={handleHomeNavigation}
                    className="inline-flex min-h-[38px] items-center transition-colors hover:text-white sm:min-h-0"
                  >
                    Trang chủ
                  </Link>
                </li>
                <li>
                  <Link
                    to="/thu-vien?category=POD"
                    className="inline-flex min-h-[38px] items-center transition-colors hover:text-white sm:min-h-0"
                  >
                    Pod System
                  </Link>
                </li>
                <li>
                  <Link
                    to="/thu-vien?category=JUICE"
                    className="inline-flex min-h-[38px] items-center transition-colors hover:text-white sm:min-h-0"
                  >
                    Juice
                  </Link>
                </li>
                <li>
                  <Link
                    to="/thu-vien?category=PH%E1%BB%A4+KI%E1%BB%86N"
                    className="inline-flex min-h-[38px] items-center transition-colors hover:text-white sm:min-h-0"
                  >
                    OCC &amp; Phụ kiện
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSectionLink('uu-dai')}
                    className="inline-flex min-h-[38px] items-center transition-colors hover:text-white sm:min-h-0"
                  >
                    Ưu đãi
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                Thông tin
              </h3>
              <ul className="mt-4 space-y-1 text-[13.5px] text-[#A0A0A0] sm:mt-5 sm:space-y-3">
                <li>
                  <button
                    type="button"
                    onClick={() => handleSectionLink('gioi-thieu-thuong-hieu')}
                    className="inline-flex min-h-[38px] items-center text-left transition-colors hover:text-white sm:min-h-0"
                  >
                    Giới thiệu thương hiệu
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSectionLink('chinh-sach-bao-hanh')}
                    className="inline-flex min-h-[38px] items-center text-left transition-colors hover:text-white sm:min-h-0"
                  >
                    Chính sách bảo hành
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => handleSectionLink('giao-hang-van-chuyen')}
                    className="inline-flex min-h-[38px] items-center text-left transition-colors hover:text-white sm:min-h-0"
                  >
                    Giao hàng &amp; vận chuyển ( 택배 )
                  </button>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white">
                Liên hệ
              </h3>
              <ul className="mt-5 space-y-3.5 text-[13.5px] text-[#A0A0A0]">
                <li className="flex items-start gap-2.5">
                  <User className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span className="text-white">Lương Mạnh Tiến - Founder &amp; Owner</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>
                    Facebook: <span className="text-white">Lương Mạnh Tiến</span>
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <a
                    href="https://zalo.me/0765427777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    Zalo: <span className="tabular-nums text-white">076542.7777</span>
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <span>Địa chỉ: Gwangju, South Korea</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-white" />
                  <a
                    href="https://mtpodkorea.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-white"
                  >
                    Web: <span className="text-white">MTPODKOREA.COM</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#292929] pt-8 text-center text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0] sm:flex-row sm:text-left">
          <p>© 2023 MT POD KOREA. ALL RIGHTS RESERVED.</p>
          <p>OFFICIAL WEBSITE • BASED IN SOUTH KOREA</p>
        </div>
      </div>
    </footer>
  );
}
