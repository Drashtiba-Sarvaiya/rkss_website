import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  COMPANY,
  CONTACT_DIRECTORY,
  SERVICE_CATEGORY_ORDER,
  SERVICES_BY_CATEGORY,
  type ServiceId,
} from '../data/company';

interface ContactPageProps {
  preselectedServiceId: ServiceId | '';
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  organization: string;
  serviceId: ServiceId | '';
  location: string;
  details: string;
}

type ErrorKey =
  | 'fullNameRequired'
  | 'phoneRequired'
  | 'phoneInvalid'
  | 'emailInvalid'
  | 'serviceRequired'
  | 'detailsRequired';

type FormErrors = Partial<Record<keyof FormState, ErrorKey>>;

function normalizePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw);
}

export function ContactPage({ preselectedServiceId }: ContactPageProps) {
  const { t } = useLanguage();

  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    organization: '',
    serviceId: preselectedServiceId,
    location: '',
    details: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSnapshot, setSubmittedSnapshot] = useState<FormState | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedServiceId) {
      setForm((prev) => ({ ...prev, serviceId: preselectedServiceId }));
      setSubmittedSnapshot(null);
    }
  }, [preselectedServiceId]);

  const updateField = <K extends keyof FormState>(
    field: K,
    value: FormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!values.fullName.trim()) {
      nextErrors.fullName = 'fullNameRequired';
    }

    const rawPhone = values.phone.trim();
    if (!rawPhone) {
      nextErrors.phone = 'phoneRequired';
    } else {
      const normalized = normalizePhoneDigits(rawPhone);
      if (!/^\d{10}$/.test(normalized)) {
        nextErrors.phone = 'phoneInvalid';
      }
    }

    const trimmedEmail = values.email.trim();
    if (trimmedEmail && !isValidEmail(trimmedEmail)) {
      nextErrors.email = 'emailInvalid';
    }

    if (!values.serviceId) {
      nextErrors.serviceId = 'serviceRequired';
    }

    if (!values.details.trim()) {
      nextErrors.details = 'detailsRequired';
    }

    return nextErrors;
  };

  const buildPayloadAndUrl = (values: FormState) => {
    const selectedServiceTitle = values.serviceId
      ? t.services[values.serviceId].title
      : '';
    const formattedPhone = normalizePhoneDigits(values.phone);
    const message = t.enquiryForm.buildWhatsAppMessage({
      fullName: values.fullName.trim(),
      phone: `+91 ${formattedPhone.slice(0, 5)} ${formattedPhone.slice(5)}`,
      email: values.email.trim(),
      organization: values.organization.trim(),
      serviceName: selectedServiceTitle,
      location: values.location.trim(),
      details: values.details.trim(),
    });
    const url = `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    return { message, url };
  };

  const confirmationData = useMemo(() => {
    if (!submittedSnapshot) return null;
    return buildPayloadAndUrl(submittedSnapshot);
  }, [submittedSnapshot, t]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(form);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setCopied(false);
    setSubmittedSnapshot({ ...form });

    const { url } = buildPayloadAndUrl(form);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    anchor.click();
  };

  const handleCopyMessage = async () => {
    if (!confirmationData) return;
    try {
      await navigator.clipboard.writeText(confirmationData.message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = confirmationData.message;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="navy-architectural-grid text-white py-16 sm:py-20 border-b border-[#C59B3B]/30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-[13px] font-semibold text-[#DFBA62] tracking-wide">
            {t.contactPage.kicker}
          </p>
          <h1
            className="mt-3 font-bold text-white tracking-tight max-w-3xl"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
          >
            {t.contactPage.title}
          </h1>
          <p className="mt-5 text-base sm:text-[17px] text-slate-200 leading-relaxed max-w-[68ch]">
            {t.contactPage.subtitle}
          </p>
        </div>
      </section>

      {/* Main Contact Split */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Verified Office & Direct Channels */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#F6F8FB] border border-slate-200 rounded-lg p-7 sm:p-8 space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-[#0F172A]">
                    {t.contactPage.detailsHeading}
                  </h2>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    {t.contactPage.detailsIntro}
                  </p>
                </div>

                <dl className="space-y-5 pt-2 border-t border-slate-200 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#9A7421] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[#475569]">
                        {t.common.addressLabel}
                      </dt>
                      <dd className="mt-1 text-[#0F172A] leading-relaxed">
                        {t.common.headOfficeAddress}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 text-[#9A7421] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="flex-1 min-w-0">
                      <dt className="text-xs font-semibold text-[#475569]">
                        {t.common.contactDirectoryHeading}
                      </dt>
                      <dd className="mt-2 divide-y divide-slate-200 border-t border-slate-200">
                        {CONTACT_DIRECTORY.map((entry) => (
                          <div
                            key={entry.id}
                            className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-3"
                          >
                            <span className="text-xs font-medium text-[#475569]">
                              {t.common.contactDirectoryLabels[entry.id]}
                            </span>
                            <a
                              href={`tel:${entry.tel}`}
                              className={`tabular-figures whitespace-nowrap transition-colors ${
                                entry.isPrimaryWhatsApp
                                  ? 'text-[15px] font-bold text-[#0B1B34] hover:text-[#9A7421]'
                                  : 'text-sm font-semibold text-[#0F172A] hover:text-[#9A7421]'
                              }`}
                            >
                              {entry.display}
                            </a>
                          </div>
                        ))}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail
                      className="w-4 h-4 text-[#9A7421] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-semibold text-[#475569]">
                        {t.common.emailLabel}
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${COMPANY.email}`}
                          className="font-semibold text-[#0B1B34] hover:text-[#9A7421] break-all transition-colors"
                        >
                          {COMPANY.email}
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-3">
                  <a
                    href={`tel:${COMPANY.phoneTel}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#0B1B34] hover:bg-[#142B4F] text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
                  >
                    <Phone className="w-4 h-4" aria-hidden="true" />
                    <span>{t.contactPage.directCallAction}</span>
                  </a>
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-300 bg-white hover:border-[#0B1B34] text-[#0F172A] text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#9A7421]" aria-hidden="true" />
                    <span>{t.contactPage.directEmailAction}</span>
                  </a>
                </div>
              </div>

              {/* Verified Statutory Details */}
              <div className="bg-[#0B1B34] text-white rounded-lg p-7 sm:p-8 space-y-4">
                <h3 className="text-base font-bold text-[#DFBA62]">
                  {t.contactPage.credentialsHeading}
                </h3>
                <dl className="space-y-3.5 text-sm">
                  <div>
                    <dt className="text-xs text-slate-300">
                      {t.common.psaraLabel}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-white tabular-figures break-all">
                      {COMPANY.psaraLicence}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-300">
                      {t.common.gstinLabel}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-white tabular-figures">
                      {COMPANY.gstin}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-300">
                      {t.common.coverageLabel}
                    </dt>
                    <dd className="mt-0.5 font-semibold text-white">
                      {t.common.serviceArea}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Column: Validated Bilingual Enquiry Form / Confirmation Panel */}
            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-200 rounded-lg p-7 sm:p-10">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
                  {t.contactPage.formHeading}
                </h2>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  {t.contactPage.formSubtitle}
                </p>

                {confirmationData ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-8 space-y-6"
                  >
                    <div className="bg-[#F6F8FB] border border-[#C59B3B]/60 rounded-lg p-6">
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="text-lg font-bold text-[#0F172A]">
                            {t.enquiryForm.confirmation.heading}
                          </h3>
                          <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                            {t.enquiryForm.confirmation.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-[#475569] mb-2">
                        {t.enquiryForm.confirmation.previewLabel}
                      </p>
                      <pre className="whitespace-pre-wrap font-sans text-sm text-[#0F172A] bg-[#F6F8FB] border border-slate-200 rounded-lg p-5 leading-relaxed">
                        {confirmationData.message}
                      </pre>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={confirmationData.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#C59B3B] hover:bg-[#DFBA62] text-[#071224] text-sm font-bold whitespace-nowrap transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" aria-hidden="true" />
                        <span>
                          {t.enquiryForm.confirmation.openWhatsAppButton}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#0B1B34] hover:bg-[#142B4F] text-white text-sm font-semibold whitespace-nowrap transition-colors"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-[#DFBA62]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-4 h-4" aria-hidden="true" />
                        )}
                        <span>
                          {copied
                            ? t.enquiryForm.confirmation.copiedButton
                            : t.enquiryForm.confirmation.copyMessageButton}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSubmittedSnapshot(null)}
                        className="px-4 py-3 rounded-md border border-slate-300 hover:border-[#0B1B34] text-[#0F172A] text-sm font-semibold whitespace-nowrap transition-colors"
                      >
                        {t.enquiryForm.confirmation.editOrNewButton}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="mt-8 space-y-6"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="enquiry-full-name"
                          className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                        >
                          {t.enquiryForm.fullNameLabel}{' '}
                          <span className="text-red-700" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="enquiry-full-name"
                          type="text"
                          autoComplete="name"
                          value={form.fullName}
                          onChange={(e) =>
                            updateField('fullName', e.target.value)
                          }
                          placeholder={t.enquiryForm.fullNamePlaceholder}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? 'error-full-name' : undefined
                          }
                          className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1B34] ${
                            errors.fullName
                              ? 'border-red-600 bg-red-50/40'
                              : 'border-slate-300 bg-white'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="error-full-name"
                            role="alert"
                            className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{t.enquiryForm.errors[errors.fullName]}</span>
                          </p>
                        )}
                      </div>

                      {/* Mobile Number */}
                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                        >
                          {t.enquiryForm.phoneLabel}{' '}
                          <span className="text-red-700" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          value={form.phone}
                          onChange={(e) => updateField('phone', e.target.value)}
                          placeholder={t.enquiryForm.phonePlaceholder}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={
                            errors.phone ? 'error-phone' : undefined
                          }
                          className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0F172A] tabular-figures placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1B34] ${
                            errors.phone
                              ? 'border-red-600 bg-red-50/40'
                              : 'border-slate-300 bg-white'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="error-phone"
                            role="alert"
                            className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{t.enquiryForm.errors[errors.phone]}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Optional Email */}
                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                        >
                          {t.enquiryForm.emailLabel}{' '}
                          <span className="text-xs font-normal text-[#475569]">
                            ({t.enquiryForm.emailOptionalHint})
                          </span>
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          autoComplete="email"
                          value={form.email}
                          onChange={(e) => updateField('email', e.target.value)}
                          placeholder={t.enquiryForm.emailPlaceholder}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? 'error-email' : undefined
                          }
                          className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1B34] ${
                            errors.email
                              ? 'border-red-600 bg-red-50/40'
                              : 'border-slate-300 bg-white'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="error-email"
                            role="alert"
                            className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{t.enquiryForm.errors[errors.email]}</span>
                          </p>
                        )}
                      </div>

                      {/* Optional Organization */}
                      <div>
                        <label
                          htmlFor="enquiry-org"
                          className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                        >
                          {t.enquiryForm.organizationLabel}{' '}
                          <span className="text-xs font-normal text-[#475569]">
                            ({t.enquiryForm.organizationOptionalHint})
                          </span>
                        </label>
                        <input
                          id="enquiry-org"
                          type="text"
                          autoComplete="organization"
                          value={form.organization}
                          onChange={(e) =>
                            updateField('organization', e.target.value)
                          }
                          placeholder={t.enquiryForm.organizationPlaceholder}
                          className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1B34]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Approved Services Selector (Strict 4 Categories / 10 Services) */}
                      <div>
                        <label
                          htmlFor="enquiry-service"
                          className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                        >
                          {t.enquiryForm.serviceLabel}{' '}
                          <span className="text-red-700" aria-hidden="true">
                            *
                          </span>
                        </label>
                        <select
                          id="enquiry-service"
                          value={form.serviceId}
                          onChange={(e) =>
                            updateField(
                              'serviceId',
                              e.target.value as ServiceId | ''
                            )
                          }
                          aria-invalid={Boolean(errors.serviceId)}
                          aria-describedby={
                            errors.serviceId ? 'error-service' : undefined
                          }
                          className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0B1B34] ${
                            errors.serviceId
                              ? 'border-red-600 bg-red-50/40'
                              : 'border-slate-300 bg-white'
                          }`}
                        >
                          <option value="">
                            {t.enquiryForm.servicePlaceholder}
                          </option>
                          {SERVICE_CATEGORY_ORDER.map((categoryId) => (
                            <optgroup
                              key={categoryId}
                              label={t.serviceCategories[categoryId].title}
                            >
                              {SERVICES_BY_CATEGORY[categoryId].map(
                                (serviceId) => (
                                  <option key={serviceId} value={serviceId}>
                                    {t.services[serviceId].title}
                                  </option>
                                )
                              )}
                            </optgroup>
                          ))}
                        </select>
                        {errors.serviceId && (
                          <p
                            id="error-service"
                            role="alert"
                            className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700"
                          >
                            <AlertCircle
                              className="w-3.5 h-3.5 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>
                              {t.enquiryForm.errors[errors.serviceId]}
                            </span>
                          </p>
                        )}
                      </div>

                      {/* Site Location */}
                      <div>
                        <label
                          htmlFor="enquiry-location"
                          className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                        >
                          {t.enquiryForm.locationLabel}
                        </label>
                        <input
                          id="enquiry-location"
                          type="text"
                          value={form.location}
                          onChange={(e) =>
                            updateField('location', e.target.value)
                          }
                          placeholder={t.enquiryForm.locationPlaceholder}
                          className="w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1B34]"
                        />
                      </div>
                    </div>

                    {/* Requirement Details */}
                    <div>
                      <label
                        htmlFor="enquiry-details"
                        className="block text-sm font-semibold text-[#0F172A] mb-1.5"
                      >
                        {t.enquiryForm.detailsLabel}{' '}
                        <span className="text-red-700" aria-hidden="true">
                          *
                        </span>
                      </label>
                      <textarea
                        id="enquiry-details"
                        rows={4}
                        value={form.details}
                        onChange={(e) => updateField('details', e.target.value)}
                        placeholder={t.enquiryForm.detailsPlaceholder}
                        aria-invalid={Boolean(errors.details)}
                        aria-describedby={
                          errors.details ? 'error-details' : undefined
                        }
                        className={`w-full rounded-md border px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0B1B34] ${
                          errors.details
                            ? 'border-red-600 bg-red-50/40'
                            : 'border-slate-300 bg-white'
                        }`}
                      />
                      {errors.details && (
                        <p
                          id="error-details"
                          role="alert"
                          className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle
                            className="w-3.5 h-3.5 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{t.enquiryForm.errors[errors.details]}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 space-y-3">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 rounded-md bg-[#C59B3B] hover:bg-[#DFBA62] text-[#071224] text-sm font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B34]"
                      >
                        <MessageSquare className="w-4 h-4" aria-hidden="true" />
                        <span>{t.enquiryForm.submitButton}</span>
                      </button>

                      <p className="text-xs text-[#475569] leading-relaxed">
                        {t.contactPage.whatsappHint}
                      </p>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
