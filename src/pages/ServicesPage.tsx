import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  ALL_SERVICE_IDS,
  SERVICE_CATEGORY_ORDER,
  SERVICES_BY_CATEGORY,
  type PageId,
  type ServiceCategoryId,
  type ServiceId,
} from '../data/company';

interface ServicesPageProps {
  activeCategory: 'all' | ServiceCategoryId;
  onChangeCategory: (category: 'all' | ServiceCategoryId) => void;
  onEnquireService: (serviceId: ServiceId) => void;
  onNavigate: (page: PageId) => void;
}

export function ServicesPage({
  activeCategory,
  onChangeCategory,
  onEnquireService,
  onNavigate,
}: ServicesPageProps) {
  const { t } = useLanguage();

  const visibleServiceIds: readonly ServiceId[] =
    activeCategory === 'all'
      ? ALL_SERVICE_IDS
      : SERVICES_BY_CATEGORY[activeCategory];

  return (
    <div>
      {/* Page Header */}
      <section className="navy-architectural-grid text-white py-16 sm:py-20 border-b border-[#C59B3B]/30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-[13px] font-semibold text-[#DFBA62] tracking-wide">
            {t.servicesPage.kicker}
          </p>
          <h1
            className="mt-3 font-bold text-white tracking-tight max-w-3xl"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
          >
            {t.servicesPage.title}
          </h1>
          <p className="mt-5 text-base sm:text-[17px] text-slate-200 leading-relaxed max-w-[68ch]">
            {t.servicesPage.subtitle}
          </p>
        </div>
      </section>

      {/* Filter Bar & Approved Services Grid */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-slate-200">
            <div
              role="tablist"
              aria-label={t.servicesPage.kicker}
              className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F6F8FB] border border-slate-200 rounded-lg"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => onChangeCategory('all')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B34] ${
                  activeCategory === 'all'
                    ? 'bg-[#0B1B34] text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {t.servicesPage.filterAll}
              </button>

              {SERVICE_CATEGORY_ORDER.map((categoryId) => {
                const isSelected = activeCategory === categoryId;
                return (
                  <button
                    key={categoryId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => onChangeCategory(categoryId)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B1B34] ${
                      isSelected
                        ? 'bg-[#0B1B34] text-white'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {t.serviceCategories[categoryId].title}
                  </button>
                );
              })}
            </div>

            <p className="text-xs sm:text-sm font-medium text-[#475569] tabular-figures shrink-0">
              {t.servicesPage.showingCountLabel(visibleServiceIds.length)}
            </p>
          </div>

          {/* Active Category Context Note */}
          {activeCategory !== 'all' && (
            <div className="mt-6 bg-[#F6F8FB] border border-slate-200 rounded-lg px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-[#0F172A]">
                  {t.serviceCategories[activeCategory].index}{' '}
                  {t.serviceCategories[activeCategory].title}
                </p>
                <p className="text-sm text-[#475569] mt-0.5">
                  {t.serviceCategories[activeCategory].summary}
                </p>
              </div>
            </div>
          )}

          {/* Services Listing */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleServiceIds.map((serviceId) => {
              const service = t.services[serviceId];
              const category = t.serviceCategories[service.category];

              return (
                <article
                  key={serviceId}
                  className="flex flex-col justify-between bg-white border border-slate-200 rounded-lg p-7 sm:p-8 hover:border-[#C59B3B]/75 transition-colors duration-150"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#475569]">
                      <span className="font-bold text-[#9A7421] tabular-figures">
                        {category.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium">{category.title}</span>
                    </div>

                    <h2 className="mt-3 text-xl font-bold text-[#0F172A] tracking-tight">
                      {service.title}
                    </h2>

                    <p className="mt-3 text-sm sm:text-[15px] text-[#475569] leading-relaxed">
                      {service.description}
                    </p>

                    <div className="mt-6 pt-5 border-t border-slate-100">
                      <p className="text-xs font-semibold text-[#0F172A]">
                        {t.servicesPage.scopeLabel}
                      </p>
                      <ul className="mt-3 space-y-2">
                        {service.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-[#334155] flex items-baseline gap-2.5"
                          >
                            <span
                              aria-hidden="true"
                              className="text-[#C59B3B] font-bold shrink-0"
                            >
                              ·
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onEnquireService(serviceId)}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#0B1B34] hover:bg-[#142B4F] text-white text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B3B]"
                    >
                      <span>{t.servicesPage.enquireForService}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Combined Deployment Band */}
      <section className="bg-[#F6F8FB] border-t border-slate-200 py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-lg p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                {t.servicesPage.ctaHeading}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed">
                {t.servicesPage.ctaSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#C59B3B] hover:bg-[#DFBA62] text-[#071224] text-sm font-bold whitespace-nowrap shrink-0 transition-colors"
            >
              <span>{t.common.requestQuote}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
