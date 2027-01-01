import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('404 — Không tìm thấy trang | MT POD KOREA');

  return (
    <div className="flex min-h-[82vh] flex-col items-center justify-center bg-obsidian px-6 pt-24 text-center">
      <p className="tabular-nums text-[11px] font-medium uppercase tracking-[0.26em] text-silver">
        Error 404
      </p>
      <h1 className="mt-4 text-4xl font-light tracking-[-0.03em] text-white sm:text-5xl">
        Không tìm thấy đường dẫn này
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-silver">
        Trang bạn đang truy cập có thể đã đổi tên hoặc không nằm trong cấu trúc lưu trữ của MT
        POD KOREA.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2.5 rounded-sm bg-white px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-silver"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Về trang chủ</span>
      </Link>
    </div>
  );
}
