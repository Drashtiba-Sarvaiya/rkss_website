import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  INDUSTRY_ORDER,
  INDUSTRY_SERVICE_MAP,
  type PageId,
  type ServiceId,
} from '../data/company';

interface IndustriesPageProps {
  onEnquireService: (serviceId: ServiceId) => void;
  onNavigate: (page: PageId) => void;
}

export function IndustriesPage({
  onEnquireService,
  onNavigate,
}: IndustriesPageProps) {
  const { t } = useLanguage();

  return (
    <div>
      {/* Page Header */}
      <section className="navy-architectural-grid text-white py-16 sm:py-20 border-b border-[#C59B3B]/30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-[13px] font-semibold text-[#DFBA62] tracking-wide">
            {t.industriesPage.kicker}
          </p>
          <h1
            className="mt-3 font-bold text-white tracking-tight max-w-3xl"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
          >
            {t.industriesPage.title}
          </h1>
          <p className="mt-5 text-base sm:text-[17px] text-slate-200 leading-relaxed max-w-[68ch]">
            {t.industriesPage.subtitle}
          </p>
        </div>
      </section>

      {/* Six Approved Industries Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {INDUSTRY_ORDER.map((industryId) => {
              const sector = t.industries[industryId];
              const mappedServices = INDUSTRY_SERVICE_MAP[industryId];
              const primaryServiceId = mappedServices[0];

              return (
                <article
                  key={industryId}
                  className="flex flex-col justify-between bg-white border border-slate-200 rounded-lg p-7 sm:p-8 hover:border-[#C59B3B]/75 transition-colors duration-150"
                >
                  <div>
                    <span className="text-xs font-bold text-[#9A7421] tabular-figures">
                      {sector.index}
                    </span>

                    <h2 className="mt-2.5 text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
                      {sector.title}
                    </h2>

                    <p className="mt-3 text-sm sm:text-[15px] font-medium text-[#334155] leading-relaxed">
                      {sector.summary}
                    </p>

                    <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                      {sector.detail}
                    </p>

                    <div className="mt-6 pt-5 border-t border-slate-100">
                      <p className="text-xs font-semibold text-[#0F172A]">
                        {t.industriesPage.alignedServicesLabel}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm text-[#475569]">
                        {mappedServices.map((serviceId, idx) => (
                          <span
                            key={serviceId}
                            className="inline-flex items-center gap-2"
                          >
                            {idx > 0 && (
                              <span
                                aria-hidden="true"
                                className="text-[#C59B3B]"
                              >
                                ·
                              </span>
                            )}
                            <button
                              type="button"
                              onClick={() => onEnquireService(serviceId)}
                              className="text-left font-medium text-[#0B1B34] hover:text-[#9A7421] underline decoration-slate-300 underline-offset-4 hover:decoration-[#C59B3B] transition-colors"
                            >
                              {t.services[serviceId].title}
                            </button>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => onEnquireService(primaryServiceId)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1B34] hover:text-[#9A7421] transition-colors"
                    >
                      <span>{t.industriesPage.enquireSectorCta}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Regional Coverage Band */}
      <section className="bg-[#F6F8FB] border-t border-slate-200 py-14 sm:py-16">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#0B1B34] text-white rounded-lg p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-[#DFBA62] tracking-wide">
                {t.common.coverageLabel}
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {t.industriesPage.coverageBandHeading}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
                {t.industriesPage.coverageBandBody}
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
