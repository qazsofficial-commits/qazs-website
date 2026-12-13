import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Users, ShieldCheck, TrendingUp } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/siteData';
import {
  StaggerGroup,
  StaggerItem,
  QAZS_EASE,
  QAZS_VIEWPORT,
} from './ScrollMotion';

const WHY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'modern-technology': Cpu,
  'customer-focused': Users,
  'quality-driven': ShieldCheck,
  'scalable-experiences': TrendingUp,
};

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-choose-heading"
      className="relative py-24 sm:py-28 bg-[#080E1B] border-t border-white/10"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <StaggerGroup className="max-w-2xl space-y-4 mb-14">
          <StaggerItem yOffset={12}>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
              WHY QAZS
            </p>
          </StaggerItem>
          <StaggerItem yOffset={18}>
            <h2
              id="why-choose-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-white tracking-[-0.03em] leading-[1.14]"
            >
              Engineering Standards Designed for Clarity and Longevity.
            </h2>
          </StaggerItem>
        </StaggerGroup>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = WHY_ICONS[item.id] ?? Cpu;
            return (
              <motion.article
                key={item.id}
                data-cursor="card"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={QAZS_VIEWPORT}
                transition={{ duration: 0.52, delay: idx * 0.08, ease: QAZS_EASE }}
                whileHover={{ y: -4 }}
                className="group rounded-xl bg-[#101A2D] hover:bg-[#142039] border border-white/10 hover:border-[#59A5FF]/40 p-7 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <motion.div
                    whileHover={{ rotate: 4, scale: 1.05 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                    className="w-11 h-11 rounded-lg bg-[#080E1B] border border-white/10 group-hover:border-[#3478F6]/50 flex items-center justify-center mb-6 transition-colors"
                  >
                    <Icon className="w-5 h-5 text-[#59A5FF]" />
                  </motion.div>

                  <h3 className="font-display text-lg font-semibold text-white tracking-[-0.015em] mb-3">
                    {item.title}
                  </h3>

                  <p className="text-sm text-[#A6B4CA] leading-[1.68]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-6 pt-4 border-t border-white/10 text-xs text-[#59A5FF]/90 leading-relaxed">
                  {item.detail}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
