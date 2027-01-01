import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { scrollToTopSmooth } from '../../utils/scroll';

interface BackToTopProps {
  hidden?: boolean;
}

export function BackToTop({ hidden = false }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.button
          type="button"
          onClick={() => scrollToTopSmooth(400)}
          aria-label="Cuộn lên đầu trang"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom)+62px)] right-[calc(max(1rem,env(safe-area-inset-right))+3px)] z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-charcoal/90 text-white backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white hover:text-obsidian active:scale-95 md:bottom-6 md:right-6"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
