import { useState } from 'react';
import { ChristmasOfferBanner } from './ChristmasOfferBanner';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight, Info } from 'lucide-react';
import {
  SERVICES,
  COMPARISON_ROWS,
  PRICING_ESTIMATE_DISCLAIMER,
  THIRD_PARTY_EXPENSES,
  type ServiceItem,
} from '../data/siteData';
import { MagneticButton } from './MagneticButton';
import {
  StaggerGroup,
  StaggerItem,
  SectionReveal,
  AnimatedNumber,
  QAZS_EASE,
  QAZS_VIEWPORT,
} from './ScrollMotion';

interface PricingSectionProps {
  onRequestQuote: (service?: string, budget?: string, packageName?: string) => void;
  hideHeader?: boolean;
}

type PricingTab = 'web' | 'software' | 'specialized' | 'compare';

function ServicePricingCard({
  service,
  index,
  onRequestQuote,
}: {
  service: ServiceItem;
  index: number;
  onRequestQuote: (service?: string, budget?: string, packageName?: string) => void;
}) {
  return (
    <motion.div
      data-cursor="card"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={QAZS_VIEWPORT}
      transition={{ duration: 0.48, delay: index * 0.06, ease: QAZS_EASE }}
      className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between border transition-colors duration-200 ${
        service.featured
          ? 'bg-[#142039] border-[#3478F6]/70 shadow-[0_12px_40px_rgba(52,120,246,0.14)]'
          : 'bg-[#101A2D] hover:bg-[#142039] border-white/10 hover:border-[#59A5FF]/35'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <h3 className="font-display text-lg font-semibold text-white">
            <Link
              to={service.path}
              data-cursor="nav"
              className="hover:text-[#59A5FF] transition-colors"
            >
              {service.title}
            </Link>
          </h3>
          <span className="font-mono text-xs text-[#59A5FF] tabular-nums shrink-0 pt-1">
            {service.number}
          </span>
        </div>

        <div className="mb-4 pb-5 border-b border-white/10">
          <p className="text-[11px] font-medium tracking-[0.06em] text-[#A6B4CA]">
            Starting at
          </p>
          <p className="font-mono text-2xl sm:text-[28px] font-semibold text-white tracking-tight tabular-nums mt-0.5">
            <AnimatedNumber
              prefix="â‚¹"
              value={service.numericPrice}
              suffix={service.priceSuffix ?? ''}
              durationMs={850}
            />
          </p>
          <p className="text-xs text-[#A6B4CA] mt-1">
            Introductory estimate Â· Final quote after discovery
          </p>
        </div>

        <p className="text-sm text-[#A6B4CA] leading-[1.65] mb-6">
          {service.shortDescription}
        </p>

        <ul className="space-y-3 mb-8">
          {service.deliverables.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2.5 text-sm text-white/90 leading-snug"
            >
              <Check className="w-4 h-4 text-[#59A5FF] shrink-0 mt-0.5" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-2.5">
        <button
          type="button"
          onClick={() => onRequestQuote(service.title, service.budgetPreset)}
          className={`w-full min-h-[44px] px-4 py-2.5 rounded-lg text-sm font-medium inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200 cursor-pointer ${
            service.featured
              ? 'bg-[#3478F6] hover:bg-[#4686FA] text-white'
              : 'bg-[#080E1B] hover:bg-[#3478F6] text-white border border-white/15 hover:border-[#3478F6]'
          }`}
        >
          <span>Request a Quote</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <Link
          to={service.path}
          data-cursor="nav"
          className="block text-center text-xs text-[#A6B4CA] hover:text-[#59A5FF] transition-colors py-1"
        >
          Inspect full service scope â†’
        </Link>
      </div>
    </motion.div>
  );
}

export function PricingSection({
  onRequestQuote,
  hideHeader = false,
}: PricingSectionProps) {
  const [activeTab, setActiveTab] = useState<PricingTab>('web');

  const webServices = SERVICES.filter((s) => s.category === 'web');
  const softwareServices = SERVICES.filter((s) => s.category === 'software');
  const specializedServices = SERVICES.filter(
    (s) => s.category === 'ai' || s.category === 'design'
  );

  return (
    <section
      id="pricing"
      aria-labelledby={hideHeader ? undefined : 'pricing-heading'}
      aria-label={hideHeader ? 'Pricing packages and comparison' : undefined}
      className={
        hideHeader
          ? 'relative py-16 sm:py-24 bg-[#080E1B]'
          : 'relative py-24 sm:py-32 bg-[#080E1B] border-t border-white/10'
      }
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Header & Segmented View Selector */}
        <StaggerGroup
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 ${
            hideHeader ? 'mb-10' : 'mb-12'
          }`}
        >
          {!hideHeader ? (
            <div className="max-w-2xl space-y-4">
              <StaggerItem yOffset={12}>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                  TRANSPARENT PRICING
                </p>
              </StaggerItem>
              <StaggerItem yOffset={18}>
                <h2
                  id="pricing-heading"
                  className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-[-0.03em] leading-[1.12]"
                >
                  Clear Starting Estimates. Tailored to Confirmed Scope.
                </h2>
              </StaggerItem>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                SELECT CATEGORY
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-white tracking-[-0.02em]">
                All 12 Services â€” Introductory INR Estimates
              </h2>
            </div>
          )}

          <StaggerItem yOffset={14}>
            <div
              role="tablist"
              aria-label="Pricing categories"
              className="inline-flex flex-wrap gap-1 p-1.5 rounded-lg bg-[#101A2D] border border-white/10 self-start lg:self-auto"
            >
              {[
                { id: 'web' as const, label: 'Web & Commerce' },
                { id: 'software' as const, label: 'Software & Mobile' },
                { id: 'specialized' as const, label: 'AI, APIs & Design' },
                { id: 'compare' as const, label: 'Scope Comparison' },
              ].map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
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

        {/* Active Pricing View */}
        <AnimatePresence mode="wait">
          {activeTab === 'web' && (
            <motion.div
              key="web"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6"
            >
              {webServices.map((service, idx) => (
                <ServicePricingCard
                  key={service.id}
                  service={service}
                  index={idx}
                  onRequestQuote={onRequestQuote}
                />
              ))}
            </motion.div>
          )}

          {activeTab === 'software' && (
            <motion.div
              key="software"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6"
            >
              {softwareServices.map((service, idx) => (
                <ServicePricingCard
                  key={service.id}
                  service={service}
                  index={idx}
                  onRequestQuote={onRequestQuote}
                />
              ))}
            </motion.div>
          )}

          {activeTab === 'specialized' && (
            <motion.div
              key="specialized"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6"
            >
              {specializedServices.map((service, idx) => (
                <ServicePricingCard
                  key={service.id}
                  service={service}
                  index={idx}
                  onRequestQuote={onRequestQuote}
                />
              ))}
            </motion.div>
          )}

          {activeTab === 'compare' && (
            <motion.div
              key="compare"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="rounded-xl bg-[#101A2D] border border-white/10 overflow-hidden"
            >
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-[#142039]">
                      <th className="py-4 px-6 text-xs font-semibold tracking-wider text-[#A6B4CA]">
                        CORE SCOPE DIMENSION
                      </th>
                      <th className="py-4 px-5 text-sm font-semibold text-white">
                        Website Development
                        <span className="block font-mono text-xs text-[#59A5FF] mt-0.5 tabular-nums">
                          Starting at â‚¹4,999
                        </span>
                      </th>
                      <th className="py-4 px-5 text-sm font-semibold text-white">
                        Business Website
                        <span className="block font-mono text-xs text-[#59A5FF] mt-0.5 tabular-nums">
                          Starting at â‚¹9,999
                        </span>
                      </th>
                      <th className="py-4 px-5 text-sm font-semibold text-white">
                        E-commerce
                        <span className="block font-mono text-xs text-[#59A5FF] mt-0.5 tabular-nums">
                          Starting at â‚¹19,999
                        </span>
                      </th>
                      <th className="py-4 px-5 text-sm font-semibold text-white">
                        Web Application
                        <span className="block font-mono text-xs text-[#59A5FF] mt-0.5 tabular-nums">
                          Starting at â‚¹24,999
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-sm">
                    {COMPARISON_ROWS.map((row) => (
                      <tr
                        key={row.feature}
                        className="hover:bg-[#142039]/60 transition-colors"
                      >
                        <td className="py-4 px-6 font-medium text-white">
                          {row.feature}
                        </td>
                        <td className="py-4 px-5 text-[#A6B4CA] tabular-nums">
                          {row.website}
                        </td>
                        <td className="py-4 px-5 text-[#A6B4CA] tabular-nums">
                          {row.business}
                        </td>
                        <td className="py-4 px-5 text-white tabular-nums">
                          {row.ecommerce}
                        </td>
                        <td className="py-4 px-5 text-[#59A5FF] font-medium tabular-nums">
                          {row.webapp}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-6 py-4 bg-[#080E1B]/50 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#A6B4CA]">
                  Looking for Mobile Apps (â‚¹39,999), Custom Software (â‚¹29,999), AI Automation
                  (â‚¹7,999), UI/UX Design (â‚¹4,999), API Integration (â‚¹4,999), SEO (â‚¹3,999),
                  Branding (â‚¹2,999), or Maintenance (â‚¹1,499/mo)? Switch tabs above.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <ChristmasOfferBanner />

        {/* Custom Quote CTA & Explicit Third-Party Expenses */}
        <SectionReveal
          yOffset={22}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          <div className="lg:col-span-6 rounded-xl bg-[#142039] border border-white/10 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                COMBINED OR TAILORED SCOPE
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
                Need a Custom Architecture or Multi-Service Plan?
              </h3>
              <p className="text-sm text-[#A6B4CA] leading-relaxed">
                Combine websites, web applications, mobile apps, AI workflows, and brand
                identity into a single milestone-based written proposal.
              </p>
            </div>
            <div>
              <MagneticButton
                variant="primary"
                size="md"
                onClick={() => onRequestQuote()}
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl bg-[#101A2D] border border-white/10 p-6 sm:p-8 space-y-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#59A5FF] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-display text-base font-semibold text-white">
                  Introductory Estimates &amp; Separate Third-Party Expenses
                </p>
                <p className="text-xs text-[#A6B4CA] leading-relaxed">
                  {PRICING_ESTIMATE_DISCLAIMER}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-white/10">
              <p className="text-xs font-medium text-white mb-2.5">
                Third-party expenses billed separately at actual provider rates:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#A6B4CA]">
                {THIRD_PARTY_EXPENSES.map((expense) => (
                  <li key={expense} className="flex items-start gap-2">
                    <span className="text-[#59A5FF] mt-0.5">Â·</span>
                    <span>{expense}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

