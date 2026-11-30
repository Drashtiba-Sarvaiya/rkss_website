import { useLanguage } from '../context/LanguageContext';
import { COMPANY, CONTACT_DIRECTORY, type PageId } from '../data/company';
import { ResilientImage } from './ResilientImage';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const pageLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'industries', label: t.nav.industries },
    { id: 'contact', label: t.nav.contact },
    { id: 'privacy', label: t.nav.privacy },
  ];

  return (
    <footer className="bg-[#071224] text-slate-200 border-t border-[#C59B3B]/30">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3.5 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA62] rounded-md"
            >
              <span className="shrink-0 bg-white rounded-md p-1 ring-1 ring-[#C59B3B]/60">
                <ResilientImage
                  src={COMPANY.assets.logo}
                  alt={t.common.logoAlt}
                  fallbackType="logo"
                  className="h-12 w-12 object-contain block"
                />
              </span>
              <span className="brand-wordmark text-lg font-extrabold text-white tracking-tight group-hover:text-[#DFBA62] transition-colors">
                {COMPANY.officialName}
              </span>
            </button>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              {t.footer.summary}
            </p>
            <p className="text-xs text-[#DFBA62] font-medium">
              {t.common.coverageLabel}: {t.common.serviceArea}
            </p>
          </div>

          {/* Pages */}
          <div className="lg:col-span-2">
            <h2 className="text-sm font-semibold text-white mb-4">
              {t.footer.navigationHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {pageLinks.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-slate-300 hover:text-[#DFBA62] transition-colors text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Statutory Credentials */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-white">
              {t.footer.credentialsHeading}
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs text-slate-400">{t.common.psaraLabel}</dt>
                <dd className="tabular-figures font-semibold text-white mt-0.5 break-all">
                  {COMPANY.psaraLicence}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">{t.common.gstinLabel}</dt>
                <dd className="tabular-figures font-semibold text-white mt-0.5">
                  {COMPANY.gstin}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">{t.common.proprietorName}</dt>
                <dd className="text-slate-300 text-xs mt-0.5">
                  {t.common.proprietorRole}
                </dd>
              </div>
            </dl>
          </div>

          {/* Head Office & Direct Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-sm font-semibold text-white">
              {t.footer.contactHeading}
            </h2>
            <dl className="space-y-3.5 text-sm">
              <div>
                <dt className="text-xs text-slate-400">{t.common.addressLabel}</dt>
                <dd className="text-slate-300 leading-relaxed mt-0.5">
                  {t.common.headOfficeAddress}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">
                  {t.common.contactDirectoryHeading}
                </dt>
                <dd className="mt-1.5 space-y-2">
                  {CONTACT_DIRECTORY.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex flex-col gap-0.5"
                    >
                      <span className="text-[11px] text-slate-400 leading-snug">
                        {t.common.contactDirectoryLabels[entry.id]}
                      </span>
                      <a
                        href={`tel:${entry.tel}`}
                        className={`tabular-figures font-semibold transition-colors whitespace-nowrap w-fit ${
                          entry.isPrimaryWhatsApp
                            ? 'text-[#DFBA62] hover:text-white'
                            : 'text-white hover:text-[#DFBA62]'
                        }`}
                      >
                        {entry.display}
                      </a>
                    </div>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-400">{t.common.emailLabel}</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="text-white hover:text-[#DFBA62] transition-colors break-all"
                  >
                    {COMPANY.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>{t.footer.copyrightLine(currentYear)}</p>
          <div className="flex items-center gap-4">
            <span>{COMPANY.shortName}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-[#DFBA62] transition-colors"
            >
              {t.footer.privacyLinkLabel}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
