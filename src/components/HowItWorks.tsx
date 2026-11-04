import React from 'react';
import { 
  FileEdit, 
  SearchCheck, 
  Building2, 
  PhoneCall, 
  BadgePercent, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface HowItWorksProps {
  onStartInquiry: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onStartInquiry }) => {
  const steps = [
    {
      num: '01',
      stage: 'Intake',
      title: 'Submit Storage Specs',
      desc: 'Specify your destination city, storage type (dry, cold, fulfillment), and estimated pallet count.',
      icon: FileEdit,
      chip: 'Fast 2-Min Form',
      highlight: 'Zero Obligation'
    },
    {
      num: '02',
      stage: 'Review',
      title: 'Operational Review',
      desc: 'Our Vancouver logistics desk verifies your temperature, handling, and delivery requirements.',
      icon: SearchCheck,
      chip: 'Vancouver Desk',
      highlight: 'Expert Curation'
    },
    {
      num: '03',
      stage: 'Matching',
      title: 'Partner Matching',
      desc: 'We match your inquiry with pre-screened Canadian operators with confirmed bay capacity.',
      icon: Building2,
      chip: 'Verified Roster',
      highlight: 'Confirmed Space'
    },
    {
      num: '04',
      stage: 'Contact',
      title: 'Direct Operator Touch',
      desc: 'Qualified facility managers contact you directly to confirm schedules and arrange site visits.',
      icon: PhoneCall,
      chip: 'Direct Managers',
      highlight: 'No Middlemen'
    },
    {
      num: '05',
      stage: 'Selection',
      title: 'Transparent Proposals',
      desc: 'Compare all-in rate quotes with no brokerage markup and onboard with zero placement fees.',
      icon: BadgePercent,
      chip: 'Direct Billing',
      highlight: '100% Free'
    }
  ];

  return (
    <section id="how-it-works" className="scroll-mt-20 py-12 lg:py-16 bg-slate-50/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-teal-100 text-teal-800 text-[11px] font-bold uppercase tracking-wider mb-2.5">
            <Sparkles className="w-3 h-3 text-teal-700" />
            <span>Transparent 5-Stage Process</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How CWLA Facilitates Your Storage Match
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            A seamless, zero-obligation workflow connecting Canadian shippers with certified 3PL, dry, refrigerated, and co-packing partners nationwide.
          </p>
        </div>

        {/* 5-Step Compact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isLast = idx === steps.length - 1;
            return (
              <div
                key={step.num}
                className={`bg-white rounded-xl p-4 sm:p-4.5 border border-slate-200/90 hover:border-teal-400 hover:shadow-lg transition-all duration-300 flex flex-col justify-between relative group hover:-translate-y-0.5 ${
                  isLast ? 'md:col-span-2 lg:col-span-1 md:max-w-md md:mx-auto lg:max-w-none w-full' : ''
                }`}
              >
                {/* Connecting Chevron on Desktop */}
                {!isLast && (
                  <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-20 w-6 h-6 rounded-full bg-white border border-slate-200 items-center justify-center text-slate-400 shadow-xs group-hover:bg-teal-50 group-hover:text-teal-600 group-hover:border-teal-300 transition-colors pointer-events-none">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                )}

                <div>
                  {/* Top Bar: Num + Stage Pill + Inline Compact Icon */}
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xl font-black text-teal-700 tracking-tight">
                        {step.num}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-teal-50 text-teal-800 border border-teal-200/60">
                        {step.stage}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors flex-shrink-0 shadow-xs">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm font-bold text-slate-900 mb-1.5 leading-snug group-hover:text-teal-700 transition-colors">
                    {step.title}
                  </h3>

                  {/* Concise Description */}
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Compact Footer Badge */}
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500 font-medium">
                  <span className="text-teal-700 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-teal-600 flex-shrink-0" />
                    <span>{step.highlight}</span>
                  </span>
                  <span>{step.chip}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Compact Feature / Trust Card */}
        <div className="mt-8 sm:mt-10 bg-gradient-to-r from-[#0a192f] via-[#0f2340] to-[#162c4e] rounded-2xl p-5 sm:p-6 lg:p-7 text-white shadow-lg border border-slate-800 relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* Left Content */}
            <div className="space-y-2 text-center lg:text-left max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 border border-teal-400/30 text-teal-300 text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-teal-400" />
                <span>The CWLA Facilitation Guarantee</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-snug">
                Ready to Find Your Ideal Canadian Warehouse Space?
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Connect directly with audited dry, refrigerated, co-packing, and fulfillment facilities across Canada with zero placement fees.
              </p>
              
              {/* Proof Pills */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 text-[11px] text-slate-200">
                <span className="inline-flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">
                  <CheckCircle2 className="w-3 h-3 text-teal-400" />
                  No Broker Fees
                </span>
                <span className="inline-flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">
                  <ShieldCheck className="w-3 h-3 text-amber-400" />
                  Pre-Vetted Operators
                </span>
                <span className="inline-flex items-center gap-1 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">
                  <Clock className="w-3 h-3 text-teal-400" />
                  Rapid 24-48h Response
                </span>
              </div>
            </div>

            {/* Right Action CTA */}
            <div className="flex-shrink-0 flex flex-col items-center lg:items-end gap-1.5">
              <button
                onClick={onStartInquiry}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 hover:from-teal-300 hover:to-cyan-300 text-slate-950 font-bold text-sm shadow-md transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Submit Warehouse Inquiry</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>
              <span className="text-[10px] text-slate-400">
                100% Free Service • No Obligation
              </span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
