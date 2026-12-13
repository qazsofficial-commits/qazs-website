import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Monitor,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { ServiceSelectorSection } from '../components/ServiceSelectorSection';
import { MagneticButton } from '../components/MagneticButton';
import {
  SectionReveal,
  StaggerGroup,
  StaggerItem,
  RevealImage,
  QAZS_EASE,
  QAZS_VIEWPORT,
  useDesktopMotion,
} from '../components/ScrollMotion';
import { DEMO_PROJECTS, TEAM_MEMBERS } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

const RIBBON_DISCIPLINES = [
  { label: 'WEB ENGINEERING', to: '/services/website-development', highlight: true },
  { label: 'SOFTWARE SYSTEMS', to: '/services/web-application-development', highlight: false },
  { label: 'MOBILE APPLICATIONS', to: '/services/mobile-app-development', highlight: true },
  { label: 'AI AUTOMATION', to: '/services/ai-automation', highlight: false },
  { label: 'BRAND IDENTITY', to: '/services/branding', highlight: true },
] as const;

const ABOUT_HIGHLIGHTS = [
  'Engineering Excellence',
  'Purposeful Innovation',
  'Global Ambition',
] as const;

const JOURNEY_STEPS = [
  {
    number: '01',
    title: 'Discover',
    caption: 'Clarify goals, user workflows, and architectural priorities before development starts.',
  },
  {
    number: '02',
    title: 'Architect',
    caption: 'Design visual systems, data structures, and clean interfaces engineered for longevity.',
  },
  {
    number: '03',
    title: 'Engineer',
    caption: 'Build responsive, type-safe software and practical automation with disciplined craft.',
  },
  {
    number: '04',
    title: 'Deliver',
    caption: 'Verify quality across every viewport and launch smoothly with clear handover documentation.',
  },
] as const;

