import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { INITIAL_CATALOG_ITEMS } from '../data/catalog';
import type { ArchiveItem, FeedbackMessage } from '../types/content';

interface ContentContextValue {
  archiveItems: ArchiveItem[];
  feedbackList: FeedbackMessage[];
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  addArchiveItem: (item: Omit<ArchiveItem, 'id'>) => void;
  toggleArchiveFeatured: (id: string) => void;
  deleteArchiveItem: (id: string) => void;
  submitFeedback: (entry: Omit<FeedbackMessage, 'id' | 'submittedAt' | 'status'>) => void;
  markFeedbackRead: (id: string) => void;
  deleteFeedback: (id: string) => void;
  resetDemoData: () => void;
}

const STORAGE_KEYS = {
  archive: 'mt_pod_korea_catalog_v13',
  feedback: 'vape_studio_feedback_v1',
};

const INITIAL_FEEDBACK: FeedbackMessage[] = [
  {
    id: 'fb-01',
    name: 'Nguyễn Gia Bảo',
    email: 'giabao.design@example.com',
    topic: 'Trải nghiệm giao diện',
    message:
      'Bố cục catalog đen trắng và khung ảnh sản phẩm rất gọn gàng, dễ tra cứu trên cả điện thoại và máy tính.',
    submittedAt: '16/12/2026 · 14:22',
    status: 'Đã đọc',
  },
  {
    id: 'fb-02',
    name: 'Trần Khánh Linh',
    email: 'khanhlinh.arch@example.com',
    topic: 'Nội dung tư liệu',
    message:
      'Rất mong studio cập nhật thêm ảnh thực tế cho chuyên mục Juice và Phụ kiện trong thời gian tới.',
    submittedAt: '18/12/2026 · 09:45',
    status: 'Mới',
  },
];

function normalizeAssetPath(url: string): string {
  return url.startsWith('/images/') ? `.${url}` : url;
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T;
    if (Array.isArray(parsed)) {
      return parsed.map((entry) => {
        if (entry && typeof entry === 'object') {
          const item = { ...(entry as Record<string, unknown>) };
          if (typeof item.image === 'string') item.image = normalizeAssetPath(item.image);
          if (typeof item.detailImage === 'string') {
            item.detailImage = normalizeAssetPath(item.detailImage);
          }
          if (Array.isArray(item.gallery)) {
            item.gallery = item.gallery.map((g) =>
              typeof g === 'string' ? normalizeAssetPath(g) : g
            );
          }
          return item;
        }
        return entry;
      }) as T;
    }
    return parsed;
  } catch {
    return fallback;
  }
}

const ContentContext = createContext<ContentContextValue | undefined>(undefined);

function mergeCatalogDefaults(items: ArchiveItem[]): ArchiveItem[] {
  const defaultById = new Map(INITIAL_CATALOG_ITEMS.map((entry) => [entry.id, entry]));
  return items.map((item) => {
    const base = defaultById.get(item.id);
    if (!base) return item;
    return {
      ...item,
      detailImage: item.detailImage ?? base.detailImage,
      gallery: item.gallery ?? base.gallery,
      brand: item.brand ?? base.brand,
      nicotine: item.nicotine ?? base.nicotine,
      cooling: item.cooling ?? base.cooling,
      sweetness: item.sweetness ?? base.sweetness,
      isFeatured: item.isFeatured ?? base.isFeatured,
    };
  });
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [archiveItems, setArchiveItems] = useState<ArchiveItem[]>(() =>
    mergeCatalogDefaults(loadFromStorage(STORAGE_KEYS.archive, INITIAL_CATALOG_ITEMS))
  );
  const [feedbackList, setFeedbackList] = useState<FeedbackMessage[]>(() =>
    loadFromStorage(STORAGE_KEYS.feedback, INITIAL_FEEDBACK)
  );
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.archive, JSON.stringify(archiveItems));
    } catch {
      // ignore storage quota errors
    }
  }, [archiveItems]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.feedback, JSON.stringify(feedbackList));
    } catch {
      // ignore
    }
  }, [feedbackList]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (event.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const value = useMemo<ContentContextValue>(
    () => ({
      archiveItems,
      feedbackList,
      searchOpen,
      setSearchOpen,
      addArchiveItem: (item) => {
        const id = `item-${Date.now()}`;
        setArchiveItems((prev) => [{ ...item, id }, ...prev]);
      },
      toggleArchiveFeatured: (id) => {
        setArchiveItems((prev) =>
          prev.map((item) => (item.id === id ? { ...item, isFeatured: !item.isFeatured } : item))
        );
      },
      deleteArchiveItem: (id) => {
        setArchiveItems((prev) => prev.filter((item) => item.id !== id));
      },
      submitFeedback: (entry) => {
        const now = new Date();
        const pad = (n: number) => String(n).padStart(2, '0');
        const submittedAt = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} · ${pad(now.getHours())}:${pad(now.getMinutes())}`;
        setFeedbackList((prev) => [
          {
            ...entry,
            id: `fb-${Date.now()}`,
            submittedAt,
            status: 'Mới',
          },
          ...prev,
        ]);
      },
      markFeedbackRead: (id) => {
        setFeedbackList((prev) =>
          prev.map((item) => (item.id === id ? { ...item, status: 'Đã đọc' } : item))
        );
      },
      deleteFeedback: (id) => {
        setFeedbackList((prev) => prev.filter((item) => item.id !== id));
      },
      resetDemoData: () => {
        setArchiveItems(INITIAL_CATALOG_ITEMS);
        setFeedbackList(INITIAL_FEEDBACK);
      },
    }),
    [archiveItems, feedbackList, searchOpen]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent must be used inside ContentProvider');
  }
  return ctx;
}
