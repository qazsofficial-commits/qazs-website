import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Info } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MagneticButton } from '../components/MagneticButton';
import {
  SectionReveal,
  QAZS_EASE,
  QAZS_VIEWPORT,
} from '../components/ScrollMotion';
import { TEAM_MEMBERS } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function TeamPage() {
  const navigate = useNavigate();

  usePageMeta({
    title: 'Our Team — QAZS',
    description:
      'Meet the founding team behind QAZS: Sanjeev Kumar M (Team Head), Bhushan (Team Member), and Mohammad Issam (Team Member).',
  });

  return (
    <div>
      <PageHeader
        kicker="OUR TEAM"
        title="The Founding Team Behind QAZS."
        description="QAZS is led by a dedicated founding team focused on building clean digital engineering, dependable software, and transparent client partnerships."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Team' },
        ]}
      />

      <section className="py-20 sm:py-28 bg-[#101A2D]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {TEAM_MEMBERS.map((member, idx) => {
              const isHead = member.role === 'Team Head';
              return (
                <motion.article
                  key={member.id}
                  data-cursor="card"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={QAZS_VIEWPORT}
                  transition={{ duration: 0.54, delay: idx * 0.09, ease: QAZS_EASE }}
                  className={`rounded-xl border p-8 sm:p-9 flex flex-col justify-between transition-colors duration-200 ${
                    isHead
                      ? 'bg-[#142039] border-[#3478F6]/55 shadow-[0_14px_40px_rgba(52,120,246,0.12)]'
                      : 'bg-[#142039] border-white/10 hover:border-[#59A5FF]/40'
                  }`}
                >
                  <div className="space-y-7">
                    {/* Refined Geometric Initials Monogram */}
                    <div className="relative w-24 h-24 rounded-2xl bg-[#080E1B] border border-white/15 flex items-center justify-center overflow-hidden">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(89,165,255,0.22),transparent_70%)]"
                      />
                      <span className="relative z-10 font-display text-3xl font-bold tracking-[0.08em] text-white">
                        {member.initials}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold tracking-[0.18em] text-[#59A5FF]">
                        {member.role.toUpperCase()}
                      </p>
                      <h2 className="font-display text-2xl font-bold text-white tracking-[-0.02em]">
                        {member.name}
                      </h2>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-[#A6B4CA]">
                    <span>QAZS Founding Team</span>
                    <span className="font-mono text-[#59A5FF]">0{idx + 1}</span>
                  </div>
                </motion.article>
              );
            })}
          </div>

          <SectionReveal className="mt-10 rounded-xl bg-[#080E1B] border border-white/10 p-6 flex items-start gap-3.5 max-w-3xl">
            <Info className="w-5 h-5 text-[#59A5FF] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-[#A6B4CA] leading-relaxed">
              Official team photography and detailed individual biographies will be added here
              once supplied directly by the team. QAZS publishes verified information only.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Collaboration CTA */}
      <section className="py-20 bg-[#080E1B] border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <SectionReveal className="rounded-xl bg-[#101A2D] border border-white/10 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.02em]">
                Speak Directly With the Team Building Your Product.
              </h2>
              <p className="text-sm text-[#A6B4CA] leading-relaxed">
                Start a conversation about your website, application, mobile product, automation
                pipeline, or brand identity.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <MagneticButton variant="primary" size="md" onClick={() => navigate('/contact')}>
                <span>Contact QAZS</span>
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton variant="secondary" size="md" onClick={() => navigate('/about')}>
                <span>About QAZS</span>
              </MagneticButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
