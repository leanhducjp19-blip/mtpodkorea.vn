import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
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
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-[100dvh] flex-col bg-obsidian text-white">
        <div className="noise-overlay" aria-hidden="true" />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <SearchOverlay />
        <FloatingContactButtons />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}
