import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { PodBrandCollection, PodModelItem } from '../../types/podCollection';

interface PodModelCardProps {
  brand: PodBrandCollection;
  model: PodModelItem;
}

/**
 * Thẻ mẫu Pod riêng biệt — đồng bộ bố cục với FlavorCard của mục Juice:
 * - Nền trắng, chữ đen, viền mảnh theo phong cách Black & White Luxury
 * - Ảnh gốc phía trên, giữ nguyên tỷ lệ gốc (object-contain, không cắt/kéo giãn)
 * - Chỉ hiển thị tên hãng, mã, tên mẫu (từ tên file gốc), không tự thêm giá hay thông số
 */
export function PodModelCard({ brand, model }: PodModelCardProps) {
  const detailPath = `/pod/${encodeURIComponent(brand.slug)}/${encodeURIComponent(model.id)}`;
  const manufacturer = brand.brandName.split(' ')[0] || 'POD';

  return (
    <Link
      to={detailPath}
      className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#E0E0E5] bg-white text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:border-white"
    >
      {/* Ảnh gốc — khung vuông đồng đều, object-contain, không cắt khi hover */}
      <div className="product-image-frame aspect-square border-b border-[#ECECEF] bg-[#F4F4F6]">
        <img
          src={model.image}
          alt={`${brand.brandName} — ${model.name}`}
          loading="lazy"
          decoding="async"
          className="product-image-fit"
        />
      </div>

      {/* Thông tin mẫu nền trắng */}
      <div className="flex min-w-0 flex-1 flex-col bg-white px-2.5 pb-2.5 pt-2 sm:px-3.5 sm:pb-3.5 sm:pt-3">
        <div className="flex items-center justify-between gap-1.5 text-[9.5px] font-medium uppercase leading-none tracking-[0.06em] text-[#78787F] sm:gap-2 sm:text-[10px] sm:tracking-[0.08em]">
          <span className="truncate">{manufacturer}</span>
          <span className="tabular-nums shrink-0 text-[#9A9AA2]">{model.code}</span>
        </div>

        <h3 className="mt-1.5 line-clamp-2 min-h-[2.45em] break-words text-[13px] font-bold leading-[1.24] tracking-[-0.015em] text-[#050505] sm:text-[14.5px]">
          {model.name}
        </h3>

        <div className="mt-auto pt-2.5 sm:pt-3">
          <div className="flex items-center justify-between gap-1.5 border-t border-[#E0E0E5] pt-2 sm:gap-2 sm:pt-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.09em] text-[#111111] transition-colors group-hover:text-[#55555A] sm:text-[11px] sm:tracking-[0.12em]">
              Xem chi tiết
            </span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-[#222226] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
