import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { SearchOverlay } from '../ui/SearchOverlay';
import { BackToTop } from '../ui/BackToTop';
import { FloatingContactButtons } from '../ui/FloatingContactButtons';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col bg-obsidian text-white">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <SearchOverlay />
      <FloatingContactButtons />
      <BackToTop />
    </div>
  );
}
