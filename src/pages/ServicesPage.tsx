import React, { useRef, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Globe,
  Building2,
  ShoppingBag,
  Layers,
  Smartphone,
  Palette,
  Cpu,
  PenTool,
  TrendingUp,
  ShieldCheck,
  Plug,
  Code2,
  ArrowUpRight,
  ArrowRight,
  Check,
  Info,
} from 'lucide-react';
import {
  SERVICES,
  PRICING_ESTIMATE_DISCLAIMER,
  type ServiceItem,
} from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { MagneticButton } from '../components/MagneticButton';
import {
  SectionReveal,
  StaggerGroup,
  StaggerItem,
  AnimatedNumber,
  QAZS_EASE,
  QAZS_VIEWPORT,
} from '../components/ScrollMotion';
import { usePageMeta } from '../hooks/usePageMeta';

const SERVICE_ICONS: Record<
  ServiceItem['iconKey'],
  React.ComponentType<{ className?: string }>
> = {
  globe: Globe,
  building: Building2,
  shopping: ShoppingBag,
  layers: Layers,
  smartphone: Smartphone,
  palette: Palette,
  cpu: Cpu,
  pentool: PenTool,
  trending: TrendingUp,
  shield: ShieldCheck,
  plug: Plug,
  code: Code2,
};

type CategoryFilter = 'all' | ServiceItem['category'];

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All 12 Services' },
  { id: 'web', label: 'Web & Commerce' },
  { id: 'software', label: 'Software & Mobile' },
  { id: 'ai', label: 'AI & Integrations' },
  { id: 'design', label: 'Design & SEO' },
];

