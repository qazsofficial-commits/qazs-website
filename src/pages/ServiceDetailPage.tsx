import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Check,
  ArrowRight,
  ArrowUpRight,
  Monitor,
  Compass,
  Layers,
  ChevronDown,
  Info,
} from 'lucide-react';
import {
  SERVICES,
  PRICING_ESTIMATE_DISCLAIMER,
  getServiceBySlug,
  getProjectBySlug,
} from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { MagneticButton } from '../components/MagneticButton';
import {
  SectionReveal,
  StaggerGroup,
  StaggerItem,
  RevealImage,
  AnimatedNumber,
  QAZS_EASE,
  QAZS_VIEWPORT,
} from '../components/ScrollMotion';
import { usePageMeta } from '../hooks/usePageMeta';

function RelatedDemoThumb({ src, alt, title }: { src: string; alt: string; title: string }) {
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
      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
    />
  );
}

interface ServiceDetailPageProps {
  slug?: string;
}

export function ServiceDetailPage({ slug: propSlug }: ServiceDetailPageProps) {
  const params = useParams<{ slug?: string }>();
  const navigate = useNavigate();
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const activeSlug = propSlug ?? params.slug;
  const service = getServiceBySlug(activeSlug);

  usePageMeta({
    title: service ? `${service.title} — QAZS` : 'Service Not Found — QAZS',
    description: service
      ? service.heroSubtitle
      : 'Explore QAZS digital engineering and design services.',
  });

  if (!service) {
    return (
      <section className="pt-36 pb-28 bg-[#080E1B]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
            SERVICE NOT FOUND
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            We couldn&apos;t locate that service page.
          </h1>
          <div className="pt-2 flex justify-center gap-4">
            <MagneticButton variant="primary" size="md" onClick={() => navigate('/services')}>
              <span>Browse All Services</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    );
  }

  const relatedDemo = service.relatedDemoSlug
    ? getProjectBySlug(service.relatedDemoSlug)
    : undefined;
  const otherServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 4);

  const quoteSearch = new URLSearchParams({
    service: service.title,
    budget: service.budgetPreset,
  }).toString();

  return (
    <div>
      <PageHeader
        kicker={`SERVICE ${service.number} · ${service.startingPrice.toUpperCase()}`}
        title={service.title}
        description={service.heroSubtitle}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: service.title },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              size="lg"
              onClick={() => navigate(`/contact?${quoteSearch}`)}
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              size="lg"
              onClick={() => navigate('/pricing')}
            >
              <span>Compare Pricing</span>
            </MagneticButton>
          </div>
        }
      />

      {/* Overview, Problems Addressed & Deliverables */}
      <section className="py-20 sm:py-28 bg-[#101A2D]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <StaggerGroup className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <StaggerItem yOffset={10}>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                    WHAT THIS SERVICE PROVIDES
                  </p>
                </StaggerItem>
                <StaggerItem yOffset={16}>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em] leading-[1.16]">
                    Engineered for Clarity, Speed, and Long-Term Maintainability.
                  </h2>
                </StaggerItem>
                <StaggerItem yOffset={14}>
                  <p className="text-base text-[#A6B4CA] leading-[1.75]">
                    {service.detailedOverview}
                  </p>
                </StaggerItem>
              </div>

              <div className="pt-8 border-t border-white/10 space-y-5">
                <div className="flex items-center gap-2.5">
                  <Compass className="w-4 h-4 text-[#59A5FF]" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Problems It Addresses
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.problemsSolved.map((problem) => (
                    <div
                      key={problem}
                      data-cursor="card"
                      className="rounded-lg bg-[#080E1B] border border-white/10 p-5 text-sm text-[#A6B4CA] leading-[1.65]"
                    >
                      {problem}
                    </div>
                  ))}
                </div>
              </div>
            </StaggerGroup>

            {/* Right: Starting Price & Deliverables Card */}
            <SectionReveal delay={0.08} className="lg:col-span-5 space-y-6">
              <div className="rounded-xl bg-[#142039] border border-white/10 p-7 sm:p-8 space-y-6">
                <div className="pb-5 border-b border-white/10 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#A6B4CA]">Indicative Starting Price</p>
                    <p className="font-mono text-2xl sm:text-3xl font-semibold text-white mt-1 tabular-nums">
                      <AnimatedNumber
                        prefix="Starting at ₹"
                        value={service.numericPrice}
                        suffix={service.priceSuffix ?? ''}
                        durationMs={850}
                      />
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-white mb-4">
                    Key Deliverables
                  </h3>
                  <ul className="space-y-3.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-white/90 leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#59A5FF] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-white/10 space-y-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/contact?${quoteSearch}`)}
                    className="w-full min-h-[46px] px-5 py-3 rounded-lg bg-[#3478F6] hover:bg-[#4686FA] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Request a Quote</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-xs text-[#A6B4CA] leading-relaxed">
                    {PRICING_ESTIMATE_DISCLAIMER}
                  </p>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Technology Options & Development Process */}
      <section className="py-20 sm:py-28 bg-[#080E1B] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-20">
          <SectionReveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                  TECHNOLOGY OPTIONS
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                  Core Stack & Engineering Foundations
                </h2>
              </div>
              <p className="text-sm text-[#A6B4CA] max-w-md">
                Modern, widely supported technologies selected for reliability, clean maintenance,
                and fit with your confirmed project scope.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {service.stack.map((tech) => (
                <div
                  key={tech}
                  data-cursor="card"
                  className="rounded-lg bg-[#101A2D] border border-white/10 px-4 py-4 flex items-center gap-2.5"
                >
                  <Layers className="w-4 h-4 text-[#59A5FF] shrink-0" />
                  <span className="text-sm font-medium text-white truncate">{tech}</span>
                </div>
              ))}
            </div>
          </SectionReveal>

          <div>
            <StaggerGroup className="max-w-2xl space-y-3 mb-10">
              <StaggerItem yOffset={10}>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                  DEVELOPMENT PROCESS
                </p>
              </StaggerItem>
              <StaggerItem yOffset={16}>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                  How We Deliver {service.title}
                </h2>
              </StaggerItem>
            </StaggerGroup>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((item, idx) => (
                <motion.div
                  key={item.step}
                  data-cursor="card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={QAZS_VIEWPORT}
                  transition={{ duration: 0.48, delay: idx * 0.07, ease: QAZS_EASE }}
                  className="rounded-xl bg-[#142039] border border-white/10 p-6 sm:p-7 space-y-3"
                >
                  <span className="font-mono text-xs text-[#59A5FF] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A6B4CA] leading-[1.65]">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Frequently Asked Questions */}
          {service.faqs.length > 0 && (
            <SectionReveal>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4 border-t border-white/10">
                <div className="lg:col-span-4 space-y-3">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                    FREQUENTLY ASKED QUESTIONS
                  </p>
                  <h2 className="font-display text-2xl font-bold text-white tracking-[-0.02em]">
                    Scope & Pricing Clarity
                  </h2>
                  <p className="text-sm text-[#A6B4CA] leading-relaxed">
                    Honest answers before you commit. Have a specific technical question? Send it
                    directly via our Contact form.
                  </p>
                </div>

                <div className="lg:col-span-8 space-y-3">
                  {service.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div
                        key={faq.question}
                        className="rounded-xl bg-[#101A2D] border border-white/10 overflow-hidden"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer min-h-[54px]"
                        >
                          <span className="font-display text-sm sm:text-base font-semibold text-white">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#59A5FF] shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.22, ease: QAZS_EASE }}
                              className="overflow-hidden"
                            >
                              <p className="px-6 pb-5 pt-1 text-sm text-[#A6B4CA] leading-[1.7] border-t border-white/5">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  <div className="rounded-xl bg-[#101A2D]/70 border border-white/10 p-4 flex items-start gap-3">
                    <Info className="w-4 h-4 text-[#59A5FF] shrink-0 mt-0.5" />
                    <p className="text-xs text-[#A6B4CA] leading-relaxed">
                      Every project quote is written and confirmed only after scope review. No
                      unlimited feature or unlimited revision promises are implied.
                    </p>
                  </div>
                </div>
              </div>
            </SectionReveal>
          )}
        </div>
      </section>

      {/* Related Concept Demonstration */}
      {relatedDemo && (
        <section className="py-20 sm:py-24 bg-[#101A2D] border-t border-white/10">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
            <SectionReveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div className="space-y-2">
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                    RELATED CONCEPT DEMONSTRATION
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    Inspect Our Architectural Reference Build
                  </h2>
                </div>
                <Link
                  to="/work"
                  data-cursor="nav"
                  className="text-sm font-medium text-[#59A5FF] hover:text-white transition-colors"
                >
                  View All Concept Work →
                </Link>
              </div>

              <Link
                to={relatedDemo.path}
                data-cursor="project"
                className="group grid grid-cols-1 lg:grid-cols-12 rounded-xl bg-[#142039] border border-white/10 hover:border-[#59A5FF]/45 overflow-hidden transition-colors"
              >
                <div className="lg:col-span-6 relative aspect-video lg:aspect-auto bg-[#080E1B] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10">
                  <RevealImage>
                    <RelatedDemoThumb
                      src={relatedDemo.image}
                      alt={relatedDemo.imageAlt}
                      title={relatedDemo.title}
                    />
                  </RevealImage>
                </div>
                <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-xs">
                      <span className="font-medium text-[#59A5FF]">{relatedDemo.label}</span>
                      <span className="text-white/25">·</span>
                      <span className="text-[#A6B4CA]">{relatedDemo.category}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#59A5FF] transition-colors">
                      {relatedDemo.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A6B4CA] leading-[1.68]">
                      {relatedDemo.overview}
                    </p>
                    <p className="text-xs text-[#A6B4CA]/85 pt-2 border-t border-white/10">
                      {relatedDemo.disclaimer}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#59A5FF]/90">
                      {relatedDemo.technologies.join(' · ')}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-[#59A5FF] transition-colors whitespace-nowrap">
                      <span>View Concept Details</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </SectionReveal>
          </div>
        </section>
      )}

      {/* Explore More Services */}
      <section className="py-20 sm:py-24 bg-[#080E1B] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF] mb-2">
                OTHER CAPABILITIES
              </p>
              <h2 className="font-display text-2xl font-bold text-white tracking-[-0.025em]">
                Explore More QAZS Services
              </h2>
            </div>
            <Link
              to="/services"
              data-cursor="nav"
              className="text-sm font-medium text-[#59A5FF] hover:text-white transition-colors"
            >
              All 12 Services →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                data-cursor="card"
                className="group rounded-xl bg-[#101A2D] hover:bg-[#142039] border border-white/10 hover:border-[#59A5FF]/40 p-5 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2">
                  <span className="font-mono text-xs text-[#59A5FF] tabular-nums">
                    {item.number}
                  </span>
                  <h3 className="font-display text-base font-semibold text-white group-hover:text-[#59A5FF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#A6B4CA] leading-relaxed line-clamp-2">
                    {item.shortDescription}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs pt-3 border-t border-white/10">
                  <span className="font-mono text-[#A6B4CA]">{item.startingPrice}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#59A5FF]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
