import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ArchiveItem } from '../../types/content';
import { getCategoryLabel } from '../../data/catalog';
import { getBrandCollectionByBrandId } from '../../data/flavors';
import { getPodBrandByBrandId } from '../../data/podCollections';
import { RatingStars } from './RatingStars';

interface CatalogCardProps {
  item: ArchiveItem;
}

/** Biểu tượng chiếc lá tối giản ở góc dưới bên phải thẻ JUICE (đúng ảnh mẫu) */
function JuiceCornerGlyph() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-[#333338]"
    >
      <path
        d="M8.5 16.5C7 14 7.8 9.2 19 6C16.2 17 11.4 18 8.5 16.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 16.5L4.5 19"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8.5 16.5L6.5 20.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M8.5 16.5L4.5 16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M12.5 9.8L14.2 12.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M10.2 13.8L12.6 15.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Khung sản phẩm Catalog chuẩn:
 * - Danh mục JUICE: đúng bố cục mẫu với đúng ảnh gốc nguyên bản (object-contain, giữ nguyên tỷ lệ):
 *   1. Ảnh sản phẩm ở phía trên (không cắt, không kéo giãn, không bộ lọc/lớp phủ)
 *   2. Phần thông tin nền trắng: JUICE → Tên đậm → Nicotine / Độ lạnh / Độ ngọt
 *   3. Đường kẻ phân cách ngang
 *   4. Hàng dưới cùng: XEM CHI TIẾT bên trái + biểu tượng chiếc lá bên phải
 * - Danh mục POD & PHỤ KIỆN: giữ nguyên thiết kế hiện tại.
 */
export function CatalogCard({ item }: CatalogCardProps) {
  const isJuice = item.category === 'JUICE';
  const isPod = item.category === 'POD';
  const brandCollection = isJuice ? getBrandCollectionByBrandId(item.id) : undefined;
  const podCollection = isPod ? getPodBrandByBrandId(item.id) : undefined;
  const detailPath = brandCollection
    ? `/juice/${encodeURIComponent(brandCollection.slug)}`
    : podCollection
      ? `/pod/${encodeURIComponent(podCollection.slug)}`
      : `/thu-vien/${encodeURIComponent(item.id)}`;

  if (isJuice) {
    return (
      <Link
        to={detailPath}
        className="group flex h-full flex-col overflow-hidden rounded-[8px] bg-white text-[#0A0A0A] ring-1 ring-white/10 transition-shadow duration-200 hover:ring-white/60"
      >
        {/* PHẦN 1 – Hình ảnh sản phẩm gốc (giữ nguyên tỷ lệ, object-contain, không cắt hay phóng to) */}
        <div className="product-image-frame aspect-[227/225] bg-white">
          <img
            src={item.image}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="product-image-fit"
          />
        </div>

        {/* PHẦN 2 – Thông tin sản phẩm (nền trắng, padding & chiều cao đồng nhất) */}
        <div className="flex min-w-0 flex-1 flex-col bg-white px-2.5 pb-2.5 pt-2 sm:px-3.5 sm:pb-3 sm:pt-3">
          {/* Danh mục */}
          <span className="text-[10px] font-medium uppercase leading-none tracking-[0.04em] text-[#8A8A91] sm:text-[10.5px]">
            {item.category}
          </span>

          {/* Tên sản phẩm (in đậm, đồng đều chiều cao giữa các thẻ) */}
          <h3 className="mt-1.5 line-clamp-2 min-h-[1.25em] break-words text-[13.5px] font-bold leading-[1.22] tracking-[-0.015em] text-[#050505] sm:text-[17px] sm:leading-[1.2] sm:tracking-[-0.02em]">
            {item.name}
          </h3>

          {/* Nicotine / Độ lạnh / Độ ngọt */}
          <div className="mt-1.5 space-y-[2px] text-[10.5px] leading-[1.4] text-[#3A3A40] sm:mt-2 sm:text-[11.5px] sm:leading-[1.42]">
            <p className="truncate">
              <span className="text-[#4A4A50]">Nicotine: </span>
              <span className="tabular-nums font-normal text-[#333338]">
                {item.nicotine ?? <span className="text-[#8A8A90]">Chưa cập nhật</span>}
              </span>
            </p>

            <p className="flex flex-wrap items-center gap-x-1 gap-y-0.5">
              <span className="text-[#4A4A50]">Độ lạnh:</span>
              <RatingStars
                value={item.cooling}
                size="xs"
                tone="light"
                showValue={false}
                label="Độ lạnh"
              />
            </p>

            <p className="flex flex-wrap items-center gap-x-1 gap-y-0.5">
              <span className="text-[#4A4A50]">Độ ngọt:</span>
              <RatingStars
                value={item.sweetness}
                size="xs"
                tone="light"
                showValue={false}
                label="Độ ngọt"
              />
            </p>
          </div>

          {/* PHẦN 3 – Đường kẻ phân cách */}
          <div className="mt-auto pt-2 sm:pt-2.5">
            <div className="border-t border-[#3F3F46]/45 pt-2 sm:pt-2.5">
              {/* PHẦN 4 – XEM CHI TIẾT & biểu tượng chiếc lá */}
              <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                <span className="text-[10px] font-normal uppercase tracking-[0.04em] text-[#4A4A50] transition-colors group-hover:text-[#000000] sm:text-[11px]">
                  Xem chi tiết
                </span>
                <JuiceCornerGlyph />
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={detailPath}
      className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-[#E2E2E6] bg-white text-[#000000] transition-all duration-300 hover:-translate-y-1 hover:border-[#000000]"
    >
      {/* Image frame (1:1 aspect ratio, always object-contain, zero crop/distortion on hover) */}
      <div className="product-image-frame aspect-square border-b border-[#ECECEF] bg-[#F4F4F6]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="product-image-fit"
        />
        <span className="tabular-nums absolute left-2.5 top-2.5 rounded-[2px] border border-[#D4D4D8] bg-white/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#111111] backdrop-blur-sm">
          {item.code}
        </span>
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col p-2.5 sm:p-4">
        <span className="truncate text-[9.5px] font-medium uppercase tracking-[0.14em] text-[#666666] sm:text-[10px] sm:tracking-[0.16em]">
          {getCategoryLabel(item.category)}
        </span>
        <h3 className="mt-1 line-clamp-2 break-words text-[13px] font-semibold leading-snug text-[#000000] sm:line-clamp-1 sm:text-[15px]">
          {item.name}
        </h3>
        <p className="mt-1 line-clamp-2 flex-1 text-[11px] leading-relaxed text-[#555555] sm:mt-1.5 sm:text-[12px]">
          {item.description}
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-[#ECECEF] pt-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#000000] transition-colors group-hover:text-[#555555] sm:mt-4 sm:pt-3 sm:text-[11px] sm:tracking-[0.14em]">
          <span>Xem chi tiết</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
