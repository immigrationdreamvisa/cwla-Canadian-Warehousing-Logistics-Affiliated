import React, { useState } from 'react';
import { CANADIAN_HUBS } from '../data/cwlaData';
import { CityHub } from '../types';
import { MapPin, Building2, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';

interface CityExplorerProps {
  onSelectCity: (cityName: string) => void;
}

export const CityExplorer: React.FC<CityExplorerProps> = ({ onSelectCity }) => {
  const [selectedHub, setSelectedHub] = useState<CityHub>(CANADIAN_HUBS[0]);

  return (
    <section className="py-16 lg:py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 text-xs font-bold uppercase tracking-wider mb-3 border border-teal-500/30">
            <MapPin className="w-3.5 h-3.5" />
            <span>Canadian Regional Presence</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key Canadian Logistics & Warehousing Hubs
          </h2>
          <p className="mt-3 text-base text-slate-300">
            CWLA actively matches businesses with qualified storage, cross-docking, and fulfillment providers across all key provincial commercial gateways.
          </p>
        </div>

        {/* Interactive Hub Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* City Selection Pills */}
          <div className="lg:col-span-5 space-y-2">
            {CANADIAN_HUBS.map((hub) => {
              const isSelected = selectedHub.name === hub.name;
              return (
                <button
                  key={hub.name}
                  onClick={() => setSelectedHub(hub)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-teal-950/80 border-teal-500 text-white shadow-lg'
                      : 'bg-slate-800/60 border-slate-700/60 text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${isSelected ? 'bg-teal-500 text-slate-950' : 'bg-slate-700 text-slate-300'}`}>
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-bold">{hub.name}</div>
                      <div className="text-xs text-slate-400">{hub.province}</div>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold ${isSelected ? 'text-teal-400' : 'text-slate-500'}`}>
                    {isSelected ? 'Viewing Hub' : 'Select'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Hub Detail Card */}
          <div className="lg:col-span-7 bg-slate-800 border border-slate-700 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-400">
                  {selectedHub.province} Gateway
                </span>
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>Verified Network</span>
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                {selectedHub.name} Warehousing & 3PL
              </h3>
              
              <div className="text-sm font-semibold text-teal-300 mb-4">
                {selectedHub.headline}
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                {selectedHub.strategicImportance}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                  Key Available Facility Types:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedHub.facilityTypes.map((type, i) => (
                    <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900/60 border border-slate-700/60 text-xs text-slate-200">
                      <CheckCircle className="w-3.5 h-3.5 text-teal-400 flex-shrink-0" />
                      <span>{type}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-slate-400">
                Ready to find space in {selectedHub.name}?
              </span>
              <button
                onClick={() => onSelectCity(selectedHub.name)}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Find a Warehouse in {selectedHub.name}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
