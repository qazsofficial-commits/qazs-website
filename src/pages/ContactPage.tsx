import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { ContactSection, type ContactPrefill } from '../components/ContactSection';
import { BUDGET_OPTIONS, getServiceByNameOrId } from '../data/siteData';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  usePageMeta({
    title: 'Contact — QAZS',
    description:
      'Start a project with QAZS. Choose a service, share your project scope, expected timeline, and budget range, and submit an inquiry directly to our team.',
  });

  const searchKey = searchParams.toString();
  const rawServiceParam = searchParams.get('service');
  const rawBudgetParam = searchParams.get('budget');
  const packageParam = searchParams.get('package')?.trim() || undefined;

  const prefill = useMemo<ContactPrefill | null>(() => {
    // Only accept a preselected service when a valid service identifier from the catalogue is supplied in the URL
    const matchedService = getServiceByNameOrId(rawServiceParam);
    if (!matchedService) {
      return null;
    }

    const validatedBudget =
      rawBudgetParam &&
      (BUDGET_OPTIONS as readonly string[]).includes(rawBudgetParam)
        ? rawBudgetParam
        : matchedService.budgetPreset;

    return {
      service: matchedService.title,
      budget: validatedBudget,
      note: packageParam
        ? `Interested in ${packageParam} (${matchedService.title}). Here is a brief overview of our requirements:`
        : undefined,
      searchKey,
    };
  }, [rawServiceParam, rawBudgetParam, packageParam, searchKey]);

  const handleSelectionSync = useCallback(
    (nextService: string, nextBudget?: string) => {
      const matched = getServiceByNameOrId(nextService);
      const nextParams = new URLSearchParams();

      if (matched) {
        nextParams.set('service', matched.title);
        if (
          nextBudget &&
          (BUDGET_OPTIONS as readonly string[]).includes(nextBudget)
        ) {
          nextParams.set('budget', nextBudget);
        }
      }

      setSearchParams(nextParams, { replace: true });
    },
    [setSearchParams]
  );

  const handleClearParams = useCallback(() => {
    if (searchParams.toString()) {
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  return (
    <div>
      <PageHeader
        kicker="START A PROJECT"
        title="Have an Idea? Let's Build It."
        description="Share your requirements, target timeline, and indicative budget. Our team reviews every project brief directly and responds with structured next steps."
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
      />

      <ContactSection
        prefill={prefill}
        searchKey={searchKey}
        embeddedInPage
        onSelectionSync={handleSelectionSync}
        onResetSelection={handleClearParams}
      />
    </div>
  );
}
