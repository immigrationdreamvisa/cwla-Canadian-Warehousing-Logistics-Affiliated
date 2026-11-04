import React, { useState } from 'react';
import { CERTIFICATION_PRINCIPLES, CWLA_INFO } from '../data/cwlaData';
import { CertificationPrinciple } from '../types';
import { 
  ShieldCheck, 
  Award, 
  CheckCircle2, 
  DollarSign, 
  Calendar, 
  FileCheck, 
  ChevronRight, 
  X, 
  ArrowRight,
  ExternalLink,
  Building,
  HelpCircle
} from 'lucide-react';

interface CertificationSectionProps {
  onApplyForCertification: () => void;
}

export const CertificationSection: React.FC<CertificationSectionProps> = ({
  onApplyForCertification
}) => {
  const [activePrinciple, setActivePrinciple] = useState<CertificationPrinciple>(CERTIFICATION_PRINCIPLES[0]);
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section id="certification" className="scroll-mt-20 py-16 lg:py-24 bg-gradient-to-b from-slate-900 via-[#0a192f] to-[#0f2340] text-white relative overflow-hidden">
      
      {/* Decorative Grid Accent */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
            <Award className="w-4 h-4" />
            <span>Canadian National Standard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Take Warehousing Professionalism To The Next Level
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            CWLA certification is a Canadian standard defining the requirements for effective control of (WSQ) warehousing services quality. It instantly demonstrates to customers your commitment to providing a high standard of capability, integrity, and performance.
          </p>
        </div>

        {/* Hero Badge & Pricing Highlight Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16 bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 backdrop-blur-md">
          
          {/* Badge Display with Subtle Glow Motion */}
          <div className="lg:col-span-5 text-center flex flex-col items-center justify-center p-6 bg-gradient-to-b from-white/5 to-white/0 rounded-2xl border border-white/10 relative group">
            <div className="relative">
              {/* Subtle Animated Glow behind seal */}
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-500/20 to-yellow-400/20 rounded-full blur-2xl group-hover:scale-110 transition-transform duration-700"></div>
              
              {/* EXACT Official CWLA Gold Seal */}
              <img
                src={CWLA_INFO.goldSealSvg}
                alt="Canadian Warehousing Logistics Affiliated Gold Certified Seal"
                className="w-48 sm:w-56 h-auto object-contain relative z-10 drop-shadow-[0_10px_25px_rgba(245,158,11,0.35)] transform group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="mt-4 text-center relative z-10">
              <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400">
                Official Certification Seal
              </span>
              <h3 className="text-lg font-bold text-white mt-1">
                Gold Certified Member
              </h3>
              <p className="text-xs text-slate-400 max-w-xs mt-1">
                Issued exclusively to verified Canadian facilities passing the 7-Principle WSQ audit.
              </p>
            </div>
          </div>

          {/* Pricing & Business Transformation */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                Evidence-Based Approach
              </span>
              <h3 className="text-2xl font-bold text-white">
                Transform Your Brand & Win Enterprise Tenders
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Demonstrating a real commitment to (WSQ) warehousing services quality compliance transforms your brand and acts as an effective entry-to-market tool, opening up lucrative corporate and multinational supply chain contracts in Canada.
              </p>
            </div>

            {/* Official Certification Costs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                <div className="text-xs text-slate-400 uppercase font-semibold">Initial Audit & Setup</div>
                <div className="text-2xl font-black text-amber-400 mt-1">{CWLA_INFO.certificationFee.initial}</div>
                <div className="text-xs text-slate-400 mt-0.5">One-time comprehensive audit fee</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700">
                <div className="text-xs text-slate-400 uppercase font-semibold">Annual Maintenance</div>
                <div className="text-2xl font-black text-teal-300 mt-1">{CWLA_INFO.certificationFee.annual}</div>
                <div className="text-xs text-slate-400 mt-0.5">Annual compliance renewal & re-audit</div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onApplyForCertification}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
              >
                Apply for CWLA Certification
              </button>
              <button
                onClick={() => setModalOpen(true)}
                className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold text-sm transition-all cursor-pointer"
              >
                View Audit Checklist
              </button>
            </div>

          </div>

        </div>

        {/* Certification Visual Showcase: Clean, Audited Warehouse Environment */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-14 items-center">
          <div className="md:col-span-7 relative rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-900 group">
            <img
              src={CWLA_INFO.certificationAuditImg}
              alt="Clean, organized warehouse operations, safety equipment and quality-control inspection"
              className="w-full h-64 sm:h-72 object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent"></div>
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <span className="text-[11px] font-bold text-teal-400 uppercase tracking-wider">
                Audited Quality Standard
              </span>
              <h4 className="text-base sm:text-lg font-bold text-white">
                Comprehensive Facility & Safety Audits
              </h4>
              <p className="text-xs text-slate-300 mt-0.5 line-clamp-1">
                Rigorous on-site evaluations ensuring compliance with provincial OH&S, cleanliness, and security.
              </p>
            </div>
          </div>

          <div className="md:col-span-5 relative rounded-2xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-900 group">
            <img
              src={CWLA_INFO.certBannerImg}
              alt="Official CWLA Certification Banner"
              className="w-full h-64 sm:h-72 object-cover object-left group-hover:scale-105 transition-transform duration-700 ease-out"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-5 right-5 text-white">
              <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                Official Credential
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Recognized Canadian WSQ Standard
              </h4>
            </div>
          </div>
        </div>

        {/* The Seven Principles Interactive Section */}
        <div className="mt-8">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                The Core Quality Framework
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                The Seven Principles of CWLA Certification
              </h3>
            </div>
            <span className="text-xs text-slate-400">
              Click any principle below to inspect audit criteria
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Principles Selector Tabs */}
            <div className="lg:col-span-5 space-y-2">
              {CERTIFICATION_PRINCIPLES.map((principle) => {
                const isSelected = activePrinciple.number === principle.number;
                return (
                  <button
                    key={principle.number}
                    onClick={() => setActivePrinciple(principle)}
                    className={`w-full text-left p-4 rounded-xl transition-all flex items-center justify-between border cursor-pointer ${
                      isSelected
                        ? 'bg-teal-950/80 border-teal-500 text-white shadow-md'
                        : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${
                        isSelected ? 'bg-teal-500 text-slate-950' : 'bg-slate-700 text-slate-300'
                      }`}>
                        0{principle.number}
                      </span>
                      <div>
                        <div className="text-sm font-bold">{principle.title}</div>
                        <div className="text-xs text-slate-400 line-clamp-1">{principle.shortDesc}</div>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-1 text-teal-400' : 'text-slate-600'}`} />
                  </button>
                );
              })}
            </div>

            {/* Active Principle Detailed Audit Card */}
            <div className="lg:col-span-7 bg-slate-800/90 border border-slate-700 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
                    Principle #{activePrinciple.number} of 7
                  </span>
                  <ShieldCheck className="w-5 h-5 text-amber-400" />
                </div>

                <h4 className="text-2xl font-bold text-white mb-3">
                  {activePrinciple.title}
                </h4>

                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {activePrinciple.fullDesc}
                </p>

                <div className="space-y-3">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Audit Verification Criteria:
                  </h5>
                  <div className="space-y-2">
                    {activePrinciple.auditChecklist.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-700/80 flex items-center justify-between text-xs text-slate-400">
                <span>Audited annually by CWLA compliance specialists</span>
                <button
                  onClick={onApplyForCertification}
                  className="font-bold text-teal-400 hover:text-teal-300 hover:underline cursor-pointer"
                >
                  Schedule Your Audit →
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Modal: Comprehensive Audit Checklist */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 text-white">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <img src={CWLA_INFO.goldSealSvg} alt="Seal" className="w-8 h-8 object-contain" />
                <h3 className="text-xl font-bold text-white">CWLA WSQ Certification Standards</h3>
              </div>
              <button 
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 py-6 text-sm text-slate-300">
              <p>
                The CWLA standard ensures that Canadian facilities handle clients' inventory with strict adherence to safety, precision, and business integrity.
              </p>

              <div className="space-y-4">
                {CERTIFICATION_PRINCIPLES.map((p) => (
                  <div key={p.number} className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60">
                    <div className="font-bold text-white text-base mb-1">
                      {p.number}. {p.title}
                    </div>
                    <p className="text-xs text-slate-400 mb-2">{p.fullDesc}</p>
                    <ul className="space-y-1">
                      {p.auditChecklist.map((c, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal-400"></span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex justify-end gap-3">
              <button
                onClick={() => setModalOpen(false)}
                className="px-5 py-2 text-sm font-semibold text-slate-400 hover:text-white"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setModalOpen(false);
                  onApplyForCertification();
                }}
                className="px-6 py-2 text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl"
              >
                Begin Application
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
