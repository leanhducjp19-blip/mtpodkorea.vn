import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { FlavorItem, JuiceBrandCollection } from '../../types/flavor';
import { RatingStars } from './RatingStars';

interface FlavorCardProps {
  brand: JuiceBrandCollection;
  flavor: FlavorItem;
}

/**
 * Thẻ sản phẩm hương vị riêng biệt (Phương án A — Flavor Collection):
 * - Nền trắng, chữ đen, viền mảnh theo phong cách Black & White Luxury
 * - Ảnh phía trên, giữ nguyên tỷ lệ gốc (object-contain, không cắt/méo)
 * - Tên hương vị, tên hãng, thông số đã xác minh, đường kẻ phân cách và nút XEM CHI TIẾT
 */
export function FlavorCard({ brand, flavor }: FlavorCardProps) {
  const nicotine = flavor.nicotine ?? brand.defaultNicotine;
  const volume = flavor.volume ?? brand.defaultVolume;
  const cooling = flavor.cooling ?? brand.defaultCooling;
  const sweetness = flavor.sweetness ?? brand.defaultSweetness;
  const aspectClass = brand.cardAspect === 'square' ? 'aspect-square' : 'aspect-[4/5]';
  const detailPath = `/juice/${encodeURIComponent(brand.slug)}/${encodeURIComponent(flavor.id)}`;

  return (
    <Link
      to={detailPath}
      className="group flex h-full flex-col overflow-hidden rounded-[6px] border border-[#E0E0E5] bg-white text-[#0A0A0A] transition-all duration-200 hover:-translate-y-0.5 hover:border-white"
    >
      {/* Hình ảnh hương vị — giữ nguyên tỷ lệ gốc, object-contain, không cắt khi hover */}
      <div
        className={`product-image-frame ${aspectClass} border-b border-[#ECECEF] bg-[#F4F4F6]`}
      >
        <img
          src={flavor.image}
          alt={`${brand.brandName} — ${flavor.name}`}
          loading="lazy"
          decoding="async"
          className="product-image-fit"
        />
      </div>

      {/* Thông tin hương vị nền trắng */}
      <div className="flex min-w-0 flex-1 flex-col bg-white px-2.5 pb-2.5 pt-2 sm:px-3.5 sm:pb-3.5 sm:pt-3">
        {/* Tên hãng & mã vị */}
        <div className="flex items-center justify-between gap-1.5 text-[9.5px] font-medium uppercase leading-none tracking-[0.06em] text-[#78787F] sm:gap-2 sm:text-[10px] sm:tracking-[0.08em]">
          <span className="truncate">{flavor.group ?? brand.brandName}</span>
          <span className="tabular-nums shrink-0 text-[#9A9AA2]">{flavor.code}</span>
        </div>

        {/* Tên hương vị */}
        <h3 className="mt-1.5 line-clamp-2 min-h-[2.45em] break-words text-[13px] font-bold leading-[1.22] tracking-[-0.015em] text-[#050505] sm:text-[15px]">
          {flavor.name}
        </h3>

        {/* Thông số đã xác minh trong dữ liệu */}
        {(nicotine || volume || cooling || sweetness) && (
          <div className="mt-1.5 space-y-[2.5px] text-[10.5px] leading-[1.38] text-[#3A3A40] sm:mt-2 sm:space-y-[3px] sm:text-[11px] sm:leading-[1.4]">
            {nicotine && (
              <p className="truncate">
                <span className="text-[#6B6B73]">Nicotine: </span>
                <span className="tabular-nums font-medium text-[#111111]">{nicotine}</span>
              </p>
            )}
            {volume && (
              <p className="truncate">
                <span className="text-[#6B6B73]">Dung tích: </span>
                <span className="tabular-nums font-medium text-[#111111]">{volume}</span>
              </p>
            )}
            {typeof cooling === 'number' && (
              <p className="flex flex-wrap items-center gap-x-1 gap-y-0.5">
                <span className="text-[#6B6B73]">Độ lạnh:</span>
                <RatingStars
                  value={cooling}
                  size="xs"
                  tone="light"
                  showValue={false}
                  label="Độ lạnh"
                />
              </p>
            )}
            {typeof sweetness === 'number' && (
              <p className="flex flex-wrap items-center gap-x-1 gap-y-0.5">
                <span className="text-[#6B6B73]">Độ ngọt:</span>
                <RatingStars
                  value={sweetness}
                  size="xs"
                  tone="light"
                  showValue={false}
                  label="Độ ngọt"
                />
              </p>
            )}
          </div>
        )}

        {/* Thanh phân cách + XEM CHI TIẾT luôn thẳng hàng ở đáy mỗi thẻ */}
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
