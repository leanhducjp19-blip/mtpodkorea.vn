/**
 * Cấu trúc dữ liệu chuẩn cho hệ thống Pod Collection (mỗi ảnh sản phẩm = 1 thẻ riêng).
 * Đồng bộ hoàn toàn với cấu trúc Flavor Collection ở mục Juice.
 * Dễ dàng bổ sung hãng hoặc mẫu mới trong src/data/podCollections.ts mà không cần sửa giao diện.
 */
export interface PodModelItem {
  /** Slug duy nhất trong phạm vi hãng (dùng cho URL /pod/:brandSlug/:modelSlug) */
  id: string;
  /** Mã hiển thị ngắn gọn (VD: XP4-01, XL4-02) */
  code: string;
  /** Tên mẫu hiển thị (lấy từ tên file gốc bỏ phần mở rộng) */
  name: string;
  /** Tên file gốc đầy đủ (giữ lại để đối chiếu khi tên tạm chưa rõ) */
  fileName: string;
  /** Đường dẫn ảnh gốc đã sao chép vào public/images/pod/ */
  image: string;
}

export interface PodBrandCollection {
  /** ID khớp với ArchiveItem.id trong src/data/catalog.ts */
  brandId: string;
  /** URL slug riêng của hãng (/pod/:brandSlug) */
  slug: string;
  /** Tên dòng/hãng hiển thị chuẩn (khớp danh sách POD hiện tại) */
  brandName: string;
  /** Tên thư mục gốc đính kèm để đối chiếu */
  folderName: string;
  /** Tiêu đề trang bộ sưu tập */
  collectionTitle: string;
  /** Danh sách thẻ mẫu riêng biệt từ đúng thư mục của hãng */
  models: PodModelItem[];
}
