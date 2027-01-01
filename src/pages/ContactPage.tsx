import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Globe, MapPin } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

/**
 * Cấu hình đường dẫn liên hệ chính thức — MT POD KOREA.
 */
const FACEBOOK_URL = 'https://www.facebook.com/share/19QEdkxf1u/?mibextid=wwXIfr';
const ZALO_URL = 'https://zalo.me/0765427777';
const INSTAGRAM_URL = 'https://www.instagram.com/manhtien_241?dmpr=Z3N2dm5pZ3l5N2g3&utm_source=qr';
const LOCATION_URL =
  'https://www.google.com/maps/search/?api=1&query=Gwangju%2C%20South%20Korea';
const WEBSITE_URL = 'https://MTPODKOREA.COM';

interface ContactCardData {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: ReactNode;
  gridSpanClass: string;
  isUnconfigured?: boolean;
}

function FacebookIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function ZaloIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      <path d="M9.5 9.25h5l-5 5.5h5" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const CONTACT_CARDS: ContactCardData[] = [
  {
    id: 'facebook',
    label: 'FACEBOOK',
    value: 'Lương Mạnh Tiến',
    href: FACEBOOK_URL,
    icon: <FacebookIcon />,
    gridSpanClass: 'lg:col-span-2',
  },
  {
    id: 'zalo',
    label: 'ZALO',
    value: '076542.7777',
    href: ZALO_URL,
    icon: <ZaloIcon />,
    gridSpanClass: 'lg:col-span-2',
  },
  {
    id: 'instagram',
    label: 'INSTAGRAM',
    value: 'Lương Mạnh Tiến',
    href: INSTAGRAM_URL,
    icon: <InstagramIcon />,
    gridSpanClass: 'lg:col-span-2',
    isUnconfigured: !INSTAGRAM_URL.trim(),
  },
  {
    id: 'location',
    label: 'LOCATION',
    value: 'Gwangju, South Korea',
    href: LOCATION_URL,
    icon: <MapPin className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />,
    gridSpanClass: 'lg:col-span-3',
  },
  {
    id: 'website',
    label: 'OFFICIAL WEBSITE',
    value: 'MTPODKOREA.COM',
    href: WEBSITE_URL,
    icon: <Globe className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />,
    gridSpanClass: 'sm:col-span-2 lg:col-span-3',
  },
];

