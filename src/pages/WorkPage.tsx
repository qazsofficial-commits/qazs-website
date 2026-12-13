import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight, Info, Monitor } from 'lucide-react';
import { DEMO_PROJECTS } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { MagneticButton } from '../components/MagneticButton';
import {
  RevealImage,
  SectionReveal,
  QAZS_EASE,
  QAZS_VIEWPORT,
} from '../components/ScrollMotion';
import { usePageMeta } from '../hooks/usePageMeta';

const CATEGORIES = [
  'All Concepts',
  'Web Architecture',
  'Web Application',
  'Mobile Engineering',
] as const;

function ProjectPreviewImage({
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
        <Monitor className="w-9 h-9 text-[#59A5FF] mb-3" />
        <p className="font-display text-sm font-semibold text-white">{title}</p>
        <p className="text-xs text-[#A6B4CA] mt-1">Architectural Preview</p>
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

export function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Concepts');
  const navigate = useNavigate();

  usePageMeta({
    title: 'Our Work — QAZS',
    description:
      'Explore fictional concept demonstrations and architectural reference builds created by QAZS across corporate web, business dashboards, and mobile apps.',
  });

  const filteredProjects =
    selectedCategory === 'All Concepts'
      ? DEMO_PROJECTS
      : DEMO_PROJECTS.filter((project) => project.category === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="OUR WORK · CONCEPT DEMONSTRATIONS"
        title="Original Concept Builds & Reference Architecture."
        description="As an emerging technology group, QAZS publishes clearly labeled concept demonstrations to illustrate our visual restraint, engineering discipline, and system architecture before you engage."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Work' },
        ]}
      />

      <section aria-label="Concept Demonstrations" className="py-16 sm:py-24 bg-[#101A2D]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-10">
          {/* Transparency Notice & Filter Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="rounded-lg bg-[#080E1B] border border-white/10 px-4 py-3 flex items-start gap-3 max-w-xl">
              <Info className="w-4 h-4 text-[#59A5FF] shrink-0 mt-0.5" />
              <p className="text-xs text-[#A6B4CA] leading-relaxed">
                Every showcase below is an original <span className="text-white font-medium">Demo Project / Concept Demonstration</span> created by QAZS—never fabricated client case studies.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter concept projects by category"
              className="inline-flex flex-wrap gap-1 p-1.5 rounded-lg bg-[#080E1B] border border-white/10 self-start lg:self-auto"
            >
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[36px] ${
                      isSelected
                        ? 'bg-[#3478F6] text-white'
                        : 'text-[#A6B4CA] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Project Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={QAZS_VIEWPORT}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: QAZS_EASE }}
                className="flex"
              >
                <Link
                  to={project.path}
                  data-cursor="project"
                  className="group w-full rounded-xl bg-[#142039] border border-white/10 hover:border-[#59A5FF]/45 overflow-hidden flex flex-col justify-between transition-colors duration-200"
                >
                  <div>
                    <div className="relative aspect-video overflow-hidden bg-[#080E1B] border-b border-white/10">
                      <RevealImage>
                        <ProjectPreviewImage
                          src={project.image}
                          alt={project.imageAlt}
                          title={project.title}
                        />
                      </RevealImage>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080E1B]/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-white">{project.label}</span>
                        <span className="text-[#A6B4CA]">{project.category}</span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 space-y-3">
                      <h2 className="font-display text-xl font-semibold text-white group-hover:text-[#59A5FF] tracking-[-0.02em] transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-sm text-[#A6B4CA] leading-[1.68]">
                        {project.overview}
                      </p>
                      <p className="font-mono text-xs text-[#59A5FF]/90 pt-1">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#A6B4CA]">{project.serviceValue}</span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-[#59A5FF] transition-colors whitespace-nowrap">
                      <span>Inspect Case Study</span>
                      <ArrowUpRight className="w-4 h-4 text-[#59A5FF]" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="py-20 sm:py-24 bg-[#080E1B] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <SectionReveal className="rounded-xl bg-[#142039] border border-[#3478F6]/35 p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                CUSTOM ENGINEERING
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                Want a Custom Product Built to This Standard?
              </h2>
              <p className="text-sm sm:text-base text-[#A6B4CA] leading-relaxed">
                Tell us what your organization needs—we architect tailored corporate websites,
                management dashboards, mobile apps, and automated workflows from scratch.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <MagneticButton
                variant="primary"
                size="lg"
                onClick={() => navigate('/contact')}
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
