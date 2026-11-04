import React from 'react';
import { CWLA_INFO } from '../data/cwlaData';
import {
  ArrowRight,
  Search,
  UserPlus,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Building,
  TrendingUp
} from 'lucide-react';

interface HeroProps {
  onFindWarehouse: () => void;
  onBecomeVendor: () => void;
  onViewCertification: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onFindWarehouse,
  onBecomeVendor,
  onViewCertification
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0a192f] via-[#0f2340] to-[#071322] text-white">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">

            {/* Canadian Network Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-950/70 border border-teal-500/30 text-teal-300 text-xs sm:text-sm font-semibold backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-teal-400"></span>
              <span>Canadian Warehousing Logistics Affiliated (CWLA)</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5.5xl font-extrabold tracking-tight text-white leading-[1.15]">
              Reliable Warehousing & <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-300 to-sky-300">3PL Solutions</span> Across Canada
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Discover trusted Canadian warehousing, fulfillment, co-packing and logistics partners for your business.
            </p>

            {/* Key Value Props Pill Row */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>Zero Obligation Quotes</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>7-Principle WSQ Certified</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg">
                <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Coast-to-Coast Coverage</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onFindWarehouse}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base font-bold text-slate-950 bg-gradient-to-r from-teal-400 to-cyan-400 hover:from-teal-300 hover:to-cyan-300 rounded-xl shadow-lg shadow-teal-500/20 hover:shadow-teal-500/35 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Search className="w-5 h-5 text-slate-950" />
                <span>Find a Warehouse</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onBecomeVendor}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 text-base font-bold text-white bg-slate-800/80 hover:bg-slate-700/80 border border-slate-600/60 rounded-xl hover:border-slate-400 transition-all cursor-pointer"
              >
                <UserPlus className="w-5 h-5 text-teal-400" />
                <span>Become a Vendor</span>
              </button>
            </div>

            {/* Official Certification Teaser */}
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-center lg:justify-start gap-3">
              <img
                src={CWLA_INFO.goldSealSvg}
                alt="CWLA Certified Seal"
                className="w-10 h-10 object-contain drop-shadow"
              />
              <div className="text-left">
                <div className="text-xs font-semibold text-slate-200">
                  CWLA Warehouse Service Quality Certification
                </div>
                <button
                  onClick={onViewCertification}
                  className="text-xs text-teal-400 hover:text-teal-300 hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Learn about the 7 quality principles →
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Large Modern Industrial Warehouse Interior with Forklifts and Racks */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">

              {/* Subtle Ambient Glow */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-teal-500/30 to-cyan-500/30 rounded-3xl blur-xl opacity-70"></div>

              {/* Real Modern Industrial Warehouse Photograph Frame */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-slate-700/70 shadow-2xl bg-slate-900 group">
                <img
                  src={CWLA_INFO.heroWarehouseInteriorImg}
                  alt="Modern industrial warehouse interior with high pallet racks, forklifts, and storage aisles"
                  className="w-full h-[420px] sm:h-[480px] lg:h-[530px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Subtle Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent"></div>

                {/* Floating Tag Top Right */}
                <div className="absolute top-4 right-4 bg-slate-900/85 backdrop-blur-md border border-slate-700/80 text-white text-xs font-bold py-1.5 px-3 rounded-full flex items-center gap-1.5 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Active Canadian Network</span>
                </div>

                {/* Photograph Bottom Caption Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                      Verified Operations
                    </span>
                    <span className="text-slate-400 text-xs">•</span>
                    <span className="text-xs text-slate-300">Vancouver to Halifax</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                    Modern Industrial Storage & 3PL Logistics
                  </h3>
                  <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                    Connecting shippers with audited dry, refrigerated, co-packing, and fulfillment facilities coast-to-coast.
                  </p>
                </div>
              </div>

              {/* Floating Verified Member Badge with Official CWLA Forklift Photograph */}
              <div className="absolute -bottom-6 -left-4 sm:-left-6 bg-slate-900/95 backdrop-blur-md text-white p-3 sm:p-3.5 rounded-2xl shadow-2xl border border-slate-700/80 flex items-center gap-3.5 z-20 max-w-[280px]">
                <img
                  src={CWLA_INFO.heroForkliftImg}
                  alt="CWLA Certified Forklift Driver"
                  className="w-12 h-12 rounded-xl object-cover border border-teal-400/40 flex-shrink-0"
                />
                <div>
                  <div className="text-[11px] font-bold text-teal-400 uppercase tracking-wider flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-teal-400" />
                    <span>Verified CWLA Operations</span>
                  </div>
                  <div className="text-xs font-bold text-white">
                    Canadian 3PL Facilities
                  </div>
                  <div className="text-[10px] text-slate-400">
                    Vancouver, BC Head Office
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>



    </section>
  );
};
