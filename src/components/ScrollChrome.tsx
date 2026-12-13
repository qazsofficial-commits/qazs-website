import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { QAZS_EASE } from './ScrollMotion';

export function ScrollChrome() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      {/* Sleek GPU-composited top scroll progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReduced ? scrollYProgress : smoothScaleX }}
        className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] origin-left z-[62] bg-gradient-to-r from-[#3478F6] via-[#59A5FF] to-white/90"
      />

      {/* Accessible Back-to-Top Floating Button */}
      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            data-cursor="button"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.22, ease: QAZS_EASE }}
            className="fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-40 w-11 h-11 rounded-full bg-[#101A2D]/95 hover:bg-[#3478F6] border border-white/15 hover:border-[#59A5FF] text-white shadow-[0_12px_32px_rgba(4,8,18,0.6)] flex items-center justify-center transition-colors duration-200 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
