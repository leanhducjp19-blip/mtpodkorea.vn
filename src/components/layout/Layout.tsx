import { useState, type ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './Header';
import { Footer } from './Footer';
import { SearchOverlay } from '../ui/SearchOverlay';
import { BackToTop } from '../ui/BackToTop';
import { FloatingContactButtons } from '../ui/FloatingContactButtons';

export function Layout({ children }: { children: ReactNode }) {
  const [contactMenuOpen, setContactMenuOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-[100dvh] flex-col bg-obsidian text-white">
        <div className="noise-overlay" aria-hidden="true" />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <SearchOverlay />
        <FloatingContactButtons open={contactMenuOpen} onOpenChange={setContactMenuOpen} />
        <BackToTop hidden={contactMenuOpen} />
      </div>
    </MotionConfig>
  );
}
