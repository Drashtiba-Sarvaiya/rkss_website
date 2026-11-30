import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY, type PageId } from '../data/company';
import { ResilientImage } from './ResilientImage';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'industries', label: t.nav.industries },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleLinkClick = (page: PageId) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0B1B34] border-b border-[#C59B3B]/30 shadow-[0_2px_18px_rgba(7,18,36,0.28)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-[#C59B3B] focus:text-[#071224] focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-semibold"
      >
        {t.nav.skipToContent}
      </a>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8 h-[72px] lg:h-[84px]">
          {/* Zone 1: Prominent Logo + Company Name (single horizontal group, no tagline/subtitle) */}
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="flex items-center gap-3 sm:gap-3.5 text-left group shrink-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA62] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1B34] rounded-md py-1"
            aria-label={COMPANY.officialName}
          >
            <span className="shrink-0 flex items-center justify-center bg-white rounded-md p-1 ring-1 ring-[#C59B3B]/65 shadow-[0_2px_10px_rgba(0,0,0,0.28)] transition-transform duration-200 group-hover:scale-[1.03]">
              <ResilientImage
                src={COMPANY.assets.logo}
                alt={t.common.logoAlt}
                fallbackType="logo"
                className="h-10 w-10 sm:h-11 sm:w-11 lg:h-14 lg:w-14 object-contain block"
              />
            </span>
            <span className="brand-wordmark text-[15px] sm:text-[18px] lg:text-[20px] xl:text-[22px] font-extrabold text-white tracking-[-0.015em] leading-tight lg:whitespace-nowrap group-hover:text-[#F4E3B2] transition-colors duration-150">
              {COMPANY.officialName}
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center justify-center gap-5 xl:gap-7"
          >
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA62] rounded-sm ${
                    isActive
                      ? 'text-[#DFBA62]'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#C59B3B] transition-transform duration-150 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switcher + Primary Enquire Now CTA */}
          <div className="hidden lg:flex items-center gap-3.5 shrink-0">
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="inline-flex items-center rounded-md border border-[#C59B3B]/45 bg-[#071224] p-0.5"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA62] ${
                  language === 'en'
                    ? 'bg-[#C59B3B] text-[#071224]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('gu')}
                aria-pressed={language === 'gu'}
                className={`px-2.5 py-1.5 text-xs font-semibold rounded-[4px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA62] ${
                  language === 'gu'
                    ? 'bg-[#C59B3B] text-[#071224]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                ગુજરાતી
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="px-4 py-2.5 rounded-md bg-[#C59B3B] hover:bg-[#DFBA62] text-[#071224] text-[13px] font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {t.nav.enquireNow}
            </button>
          </div>

          {/* Mobile Controls: Compact Language Switcher (sm+) + Drawer Toggle */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label={t.nav.languageLabel}
              className="hidden sm:inline-flex items-center rounded-md border border-[#C59B3B]/45 bg-[#071224] p-0.5"
            >
              <button
                type="button"
                onClick={() => setLanguage('en')}
                aria-pressed={language === 'en'}
                className={`px-2 py-1 text-xs font-semibold rounded-[4px] whitespace-nowrap transition-colors ${
                  language === 'en'
                    ? 'bg-[#C59B3B] text-[#071224]'
                    : 'text-slate-200'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('gu')}
                aria-pressed={language === 'gu'}
                className={`px-2 py-1 text-xs font-semibold rounded-[4px] whitespace-nowrap transition-colors ${
                  language === 'gu'
                    ? 'bg-[#C59B3B] text-[#071224]'
                    : 'text-slate-200'
                }`}
              >
                ગુજરાતી
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex items-center justify-center w-11 h-11 rounded-md border border-white/15 text-white hover:border-[#C59B3B]/60 hover:text-[#DFBA62] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBA62]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#071224] border-t border-[#C59B3B]/25">
          <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-5 space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs font-medium text-slate-300">
                {t.nav.languageLabel}
              </span>
              <div
                role="group"
                aria-label={t.nav.languageLabel}
                className="inline-flex items-center rounded-md border border-[#C59B3B]/45 bg-[#0B1B34] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  aria-pressed={language === 'en'}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-[4px] whitespace-nowrap transition-colors ${
                    language === 'en'
                      ? 'bg-[#C59B3B] text-[#071224]'
                      : 'text-slate-200'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('gu')}
                  aria-pressed={language === 'gu'}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-[4px] whitespace-nowrap transition-colors ${
                    language === 'gu'
                      ? 'bg-[#C59B3B] text-[#071224]'
                      : 'text-slate-200'
                  }`}
                >
                  ગુજરાતી
                </button>
              </div>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
              {navItems.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLinkClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0B1B34] text-[#DFBA62]'
                        : 'text-slate-100 hover:bg-[#0B1B34]/70 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleLinkClick('privacy')}
                aria-current={activePage === 'privacy' ? 'page' : undefined}
                className={`w-full text-left px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                  activePage === 'privacy'
                    ? 'bg-[#0B1B34] text-[#DFBA62]'
                    : 'text-slate-300 hover:bg-[#0B1B34]/70 hover:text-white'
                }`}
              >
                {t.nav.privacy}
              </button>
            </nav>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => handleLinkClick('contact')}
                className="w-full py-3 px-4 rounded-md bg-[#C59B3B] hover:bg-[#DFBA62] text-[#071224] text-sm font-bold transition-colors"
              >
                {t.nav.enquireNow}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
