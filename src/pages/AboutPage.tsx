import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY, type PageId } from '../data/company';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const { t } = useLanguage();

  return (
    <div>
      {/* Page Header */}
      <section className="navy-architectural-grid text-white py-16 sm:py-20 border-b border-[#C59B3B]/30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-[13px] font-semibold text-[#DFBA62] tracking-wide">
            {t.about.kicker}
          </p>
          <h1
            className="mt-3 font-bold text-white tracking-tight max-w-3xl"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
          >
            {t.about.title}
          </h1>
          <p className="mt-5 text-base sm:text-[17px] text-slate-200 leading-relaxed max-w-[68ch]">
            {t.about.subtitle}
          </p>
        </div>
      </section>

      {/* Agency Overview */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
                {t.about.overviewHeading}
              </h2>
              <div className="mt-6 inline-flex items-center gap-3.5 border border-slate-200 rounded-lg p-4 bg-[#F6F8FB]">
                <span className="bg-white rounded-md p-1.5 border border-slate-200 shrink-0">
                  <ResilientImage
                    src={COMPANY.assets.logo}
                    alt={t.common.logoAlt}
                    fallbackType="logo"
                    className="h-14 w-14 object-contain block"
                  />
                </span>
                <div>
                  <p className="brand-wordmark text-sm font-bold text-[#0F172A]">
                    {COMPANY.officialName}
                  </p>
                  <p className="text-xs text-[#475569] mt-0.5">
                    {t.common.serviceArea}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5 text-base text-[#334155] leading-[1.75]">
              {t.about.overviewParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Portrait & Message */}
      <section className="bg-[#0B1B34] text-white py-16 sm:py-20">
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

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold text-[#DFBA62] tracking-wide">
                {t.about.founderKicker}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {t.about.founderHeading}
              </h2>

              <div className="space-y-4 text-base text-slate-200 leading-[1.75]">
                {t.about.founderMessage.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-5 border-t border-white/15">
                <p className="text-lg font-bold text-white">
                  {t.common.proprietorName}
                </p>
                <p className="text-xs text-[#DFBA62] mt-1">
                  {t.about.founderSignatureNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-[#F6F8FB] border-b border-slate-200 py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#9A7421] tracking-wide">
              {t.about.visionMissionKicker}
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              {t.about.visionMissionHeading}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-lg p-8">
              <p className="text-xs font-bold text-[#9A7421] tabular-figures">01.</p>
              <h3 className="mt-2.5 text-xl font-bold text-[#0F172A]">
                {t.about.visionTitle}
              </h3>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                {t.about.visionBody}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-8">
              <p className="text-xs font-bold text-[#9A7421] tabular-figures">02.</p>
              <h3 className="mt-2.5 text-xl font-bold text-[#0F172A]">
                {t.about.missionTitle}
              </h3>
              <p className="mt-3 text-base text-[#475569] leading-relaxed">
                {t.about.missionBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Statutory Credentials Table */}
      <section className="bg-white py-16 sm:py-20">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#9A7421] tracking-wide">
              {t.about.credentialsKicker}
            </p>
            <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight">
              {t.about.credentialsHeading}
            </h2>
            <p className="mt-3 text-base text-[#475569] leading-relaxed">
              {t.about.credentialsSubtitle}
            </p>
          </div>

          <div className="mt-10 border border-slate-200 rounded-lg overflow-hidden divide-y divide-slate-200">
            {t.about.credentialRows.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 px-6 py-5 bg-white"
              >
                <div className="md:col-span-4 text-sm font-semibold text-[#475569]">
                  {row.label}
                </div>
                <div className="md:col-span-4 text-sm sm:text-base font-bold text-[#0F172A] tabular-figures break-all">
                  {row.value}
                </div>
                <div className="md:col-span-4 text-sm text-[#475569]">
                  {row.note}
                </div>
              </div>
            ))}
          </div>

          {/* Head Office Overview */}
          <div className="mt-12 bg-[#F6F8FB] border border-slate-200 rounded-lg p-8 sm:p-10">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-2xl">
                <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                  {t.about.officeHeading}
                </h3>
                <p className="text-sm sm:text-base text-[#475569]">
                  {t.about.officeSubtitle}
                </p>

                <div className="pt-2 space-y-2.5 text-sm text-[#0F172A]">
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      className="w-4 h-4 text-[#9A7421] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{t.common.headOfficeAddress}</span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Phone
                      className="w-4 h-4 text-[#9A7421] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={`tel:${COMPANY.phoneTel}`}
                      className="font-semibold tabular-figures hover:text-[#9A7421] transition-colors"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <Mail
                      className="w-4 h-4 text-[#9A7421] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${COMPANY.email}`}
                      className="font-semibold hover:text-[#9A7421] transition-colors break-all"
                    >
                      {COMPANY.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#0B1B34] hover:bg-[#142B4F] text-white text-sm font-bold whitespace-nowrap transition-colors"
                >
                  <span>{t.common.contactOffice}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