function WorkPreviewImage({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#142039] to-[#080E1B] text-center">
        <Monitor className="w-8 h-8 text-[#59A5FF] mb-2" />
        <p className="font-display text-sm font-semibold text-white">{title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
    />
  );
}

export function HomePage() {
  const navigate = useNavigate();
  const ribbonRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLElement>(null);
  const [activeJourneyIdx, setActiveJourneyIdx] = useState<number>(0);
  const enableDesktopParallax = useDesktopMotion();

  usePageMeta({
    title: 'QAZS — Engineering the Future',
    description:
      'QAZS is an emerging technology business transforming ambitious ideas into intelligent digital experiences across web engineering, software, mobile apps, AI automation, and branding.',
  });

  const { scrollYProgress: ctaProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  });
  const ctaGlowY = useTransform(
    ctaProgress,
    [0, 1],
    enableDesktopParallax ? [-36, 36] : [0, 0]
  );

  const handleScrollToRibbon = () => {
    ribbonRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const progressRatio = (activeJourneyIdx + 1) / JOURNEY_STEPS.length;

  return (
    <div className="bg-[#080E1B]">
      {/* SECTION 01 (Global Navbar) + SECTION 02: CINEMATIC HERO */}
      <HeroSection
        onStartProject={() => navigate('/contact')}
        onDiscoverQazs={() => navigate('/about')}
        onScrollToRibbon={handleScrollToRibbon}
      />

      {/* SECTION 03: MOVING TECHNOLOGY RIBBON */}
      <section
        ref={ribbonRef}
        aria-label="Core QAZS disciplines"
        className="qazs-marquee-shell relative py-6 sm:py-7 bg-[#101A2D]/80 border-y border-white/10 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#080E1B] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#080E1B] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-[#59A5FF]/80 to-transparent qazs-beam-sweep"
        />

        <div className="qazs-marquee-track">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex items-center shrink-0"
            >
              {RIBBON_DISCIPLINES.map((item) => (
                <div key={`${dupIndex}-${item.label}`} className="flex items-center shrink-0">
                  <Link
                    to={item.to}
                    tabIndex={dupIndex === 1 ? -1 : 0}
                    data-cursor="nav"
                    className={`px-6 sm:px-9 font-display text-sm sm:text-base font-semibold tracking-[0.22em] whitespace-nowrap transition-colors duration-200 ${
                      item.highlight
                        ? 'text-white hover:text-[#59A5FF]'
                        : 'text-[#A6B4CA] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                  <span
                    aria-hidden="true"
                    className="text-[#59A5FF] text-lg leading-none select-none opacity-80"
                  >
                    ·
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 04: INTERACTIVE SERVICE SELECTOR */}
      <ServiceSelectorSection />

      {/* SECTION 05: ABOUT QAZS + FOUNDING TEAM COMBINED */}
      <section
        aria-labelledby="home-about-team-heading"
        className="relative py-24 sm:py-32 bg-[#101A2D] overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 -left-44 -translate-y-1/2 w-[540px] h-[540px] rounded-full bg-[radial-gradient(circle,rgba(52,120,246,0.12)_0%,rgba(16,26,45,0)_70%)]"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Side: About QAZS */}
            <StaggerGroup className="lg:col-span-6 space-y-6">
              <StaggerItem yOffset={10}>
                <p className="text-xs font-semibold tracking-[0.24em] text-[#59A5FF]">
                  ABOUT QAZS
                </p>
              </StaggerItem>
              <StaggerItem yOffset={16}>
                <h2
                  id="home-about-team-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-[-0.03em] leading-[1.1]"
                >
                  Technology With Purpose. Innovation Without Limits.
                </h2>
              </StaggerItem>
              <StaggerItem yOffset={14}>
                <p className="text-base sm:text-lg text-[#A6B4CA] leading-[1.72] max-w-[52ch]">
                  QAZS is an emerging technology business with a global ambition. We bring ideas,
                  people and engineering together to build digital possibilities.
                </p>
              </StaggerItem>

              <StaggerItem yOffset={14}>
                <ul className="pt-2 space-y-3">
                  {ABOUT_HIGHLIGHTS.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-center gap-3 text-sm sm:text-base font-medium text-white"
                    >
                      <span className="w-6 h-6 rounded-md bg-[#142039] border border-[#59A5FF]/40 flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 text-[#59A5FF]" />
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </StaggerItem>

              <StaggerItem yOffset={14} className="pt-4 flex flex-wrap items-center gap-4">
                <MagneticButton
                  variant="primary"
                  size="md"
                  onClick={() => navigate('/about')}
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton
                  variant="secondary"
                  size="md"
                  onClick={() => navigate('/team')}
                >
                  <span>Meet Our Team</span>
                </MagneticButton>
              </StaggerItem>
            </StaggerGroup>

            {/* Right Side: Three Integrated Founding Team Profile Cards */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between pb-2">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#A6B4CA]">
                  FOUNDING TEAM
                </p>
                <Link
                  to="/team"
                  data-cursor="nav"
                  className="text-xs font-medium text-[#59A5FF] hover:text-white transition-colors"
                >
                  Team Overview →
                </Link>
              </div>

              {TEAM_MEMBERS.map((member, idx) => {
                const isHead = member.role === 'Team Head';
                return (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={QAZS_VIEWPORT}
                    transition={{ duration: 0.48, delay: idx * 0.08, ease: QAZS_EASE }}
                  >
                    <Link
                      to="/team"
                      data-cursor="card"
                      className={`group rounded-xl p-5 sm:p-6 border flex items-center justify-between gap-4 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-0.5 ${
                        isHead
                          ? 'bg-[#142039] border-[#3478F6]/55 shadow-[0_12px_36px_rgba(52,120,246,0.12)]'
                          : 'bg-[#142039]/85 hover:bg-[#142039] border-white/10 hover:border-[#59A5FF]/45'
                      }`}
                    >
                      <div className="flex items-center gap-4 sm:gap-5 min-w-0">
                        <div className="relative w-14 h-14 rounded-xl bg-[#080E1B] border border-[#59A5FF]/35 group-hover:border-[#59A5FF] flex items-center justify-center shrink-0 overflow-hidden transition-colors">
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(89,165,255,0.22),transparent_70%)]"
                          />
                          <span className="relative z-10 font-display text-lg font-bold tracking-[0.06em] text-white group-hover:text-[#59A5FF] transition-colors">
                            {member.initials}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-display text-lg font-semibold text-white group-hover:text-[#59A5FF] transition-colors truncate">
                            {member.name}
                          </h3>
                          <p className="text-sm text-[#A6B4CA] mt-0.5">{member.role}</p>
                        </div>
                      </div>

                      <span className="font-mono text-xs text-[#59A5FF]/80 shrink-0 tabular-nums">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 06: SELECTED WORK */}
      <section
        aria-labelledby="home-selected-work-heading"
        className="relative py-24 sm:py-32 bg-[#080E1B] border-t border-white/10 overflow-hidden"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <StaggerGroup className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <StaggerItem yOffset={10}>
                <p className="text-xs font-semibold tracking-[0.24em] text-[#59A5FF]">
                  SELECTED WORK
                </p>
              </StaggerItem>
              <StaggerItem yOffset={16}>
                <h2
                  id="home-selected-work-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-[-0.03em] leading-[1.1]"
                >
                  Concept Demonstrations.
                </h2>
              </StaggerItem>
            </div>
            <StaggerItem yOffset={12}>
              <Link
                to="/work"
                data-cursor="nav"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#59A5FF] hover:text-white transition-colors whitespace-nowrap py-1"
              >
                <span>View All Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </StaggerItem>
          </StaggerGroup>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
            {DEMO_PROJECTS.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={QAZS_VIEWPORT}
                transition={{ duration: 0.56, delay: idx * 0.09, ease: QAZS_EASE }}
                className="flex"
              >
                <Link
                  to={project.path}
                  data-cursor="project"
                  className="group w-full rounded-xl bg-[#142039] border border-white/10 hover:border-[#59A5FF]/50 overflow-hidden flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_24px_56px_rgba(4,8,18,0.55)]"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#080E1B] border-b border-white/10">
                      <RevealImage>
                        <WorkPreviewImage
                          src={project.image}
                          alt={project.imageAlt}
                          title={project.title}
                        />
                      </RevealImage>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080E1B]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between text-xs">
                        <span className="font-medium text-white/95">{project.label}</span>
                        <span className="text-[#A6B4CA]">{project.category}</span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 space-y-2.5">
                      <h3 className="font-display text-xl font-semibold text-white group-hover:text-[#59A5FF] tracking-[-0.02em] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#A6B4CA] leading-[1.65] line-clamp-2">
                        {project.overview}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 border-t border-white/10 flex items-center justify-between text-xs">
                    <span className="font-mono text-[#59A5FF]/90">
                      {project.technologies.slice(0, 3).join(' · ')}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-white group-hover:text-[#59A5FF] transition-colors">
                      <span>Explore</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#59A5FF]" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07: OUR ENGINEERING JOURNEY */}
      <section
        aria-labelledby="home-journey-heading"
        className="relative py-24 sm:py-32 bg-[#101A2D] border-t border-white/10 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 qazs-grid-bg opacity-35 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_50%,#000_20%,transparent_80%)]"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
          <StaggerGroup className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-16">
            <div className="space-y-3 max-w-2xl">
              <StaggerItem yOffset={10}>
                <p className="text-xs font-semibold tracking-[0.24em] text-[#59A5FF]">
                  OUR ENGINEERING JOURNEY
                </p>
              </StaggerItem>
              <StaggerItem yOffset={16}>
                <h2
                  id="home-journey-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[44px] font-bold text-white tracking-[-0.03em] leading-[1.1]"
                >
                  From Concept to Production.
                </h2>
              </StaggerItem>
            </div>
            <StaggerItem yOffset={12}>
              <p className="text-sm text-[#A6B4CA] max-w-sm">
                Select any phase to inspect how QAZS moves disciplined ideas into reliable software.
              </p>
            </StaggerItem>
          </StaggerGroup>

          <SectionReveal className="relative">
            {/* Desktop Horizontal Connected Glowing Line */}
            <div
              aria-hidden="true"
              className="hidden lg:block relative h-[2px] w-full bg-white/10 rounded-full mb-10 overflow-hidden"
            >
              <motion.div
                className="absolute inset-y-0 left-0 right-0 origin-left bg-gradient-to-r from-[#3478F6] via-[#59A5FF] to-white shadow-[0_0_18px_rgba(89,165,255,0.85)]"
                animate={{ scaleX: progressRatio }}
                transition={{ duration: 0.45, ease: QAZS_EASE }}
              />
              <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent qazs-beam-sweep" />
            </div>

            <div
              role="tablist"
              aria-label="QAZS engineering journey stages"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {JOURNEY_STEPS.map((step, idx) => {
                const isActive = idx === activeJourneyIdx;
                const isReached = idx <= activeJourneyIdx;

                return (
                  <motion.button
                    key={step.number}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveJourneyIdx(idx)}
                    onMouseEnter={() => setActiveJourneyIdx(idx)}
                    data-cursor="card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={QAZS_VIEWPORT}
                    transition={{ duration: 0.48, delay: idx * 0.08, ease: QAZS_EASE }}
                    className={`group relative text-left rounded-xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#142039] border-[#59A5FF]/65 shadow-[0_16px_42px_rgba(52,120,246,0.18)]'
                        : 'bg-[#080E1B]/85 border-white/10 hover:border-white/25'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-6 right-6 h-[2px] rounded-full transition-opacity duration-300 ${
                        isActive
                          ? 'opacity-100 bg-gradient-to-r from-transparent via-[#59A5FF] to-transparent'
                          : 'opacity-0'
                      }`}
                    />

                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums transition-colors ${
                          isReached ? 'text-[#59A5FF]' : 'text-[#A6B4CA]'
                        }`}
                      >
                        {step.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-6 h-[2px] rounded-full transition-colors duration-300 ${
                          isActive
                            ? 'bg-[#59A5FF] shadow-[0_0_10px_rgba(89,165,255,0.9)]'
                            : isReached
                              ? 'bg-[#3478F6]/60'
                              : 'bg-white/15'
                        }`}
                      />
                    </div>

                    <h3
                      className={`font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] mb-2.5 transition-colors ${
                        isActive ? 'text-white' : 'text-white/85 group-hover:text-white'
                      }`}
                    >
                      {step.title}
                    </h3>

                    <p className="text-sm text-[#A6B4CA] leading-[1.65]">
                      {step.caption}
                    </p>
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-8 rounded-xl bg-[#080E1B]/90 border border-white/10 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={JOURNEY_STEPS[activeJourneyIdx].number}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: QAZS_EASE }}
                  className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm"
                >
                  <span className="font-mono text-xs font-semibold text-[#59A5FF] tabular-nums">
                    STAGE {JOURNEY_STEPS[activeJourneyIdx].number}
                  </span>
                  <span className="text-white/25" aria-hidden="true">·</span>
                  <span className="font-display font-semibold text-white">
                    {JOURNEY_STEPS[activeJourneyIdx].title}
                  </span>
                  <span className="text-white/25 hidden sm:inline" aria-hidden="true">·</span>
                  <span className="text-[#A6B4CA]">
                    {JOURNEY_STEPS[activeJourneyIdx].caption}
                  </span>
                </motion.div>
              </AnimatePresence>

              <Link
                to="/services"
                data-cursor="nav"
                className="text-xs sm:text-sm font-medium text-[#59A5FF] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                Explore Services →
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* SECTION 08: FINAL CTA */}
      <section
        ref={ctaRef}
        aria-labelledby="home-final-cta-heading"
        className="relative py-28 sm:py-36 lg:py-44 bg-[#080E1B] border-t border-white/10 overflow-hidden"
      >
        <motion.div
          style={{ y: ctaGlowY }}
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[520px] rounded-full will-change-transform bg-[radial-gradient(ellipse_at_center,rgba(52,120,246,0.28)_0%,rgba(89,165,255,0.09)_38%,rgba(8,14,27,0)_72%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 qazs-grid-bg opacity-45 [mask-image:radial-gradient(ellipse_65%_65%_at_50%_50%,#000_20%,transparent_78%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-1/3 h-px bg-gradient-to-r from-transparent via-[#59A5FF]/75 to-transparent qazs-beam-sweep"
        />

        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center">
          <StaggerGroup className="space-y-7">
            <StaggerItem yOffset={12}>
              <p className="text-xs sm:text-[13px] font-semibold tracking-[0.28em] text-[#59A5FF]">
                QAZS · ENGINEERING THE FUTURE
              </p>
            </StaggerItem>

            <StaggerItem yOffset={20}>
              <h2
                id="home-final-cta-heading"
                className="font-display font-bold text-white tracking-[-0.035em] leading-[1.06] text-[clamp(2.35rem,5.2vw,4.35rem)]"
              >
                Let&apos;s Engineer What&apos;s Next.
              </h2>
            </StaggerItem>

            <StaggerItem yOffset={16}>
              <p className="text-base sm:text-lg text-[#A6B4CA] leading-[1.7] max-w-xl mx-auto">
                Have an idea, a challenge or a digital product in mind? Let&apos;s explore what we
                can build together.
              </p>
            </StaggerItem>

            <StaggerItem yOffset={16} className="pt-3 flex justify-center">
              <MagneticButton
                variant="primary"
                size="lg"
                onClick={() => navigate('/contact')}
                className="px-9 py-4 text-base shadow-[0_14px_40px_rgba(52,120,246,0.38)]"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>
    </div>
  );
}
