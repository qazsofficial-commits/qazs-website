import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Info,
  Layers,
  Monitor,
} from 'lucide-react';
import { DEMO_PROJECTS, getProjectBySlug } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { MagneticButton } from '../components/MagneticButton';
import {
  RevealImage,
  SectionReveal,
  StaggerGroup,
  StaggerItem,
} from '../components/ScrollMotion';
import { usePageMeta } from '../hooks/usePageMeta';

function ProjectHeroImage({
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
      <div className="w-full h-full flex flex-col items-center justify-center p-12 bg-gradient-to-br from-[#142039] to-[#080E1B] text-center">
        <Monitor className="w-12 h-12 text-[#59A5FF] mb-3" />
        <p className="font-display text-lg font-semibold text-white">{title}</p>
        <p className="text-sm text-[#A6B4CA] mt-1">Concept Demonstration Visual</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover"
    />
  );
}

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const project = getProjectBySlug(slug);

  usePageMeta({
    title: project ? `${project.title} — Our Work — QAZS` : 'Project Not Found — QAZS',
    description: project
      ? project.overview
      : 'Explore QAZS concept demonstrations and reference architecture.',
  });

  if (!project) {
    return (
      <section className="pt-36 pb-28 bg-[#080E1B]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 text-center space-y-6">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
            PROJECT NOT FOUND
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
            We couldn&apos;t locate that demonstration project.
          </h1>
          <div className="pt-2 flex justify-center gap-4">
            <MagneticButton variant="primary" size="md" onClick={() => navigate('/work')}>
              <span>Return to Our Work</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        </div>
      </section>
    );
  }

  const otherProjects = DEMO_PROJECTS.filter((p) => p.id !== project.id);

  const contactQuery = new URLSearchParams({
    service: project.serviceValue,
    budget: project.budgetValue,
    package: `Similar to ${project.title}`,
  }).toString();

  return (
    <div>
      <PageHeader
        kicker={`${project.label.toUpperCase()} · ${project.category.toUpperCase()}`}
        title={project.title}
        description={project.overview}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Work', to: '/work' },
          { label: project.title },
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              size="lg"
              onClick={() => navigate(`/contact?${contactQuery}`)}
            >
              <span>Request Similar Project</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton
              variant="secondary"
              size="lg"
              onClick={() => navigate('/work')}
            >
              <span>All Concept Work</span>
            </MagneticButton>
          </div>
        }
      />

      {/* Full-Width Showcase Visual + Concept Notice */}
      <section className="py-16 sm:py-24 bg-[#101A2D]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-8">
          <SectionReveal>
            <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-[#080E1B] border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
              <RevealImage>
                <ProjectHeroImage
                  src={project.image}
                  alt={project.imageAlt}
                  title={project.title}
                />
              </RevealImage>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.05}>
            <div className="rounded-xl bg-[#080E1B] border border-white/10 p-5 sm:p-6 flex items-start gap-3.5">
              <Info className="w-5 h-5 text-[#59A5FF] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-semibold tracking-wider text-white uppercase">
                  {project.label} Notice
                </p>
                <p className="text-sm text-[#A6B4CA] leading-relaxed">
                  {project.disclaimer}
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Architectural Breakdown */}
      <section className="py-20 sm:py-28 bg-[#080E1B] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <StaggerGroup className="lg:col-span-7 space-y-10">
              <div className="space-y-3">
                <StaggerItem yOffset={10}>
                  <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                    THE CHALLENGE
                  </p>
                </StaggerItem>
                <StaggerItem yOffset={14}>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                    Problem Statement & Concept Objective
                  </h2>
                </StaggerItem>
                <StaggerItem yOffset={12}>
                  <p className="text-base text-[#A6B4CA] leading-[1.75]">
                    {project.challenge}
                  </p>
                </StaggerItem>
              </div>

              <div className="pt-8 border-t border-white/10 space-y-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  Design Approach
                </h3>
                <ul className="space-y-3">
                  {project.designApproach.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#A6B4CA] leading-[1.68]"
                    >
                      <Check className="w-4 h-4 text-[#59A5FF] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 border-t border-white/10 space-y-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  Technical Architecture
                </h3>
                <ul className="space-y-3">
                  {project.architecture.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#A6B4CA] leading-[1.68]"
                    >
                      <Check className="w-4 h-4 text-[#59A5FF] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerGroup>

            {/* Right Sidebar: Stack & Highlights */}
            <SectionReveal delay={0.08} className="lg:col-span-5 space-y-6">
              <div className="rounded-xl bg-[#142039] border border-white/10 p-7 space-y-6">
                <div className="space-y-3">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#59A5FF]">
                    TECHNOLOGIES USED
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    {project.technologies.map((tech) => (
                      <div
                        key={tech}
                        className="rounded-lg bg-[#080E1B] border border-white/10 px-3.5 py-2.5 flex items-center gap-2"
                      >
                        <Layers className="w-3.5 h-3.5 text-[#59A5FF] shrink-0" />
                        <span className="text-xs font-medium text-white truncate">
                          {tech}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-white/10 space-y-3">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#59A5FF]">
                    KEY HIGHLIGHTS
                  </p>
                  <ul className="space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-white/90 leading-relaxed"
                      >
                        <Check className="w-4 h-4 text-[#59A5FF] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#A6B4CA]">Related Service</span>
                    <span className="text-white font-medium">{project.serviceValue}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#A6B4CA]">Indicative Scope Band</span>
                    <span className="font-mono text-[#59A5FF]">{project.budgetValue}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/contact?${contactQuery}`)}
                    className="w-full mt-2 min-h-[46px] px-5 py-3 rounded-lg bg-[#3478F6] hover:bg-[#4686FA] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Request Similar Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Other Concept Demonstrations */}
      <section className="py-20 sm:py-24 bg-[#101A2D] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF] mb-2">
                MORE DEMONSTRATIONS
              </p>
              <h2 className="font-display text-2xl font-bold text-white tracking-[-0.025em]">
                Explore Other QAZS Concepts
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProjects.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                data-cursor="project"
                className="group rounded-xl bg-[#142039] border border-white/10 hover:border-[#59A5FF]/45 p-6 flex flex-col justify-between gap-4 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="font-medium text-[#59A5FF]">{item.label}</span>
                    <span className="text-white/25">·</span>
                    <span className="text-[#A6B4CA]">{item.category}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white group-hover:text-[#59A5FF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#A6B4CA] leading-relaxed">
                    {item.overview}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                  <span className="font-mono text-[#A6B4CA]">
                    {item.technologies.join(' · ')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-white font-medium">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#59A5FF]" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
