import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Compass, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MagneticButton } from '../components/MagneticButton';
import {
  SectionReveal,
  StaggerGroup,
  StaggerItem,
  RevealImage,
  AnimatedNumber,
} from '../components/ScrollMotion';
import {
  ABOUT_PILLARS,
  SERVICES,
  DEMO_PROJECTS,
  TEAM_MEMBERS,
} from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

const STUDIO_IMAGE = '/src/assets/images/about_architecture_studio_1797099276552.jpg';

export function AboutPage() {
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  usePageMeta({
    title: 'About Us â€” QAZS',
    description:
      'Learn about QAZSâ€”an emerging technology business built with a global ambition, our mission, vision, core values, structured approach, and founding team.',
  });

  const mission = ABOUT_PILLARS.find((p) => p.id === 'mission')!;
  const vision = ABOUT_PILLARS.find((p) => p.id === 'vision')!;
  const values = ABOUT_PILLARS.find((p) => p.id === 'values')!;
  const approach = ABOUT_PILLARS.find((p) => p.id === 'approach')!;
  const ambitions = ABOUT_PILLARS.find((p) => p.id === 'ambitions')!;

  return (
    <div>
      <PageHeader
        kicker="ABOUT QAZS"
        title="Technology With Purpose. Innovation Without Limits."
        description="QAZS is an emerging technology business built with a global ambitionâ€”combining disciplined software engineering, restrained architectural design, and practical automation."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About Us' },
        ]}
      />

      {/* Company Overview & Architectural Studio Visual */}
      <section className="py-20 sm:py-28 bg-[#101A2D]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <SectionReveal className="lg:col-span-5 min-w-0 relative z-0 w-full">
              <div
                data-cursor="image"
                className="relative w-full max-w-full min-w-0 rounded-xl overflow-hidden border border-white/10 bg-[#142039] aspect-[4/3] min-h-[300px]"
              >
                <RevealImage parallax parallaxDistance={18}>
                  {!imgError ? (
                    <img
                      src={STUDIO_IMAGE}
                      alt="Minimalist architectural interior reflecting QAZS engineering philosophy"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#142039] to-[#080E1B]">
                      <Compass className="w-10 h-10 text-[#59A5FF] mb-3" />
                      <p className="font-display text-lg font-semibold text-white">QAZS</p>
                      <p className="text-xs text-[#A6B4CA] mt-1">Architectural Digital Engineering</p>
                    </div>
                  )}
                </RevealImage>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080E1B]/80 via-[#080E1B]/15 to-transparent" />
              </div>
            </SectionReveal>

            <StaggerGroup className="lg:col-span-7 min-w-0 relative z-10 flex flex-col justify-center space-y-6">
              <StaggerItem yOffset={12}>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                  COMPANY OVERVIEW
                </p>
              </StaggerItem>
              <StaggerItem yOffset={16}>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-[-0.025em] leading-[1.16]">
                  An Emerging Technology Business Built on Engineering Clarity.
                </h2>
              </StaggerItem>
              <StaggerItem yOffset={14} className="space-y-4 text-base text-[#A6B4CA] leading-[1.75]">
                <p>
                  QAZS was started with a straightforward goal: deliver clean, reliable digital
                  products without inflated agency layers, disposable templates, or opaque
                  processes.
                </p>
                <p>
                  Whether building a flagship corporate website, a custom business web
                  application, a cross-platform mobile product, or an operational automation
                  workflow, we prioritize long-term maintainability, clear communication, and
                  honest scope estimates.
                </p>
              </StaggerItem>

              <StaggerItem
                yOffset={14}
                className="pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-5"
              >
                {[
                  { value: SERVICES.length, prefix: '', label: 'Core Services' },
                  { value: 4, prefix: '', label: 'Delivery Stages' },
                  { value: DEMO_PROJECTS.length, prefix: '', label: 'Concept Demos' },
                  { value: TEAM_MEMBERS.length, prefix: '', label: 'Founding Team' },
                ].map((item) => (
                  <div key={item.label} className="space-y-1">
                    <p className="font-mono text-2xl font-semibold text-white">
                      <AnimatedNumber value={item.value} prefix={item.prefix} durationMs={850} />
                    </p>
                    <p className="text-xs text-[#A6B4CA]">{item.label}</p>
                  </div>
                ))}
              </StaggerItem>
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Mission & Vision Split */}
      <section className="py-20 sm:py-28 bg-[#080E1B] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {[mission, vision].map((pillar, idx) => (
              <SectionReveal
                key={pillar.id}
                delay={idx * 0.08}
                className="rounded-xl bg-[#101A2D] border border-white/10 p-7 sm:p-9 space-y-5"
              >
                <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                  {pillar.title.toUpperCase()}
                </p>
                <h2 className="font-display text-2xl font-bold text-white tracking-[-0.02em]">
                  {pillar.summary}
                </h2>
                <ul className="space-y-3 pt-4 border-t border-white/10">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm text-[#A6B4CA] leading-relaxed">
                      <Check className="w-4 h-4 text-[#59A5FF] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values, Structured Approach & Long-Term Ambitions */}
      <section className="py-20 sm:py-28 bg-[#101A2D] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <SectionReveal className="lg:col-span-5 rounded-xl bg-[#142039] border border-white/10 p-7 sm:p-8 space-y-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                CORE VALUES
              </p>
              <h2 className="font-display text-2xl font-bold text-white tracking-[-0.02em]">
                Principles That Guide Every Build.
              </h2>
              <p className="text-sm text-[#A6B4CA] leading-[1.7]">{values.summary}</p>
              <ul className="space-y-3 pt-3 border-t border-white/10">
                {values.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-3 text-sm text-white/90 leading-relaxed">
                    <Check className="w-4 h-4 text-[#59A5FF] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </SectionReveal>

            <SectionReveal delay={0.08} className="lg:col-span-7 rounded-xl bg-[#142039] border border-white/10 p-7 sm:p-8 space-y-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                OUR APPROACH
              </p>
              <h2 className="font-display text-2xl font-bold text-white tracking-[-0.02em]">
                Four Structured Stages From Discovery to Launch.
              </h2>
              <p className="text-sm text-[#A6B4CA] leading-[1.7]">{approach.summary}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                {approach.points.map((stage) => {
                  const [heading, detail] = stage.split(' â€” ');
                  return (
                    <div
                      key={stage}
                      data-cursor="card"
                      className="rounded-lg bg-[#080E1B] border border-white/10 p-4 space-y-1.5"
                    >
                      <p className="font-display text-sm font-semibold text-white">
                        {heading}
                      </p>
                      {detail && (
                        <p className="text-xs text-[#A6B4CA] leading-relaxed">{detail}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </SectionReveal>
          </div>

          {/* Long-Term Ambitions */}
          <SectionReveal className="rounded-xl bg-[#080E1B] border border-white/10 p-7 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                  LONG-TERM AMBITIONS
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em]">
                  Building Toward Enduring Software Platforms.
                </h2>
                <p className="text-sm text-[#A6B4CA] leading-[1.7]">{ambitions.summary}</p>
              </div>
              <div className="lg:col-span-7 space-y-3">
                {ambitions.points.map((pt) => (
                  <div
                    key={pt}
                    className="rounded-lg bg-[#101A2D] border border-white/10 p-4 flex items-start gap-3"
                  >
                    <Check className="w-4 h-4 text-[#59A5FF] shrink-0 mt-0.5" />
                    <p className="text-sm text-white/90 leading-relaxed">{pt}</p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Founding Team Introduction */}
      <section className="py-20 sm:py-28 bg-[#080E1B] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <StaggerGroup className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-xl">
              <StaggerItem yOffset={10}>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                  FOUNDING TEAM
                </p>
              </StaggerItem>
              <StaggerItem yOffset={16}>
                <h2 className="font-display text-3xl font-bold text-white tracking-[-0.025em]">
                  The People Behind QAZS.
                </h2>
              </StaggerItem>
            </div>
            <StaggerItem yOffset={12}>
              <Link
                to="/team"
                data-cursor="nav"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#59A5FF] hover:text-white transition-colors"
              >
                <span>Visit Our Team Page</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </StaggerItem>
          </StaggerGroup>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                data-cursor="card"
                className="rounded-xl bg-[#101A2D] border border-white/10 p-6 flex items-center gap-4"
              >
                <div className="w-14 h-14 rounded-xl bg-[#142039] border border-[#59A5FF]/35 flex items-center justify-center shrink-0">
                  <span className="font-display text-lg font-bold tracking-wider text-[#59A5FF]">
                    {member.initials}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[#A6B4CA]">{member.role}</p>
                </div>
              </div>
            ))}
          </div>

          <SectionReveal className="mt-14 pt-10 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-xl font-semibold text-white">
                Interested in working with QAZS?
              </h3>
              <p className="text-sm text-[#A6B4CA] mt-1">
                Explore our services or send your project requirements directly to our desk.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton variant="primary" size="md" onClick={() => navigate('/contact')}>
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton variant="secondary" size="md" onClick={() => navigate('/services')}>
                <span>Explore Services</span>
              </MagneticButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}