export function ContactPage() {
  useDocumentTitle(
    'Liên hệ — MT POD KOREA',
    'Kết nối trực tiếp với Founder & Owner Lương Mạnh Tiến của MT POD KOREA qua Facebook, Zalo, Instagram, Google Maps và website chính thức.'
  );

  const [instagramNotice, setInstagramNotice] = useState(false);

  return (
    <div className="min-h-screen bg-[#000000] pb-20 pt-[calc(5.75rem+env(safe-area-inset-top))] text-white sm:pb-32 sm:pt-36">
      <div className="editorial-container">
        {/* A. Intro Section */}
        <Reveal className="max-w-4xl">
          <div className="mb-5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#A0A0A0] sm:mb-6 sm:tracking-[0.26em]">
            <span>GET IN TOUCH</span>
            <span className="h-px w-8 bg-[#3A3A3E]" />
            <span className="text-white">MT POD KOREA</span>
          </div>

          <h1 className="text-[30px] font-light leading-[1.18] tracking-[-0.03em] text-white sm:text-5xl lg:text-[60px] lg:leading-[1.12]">
            Liên hệ ngay để nhận ưu đãi nhé anh em{' '}
            <motion.img
              src="./images/contact-mascot.png"
              alt="MT POD KOREA mascot"
              decoding="async"
              initial={{ opacity: 0, scale: 0.88, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="ml-1 inline-block h-10 w-10 shrink-0 object-contain align-[-0.18em] sm:ml-2 sm:h-14 sm:w-14 lg:h-[68px] lg:w-[68px]"
            />
          </h1>

          <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-[#BDBDBD] sm:text-[16.5px]">
            Nhấp vào các liên kết ở dưới để liên hệ ngay anh em nhé!
          </p>
        </Reveal>

        <div className="mt-12 h-px w-full bg-gradient-to-r from-[#BDBDBD]/45 via-[#222222] to-transparent sm:mt-14" />

        {/* B. Founder Feature Card */}
        <Reveal delay={0.06} className="mt-12 sm:mt-14">
          <section
            aria-label="Thông tin Founder & Owner"
            className="relative overflow-hidden border border-[#242428] bg-[#0A0A0C] px-5 py-8 sm:px-12 sm:py-14 lg:px-16 lg:py-16"
          >
            {/* Subtle architectural corner lines */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 h-8 w-8 border-l border-t border-white/25"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 h-8 w-8 border-r border-t border-white/25"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 h-8 w-8 border-b border-l border-white/25"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 h-8 w-8 border-b border-r border-white/25"
            />

            <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="lg:col-span-7">
                <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#8E8E93]">
                  FOUNDER &amp; OWNER
                </p>
                <h2 className="mt-3 text-3xl font-light tracking-[0.06em] text-white sm:text-4xl lg:text-[48px] lg:leading-[1.12]">
                  LƯƠNG MẠNH TIẾN
                </h2>
              </div>

              <div className="border-t border-[#222226] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                <div className="space-y-2.5 text-[12px] font-medium uppercase tracking-[0.24em]">
                  <p className="text-white">FOUNDER &amp; OWNER</p>
                  <p className="text-[#BDBDBD]">MT POD KOREA</p>
                  <p className="text-[#7E7E85]">BASED IN SOUTH KOREA</p>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* C. 5 Official Contact Link Cards (Desktop: 3 top / 2 bottom) */}
        <section aria-label="Kênh liên hệ chính thức" className="mt-6 sm:mt-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
            {CONTACT_CARDS.map((card, index) => {
              const cardContent = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <span className="inline-flex h-11 w-11 items-center justify-center border border-[#2C2C32] bg-[#111114] text-white transition-colors duration-300 group-hover:border-white/50 group-hover:bg-[#19191D]">
                      {card.icon}
                    </span>

                    <ArrowUpRight
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                        card.isUnconfigured
                          ? 'text-[#63636A] group-hover:text-[#BDBDBD]'
                          : 'text-[#8E8E93] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white'
                      }`}
                    />
                  </div>

                  <div className="mt-7 sm:mt-12">
                    <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#8E8E93] transition-colors duration-300 group-hover:text-[#BDBDBD]">
                      {card.label}
                    </p>
                    <p className="mt-2 break-words text-[18px] font-light tracking-[-0.01em] text-white sm:text-[21px]">
                      {card.value}
                    </p>
                    {card.isUnconfigured && instagramNotice && (
                      <p className="mt-2.5 text-[12px] leading-relaxed text-[#A0A0A0]">
                        Liên kết Instagram đang chờ cập nhật đường dẫn chính thức.
                      </p>
                    )}
                  </div>
                </>
              );

              return (
                <Reveal
                  key={card.id}
                  delay={0.08 + index * 0.04}
                  className={card.gridSpanClass}
                >
                  {card.isUnconfigured ? (
                    <button
                      type="button"
                      onClick={() => setInstagramNotice((prev) => !prev)}
                      className="group flex h-full w-full cursor-pointer flex-col justify-between border border-[#222226] bg-[#0A0A0C] p-6 text-left transition-all duration-300 hover:border-[#4A4A52] hover:bg-[#101014] sm:p-8"
                    >
                      {cardContent}
                    </button>
                  ) : (
                    <a
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex h-full cursor-pointer flex-col justify-between border border-[#222226] bg-[#0A0A0C] p-6 transition-all duration-300 hover:border-white/55 hover:bg-[#111115] sm:p-8"
                    >
                      {cardContent}
                    </a>
                  )}
                </Reveal>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
