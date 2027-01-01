import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function StudioLoader() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(58), 160);
    const t2 = window.setTimeout(() => setProgress(100), 420);
    const t3 = window.setTimeout(() => setVisible(false), 780);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="studio-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="flex flex-col items-center"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.38em] text-white">
              MT POD KOREA
            </span>
            <span className="mt-2 text-[10px] uppercase tracking-[0.26em] text-silver/70">
              Archive System · Loading
            </span>
            <div className="mt-7 h-px w-44 overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-white"
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
