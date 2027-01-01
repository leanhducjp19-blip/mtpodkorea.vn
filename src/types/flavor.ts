/**
 * Cấu trúc dữ liệu chuẩn cho hệ thống Flavor Collection (mỗi hương vị = 1 thẻ riêng).
 * Dễ dàng bổ sung hãng hoặc hương vị mới trong src/data/flavors.ts mà không cần sửa giao diện.
 */
export interface FlavorItem {
  /** Slug duy nhất trong phạm vi hãng (dùng cho URL /juice/:brandSlug/:flavorSlug) */
  id: string;
  /** Mã hiển thị ngắn gọn (VD: RM-01, DJ-00) */
  code: string;
  /** Tên hương vị chính đúng theo tài liệu/ảnh gốc */
  name: string;
  /** Tên tiếng Anh / tên phụ nếu có trên nhãn hoặc tên file gốc */
  englishName?: string;
  /** Phân nhóm con trong cùng hãng (VD: 'Super Ice 70MG' | 'Super Ice Limited 60MG') */
  group?: string;
  /** Ảnh chính của hương vị */
  image: string;
  /** Các góc chụp bổ sung (nếu hãng có nhiều ảnh cho cùng 1 mã vị) */
  gallery?: string[];
  /** Hàm lượng nicotine xác minh từ ảnh/dữ liệu gốc */
  nicotine?: string;
  /** Dung tích xác minh từ ảnh/dữ liệu gốc */
  volume?: string;
  /** Tỷ lệ VG/PG nếu có trong tài liệu */
  ratio?: string;
  /** Độ lạnh 1–5 (chỉ ghi khi có trong dữ liệu/ảnh gốc) */
  cooling?: number;
  /** Độ ngọt 1–5 (chỉ ghi khi có trong dữ liệu/ảnh gốc) */
  sweetness?: number;
  /** Ghi chú đối chiếu trung thực (nếu ảnh có điểm cần lưu ý) */
  note?: string;
}

export interface JuiceBrandCollection {
  /** ID khớp với ArchiveItem.id trong src/data/catalog.ts */
  brandId: string;
  /** URL slug riêng của hãng (/juice/:brandSlug) */
  slug: string;
  /** Tên hãng hiển thị chuẩn */
  brandName: string;
  /** Tiêu đề trang bộ sưu tập hương vị */
  collectionTitle: string;
  /** Tỷ lệ khung ảnh thẻ hương vị để đồng đều mà không cắt/méo (object-contain) */
  cardAspect: 'square' | 'portrait';
  /** Các nhóm lọc con (chỉ khai báo khi hãng có nhiều dòng sản phẩm) */
  groups?: string[];
  /** Thông tin mặc định áp dụng chung nếu hương vị không ghi đè */
  defaultNicotine?: string;
  defaultVolume?: string;
  defaultRatio?: string;
  defaultCooling?: number;
  defaultSweetness?: number;
  /** Mô tả ngắn dựa trên dữ liệu đã xác minh */
  summary?: string;
  /** Danh sách hương vị riêng biệt của hãng */
  flavors: FlavorItem[];
}
