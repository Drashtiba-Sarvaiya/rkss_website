/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import {
  PAGE_IDS,
  type PageId,
  type ServiceCategoryId,
  type ServiceId,
} from './data/company';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ServicesPage } from './pages/ServicesPage';

function parseHashToPage(hash: string): PageId {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if ((PAGE_IDS as readonly string[]).includes(cleaned)) {
    return cleaned as PageId;
  }
  return 'home';
}

function AppShell() {
  const { t } = useLanguage();
  const [activePage, setActivePage] = useState<PageId>(() =>
    parseHashToPage(window.location.hash)
  );
  const [activeServiceCategory, setActiveServiceCategory] = useState<
    'all' | ServiceCategoryId
  >('all');
  const [preselectedServiceId, setPreselectedServiceId] = useState<
    ServiceId | ''
  >('');

  useEffect(() => {
    const syncFromHash = () => {
      setActivePage(parseHashToPage(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  useEffect(() => {
    document.title = t.meta.pageTitles[activePage];
  }, [activePage, t]);

  const navigateTo = useCallback((page: PageId) => {
    setActivePage(page);
    const nextHash = `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectServiceCategory = useCallback(
    (category: ServiceCategoryId) => {
      setActiveServiceCategory(category);
      navigateTo('services');
    },
    [navigateTo]
  );

  const handleEnquireService = useCallback(
    (serviceId: ServiceId) => {
      setPreselectedServiceId(serviceId);
      navigateTo('contact');
    },
    [navigateTo]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A]">
      <Navbar activePage={activePage} onNavigate={navigateTo} />

      <main id="main-content" className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onSelectServiceCategory={handleSelectServiceCategory}
          />
        )}
        {activePage === 'about' && <AboutPage onNavigate={navigateTo} />}
        {activePage === 'services' && (
          <ServicesPage
            activeCategory={activeServiceCategory}
            onChangeCategory={setActiveServiceCategory}
            onEnquireService={handleEnquireService}
            onNavigate={navigateTo}
          />
        )}
        {activePage === 'industries' && (
          <IndustriesPage
            onEnquireService={handleEnquireService}
            onNavigate={navigateTo}
          />
        )}
        {activePage === 'contact' && (
          <ContactPage preselectedServiceId={preselectedServiceId} />
        )}
        {activePage === 'privacy' && <PrivacyPolicyPage />}
      </main>

      <Footer onNavigate={navigateTo} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