function InteractiveServiceCard({
  service,
  index,
}: {
  service: ServiceItem;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanTilt(isFine && !reduced);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 4.2,
      ry: (px - 0.5) * 5.2,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  const Icon = SERVICE_ICONS[service.iconKey];

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={QAZS_VIEWPORT}
      transition={{ duration: 0.48, delay: (index % 3) * 0.06, ease: QAZS_EASE }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: canTilt
          ? `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
          : undefined,
        transition: tilt.active
          ? 'transform 120ms ease-out'
          : 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <Link
        to={service.path}
        data-cursor="card"
        className="group relative h-full rounded-xl bg-[#142039] border border-white/10 hover:border-[#59A5FF]/45 p-6 sm:p-7 flex flex-col justify-between overflow-hidden transition-colors duration-200"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(340px circle at ${tilt.mx}% ${tilt.my}%, rgba(89, 165, 255, 0.11), transparent 70%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4 mb-5">
            <div className="w-11 h-11 rounded-lg bg-[#101A2D] border border-white/10 group-hover:border-[#3478F6]/50 flex items-center justify-center transition-colors duration-200">
              <Icon className="w-5 h-5 text-[#59A5FF]" />
            </div>
            <span className="font-mono text-xs text-[#A6B4CA] tabular-nums">
              {service.number}
            </span>
          </div>

          <h2 className="font-display text-xl font-semibold text-white group-hover:text-[#59A5FF] tracking-[-0.02em] mb-2.5 transition-colors">
            {service.title}
          </h2>

          <p className="text-sm text-[#A6B4CA] leading-[1.68] mb-5">
            {service.shortDescription}
          </p>

          <ul className="space-y-2 mb-5">
            {service.deliverables.slice(0, 2).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-xs text-white/85 leading-relaxed"
              >
                <Check className="w-3.5 h-3.5 text-[#59A5FF] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 mt-3 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-[#A6B4CA] tabular-nums">
            <AnimatedNumber
              prefix="Starting at ₹"
              value={service.numericPrice}
              suffix={service.priceSuffix ?? ''}
              durationMs={800}
            />
          </span>

          <span className="inline-flex items-center gap-1 text-sm font-medium text-[#59A5FF] group-hover:text-white transition-colors whitespace-nowrap shrink-0">
            <span>Details</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}

const DELIVERY_STAGES = [
  {
    step: '01',
    title: 'Discover',
    detail: 'Clarify objectives, user needs, technical boundaries, and written scope before engineering begins.',
  },
  {
    step: '02',
    title: 'Architect',
    detail: 'Establish cohesive typography, responsive grids, data structures, and clean interaction systems.',
  },
  {
    step: '03',
    title: 'Engineer',
    detail: 'Develop typed, maintainable codebases across web, mobile, and automation pipelines with thorough QA.',
  },
  {
    step: '04',
    title: 'Deliver',
    detail: 'Verify cross-device polish, security safeguards, production builds, and clear handover documentation.',
  },
];

export function ServicesPage() {
  const navigate = useNavigate();
  const [category, setCategory] = useState<CategoryFilter>('all');

  usePageMeta({
    title: 'Services — QAZS',
    description:
      'Explore all twelve QAZS engineering and design services spanning websites, e-commerce, web and mobile applications, UI/UX, AI automation, branding, SEO, maintenance, APIs, and custom software.',
  });

  const visibleServices =
    category === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === category);

  return (
    <div>
      <PageHeader
        kicker="ALL 12 SERVICES"
        title="Digital Engineering Built Around Real Business Outcomes."
        description="Explore all twelve QAZS disciplines—from modern websites and e-commerce storefronts to full-stack web apps, mobile apps, AI automation, and visual brand identity."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              size="md"
              onClick={() => navigate('/contact')}
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              size="md"
              onClick={() => navigate('/pricing')}
            >
              <span>Explore Introductory Pricing</span>
            </MagneticButton>
          </div>
        }
      />

      {/* All 12 Services Interactive Grid */}
      <section aria-label="All twelve QAZS services" className="py-16 sm:py-24 bg-[#080E1B]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          <div
            role="tablist"
            aria-label="Filter services by discipline"
            className="inline-flex flex-wrap gap-1 p-1.5 rounded-lg bg-[#101A2D] border border-white/10"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setCategory(tab.id)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[38px] ${
                    isSelected
                      ? 'bg-[#3478F6] text-white'
                      : 'text-[#A6B4CA] hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {visibleServices.map((service, index) => (
              <InteractiveServiceCard
                key={service.id}
                service={service}
                index={index}
              />
            ))}
          </div>

          <SectionReveal yOffset={14}>
            <div className="rounded-xl bg-[#101A2D] border border-white/10 p-5 sm:p-6 flex items-start gap-3.5">
              <Info className="w-5 h-5 text-[#59A5FF] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm text-[#A6B4CA] leading-[1.7]">
                {PRICING_ESTIMATE_DISCLAIMER}
              </p>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Delivery Cadence */}
      <section
        aria-labelledby="services-process-heading"
        className="py-20 sm:py-28 bg-[#101A2D] border-t border-white/10"
      >
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <StaggerGroup className="max-w-2xl space-y-3 mb-12">
            <StaggerItem yOffset={10}>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                HOW WE WORK
              </p>
            </StaggerItem>
            <StaggerItem yOffset={16}>
              <h2
                id="services-process-heading"
                className="font-display text-3xl sm:text-4xl font-bold text-white tracking-[-0.03em] leading-[1.14]"
              >
                Four Disciplined Stages From Discovery to Launch.
              </h2>
            </StaggerItem>
          </StaggerGroup>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERY_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.step}
                data-cursor="card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={QAZS_VIEWPORT}
                transition={{ duration: 0.48, delay: idx * 0.07, ease: QAZS_EASE }}
                className="rounded-xl bg-[#142039] border border-white/10 p-6 sm:p-7 space-y-3"
              >
                <span className="font-mono text-xs text-[#59A5FF] tabular-nums">
                  {stage.step}
                </span>
                <h3 className="font-display text-lg font-semibold text-white">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#A6B4CA] leading-[1.68]">{stage.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
