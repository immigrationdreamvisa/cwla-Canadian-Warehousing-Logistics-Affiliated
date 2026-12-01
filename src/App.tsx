/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PageView } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { WarehouseFinder } from './components/WarehouseFinder';
import { CertificationSection } from './components/CertificationSection';
import { BecomeVendor } from './components/BecomeVendor';
import { HowItWorks } from './components/HowItWorks';
import { ResourcesSection } from './components/ResourcesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { PartnerLoginModal } from './components/PartnerLoginModal';
import { CityExplorer } from './components/CityExplorer';
import { OfferVerification } from './components/OfferVerification';
import { ArrowLeft } from 'lucide-react';

interface SectionBreadcrumbProps {
  title: string;
  subtitle: string;
  onBack: () => void;
}

const SectionBreadcrumb: React.FC<SectionBreadcrumbProps> = ({ title, subtitle, onBack }) => (
  <div className="bg-[#0a192f] text-white py-5 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
      <div>
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
          <button
            onClick={onBack}
            className="text-teal-400 hover:text-white transition-colors font-semibold cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-slate-200 font-semibold">{title}</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">{title}</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{subtitle}</p>
      </div>

      <button
        onClick={onBack}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer flex-shrink-0"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-teal-400" />
        <span>Back to Overview</span>
      </button>
    </div>
  </div>
);

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedWarehouseType, setSelectedWarehouseType] = useState<string>('Dry Warehouse');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Dedicated section navigation: smoothly routes to the specific section view
  const handleNavigate = (page: PageView, filterType?: string) => {
    setCurrentPage(page);
    if (filterType) {
      setSelectedWarehouseType(filterType);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleServiceSelectedForInquiry = (serviceName: string) => {
    setSelectedWarehouseType(serviceName);
    setCurrentPage('find-warehouse');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCitySelected = (cityName: string) => {
    setSelectedWarehouseType(`Dry Warehouse (${cityName})`);
    setCurrentPage('find-warehouse');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-teal-500 selection:text-white">
      
      {/* Sticky Top Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onOpenQuickInquiry={() => handleNavigate('find-warehouse')}
      />

      {/* Main Content: Dedicated Section Views */}
      <main className="flex-1 pb-16 lg:pb-0">
        
        {/* VIEW 1: HOME (Comprehensive Overview & Portal) */}
        {currentPage === 'home' && (
          <>
            {/* Hero Section */}
            <Hero
              onFindWarehouse={() => handleNavigate('find-warehouse')}
              onBecomeVendor={() => handleNavigate('become-vendor')}
              onViewCertification={() => handleNavigate('certification')}
            />

            {/* Warehousing & Logistics Services */}
            <ServicesSection
              onSelectServiceForInquiry={handleServiceSelectedForInquiry}
            />

            {/* About CWLA Teaser */}
            <AboutSection
              onFindWarehouse={() => handleNavigate('find-warehouse')}
              onLearnMoreCertification={() => handleNavigate('certification')}
            />

            {/* Canadian Regional Hubs Explorer */}
            <CityExplorer
              onSelectCity={handleCitySelected}
            />

            {/* CWLA 7-Principle Certification Section */}
            <CertificationSection
              onApplyForCertification={() => handleNavigate('contact')}
            />

            {/* How It Works */}
            <HowItWorks
              onStartInquiry={() => handleNavigate('find-warehouse')}
            />

            {/* Dedicated Find a Warehouse Section */}
            <WarehouseFinder
              initialType={selectedWarehouseType}
            />

            {/* Become a Vendor Section */}
            <BecomeVendor />

            {/* Resources and Articles */}
            <ResourcesSection />

            {/* Offer Letter Verification & Document Lookup */}
            <OfferVerification />

            {/* Contact Section */}
            <ContactSection />
          </>
        )}

        {/* VIEW 2: ABOUT CWLA (Dedicated Section View) */}
        {currentPage === 'about' && (
          <div>
            <SectionBreadcrumb
              title="About CWLA"
              subtitle="Empowering Canadian Warehousing & Logistics companies through specialized knowledge and quality standards"
              onBack={() => handleNavigate('home')}
            />
            <AboutSection
              onFindWarehouse={() => handleNavigate('find-warehouse')}
              onLearnMoreCertification={() => handleNavigate('certification')}
            />
            <CityExplorer
              onSelectCity={handleCitySelected}
            />
            <CertificationSection
              onApplyForCertification={() => handleNavigate('contact')}
            />
          </div>
        )}

        {/* VIEW 3: FIND A WAREHOUSE (Dedicated Section View) */}
        {currentPage === 'find-warehouse' && (
          <div>
            <SectionBreadcrumb
              title="Find a Warehouse"
              subtitle="Direct Canadian warehouse matching and verified rate quote referral service"
              onBack={() => handleNavigate('home')}
            />
            <WarehouseFinder
              initialType={selectedWarehouseType}
            />
            <ServicesSection
              onSelectServiceForInquiry={handleServiceSelectedForInquiry}
            />
          </div>
        )}

        {/* VIEW 4: BECOME A VENDOR (Dedicated Section View) */}
        {currentPage === 'become-vendor' && (
          <div>
            <SectionBreadcrumb
              title="Become a Warehouse (FAW) Vendor"
              subtitle="Join CWLA's verified network of Canadian 3PL, storage, and fulfillment providers"
              onBack={() => handleNavigate('home')}
            />
            <BecomeVendor />
            <HowItWorks
              onStartInquiry={() => handleNavigate('find-warehouse')}
            />
          </div>
        )}

        {/* VIEW 5: HOW IT WORKS (Dedicated Section View) */}
        {currentPage === 'how-it-works' && (
          <div>
            <SectionBreadcrumb
              title="How It Works"
              subtitle="Our transparent 5-step process for matching shippers with verified Canadian warehouse operators"
              onBack={() => handleNavigate('home')}
            />
            <HowItWorks
              onStartInquiry={() => handleNavigate('find-warehouse')}
            />
            <WarehouseFinder
              initialType={selectedWarehouseType}
            />
          </div>
        )}

        {/* VIEW 6: CONTACT (Dedicated Section View) */}
        {currentPage === 'contact' && (
          <div>
            <SectionBreadcrumb
              title="Contact CWLA Administration"
              subtitle="Vancouver Headquarters: 1188 West Georgia Street, Vancouver, BC V6E 4A2"
              onBack={() => handleNavigate('home')}
            />
            <ContactSection />
          </div>
        )}

        {/* VIEW 7: CERTIFICATION (Dedicated Section View) */}
        {currentPage === 'certification' && (
          <div>
            <SectionBreadcrumb
              title="CWLA Certification & Standards"
              subtitle="Canadian Warehousing Services Quality (WSQ) 7-Principle Standard"
              onBack={() => handleNavigate('home')}
            />
            <CertificationSection
              onApplyForCertification={() => handleNavigate('contact')}
            />
            <ContactSection />
          </div>
        )}

        {/* VIEW 8: RESOURCES / BLOG (Dedicated Section View) */}
        {currentPage === 'resources' && (
          <div>
            <SectionBreadcrumb
              title="Knowledge Center & Resources"
              subtitle="In-depth analysis, CFIA compliance guides, and supply chain insights"
              onBack={() => handleNavigate('home')}
            />
            <ResourcesSection />
          </div>
        )}

        {/* VIEW 9: OFFER LETTER VERIFICATION (Dedicated Section View) */}
        {currentPage === 'verify-offer' && (
          <div>
            <SectionBreadcrumb
              title="Offer Letter Verification"
              subtitle="Verify official offer letter authenticity and inspect registered documents online"
              onBack={() => handleNavigate('home')}
            />
            <OfferVerification />
          </div>
        )}

      </main>

      {/* Large Professional Corporate Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenLogin={() => setIsLoginModalOpen(true)}
      />

      {/* Partner / Client Login Modal */}
      <PartnerLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />

    </div>
  );
}
