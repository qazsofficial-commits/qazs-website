import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  Clock,
  Globe,
  Info,
} from 'lucide-react';
import {
  SERVICE_OPTIONS,
  BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
  PRICING_ESTIMATE_DISCLAIMER,
  getServiceByNameOrId,
} from '../data/siteData';
import { MagneticButton } from './MagneticButton';
import {
  StaggerGroup,
  StaggerItem,
  SectionReveal,
} from './ScrollMotion';

export interface ContactPrefill {
  service: string;
  budget: string;
  note?: string;
  searchKey: string;
}

interface ContactSectionProps {
  prefill: ContactPrefill | null;
  searchKey?: string;
  embeddedInPage?: boolean;
  onSelectionSync?: (service: string, budget?: string) => void;
  onResetSelection?: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  expectedTimeline: string;
  message: string;
  privacyConsent: boolean;
  websiteUrl: string; // invisible spam honeypot
}

interface FieldErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  service?: string;
  budget?: string;
  expectedTimeline?: string;
  message?: string;
  privacyConsent?: string;
}

interface SubmissionReceipt {
  referenceId: string;
  receivedAt: string;
  service: string;
  budget: string;
  expectedTimeline: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getValidatedService(value?: string | null): string {
  const matched = getServiceByNameOrId(value);
  return matched ? matched.title : '';
}

function getValidatedBudget(value?: string | null): string {
  if (value && (BUDGET_OPTIONS as readonly string[]).includes(value)) {
    return value;
  }
  return '';
}

export function ContactSection({
  prefill,
  searchKey = '',
  embeddedInPage = false,
  onSelectionSync,
  onResetSelection,
}: ContactSectionProps) {
  const initialService = getValidatedService(prefill?.service);
  const initialBudget = initialService ? getValidatedBudget(prefill?.budget) : '';

  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: initialService,
    budget: initialBudget,
    expectedTimeline: '',
    message: prefill?.note || '',
    privacyConsent: false,
    websiteUrl: '',
  });
  const [budgetManuallyChosen, setBudgetManuallyChosen] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);
  const submitLockRef = useRef(false);
  const lastAppliedSearchRef = useRef(searchKey);

  // Only show a direct mailto link when an actual verified contact email is explicitly configured
  const configuredEmail = (
    import.meta.env?.VITE_CONTACT_EMAIL as string | undefined
  )?.trim();

  // Keep form synchronized with navigation changes (e.g., clicking a generic "Start a Project" link
  // while on /contact?service=... resets service and budget back to empty placeholders).
  useEffect(() => {
    if (lastAppliedSearchRef.current === searchKey) return;
    lastAppliedSearchRef.current = searchKey;

    if (!prefill) {
      setBudgetManuallyChosen(false);
      setForm((prev) => ({
        ...prev,
        service: '',
        budget: '',
      }));
      return;
    }

    const nextService = getValidatedService(prefill.service);
    const nextBudget = nextService ? getValidatedBudget(prefill.budget) : '';

    setBudgetManuallyChosen(false);
    setForm((prev) => ({
      ...prev,
      service: nextService,
      budget: nextBudget,
      message: prefill.note && !prev.message ? prefill.note : prev.message,
    }));
  }, [prefill, searchKey]);

  // Only resolve a selected service card when form.service matches a valid catalogue entry
  const selectedService = form.service
    ? getServiceByNameOrId(form.service)
    : undefined;

  const validate = (values: FormState): FieldErrors => {
    const next: FieldErrors = {};
    if (values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_PATTERN.test(values.email.trim())) {
      next.email = 'Please enter a valid work or personal email address.';
    }
    const phoneDigits = values.phone.replace(/\\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      next.phone = 'Please enter a valid mobile number (10–15 digits).';
    }
    if (
      !values.service ||
      !(SERVICE_OPTIONS as readonly string[]).includes(values.service)
    ) {
      next.service = 'Please select a service.';
    }
    if (
      !values.budget ||
      !(BUDGET_OPTIONS as readonly string[]).includes(values.budget)
    ) {
      next.budget = 'Please select your estimated budget.';
    }
    if (
      !values.expectedTimeline ||
      !(TIMELINE_OPTIONS as readonly string[]).includes(values.expectedTimeline)
    ) {
      next.expectedTimeline = 'Please select an expected timeline.';
    }
    if (values.message.trim().length < 15) {
      next.message =
        'Please share a brief overview of your project (at least 15 characters).';
    }
    if (!values.privacyConsent) {
      next.privacyConsent =
        'Please confirm that you agree to our Privacy Policy so we can review your inquiry.';
    }
    return next;
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const target = e.target;
    const { name } = target;

    if (target instanceof HTMLInputElement && target.type === 'checkbox') {
      const checked = target.checked;
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else if (name === 'service') {
      const value = target.value;
      const matched = getServiceByNameOrId(value);

      let nextBudget = form.budget;
      if (matched) {
        if (!budgetManuallyChosen || !form.budget) {
          nextBudget = matched.budgetPreset;
        }
      } else if (!budgetManuallyChosen) {
        nextBudget = '';
      }

      setForm((prev) => ({
        ...prev,
        service: matched ? matched.title : '',
        budget: nextBudget,
      }));

      // Keep URL parameters in sync so refreshing preserves the user's chosen service
      const nextParams = new URLSearchParams();
      if (matched) {
        nextParams.set('service', matched.title);
        if (nextBudget) nextParams.set('budget', nextBudget);
      }
      lastAppliedSearchRef.current = nextParams.toString();
      onSelectionSync?.(matched ? matched.title : '', nextBudget || undefined);
    } else if (name === 'budget') {
      const value = target.value;
      setBudgetManuallyChosen(Boolean(value));
      setForm((prev) => ({ ...prev, budget: value }));

      if (form.service) {
        const nextParams = new URLSearchParams();
        nextParams.set('service', form.service);
        if (value) nextParams.set('budget', value);
        lastAppliedSearchRef.current = nextParams.toString();
        onSelectionSync?.(form.service, value || undefined);
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: target.value }));
    }

    if (errors[name as keyof FieldErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (serverError) setServerError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitLockRef.current || submitting) return;
    setServerError(null);

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    submitLockRef.current = true;
    setSubmitting(true);
    try {
      const rawApiBase = (
        import.meta.env?.VITE_API_BASE_URL as string | undefined
      )?.trim();
      let apiEndpoint = '/api/contact';
      if (rawApiBase) {
        try {
          const parsedBase = new URL(rawApiBase);
          if (
            parsedBase.protocol === 'https:' ||
            parsedBase.hostname === 'localhost' ||
            parsedBase.hostname === '127.0.0.1'
          ) {
            apiEndpoint = `${parsedBase.origin}${parsedBase.pathname.replace(/\/+$/, '')}/api/contact`;
          }
        } catch {
          apiEndpoint = '/api/contact';
        }
      }

      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          service: form.service,
          budget: form.budget,
          expectedTimeline: form.expectedTimeline,
          message: form.message.trim(),
          privacyConsent: form.privacyConsent,
          websiteUrl: form.websiteUrl,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            referenceId?: string;
            receivedAt?: string;
            error?: string;
            fieldErrors?: FieldErrors;
          }
        | null;

      if (!response.ok || !payload?.ok || !payload.referenceId) {
        if (payload?.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setServerError(
          payload?.error ||
            'Unable to submit your inquiry right now. Please verify your details and try again.'
        );
        return;
      }

      setReceipt({
        referenceId: payload.referenceId,
        receivedAt: payload.receivedAt || new Date().toISOString(),
        service: form.service,
        budget: form.budget,
        expectedTimeline: form.expectedTimeline,
      });
      setBudgetManuallyChosen(false);
      setForm({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        budget: '',
        expectedTimeline: '',
        message: '',
        privacyConsent: false,
        websiteUrl: '',
      });
      setErrors({});
      lastAppliedSearchRef.current = '';
      onResetSelection?.();
    } catch {
      setServerError(
        'Network error while reaching the inquiry service. Please check your connection and try again.'
      );
    } finally {
      submitLockRef.current = false;
      setSubmitting(false);
    }
  };

  const inputBase =
    'w-full rounded-lg bg-[#080E1B] border text-sm text-white placeholder-[#A6B4CA]/55 px-4 py-3 min-h-[46px] transition-colors focus:outline-none focus:border-[#59A5FF]';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className={
        embeddedInPage
          ? 'relative py-16 sm:py-24 bg-[#101A2D]'
          : 'relative py-24 sm:py-32 bg-[#101A2D] border-t border-white/10'
      }
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Staggered Editorial Lead & Process Expectations */}
          <StaggerGroup className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <StaggerItem yOffset={12}>
                <p className="text-xs font-semibold tracking-[0.2em] text-[#59A5FF]">
                  {embeddedInPage ? 'PROJECT DESK' : 'START A PROJECT'}
                </p>
              </StaggerItem>
              <StaggerItem yOffset={18}>
                <h2
                  id="contact-heading"
                  className={
                    embeddedInPage
                      ? 'font-display text-2xl sm:text-3xl font-bold text-white tracking-[-0.025em] leading-[1.15]'
                      : 'font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-[-0.03em] leading-[1.12]'
                  }
                >
                  {embeddedInPage
                    ? 'Tell Us About Your Project.'
                    : "Have an Idea? Let's Build It."}
                </h2>
              </StaggerItem>
              <StaggerItem yOffset={16}>
                <p className="text-base text-[#A6B4CA] leading-[1.7] max-w-[46ch]">
                  Share your goals, expected timeline, and project scope. We review every
                  inquiry directly and respond with clear next steps and a written estimate.
                </p>
              </StaggerItem>
            </div>

            <div className="space-y-5 pt-6 border-t border-white/10">
              <StaggerItem yOffset={14} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#142039] border border-white/10 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#59A5FF]" />
                </div>
                <div>
                  <p className="text-xs text-[#A6B4CA]">Project Inquiry Desk</p>
                  {configuredEmail ? (
                    <a
                      href={`mailto:${configuredEmail}`}
                      data-cursor="external"
                      className="text-sm font-medium text-white hover:text-[#59A5FF] transition-colors"
                    >
                      {configuredEmail}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-white">
                      Direct online project brief submission via this form
                    </p>
                  )}
                </div>
              </StaggerItem>

              <StaggerItem yOffset={14} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#142039] border border-white/10 flex items-center justify-center shrink-0">
                  <Globe className="w-4 h-4 text-[#59A5FF]" />
                </div>
                <div>
                  <p className="text-xs text-[#A6B4CA]">Collaboration Model</p>
                  <p className="text-sm font-medium text-white">
                    Remote-first digital delivery for emerging &amp; growing teams
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem yOffset={14} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#142039] border border-white/10 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#59A5FF]" />
                </div>
                <div>
                  <p className="text-xs text-[#A6B4CA]">Discovery Process</p>
                  <p className="text-sm font-medium text-white">
                    Written scope review and transparent estimate before kickoff
                  </p>
                </div>
              </StaggerItem>
            </div>

            <StaggerItem yOffset={14}>
              <div className="rounded-xl bg-[#080E1B] border border-white/10 p-5 flex items-start gap-3">
                <Info className="w-4 h-4 text-[#59A5FF] shrink-0 mt-0.5" />
                <p className="text-xs text-[#A6B4CA] leading-[1.68]">
                  {PRICING_ESTIMATE_DISCLAIMER}
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>

          {/* Right Column: Validated Backend-Connected Form */}
          <SectionReveal
            delay={0.08}
            className="lg:col-span-7 rounded-xl bg-[#142039] border border-white/10 p-6 sm:p-9"
          >
            {receipt ? (
              <div role="status" aria-live="polite" className="py-6 space-y-6">
                <div className="w-12 h-12 rounded-xl bg-[#3478F6]/20 border border-[#59A5FF]/40 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-[#59A5FF]" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-2xl font-bold text-white">
                    Inquiry Received
                  </h3>
                  <p className="text-sm sm:text-base text-[#A6B4CA] leading-relaxed max-w-lg">
                    Your project brief has been recorded by QAZS. Keep your reference ID
                    below for follow-up correspondence.
                  </p>
                </div>

                <div className="rounded-lg bg-[#080E1B] border border-white/10 p-5 space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#A6B4CA]">Reference ID</span>
                    <span className="font-mono font-medium text-[#59A5FF] tabular-nums">
                      {receipt.referenceId}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#A6B4CA]">Selected Service</span>
                    <span className="text-white text-right">{receipt.service}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#A6B4CA]">Estimated Budget</span>
                    <span className="text-white text-right">{receipt.budget}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-[#A6B4CA]">Expected Timeline</span>
                    <span className="text-white text-right">
                      {receipt.expectedTimeline}
                    </span>
                  </div>
                </div>

                <div>
                  <MagneticButton
                    variant="secondary"
                    size="md"
                    onClick={() => setReceipt(null)}
                  >
                    Submit Another Inquiry
                  </MagneticButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Selected Service & Introductory Price Banner — ONLY rendered when a valid service is selected */}
                {selectedService && (
                  <div
                    data-testid="selected-service-card"
                    className="rounded-xl bg-[#080E1B] border border-[#59A5FF]/35 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-[#59A5FF] inline-flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>SELECTED SERVICE</span>
                      </p>
                      <p className="font-display text-base sm:text-lg font-semibold text-white">
                        {selectedService.title}
                      </p>
                      <p className="text-xs text-[#A6B4CA]">
                        You can change the service or budget range below at any time.
                      </p>
                    </div>
                    <div className="sm:text-right shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
                      <p className="text-[11px] text-[#A6B4CA]">Introductory Estimate</p>
                      <p className="font-mono text-base sm:text-lg font-semibold text-[#59A5FF] tabular-nums">
                        {selectedService.startingPrice}
                      </p>
                    </div>
                  </div>
                )}

                {serverError && (
                  <div
                    role="alert"
                    className="rounded-lg bg-red-950/50 border border-red-400/40 px-4 py-3.5 flex items-start gap-3 text-sm text-red-200"
                  >
                    <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <span>{serverError}</span>
                  </div>
                )}

                {/* Invisible spam honeypot (ignored by assistive tech & human users) */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="contact-websiteUrl">Leave this field blank</label>
                  <input
                    id="contact-websiteUrl"
                    name="websiteUrl"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.websiteUrl}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-medium text-[#A6B4CA] mb-2"
                    >
                      Full Name <span className="text-[#59A5FF]">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={120}
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                      className={`${inputBase} ${
                        errors.fullName ? 'border-red-400/70' : 'border-white/10'
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="err-fullName"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#A6B4CA] mb-2"
                    >
                      Email <span className="text-[#59A5FF]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={160}
                      value={form.email}
                      onChange={handleChange}
                      placeholder="name@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                      className={`${inputBase} ${
                        errors.email ? 'border-red-400/70' : 'border-white/10'
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="err-email"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-medium text-[#A6B4CA] mb-2"
                  >
                    Mobile Number <span className="text-[#59A5FF]">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    maxLength={20}
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'err-phone' : undefined}
                    className={`${inputBase} ${errors.phone ? 'border-red-400/70' : 'border-white/10'}`}
                  />
                  {errors.phone && (
                    <p id="err-phone" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-medium text-[#A6B4CA] mb-2"
                    >
                      Company Name <span className="text-[#A6B4CA]/60">(Optional)</span>
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      maxLength={120}
                      value={form.company}
                      onChange={handleChange}
                      placeholder="Organization or startup name"
                      className={`${inputBase} border-white/10`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-expectedTimeline"
                      className="block text-xs font-medium text-[#A6B4CA] mb-2"
                    >
                      Expected Timeline <span className="text-[#59A5FF]">*</span>
                    </label>
                    <select
                      id="contact-expectedTimeline"
                      name="expectedTimeline"
                      required
                      value={form.expectedTimeline}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.expectedTimeline)}
                      aria-describedby={
                        errors.expectedTimeline ? 'err-expectedTimeline' : undefined
                      }
                      className={`${inputBase} ${
                        errors.expectedTimeline ? 'border-red-400/70' : 'border-white/10'
                      } ${!form.expectedTimeline ? 'text-[#A6B4CA]/75' : 'text-white'} cursor-pointer`}
                    >
                      <option value="" className="bg-[#080E1B] text-[#A6B4CA]">
                        Select expected timeline
                      </option>
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#080E1B] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.expectedTimeline && (
                      <p
                        id="err-expectedTimeline"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.expectedTimeline}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-[#A6B4CA] mb-2"
                    >
                      Service <span className="text-[#59A5FF]">*</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={form.service}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'err-service' : undefined}
                      className={`${inputBase} ${
                        errors.service ? 'border-red-400/70' : 'border-white/10'
                      } ${!form.service ? 'text-[#A6B4CA]/75' : 'text-white'} cursor-pointer`}
                    >
                      <option value="" className="bg-[#080E1B] text-[#A6B4CA]">
                        Select a service
                      </option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#080E1B] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p
                        id="err-service"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-budget"
                      className="block text-xs font-medium text-[#A6B4CA] mb-2"
                    >
                      Estimated Budget <span className="text-[#59A5FF]">*</span>
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      required
                      value={form.budget}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.budget)}
                      aria-describedby={errors.budget ? 'err-budget' : undefined}
                      className={`${inputBase} ${
                        errors.budget ? 'border-red-400/70' : 'border-white/10'
                      } ${!form.budget ? 'text-[#A6B4CA]/75' : 'text-white'} cursor-pointer`}
                    >
                      <option value="" className="bg-[#080E1B] text-[#A6B4CA]">
                        Select your budget
                      </option>
                      {BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-[#080E1B] text-white">
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.budget && (
                      <p
                        id="err-budget"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.budget}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#A6B4CA] mb-2"
                  >
                    Project Description <span className="text-[#59A5FF]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    maxLength={2500}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about what you are building, key goals, features, and any reference links..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'err-message' : undefined}
                    className={`w-full rounded-lg bg-[#080E1B] border text-sm text-white placeholder-[#A6B4CA]/55 px-4 py-3 transition-colors focus:outline-none focus:border-[#59A5FF] resize-y ${
                      errors.message ? 'border-red-400/70' : 'border-white/10'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="err-message"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {/* Privacy Consent Checkbox */}
                <div>
                  <label
                    htmlFor="contact-privacyConsent"
                    className="flex items-start gap-3 cursor-pointer select-none"
                  >
                    <input
                      id="contact-privacyConsent"
                      name="privacyConsent"
                      type="checkbox"
                      checked={form.privacyConsent}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.privacyConsent)}
                      aria-describedby={
                        errors.privacyConsent ? 'err-privacyConsent' : undefined
                      }
                      className="mt-0.5 h-4 w-4 rounded border-white/25 bg-[#080E1B] text-[#3478F6] focus:ring-[#59A5FF] focus:ring-offset-0 shrink-0 cursor-pointer accent-[#3478F6]"
                    />
                    <span className="text-xs text-[#A6B4CA] leading-relaxed">
                      I agree to the{' '}
                      <Link
                        to="/privacy"
                        data-cursor="nav"
                        className="text-[#59A5FF] hover:text-white underline underline-offset-2 transition-colors"
                      >
                        Privacy Policy
                      </Link>{' '}
                      and consent to QAZS reviewing my submitted details to respond to this
                      project inquiry. <span className="text-[#59A5FF]">*</span>
                    </span>
                  </label>
                  {errors.privacyConsent && (
                    <p
                      id="err-privacyConsent"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.privacyConsent}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#A6B4CA]">
                    Protected by server-side validation and spam protection.
                  </p>
                  <MagneticButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={submitting}
                    className="w-full sm:w-auto"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </MagneticButton>
                </div>
              </form>
            )}
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
