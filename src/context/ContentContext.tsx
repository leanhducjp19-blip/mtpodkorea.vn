import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { INITIAL_CATALOG_ITEMS } from '../data/catalog';
import type { ArchiveItem } from '../types/content';

interface SearchStateContextValue {
  searchOpen: boolean;
}

interface SearchActionsContextValue {
  setSearchOpen: (open: boolean) => void;
}

const CatalogContext = createContext<ArchiveItem[]>(INITIAL_CATALOG_ITEMS);
const SearchStateContext = createContext<SearchStateContextValue | undefined>(undefined);
const SearchActionsContext = createContext<SearchActionsContextValue | undefined>(undefined);

/**
 * Provider gọn nhẹ chỉ quản lý catalog tĩnh và trạng thái overlay tìm kiếm:
 * - Tách riêng context searchOpen để đóng/mở tìm kiếm không gây re-render các trang sản phẩm.
 */
export function ContentProvider({ children }: { children: ReactNode }) {
  const [searchOpen, setSearchOpenState] = useState(false);

  const setSearchOpen = useCallback((open: boolean) => {
    setSearchOpenState(open);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpenState((prev) => !prev);
      } else if (event.key === 'Escape') {
        setSearchOpenState(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchStateValue = useMemo(() => ({ searchOpen }), [searchOpen]);
  const searchActionsValue = useMemo(() => ({ setSearchOpen }), [setSearchOpen]);

  return (
    <CatalogContext.Provider value={INITIAL_CATALOG_ITEMS}>
      <SearchActionsContext.Provider value={searchActionsValue}>
        <SearchStateContext.Provider value={searchStateValue}>
          {children}
        </SearchStateContext.Provider>
      </SearchActionsContext.Provider>
    </CatalogContext.Provider>
  );
}

export function useCatalog(): ArchiveItem[] {
  return useContext(CatalogContext);
}

export function useSearchState(): SearchStateContextValue {
  const ctx = useContext(SearchStateContext);
  if (!ctx) {
    throw new Error('useSearchState must be used inside ContentProvider');
  }
  return ctx;
}

export function useSearchActions(): SearchActionsContextValue {
  const ctx = useContext(SearchActionsContext);
  if (!ctx) {
    throw new Error('useSearchActions must be used inside ContentProvider');
  }
  return ctx;
}
