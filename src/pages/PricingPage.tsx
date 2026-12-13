import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { PricingSection } from '../components/PricingSection';
import { usePageMeta } from '../hooks/usePageMeta';

export function PricingPage() {
  const navigate = useNavigate();

  usePageMeta({
    title: 'Pricing — QAZS',
    description:
      'Transparent introductory starting estimates across all 12 QAZS digital engineering, software, AI automation, and design services.',
  });

  const handleRequestQuote = useCallback(
    (service?: string, budget?: string, packageName?: string) => {
      if (!service) {
        navigate('/contact');
        return;
      }
      const params = new URLSearchParams({ service });
      if (budget) {
        params.set('budget', budget);
      }
      if (packageName) {
        params.set('package', packageName);
      }
      navigate(`/contact?${params.toString()}`);
    },
    [navigate]
  );

  return (
    <div>
      <PageHeader
        kicker="TRANSPARENT PRICING"
        title="Clear Starting Estimates. Tailored to Confirmed Scope."
        description="Explore introductory INR pricing across websites, e-commerce, web and mobile applications, AI automation, APIs, UI/UX, branding, SEO, and maintenance. Every quote is finalized in writing after discovery."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Pricing' },
        ]}
      />

      <PricingSection onRequestQuote={handleRequestQuote} hideHeader />
    </div>
  );
}
