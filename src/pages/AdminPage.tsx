import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Check, Inbox, Layers, Plus, RotateCcw, Star, Trash2 } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { getCategoryLabel } from '../data/catalog';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { ArchiveCategory } from '../types/content';

type TabKey = 'archive' | 'feedback';

const ARCHIVE_CAT_OPTIONS: ArchiveCategory[] = ['POD', 'JUICE', 'PHỤ KIỆN'];

const IMAGE_PRESETS = [
  { label: 'Pod Studio 01', value: './images/products/pod-01.jpg' },
  { label: 'Pod Studio 02', value: './images/products/pod-02.jpg' },
  { label: 'Pod Placeholder (SVG)', value: './images/products/pod-placeholder.svg' },
  { label: 'Juice Studio 01', value: './images/products/juice-01.jpg' },
  { label: 'Juice Placeholder (SVG)', value: './images/products/juice-placeholder.svg' },
  { label: 'Phụ kiện Studio 01', value: './images/products/acc-01.jpg' },
  { label: 'Phụ kiện Placeholder (SVG)', value: './images/products/acc-placeholder.svg' },
];

export function AdminPage() {
  useDocumentTitle(
    'Quản trị nội dung mẫu (CMS) — MT POD KOREA',
    'Giao diện quản trị nội dung mẫu minh họa cách thêm, xóa hồ sơ sản phẩm và quản lý góp ý website.'
  );

  const {
    archiveItems,
    feedbackList,
    addArchiveItem,
    toggleArchiveFeatured,
    deleteArchiveItem,
    markFeedbackRead,
    deleteFeedback,
    resetDemoData,
  } = useContent();

  const [tab, setTab] = useState<TabKey>('archive');
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Archive form
  const [itemCode, setItemCode] = useState('');
  const [itemName, setItemName] = useState('');
  const [itemSubtitle, setItemSubtitle] = useState('');
  const [itemCat, setItemCat] = useState<ArchiveCategory>('POD');
  const [itemMaterial, setItemMaterial] = useState('Nhôm 6061-T6 Anodize');
  const [itemImage, setItemImage] = useState(IMAGE_PRESETS[0].value);
  const [itemFeatured, setItemFeatured] = useState(false);

  const notify = (msg: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToast('');
      toastTimerRef.current = null;
    }, 2500);
  };

  const handleAddArchive = (e: FormEvent) => {
    e.preventDefault();
    if (!itemName.trim() || !itemCode.trim()) return;
    addArchiveItem({
      code: itemCode.trim().toUpperCase(),
      name: itemName.trim(),
      description: itemSubtitle.trim() || 'Hồ sơ trưng bày thêm mới từ CMS mẫu',
      subtitle: itemSubtitle.trim() || 'Hồ sơ trưng bày thêm mới từ CMS mẫu',
      category: itemCat,
      fit: itemImage.endsWith('.svg') ? 'contain' : 'cover',
      year: '2026',
      status: 'Nguyên mẫu R&D',
      material: itemMaterial.trim() || 'Nhôm Anodize',
      finish: 'Đen mờ đơn sắc',
      dimensions: '105.0 × 24.0 × 12.0 mm',
      weight: '52 g',
      image: itemImage,
      isFeatured: itemFeatured,
      summary:
        itemSubtitle.trim() ||
        'Mẫu tư liệu được bổ sung để trình diễn khả năng đồng bộ dữ liệu thời gian thực giữa CMS mẫu và trang Thư viện.',
      designNotes: 'Nội dung ghi chú mẫu tạo trực tiếp trong trình duyệt (không thương mại).',
      specs: [
        { label: 'Nguồn nhập', value: 'CMS Demo nội bộ' },
        { label: 'Trạng thái', value: 'Lưu trữ minh họa' },
      ],
    });
    setItemCode('');
    setItemName('');
    setItemSubtitle('');
    setItemFeatured(false);
    notify('Đã thêm hồ sơ tư liệu mới vào Thư viện.');
  };

  const unreadCount = feedbackList.filter((f) => f.status === 'Mới').length;

  return (
    <div className="bg-obsidian pt-28 pb-24 sm:pt-36">
      <div className="editorial-container">
        <div className="flex flex-col gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-silver">
              CMS DEMO · PHI THƯƠNG MẠI
            </p>
            <h1 className="mt-3 text-3xl font-light tracking-[-0.03em] text-white sm:text-4xl">
              Quản trị nội dung mẫu
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-silver">
              Mọi thay đổi được lưu cục bộ trong <code className="text-white/90">localStorage</code>{' '}
              và đồng bộ tức thì với trang Sản phẩm và hộp thư Góp ý.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              resetDemoData();
              notify('Đã khôi phục dữ liệu mẫu ban đầu.');
            }}
            className="inline-flex shrink-0 items-center gap-2 rounded-sm border border-white/15 px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors hover:border-white hover:bg-white hover:text-obsidian"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Khôi phục dữ liệu mẫu</span>
          </button>
        </div>

        {toast && (
          <div className="mt-6 flex items-center gap-2 rounded-sm border border-white/25 bg-charcoal px-4 py-3 text-sm text-white">
            <Check className="h-4 w-4 shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* Stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-sm border border-white/[0.08] bg-charcoal/50 p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-silver/70">Hồ sơ thư viện</p>
            <p className="tabular-nums mt-2 text-3xl font-light text-white">
              {archiveItems.length}
            </p>
          </div>
          <div className="rounded-sm border border-white/[0.08] bg-charcoal/50 p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-silver/70">
              Góp ý chưa đọc
            </p>
            <p className="tabular-nums mt-2 text-3xl font-light text-white">{unreadCount}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 border-b border-white/[0.08] pb-4">
          <button
            type="button"
            onClick={() => setTab('archive')}
            className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
              tab === 'archive'
                ? 'border-white bg-white text-obsidian'
                : 'border-white/10 text-silver hover:border-white/30 hover:text-white'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Thư viện ({archiveItems.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('feedback')}
            className={`inline-flex items-center gap-2 rounded-sm border px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
              tab === 'feedback'
                ? 'border-white bg-white text-obsidian'
                : 'border-white/10 text-silver hover:border-white/30 hover:text-white'
            }`}
          >
            <Inbox className="h-3.5 w-3.5" />
            <span>Hộp thư góp ý ({feedbackList.length})</span>
          </button>
        </div>

        {/* Tab Content */}
        {tab === 'archive' && (
          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddArchive}
              className="space-y-4 rounded-sm border border-white/10 bg-charcoal/50 p-6 lg:col-span-4 lg:self-start"
            >
              <h2 className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.16em] text-white">
                <Plus className="h-4 w-4" /> Thêm hồ sơ mới
              </h2>
              <input
                type="text"
                required
                value={itemCode}
                onChange={(e) => setItemCode(e.target.value)}
                placeholder="Mã hồ sơ (vd: VS-M07)"
                className="h-10 w-full rounded-sm border border-white/12 bg-obsidian px-3 text-sm text-white placeholder:text-silver/45 focus:border-white/40 focus:outline-none"
              />
              <input
                type="text"
                required
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                placeholder="Tên thiết bị / mẫu trưng bày"
                className="h-10 w-full rounded-sm border border-white/12 bg-obsidian px-3 text-sm text-white placeholder:text-silver/45 focus:border-white/40 focus:outline-none"
              />
              <input
                type="text"
                value={itemSubtitle}
                onChange={(e) => setItemSubtitle(e.target.value)}
                placeholder="Mô tả ngắn nhận diện"
                className="h-10 w-full rounded-sm border border-white/12 bg-obsidian px-3 text-sm text-white placeholder:text-silver/45 focus:border-white/40 focus:outline-none"
              />
              <select
                value={itemCat}
                onChange={(e) => setItemCat(e.target.value as ArchiveCategory)}
                className="h-10 w-full rounded-sm border border-white/12 bg-obsidian px-3 text-sm text-white focus:border-white/40 focus:outline-none"
              >
                {ARCHIVE_CAT_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {getCategoryLabel(c)}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={itemMaterial}
                onChange={(e) => setItemMaterial(e.target.value)}
                placeholder="Vật liệu"
                className="h-10 w-full rounded-sm border border-white/12 bg-obsidian px-3 text-sm text-white placeholder:text-silver/45 focus:border-white/40 focus:outline-none"
              />
              <select
                value={itemImage}
                onChange={(e) => setItemImage(e.target.value)}
                className="h-10 w-full rounded-sm border border-white/12 bg-obsidian px-3 text-sm text-white focus:border-white/40 focus:outline-none"
              >
                {IMAGE_PRESETS.map((p) => (
                  <option key={p.value} value={p.value}>
                    Ảnh minh họa: {p.label}
                  </option>
                ))}
              </select>
              <label className="flex cursor-pointer items-center gap-2.5 text-xs text-silver">
                <input
                  type="checkbox"
                  checked={itemFeatured}
                  onChange={(e) => setItemFeatured(e.target.checked)}
                  className="h-4 w-4 accent-white"
                />
                <span>Đánh dấu là sản phẩm nổi bật</span>
              </label>
              <button
                type="submit"
                className="w-full rounded-sm bg-white py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-obsidian transition-colors hover:bg-silver"
              >
                Lưu hồ sơ trưng bày
              </button>
            </form>

            <div className="divide-y divide-white/[0.08] rounded-sm border border-white/[0.08] bg-charcoal/30 lg:col-span-8">
              {archiveItems.map((item) => (
                <div key={item.id} className="flex items-center gap-4 p-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 shrink-0 rounded-[2px] border border-white/10 bg-[#F4F4F6] object-contain object-center"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="tabular-nums text-[10px] uppercase tracking-[0.18em] text-silver/70">
                      {item.code} · {getCategoryLabel(item.category)}
                    </p>
                    <Link
                      to={`/thu-vien/${encodeURIComponent(item.id)}`}
                      className="truncate text-sm font-medium text-white hover:underline"
                    >
                      {item.name}
                    </Link>
                    <p className="truncate text-[12px] text-silver">{item.material}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      toggleArchiveFeatured(item.id);
                      notify(
                        item.isFeatured
                          ? `Đã bỏ đánh dấu nổi bật "${item.name}".`
                          : `Đã đánh dấu "${item.name}" là sản phẩm nổi bật.`
                      );
                    }}
                    aria-label={
                      item.isFeatured
                        ? `Bỏ đánh dấu nổi bật ${item.name}`
                        : `Đánh dấu nổi bật ${item.name}`
                    }
                    title={item.isFeatured ? 'Bỏ nổi bật' : 'Đánh dấu nổi bật'}
                    className={`rounded-sm border p-2 transition-colors ${
                      item.isFeatured
                        ? 'border-white bg-white text-obsidian'
                        : 'border-white/10 text-silver hover:border-white/40 hover:text-white'
                    }`}
                  >
                    <Star className={`h-4 w-4 ${item.isFeatured ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      deleteArchiveItem(item.id);
                      notify(`Đã xóa "${item.name}" khỏi danh mục mẫu.`);
                    }}
                    aria-label={`Xóa ${item.name}`}
                    className="rounded-sm border border-white/10 p-2 text-silver transition-colors hover:border-white/40 hover:text-white"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'feedback' && (
          <div className="mt-8 space-y-4">
            {feedbackList.length === 0 ? (
              <div className="rounded-sm border border-white/[0.08] bg-charcoal/30 py-16 text-center text-sm text-silver">
                Chưa có góp ý nào trong hộp thư. Hãy thử gửi một góp ý tại trang Liên hệ.
              </div>
            ) : (
              feedbackList.map((fb) => (
                <div
                  key={fb.id}
                  className="flex flex-col justify-between gap-4 rounded-sm border border-white/[0.08] bg-charcoal/40 p-6 sm:flex-row sm:items-start"
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.18em]">
                      <span
                        className={`rounded-[2px] border px-2 py-0.5 ${
                          fb.status === 'Mới'
                            ? 'border-white bg-white text-obsidian font-semibold'
                            : 'border-white/15 text-silver'
                        }`}
                      >
                        {fb.status}
                      </span>
                      <span className="text-silver">{fb.topic}</span>
                      <span className="tabular-nums text-silver/60">{fb.submittedAt}</span>
                    </div>
                    <h3 className="text-base font-medium text-white">
                      {fb.name}{' '}
                      <span className="text-sm font-normal text-silver">({fb.email})</span>
                    </h3>
                    <p className="max-w-3xl text-sm leading-relaxed text-silver">{fb.message}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {fb.status === 'Mới' && (
                      <button
                        type="button"
                        onClick={() => {
                          markFeedbackRead(fb.id);
                          notify('Đã đánh dấu đã đọc.');
                        }}
                        className="rounded-sm border border-white/15 px-3 py-2 text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-obsidian"
                      >
                        Đánh dấu đọc
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        deleteFeedback(fb.id);
                        notify('Đã xóa góp ý.');
                      }}
                      aria-label="Xóa góp ý"
                      className="rounded-sm border border-white/10 p-2 text-silver transition-colors hover:border-white/40 hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
