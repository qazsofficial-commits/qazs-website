import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  const navigate = useNavigate();

  usePageMeta({
    title: 'Page Not Found — QAZS',
    description: 'The requested page could not be found on QAZS.',
  });

  return (
    <section className="relative pt-36 pb-28 sm:pt-44 sm:pb-36 bg-[#080E1B] overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 qazs-grid-bg opacity-45 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000_20%,transparent_80%)]"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8 text-center space-y-6">
        <p className="font-mono text-xs font-semibold tracking-[0.24em] text-[#59A5FF]">
          ERROR 404
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-white tracking-[-0.03em]">
          Page Not Found.
        </h1>
        <p className="text-base text-[#A6B4CA] leading-[1.7]">
          The page you requested does not exist or may have moved. Explore our services or return
          to the QAZS homepage.
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton variant="primary" size="lg" onClick={() => navigate('/')}>
            <span>Return Home</span>
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
          <MagneticButton variant="secondary" size="lg" onClick={() => navigate('/services')}>
            <span>Explore Services</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
