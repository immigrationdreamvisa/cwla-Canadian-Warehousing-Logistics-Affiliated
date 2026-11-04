import React from 'react';
import { CWLA_INFO } from '../data/cwlaData';
import { 
  Compass, 
  Target, 
  ShieldCheck, 
  CheckCircle, 
  ArrowRight, 
  Award, 
  Building2, 
  Globe2,
  Users
} from 'lucide-react';

interface AboutSectionProps {
  onLearnMoreCertification: () => void;
  onFindWarehouse: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  onLearnMoreCertification,
  onFindWarehouse
}) => {
  return (
    <section id="about" className="scroll-mt-20 py-16 lg:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <span>About The Organization</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Connecting Canadian Businesses With Reliable Warehousing & Logistics Providers
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Based in Vancouver and with deep knowledge of Canadian warehousing, Canadian Warehousing Logistics Affiliated (CWLA) is a proud organization created to provide the warehousing community with resources to thrive in today's complex supply chain landscape.
          </p>
        </div>

        {/* Split Layout: Content + Visual Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Vision, Mission & Core Commitment */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Vision & Mission Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Vision Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100/70 border border-slate-200/80 hover:border-teal-300 transition-all shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center mb-4 shadow-md shadow-teal-600/20">
                  <Compass className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Our Vision</h3>
                <blockquote className="text-sm text-slate-700 italic border-l-2 border-teal-500 pl-3 leading-relaxed">
                  "{CWLA_INFO.vision}"
                </blockquote>
              </div>

              {/* Mission Card */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-slate-100/70 border border-slate-200/80 hover:border-teal-300 transition-all shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-[#0f2340] text-white flex items-center justify-center mb-4 shadow-md shadow-slate-900/20">
                  <Target className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Our Mission</h3>
                <blockquote className="text-sm text-slate-700 italic border-l-2 border-[#0f2340] pl-3 leading-relaxed">
                  "{CWLA_INFO.mission}"
                </blockquote>
              </div>

            </div>

            {/* Commitment Details */}
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900">
                Our Commitment to Canadian Warehousing
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Whether you are a growing enterprise searching for pallet space or a national manufacturer needing complex contract packaging and cold storage, CWLA facilitates transparent, no-obligation introductions to certified Canadian operators. We bridge the gap between shippers and verified operators in all major commercial centers.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">
                    Presence in Vancouver, Calgary, Winnipeg, Toronto, Montreal, and Nova Scotia
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">
                    Evidence-based Warehousing Service Quality (WSQ) standard
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">
                    Zero customer referral fees or hidden markups on quotes
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">
                    Direct access to Canadian contract packaging & 3PL resources
                  </span>
                </div>
              </div>
            </div>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onFindWarehouse}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow transition-colors cursor-pointer"
              >
                <span>Find a Verified Facility</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onLearnMoreCertification}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-amber-600" />
                <span>Explore CWLA Certification</span>
              </button>
            </div>

          </div>

          {/* Right Column: Visual Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative">
              
              {/* Warehouse Operations Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 group">
                <img
                  src={CWLA_INFO.aboutWarehouseImg}
                  alt="Modern Canadian industrial warehouse interior and professional inventory management"
                  className="w-full h-[380px] sm:h-[440px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent"></div>
                
                {/* Overlay Text */}
                <div className="absolute bottom-6 inset-x-6 text-white">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-teal-500/20 border border-teal-400/30 text-teal-300 text-xs font-semibold mb-2">
                    <Award className="w-3.5 h-3.5" />
                    <span>Canadian Industry Standard</span>
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold text-white">
                    Empowering Canadian Logistics
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1">
                    Headquartered at 1188 West Georgia Street in Vancouver, supporting logistics providers across every province.
                  </p>
                </div>
              </div>

              {/* Floating Stat Pill */}
              <div className="absolute -top-5 -right-5 bg-white rounded-xl shadow-xl border border-slate-200 p-4 max-w-[220px] hidden sm:block">
                <div className="flex items-center gap-2 text-amber-600 mb-1">
                  <img src={CWLA_INFO.goldSealSvg} alt="Seal" className="w-6 h-6 object-contain" />
                  <span className="text-xs font-extrabold uppercase tracking-wider">7 Principles</span>
                </div>
                <div className="text-xs text-slate-600 font-medium">
                  Audited standards for ethics, safety, cleanliness & accuracy.
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
