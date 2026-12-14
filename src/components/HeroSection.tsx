import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';
import { HeroSculpture3D } from './HeroSculpture3D';
import { MagneticButton } from './MagneticButton';
import { QAZS_EASE, useDesktopMotion } from './ScrollMotion';

interface HeroSectionProps {
  onDiscoverQazs: () => void;
  onStartProject: () => void;
  onScrollToRibbon?: () => void;
}

const HEADLINE_LINES = ['Engineering', 'the Future.'] as const;

export function HeroSection({
  onDiscoverQazs,
  onStartProject,
  onScrollToRibbon,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const enableDesktopParallax = useDesktopMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Multi-plane GPU parallax depth on desktop
  const gridY = useTransform(scrollYProgress, [0, 1], enableDesktopParallax ? [0, 64] : [0, 0]);
  const haloTopY = useTransform(scrollYProgress, [0, 1], enableDesktopParallax ? [0, -56] : [0, 0]);
  const haloBottomY = useTransform(scrollYProgress, [0, 1], enableDesktopParallax ? [0, 48] : [0, 0]);
  const sculptureY = useTransform(scrollYProgress, [0, 1], enableDesktopParallax ? [0, 56] : [0, 0]);
  const sculptureScale = useTransform(scrollYProgress, [0, 1], enableDesktopParallax ? [1, 0.94] : [1, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], enableDesktopParallax ? [0, 28] : [0, 0]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], enableDesktopParallax ? [1, 0.45] : [1, 1]);

  return (
    <section
      ref={heroRef}
      id="home"
      aria-label="QAZS Hero"
      className="relative min-h-[100svh] flex items-center pt-24 pb-14 lg:pt-24 lg:pb-12 overflow-x-clip overflow-y-visible bg-[#080E1B]"
    >
      {/* Architectural coordinate grid with scroll depth */}
      <motion.div
        style={{ y: gridY }}
        className="pointer-events-none absolute inset-0 qazs-grid-bg opacity-60 will-change-transform [mask-image:radial-gradient(ellipse_78%_70%_at_58%_45%,#000_25%,transparent_82%)]"
        aria-hidden="true"
      />
      {/* QAZS CLEAN DIGITAL BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      >
        {/* Left-side circuit architecture */}
        <svg
          viewBox="0 0 1600 1000"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <g fill="none" stroke="#398BFF" strokeWidth="1.2" opacity="0.25">
            <path d="M0 180 H140 V240 H260 V310 H430" />
            <path d="M0 430 H100 V390 H220 V470 H390" />
            <path d="M0 760 H140 V700 H260 V780 H430" />
            <path d="M500 0 V100 H570 V155 H650" />
            <path d="M850 0 V90 H790 V145 H720" />
          </g>

          <g fill="#69BDFF">
            <circle cx="260" cy="310" r="3" />
            <circle cx="220" cy="470" r="3" />
            <circle cx="260" cy="780" r="3" />
            <circle cx="570" cy="155" r="3" />
          </g>
        </svg>

        {/* Soft energy field behind the 3D sculpture */}
        <div className="absolute right-[-5%] top-[18%] h-[65%] w-[65%] rounded-full bg-[radial-gradient(ellipse,rgba(37,112,255,0.15)_0%,rgba(30,91,190,0.07)_42%,transparent_72%)]" />

        {/* Elegant holographic rings */}
        <div className="absolute right-[7%] top-[29%] h-[42%] w-[48%] rounded-[50%] border border-[#59A5FF]/10 rotate-[-12deg]" />
        <div className="absolute right-[11%] top-[34%] h-[34%] w-[42%] rounded-[50%] border border-[#59A5FF]/10 rotate-[9deg]" />

        {/* Small floating energy points */}
        <div className="absolute right-[17%] top-[28%] h-1.5 w-1.5 rounded-full bg-[#70C8FF] shadow-[0_0_12px_4px_rgba(75,160,255,0.4)] animate-pulse" />
        <div className="absolute right-[45%] top-[43%] h-1 w-1 rounded-full bg-[#70C8FF] shadow-[0_0_10px_3px_rgba(75,160,255,0.4)] animate-pulse" />
        <div className="absolute right-[12%] top-[69%] h-1.5 w-1.5 rounded-full bg-[#70C8FF] shadow-[0_0_12px_4px_rgba(75,160,255,0.35)] animate-pulse" />
      </div>
      {/* Cinematic top-right electric-blue light bloom */}
      <motion.div
        style={{ y: haloTopY }}
        className="pointer-events-none absolute -top-48 right-[-8%] w-[760px] h-[760px] rounded-full will-change-transform bg-[radial-gradient(circle,rgba(52,120,246,0.2)_0%,rgba(89,165,255,0.06)_36%,rgba(8,14,27,0)_72%)] qazs-ambient-drift"
        aria-hidden="true"
      />

      {/* Secondary lower-left atmospheric depth field */}
      <motion.div
        style={{ y: haloBottomY }}
        className="pointer-events-none absolute -bottom-52 -left-32 w-[620px] h-[620px] rounded-full will-change-transform bg-[radial-gradient(circle,rgba(89,165,255,0.11)_0%,rgba(16,26,45,0.22)_45%,rgba(8,14,27,0)_72%)]"
        aria-hidden="true"
      />

      {/* Subtle architectural horizon beam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#59A5FF]/30 to-transparent"
      />

      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative z-10 max-w-[1480px] mx-auto w-full px-6 sm:px-10 lg:px-12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
          {/* Left Column: Masked Cinematic Headline & Actions */}
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-5 space-y-7 will-change-transform"
          >
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: QAZS_EASE }}
              className="text-xs sm:text-[13px] font-semibold tracking-[0.26em] text-[#59A5FF]"
            >
              QAZS · DIGITAL ENGINEERING
            </motion.p>

            {/* Masked line-by-line display headline reveal */}
            <h1 className="font-display font-bold text-white tracking-[-0.035em] leading-[1.02] text-[clamp(2.5rem,5.4vw,4.75rem)]">
              {HEADLINE_LINES.map((line, idx) => (
                <span key={line} className="block overflow-hidden pb-1">
                  <motion.span
                    className={`block ${
                      idx === 1
                        ? 'bg-gradient-to-r from-white via-white to-[#59A5FF] bg-clip-text text-transparent'
                        : 'text-white'
                    }`}
                    initial={prefersReduced ? false : { y: '108%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.78,
                      delay: 0.08 + idx * 0.12,
                      ease: QAZS_EASE,
                    }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28, ease: QAZS_EASE }}
              className="text-base sm:text-xl text-[#A6B4CA] leading-[1.65] max-w-[44ch]"
            >
              We transform ambitious ideas into intelligent digital experiences.
            </motion.p>

            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: QAZS_EASE }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <MagneticButton variant="primary" size="lg" onClick={onStartProject}>
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton variant="secondary" size="lg" onClick={onDiscoverQazs}>
                <span>Discover QAZS</span>
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Right Column: Large Interactive 3D Metallic Architectural Sculpture */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.14, ease: QAZS_EASE }}
            style={{ y: sculptureY, scale: sculptureScale }}
            className="relative z-20 lg:col-span-7 flex flex-col items-center will-change-transform"
          >
            <HeroSculpture3D />
          </motion.div>
        </div>

        {/* Minimal cinematic scroll cue */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.58 }}
          className="hidden lg:flex items-center justify-between pt-4"
        >
          <button
            type="button"
            onClick={onScrollToRibbon}
            className="inline-flex items-center gap-2.5 text-xs tracking-[0.14em] uppercase text-[#A6B4CA] hover:text-white transition-colors cursor-pointer py-2"
          >
            <ArrowDown className="w-3.5 h-3.5 text-[#59A5FF]" />
            <span>Scroll to Experience</span>
          </button>
          <span className="font-mono text-xs text-[#A6B4CA]/65">
            Move cursor to orbit 3D architecture
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}






