import { useLanguage } from '../context/LanguageContext';

export function PrivacyPolicyPage() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Page Header */}
      <section className="navy-architectural-grid text-white py-16 sm:py-20 border-b border-[#C59B3B]/30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs sm:text-[13px] font-semibold text-[#DFBA62] tracking-wide">
            {t.privacyPage.kicker}
          </p>
          <h1
            className="mt-3 font-bold text-white tracking-tight max-w-3xl"
            style={{ fontSize: 'clamp(2rem, 3.4vw, 3.1rem)' }}
          >
            {t.privacyPage.title}
          </h1>
          <p className="mt-5 text-base sm:text-[17px] text-slate-200 leading-relaxed max-w-[68ch]">
            {t.privacyPage.subtitle}
          </p>
          <p className="mt-4 text-xs text-slate-300">
            {t.privacyPage.effectiveNote}
          </p>
        </div>
      </section>

      {/* Policy Clauses */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-200">
            {t.privacyPage.sections.map((section) => (
              <article key={section.index} className="py-8 first:pt-0 last:pb-0">
                <p className="text-xs font-bold text-[#9A7421] tabular-figures">
                  {section.index}
                </p>
                <h2 className="mt-2 text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base text-[#334155] leading-[1.75]">
                  {section.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
