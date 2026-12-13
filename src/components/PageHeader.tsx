import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { StaggerGroup, StaggerItem } from './ScrollMotion';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
}

export function PageHeader({
  kicker,
  title,
  description,
  breadcrumbs,
  actions,
}: PageHeaderProps) {
  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-20 bg-[#080E1B] border-b border-white/10 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 qazs-grid-bg opacity-55 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_20%,#000_20%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-36 right-[-8%] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(52,120,246,0.13)_0%,rgba(8,14,27,0)_70%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-5 sm:px-8">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs text-[#A6B4CA]">
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                    {idx > 0 && (
                      <ChevronRight
                        className="w-3.5 h-3.5 text-white/30 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    {crumb.to && !isLast ? (
                      <Link
                        to={crumb.to}
                        data-cursor="nav"
                        className="hover:text-white transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? 'page' : undefined}
                        className={isLast ? 'text-white font-medium' : ''}
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <StaggerGroup className="max-w-3xl space-y-5">
          <StaggerItem yOffset={10}>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#59A5FF]">
              {kicker}
            </p>
          </StaggerItem>
          <StaggerItem yOffset={16}>
            <h1 className="font-display font-bold text-white tracking-[-0.03em] leading-[1.08] text-[clamp(2.25rem,4.4vw,3.65rem)]">
              {title}
            </h1>
          </StaggerItem>
          <StaggerItem yOffset={14}>
            <p className="text-base sm:text-lg text-[#A6B4CA] leading-[1.7] max-w-[62ch]">
              {description}
            </p>
          </StaggerItem>
          {actions && (
            <StaggerItem yOffset={14} className="pt-2">
              {actions}
            </StaggerItem>
          )}
        </StaggerGroup>
      </div>
    </section>
  );
}
