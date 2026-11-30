import { ArrowRight, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  COMPANY,
  INDUSTRY_ORDER,
  SERVICE_CATEGORY_ORDER,
  SERVICES_BY_CATEGORY,
  WHY_POINT_ORDER,
  type PageId,
  type ServiceCategoryId,
} from '../data/company';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectServiceCategory: (category: ServiceCategoryId) => void;
}

export function HomePage({
  onNavigate,
  onSelectServiceCategory,
}: HomePageProps) {
  const { t } = useLanguage();

  return (
    <div>
      {/* 1. Deep-Navy Architectural Hero */}
      <section className="navy-architectural-grid relative text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C59B3B]/45 to-transparent"
        />
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-stretch">
            {/* Hero Copy Column */}
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#DFBA62]">
                {t.home.heroKicker}
              </p>

              <h1
                className="mt-4 font-bold text-white tracking-tight leading-[1.14]"
                style={{ fontSize: 'clamp(2.1rem, 3.6vw, 3.45rem)' }}
              >
                {t.home.heroTitle}
              </h1>

              <p className="mt-6 text-base sm:text-[17px] text-slate-200/95 leading-[1.7] max-w-[62ch]">
                {t.home.heroSubtitle}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#C59B3B] hover:bg-[#DFBA62] text-[#071224] text-sm font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>{t.home.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md border border-white/25 hover:border-[#DFBA62] text-white hover:text-[#DFBA62] text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA62]"
                >
                  <span>{t.home.heroSecondaryCta}</span>
                </button>
              </div>
            </div>

            {/* Official Crest Architectural Showcase */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="h-full flex flex-col justify-between bg-[#071224]/90 border border-[#C59B3B]/35 rounded-lg p-8 sm:p-10">
                <div className="flex items-center justify-between text-xs text-slate-300 border-b border-white/10 pb-4">
                  <span className="font-semibold text-[#DFBA62]">
                    {COMPANY.shortName}
                  </span>
                  <span className="tabular-figures text-slate-300">
                    PIN {COMPANY.pinCode}
                  </span>
                </div>

                <div className="my-8 flex items-center justify-center">
                  <div className="bg-white rounded-lg p-4 sm:p-5 ring-1 ring-[#C59B3B]/60 shadow-[0_12px_36px_rgba(0,0,0,0.4)]">
                    <ResilientImage
                      src={COMPANY.assets.logo}
                      alt={t.common.logoAlt}
                      fallbackType="logo"
                      fallbackLabel={COMPANY.shortName}
                      className="w-40 h-40 sm:w-48 sm:h-48 object-contain block"
                    />
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 space-y-1 text-center">
                  <p className="brand-wordmark text-base font-bold text-white">
                    {COMPANY.officialName}
                  </p>
                  <p className="text-xs text-slate-300">
                    {t.home.crestLocationLine}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Verified Statutory Proof Strip (Full-Width Row Below Hero) */}
      <section
        aria-label={t.home.credentialsHeading}
        className="bg-[#071224] text-white border-t border-b border-[#C59B3B]/25"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <dl className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="py-6 md:pr-8">
              <dt className="text-xs font-medium text-[#DFBA62]">
                {t.common.psaraLabel}
              </dt>
              <dd className="mt-1.5 text-sm sm:text-base font-semibold text-white tabular-figures break-all">
                {COMPANY.psaraLicence}
              </dd>
            </div>
            <div className="py-6 md:px-8">
              <dt className="text-xs font-medium text-[#DFBA62]">
                {t.common.gstinLabel}
              </dt>
              <dd className="mt-1.5 text-sm sm:text-base font-semibold text-white tabular-figures">
                {COMPANY.gstin}
              </dd>
            </div>
            <div className="py-6 md:pl-8">
              <dt className="text-xs font-medium text-[#DFBA62]">
                {t.common.coverageLabel}
              </dt>
              <dd className="mt-1.5 text-sm sm:text-base font-semibold text-white">
                {t.common.serviceArea}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3. Four Approved Service Divisions (Asymmetric Architectural Layout) */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#9A7421] tracking-wide">
                {t.home.servicesKicker}
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] tracking-tight">
                {t.home.servicesHeading}
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                {t.home.servicesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#9A7421] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>{t.common.viewAllServices}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {SERVICE_CATEGORY_ORDER.map((categoryId, idx) => {
              const category = t.serviceCategories[categoryId];
              const serviceIds = SERVICES_BY_CATEGORY[categoryId];
              const colSpanClass =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';

              return (
                <article
                  key={categoryId}
                  className={`${colSpanClass} flex flex-col justify-between bg-[#FFFFFF] border border-slate-200 rounded-lg p-7 sm:p-8 hover:border-[#C59B3B]/70 transition-colors duration-150`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-[#475569]">
                      <span className="font-bold text-[#9A7421] tabular-figures">
                        {category.index}
                      </span>
                      <span className="tabular-figures">
                        {serviceIds.length} {t.home.serviceCountSuffix}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-bold text-[#0F172A] tracking-tight">
                      {category.title}
                    </h3>
                    <p className="mt-2.5 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                      {category.summary}
                    </p>

                    <ul className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                      {serviceIds.map((serviceId) => (
                        <li
                          key={serviceId}
                          className="text-sm font-medium text-[#0F172A] flex items-baseline gap-2"
                        >
                          <span
                            aria-hidden="true"
                            className="text-[#C59B3B] font-bold"
                          >
                            ·
                          </span>
                          <span>{t.services[serviceId].title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onSelectServiceCategory(categoryId)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#9A7421] transition-colors"
                    >
                      <span>{t.common.exploreServices}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Exact 4 "Why Choose Us" Pillars */}
      <section className="bg-[#F6F8FB] border-y border-slate-200 py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#9A7421] tracking-wide">
              {t.home.whyKicker}
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] tracking-tight">
              {t.home.whyHeading}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              {t.home.whySubtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {WHY_POINT_ORDER.map((pointId) => {
              const point = t.whyChooseUs[pointId];
              return (
                <div
                  key={pointId}
                  className="bg-white border border-slate-200 rounded-lg p-7 sm:p-8"
                >
                  <p className="text-sm font-bold text-[#9A7421] tabular-figures">
                    {point.index}
                  </p>
                  <h3 className="mt-2.5 text-lg sm:text-xl font-bold text-[#0F172A]">
                    {point.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Exact 6 "Industries We Serve" Sectors */}
      <section className="bg-white py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#9A7421] tracking-wide">
                {t.home.industriesKicker}
              </p>
              <h2 className="mt-2.5 text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F172A] tracking-tight">
                {t.home.industriesHeading}
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                {t.home.industriesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('industries')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#9A7421] whitespace-nowrap shrink-0 transition-colors"
            >
              <span>{t.common.viewAllIndustries}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {INDUSTRY_ORDER.map((industryId) => {
              const sector = t.industries[industryId];
              return (
                <div
                  key={industryId}
                  className="pt-6 border-t border-slate-200 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-bold text-[#9A7421] tabular-figures">
                      {sector.index}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#0F172A]">
                      {sector.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#475569] leading-relaxed">
                      {sector.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Founder's Leadership Spotlight (Deep Navy Frame + Authentic Uploaded Portrait) */}
      <section className="bg-[#0B1B34] text-white py-20 lg:py-24">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="border border-[#C59B3B]/45 rounded-lg overflow-hidden bg-[#071224] max-w-md mx-auto lg:mx-0">
                <ResilientImage
                  src={COMPANY.assets.proprietorPortrait}
                  alt={t.common.portraitAlt}
                  fallbackType="portrait"
                  fallbackLabel={t.common.proprietorName}
                  className="w-full aspect-[4/5] object-cover object-top block"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-semibold text-[#DFBA62] tracking-wide">
                {t.home.leadershipKicker}
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white tracking-tight">
                {t.home.leadershipHeading}
              </h2>

              <blockquote className="text-lg sm:text-xl text-slate-100 leading-relaxed font-medium">
                “{t.home.leadershipQuote}”
              </blockquote>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {t.home.leadershipNote}
              </p>

              <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div>
                  <p className="text-base font-bold text-white">
                    {t.common.proprietorName}
                  </p>
                  <p className="text-xs text-[#DFBA62] mt-0.5">
                    {t.common.proprietorRole}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#DFBA62] hover:text-white whitespace-nowrap transition-colors"
                >
                  <span>{t.home.leadershipCta}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Closing Conversion Band */}
      <section className="bg-[#F6F8FB] py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-lg p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                {t.home.closingHeading}
              </h2>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                {t.home.closingSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#0B1B34] hover:bg-[#142B4F] text-white text-sm font-bold whitespace-nowrap transition-colors"
              >
                <span>{t.home.closingCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={`tel:${COMPANY.phoneTel}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-slate-300 hover:border-[#0B1B34] text-[#0F172A] text-sm font-semibold tabular-figures whitespace-nowrap transition-colors"
              >
                <Phone className="w-4 h-4 text-[#9A7421]" aria-hidden="true" />
                <span>{COMPANY.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
