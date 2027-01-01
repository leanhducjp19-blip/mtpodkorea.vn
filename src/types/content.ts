export type ArchiveCategory = 'POD' | 'JUICE' | 'PHỤ KIỆN';

export interface ArchiveSpec {
  label: string;
  value: string;
}

/**
 * Cấu trúc dữ liệu chuẩn cho mỗi mục trong Catalog trưng bày (phi thương mại).
 * Bắt buộc có: id, name, image, category, description.
 */
export interface ArchiveItem {
  id: string;
  code: string;
  name: string;
  image: string;
  /** Ảnh độ phân giải cao hiển thị riêng ở trang chi tiết (giữ nguyên ảnh thẻ ngoài) */
  detailImage?: string;
  /** Bộ sưu tập nhiều ảnh trong trang chi tiết (ảnh đại diện + các ảnh còn lại trong cùng thư mục) */
  gallery?: string[];
  category: ArchiveCategory;
  description: string;
  /** 'cover' cho ảnh chụp phủ kín nền vuông, 'contain' cho ảnh PNG tách nền hoặc placeholder */
  fit?: 'cover' | 'contain';
  /** Đánh dấu sản phẩm nổi bật hiển thị ở mục SẢN PHẨM NỔI BẬT của đúng danh mục */
  isFeatured?: boolean;
  /** Thương hiệu hoặc dòng sản phẩm (chỉ điền khi có trong dữ liệu gốc) */
  brand?: string;
  /** Hàm lượng nicotine (chỉ điền khi có trong dữ liệu gốc) */
  nicotine?: string;
  /** Mức độ lạnh từ 1–5 (chỉ điền khi xác minh từ dữ liệu/ảnh gốc) */
  cooling?: number;
  /** Mức độ ngọt từ 1–5 (chỉ điền khi xác minh từ dữ liệu/ảnh gốc) */
  sweetness?: number;
  subtitle: string;
  year: string;
  status: 'Lưu trữ chính thức' | 'Mẫu trưng bày' | 'Nguyên mẫu R&D';
  material: string;
  finish: string;
  dimensions: string;
  weight: string;
  summary: string;
  designNotes: string;
  specs: ArchiveSpec[];
}

export interface FeedbackMessage {
  id: string;
  name: string;
  email: string;
  topic: 'Trải nghiệm giao diện' | 'Nội dung tư liệu' | 'Đề xuất cải tiến' | 'Hợp tác sáng tạo';
  message: string;
  submittedAt: string;
  status: 'Mới' | 'Đã đọc';
}
