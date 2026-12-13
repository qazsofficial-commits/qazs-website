import { Link } from 'react-router-dom';
import { FileText, ArrowRight } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/siteData';
import { PageHeader } from '../components/PageHeader';
import { SectionReveal } from '../components/ScrollMotion';
import { usePageMeta } from '../hooks/usePageMeta';

interface LegalPageProps {
  docId: 'privacy' | 'terms' | 'cookies';
}

const LEGAL_NAV = [
  { id: 'privacy' as const, label: 'Privacy Policy', path: '/privacy' },
  { id: 'terms' as const, label: 'Terms of Service', path: '/terms' },
  { id: 'cookies' as const, label: 'Cookie Policy', path: '/cookies' },
];

export function LegalPage({ docId }: LegalPageProps) {
  const doc = LEGAL_DOCUMENTS[docId];
  const configuredEmail = (
    import.meta.env.VITE_CONTACT_EMAIL as string | undefined
  )?.trim();

  usePageMeta({
    title: `${doc.title} — QAZS`,
    description: doc.summary,
  });

  return (
    <div>
      <PageHeader
        kicker={`QAZS LEGAL · ${doc.updated.toUpperCase()}`}
        title={doc.title}
        description={doc.summary}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Legal' },
          { label: doc.title },
        ]}
      />

      <section className="py-16 sm:py-24 bg-[#101A2D]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sidebar Navigation across Legal Docs */}
            <aside aria-label="Legal documents" className="lg:col-span-4 space-y-5">
              <div className="rounded-xl bg-[#142039] border border-white/10 p-5 space-y-2">
                <p className="text-xs font-semibold tracking-[0.18em] text-[#59A5FF] px-3 pt-1 pb-2">
                  POLICIES & TERMS
                </p>
                {LEGAL_NAV.map((item) => {
                  const isActive = item.id === docId;
                  return (
                    <Link
                      key={item.id}
                      to={item.path}
                      data-cursor="nav"
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between px-3.5 py-3 rounded-lg text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#3478F6]/15 text-white border border-[#59A5FF]/35'
                          : 'text-[#A6B4CA] hover:text-white hover:bg-white/[0.04] border border-transparent'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <FileText className="w-4 h-4 text-[#59A5FF]" />
                        <span>{item.label}</span>
                      </span>
                      {isActive && <ArrowRight className="w-3.5 h-3.5 text-[#59A5FF]" />}
                    </Link>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[#080E1B] border border-white/10 p-6 space-y-2">
                <p className="text-xs font-semibold text-white">Questions Regarding This Policy?</p>
                <p className="text-xs text-[#A6B4CA] leading-relaxed">
                  Reach out directly through our{' '}
                  <Link
                    to="/contact"
                    data-cursor="nav"
                    className="text-[#59A5FF] hover:text-white transition-colors"
                  >
                    Contact Page
                  </Link>
                  {configuredEmail ? (
                    <>
                      {' '}
                      or email{' '}
                      <a
                        href={`mailto:${configuredEmail}`}
                        data-cursor="external"
                        className="text-white hover:text-[#59A5FF] transition-colors"
                      >
                        {configuredEmail}
                      </a>
                    </>
                  ) : null}
                  .
                </p>
              </div>
            </aside>

            {/* Policy Sections */}
            <SectionReveal className="lg:col-span-8 rounded-xl bg-[#142039] border border-white/10 p-7 sm:p-10 space-y-8">
              <div className="pb-5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-semibold text-white">
                  {doc.title}
                </h2>
                <span className="font-mono text-xs text-[#A6B4CA]">{doc.updated}</span>
              </div>

              <div className="space-y-7">
                {doc.sections.map((section) => (
                  <article key={section.heading} className="space-y-2.5">
                    <h3 className="font-display text-base sm:text-lg font-semibold text-white">
                      {section.heading}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#A6B4CA] leading-[1.78]">
                      {section.body}
                    </p>
                  </article>
                ))}
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
