import React, { useState } from 'react';
import { SERVICES_LIST } from '../data/cwlaData';
import { ServiceItem } from '../types';
import { 
  ArrowRight, 
  Check, 
  Layers, 
  ShieldCheck, 
  Sparkles
} from 'lucide-react';

interface ServicesSectionProps {
  onSelectServiceForInquiry: (serviceName: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForInquiry
}) => {
  const [activeSpecService, setActiveSpecService] = useState<ServiceItem>(SERVICES_LIST[0]);

  const handleViewSpecifications = (service: ServiceItem) => {
    setActiveSpecService(service);
    const elem = document.getElementById('facility-specifications');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="scroll-mt-20 py-16 lg:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Specialized Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Warehousing & Logistics Services
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Connecting Canadian enterprises with specialized storage, fulfillment, and contract packaging partners across every major logistics corridor.
          </p>
        </div>

        {/* 6 Separate Service Cards with Unique Photographs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_LIST.map((service, index) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1"
            >
              {/* Unique Photograph with Zoom Effect */}
              <div className="relative h-56 overflow-hidden bg-slate-900">
                <img
                  src={service.imageUrl}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                
                {/* Number Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-extrabold px-2.5 py-1 rounded-md shadow-sm">
                  0{index + 1}
                </div>

                {/* Tagline Badge */}
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="text-xs font-semibold text-teal-300 line-clamp-1">
                    {service.tagline}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-teal-700 transition-colors">
                    {service.name}
                  </h3>
                  
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {/* Key Capabilities Checklist */}
                  <ul className="space-y-2 mb-6">
                    {service.features.slice(0, 3).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <Check className="w-3.5 h-3.5 text-teal-600 flex-shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Actions: View Specifications in Dedicated Section & Quick Inquiry */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleViewSpecifications(service)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-teal-700 transition-colors cursor-pointer group/btn"
                  >
                    <span>View Specifications</span>
                    <ArrowRight className="w-3.5 h-3.5 text-teal-600 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>

                  <button
                    onClick={() => onSelectServiceForInquiry(service.name)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold text-teal-700 bg-teal-50 hover:bg-teal-600 hover:text-white transition-all cursor-pointer"
                  >
                    <span>Request Quotes</span>
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Dedicated Service Specifications Section */}
        <div id="facility-specifications" className="scroll-mt-24 mt-16 pt-12 border-t border-slate-200">
          
          {/* Specifications Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-2.5">
                <Layers className="w-3.5 h-3.5 text-teal-700" />
                <span>Operating Criteria & Specifications</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Facility Technical Specifications & Compliance
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Detailed temperature thresholds, security clearance, clearance heights, and compliance protocols across all Canadian warehouse disciplines.
              </p>
            </div>

            {/* Service Category Tabs */}
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-200/70 p-1.5 rounded-xl">
              {SERVICES_LIST.map((svc) => {
                const isActive = activeSpecService.id === svc.id;
                return (
                  <button
                    key={svc.id}
                    onClick={() => setActiveSpecService(svc)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0f2340] text-teal-300 shadow-sm'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-white/60'
                    }`}
                  >
                    {svc.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Specification Detail Showcase Card */}
          <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Technical Data & Operating Standards */}
              <div className="lg:col-span-7 space-y-6">
                
                <div>
                  <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-2">
                    <span>{activeSpecService.tagline}</span>
                  </div>
                  <h4 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                    {activeSpecService.name} Specification
                  </h4>
                  <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                    {activeSpecService.description}
                  </p>
                </div>

                {/* Technical Specifications Matrix */}
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                    <span>Technical & Environmental Parameters</span>
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeSpecService.specs.map((spec, i) => (
                      <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
                        <div className="text-[11px] text-slate-500 font-semibold uppercase tracking-wider">
                          {spec.label}
                        </div>
                        <div className="text-sm font-extrabold text-slate-900 mt-0.5">
                          {spec.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Operational Standards Checklist */}
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                    <span>Operational Standards & Equipment</span>
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {activeSpecService.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 p-2.5 rounded-lg bg-slate-50/70 text-xs text-slate-700 font-medium">
                        <Check className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action CTA Row */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => onSelectServiceForInquiry(activeSpecService.name)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow-md transition-all cursor-pointer"
                  >
                    <span>Request Quotes for {activeSpecService.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-slate-500 font-medium">
                    Zero brokerage markups • 100% Free referral
                  </span>
                </div>

              </div>

              {/* Right Column: Visual Showcase & Verification Badges */}
              <div className="lg:col-span-5 space-y-4">
                
                {/* Large Facility Photograph */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg border border-slate-200 bg-slate-900 group">
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <img
                      src={activeSpecService.imageUrl}
                      alt={activeSpecService.name}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                        CWLA Verified Operations
                      </span>
                      <div className="text-sm font-bold text-white">
                        {activeSpecService.name} – Canadian Network
                      </div>
                    </div>
                  </div>
                </div>

                {/* Compliance Assurance Box */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-700 space-y-2">
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-teal-600" />
                    <span>Audited Canadian Logistics Standards</span>
                  </div>
                  <p className="text-slate-600 text-[11px] leading-relaxed">
                    All partner facilities meet provincial Occupational Health & Safety (OH&S) regulations, undergo rigorous sanitation controls, and maintain digital inventory telemetry.
                  </p>
                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="mt-14 bg-gradient-to-r from-[#0f2340] to-[#162c4e] rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-lg sm:text-xl font-bold text-white">
              Need Multi-Service or Custom Temperature Solutions?
            </h4>
            <p className="text-sm text-slate-300">
              CWLA logistics coordinators match specialized cargo specs (hazmat, pharma, food-grade, high-cube) at zero cost.
            </p>
          </div>
          <button
            onClick={() => onSelectServiceForInquiry('All Services')}
            className="flex-shrink-0 px-6 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-sm shadow-md transition-all cursor-pointer"
          >
            Submit General Facility Request
          </button>
        </div>

      </div>
    </section>
  );
};
