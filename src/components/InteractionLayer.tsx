import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { CustomCursor } from './CustomCursor';

export function InteractionLayer() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#3478F6] origin-left z-[60] pointer-events-none"
      />

      {/* Premium Zero-Re-Render Interactive Custom Cursor */}
      <CustomCursor />

      {/* Back-to-Top Floating Action */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            data-cursor="button"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-6 right-5 sm:right-8 z-40 w-11 h-11 rounded-lg bg-[#142039] hover:bg-[#1B2C4D] border border-white/15 hover:border-[#59A5FF]/50 text-white flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 text-[#59A5FF]" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
