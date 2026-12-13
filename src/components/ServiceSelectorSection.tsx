import React, { useState, useRef, useEffect } from 'react';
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
  ArrowRight,
  Check,
  Info,
} from 'lucide-react';
import {
  SERVICES,
  PRICING_ESTIMATE_DISCLAIMER,
  type ServiceItem,
} from '../data/siteData';
import {
  StaggerGroup,
  StaggerItem,
  SectionReveal,
  AnimatedNumber,
  QAZS_EASE,
  QAZS_VIEWPORT,
} from './ScrollMotion';

const ICON_MAP: Record<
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

type FilterCategory = 'all' | ServiceItem['category'];

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'web', label: 'Web & Commerce' },
  { id: 'software', label: 'Apps & Software' },
  { id: 'ai', label: 'AI & APIs' },
  { id: 'design', label: 'Design & SEO' },
];

interface SelectorCardProps {
  item: ServiceItem;
  index: number;
  isSelecting: boolean;
  onSelect: (item: ServiceItem) => void;
}

function ServiceSelectorCard({
  item,
  index,
  isSelecting,
  onSelect,
}: SelectorCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ mx: 50, my: 50, active: false });
  const Icon = ICON_MAP[item.iconKey];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setGlow({
      mx: ((e.clientX - rect.left) / rect.width) * 100,
      my: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setGlow((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      data-cursor="card"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={QAZS_VIEWPORT}
      transition={{ duration: 0.46, delay: (index % 4) * 0.055, ease: QAZS_EASE }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative rounded-xl p-6 flex flex-col justify-between overflow-hidden border transition-[transform,border-color,background-color,box-shadow] duration-250 ease-out hover:-translate-y-1 ${
        isSelecting
          ? 'bg-[#142039] border-[#59A5FF] shadow-[0_0_32px_rgba(52,120,246,0.32)] scale-[0.99]'
          : 'bg-[#101A2D]/85 hover:bg-[#142039] border-white/10 hover:border-[#59A5FF]/50 hover:shadow-[0_18px_44px_rgba(4,8,18,0.52)]'
      }`}
    >
      {/* Pointer-reactive luminous sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.active || isSelecting ? 1 : 0,
          background: `radial-gradient(280px circle at ${glow.mx}% ${glow.my}%, rgba(89, 165, 255, 0.13), transparent 72%)`,
        }}
      />

      {/* Subtle top glowing hairline on hover/selection */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 inset-x-6 h-px transition-opacity duration-300 bg-gradient-to-r from-transparent via-[#59A5FF]/80 to-transparent ${
          isSelecting ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      />

      <div className="relative z-10 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div
            className={`w-11 h-11 rounded-lg border flex items-center justify-center transition-colors duration-200 ${
              isSelecting
                ? 'bg-[#3478F6]/20 border-[#59A5FF]'
                : 'bg-[#080E1B]/90 border-white/10 group-hover:border-[#59A5FF]/45'
            }`}
          >
            <Icon className="w-5 h-5 text-[#59A5FF]" />
          </div>

          <Link
            to={item.path}
            data-cursor="nav"
            className="font-mono text-[11px] text-[#A6B4CA]/80 hover:text-[#59A5FF] transition-colors pt-1"
            aria-label={`Read details about ${item.title}`}
          >
            Details →
          </Link>
        </div>

        <div className="space-y-2">
          <h3 className="font-display text-lg font-semibold text-white group-hover:text-[#59A5FF] tracking-[-0.015em] transition-colors">
            <Link to={item.path} data-cursor="nav">
              {item.title}
            </Link>
          </h3>
          <p className="text-sm text-[#A6B4CA] leading-[1.6] line-clamp-2">
            {item.shortDescription}
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-6 pt-5 border-t border-white/10 space-y-4">
        <div>
          <p className="text-[11px] font-medium tracking-[0.06em] text-[#A6B4CA]">
            Starting at
          </p>
          <p className="font-mono text-xl font-semibold text-white tabular-nums mt-0.5">
            <AnimatedNumber
              prefix="₹"
              value={item.numericPrice}
              suffix={item.priceSuffix ?? ''}
              durationMs={760}
            />
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelect(item)}
          className={`w-full min-h-[42px] px-4 py-2.5 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200 cursor-pointer ${
            isSelecting
              ? 'bg-[#59A5FF] text-[#080E1B] font-semibold'
              : 'bg-[#080E1B] hover:bg-[#3478F6] text-white border border-white/15 hover:border-[#3478F6]'
          }`}
        >
          {isSelecting ? (
            <>
              <Check className="w-4 h-4" />
              <span>Selected — Opening Form</span>
            </>
          ) : (
            <>
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
}

export function ServiceSelectorSection() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [selectingId, setSelectingId] = useState<string | null>(null);
  const navTimerRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      window.clearTimeout(navTimerRef.current);
    };
  }, []);

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const handleSelectService = (item: ServiceItem) => {
    setSelectingId(item.id);

    const params = new URLSearchParams({
      service: item.title,
      budget: item.budgetPreset,
    });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const delayMs = reducedMotion ? 0 : 160;

    window.clearTimeout(navTimerRef.current);
    navTimerRef.current = window.setTimeout(() => {
      navigate(`/contact?${params.toString()}`);
    }, delayMs);
  };

  return (
    <section
      id="build-selector"
      aria-labelledby="service-selector-heading"
      className="relative py-24 sm:py-32 bg-[#080E1B] border-b border-white/10 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full bg-[radial-gradient(ellipse_at_top,rgba(52,120,246,0.14)_0%,rgba(8,14,27,0)_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 qazs-grid-bg opacity-35 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_20%,#000_18%,transparent_80%)]"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        <StaggerGroup className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-2xl space-y-4">
            <StaggerItem yOffset={10}>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#59A5FF]">
                INTERACTIVE SERVICE SELECTOR
              </p>
            </StaggerItem>
            <StaggerItem yOffset={18}>
              <h2
                id="service-selector-heading"
                className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-white tracking-[-0.03em] leading-[1.08]"
              >
                What Do You Want to Build?
              </h2>
            </StaggerItem>
            <StaggerItem yOffset={14}>
              <p className="text-base sm:text-lg text-[#A6B4CA] leading-[1.68] max-w-[56ch]">
                Choose a service, explore our starting prices and tell us about your project.
              </p>
            </StaggerItem>
          </div>

          <StaggerItem yOffset={14}>
            <div
              role="tablist"
              aria-label="Filter QAZS service catalogue"
              className="inline-flex flex-wrap gap-1 p-1.5 rounded-lg bg-[#101A2D] border border-white/10 self-start lg:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[38px] ${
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
          </StaggerItem>
        </StaggerGroup>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredServices.map((item, idx) => (
            <ServiceSelectorCard
              key={item.id}
              item={item}
              index={idx}
              isSelecting={selectingId === item.id}
              onSelect={handleSelectService}
            />
          ))}
        </div>

        <SectionReveal yOffset={16} className="mt-10">
          <div className="rounded-xl bg-[#101A2D]/90 border border-white/10 p-5 sm:p-6 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-[#59A5FF] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#A6B4CA] leading-[1.7]">
              {PRICING_ESTIMATE_DISCLAIMER}
            </p>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
