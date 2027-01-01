import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Màn hình khởi động tối giản, rút ngắn thời gian hiển thị để không làm chậm LCP trên điện thoại
 * và tự bỏ qua khi người dùng bật chế độ giảm chuyển động của hệ điều hành.
 */
export function StudioLoader() {
  const [visible, setVisible] = useState(() => !prefersReducedMotion());
  const [progress, setProgress] = useState(25);

  useEffect(() => {
    if (!visible) return undefined;
    const t1 = window.setTimeout(() => setProgress(100), 120);
    const t2 = window.setTimeout(() => setVisible(false), 320);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="studio-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian"
        >
          <div className="flex flex-col items-center">
            <span className="text-xs font-semibold uppercase tracking-[0.38em] text-white">
              MT POD KOREA
            </span>
            <div className="mt-5 h-px w-36 overflow-hidden bg-white/15">
              <motion.div
                className="h-full bg-white"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
