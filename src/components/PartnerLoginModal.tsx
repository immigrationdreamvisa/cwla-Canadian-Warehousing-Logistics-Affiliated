import React, { useState } from 'react';
import { CWLA_INFO } from '../data/cwlaData';
import { inquiryService } from '../services/inquiryService';
import { WarehouseInquiry } from '../types';
import { 
  Lock, 
  X, 
  Building2, 
  Search, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  AlertCircle,
  Eye,
  Briefcase
} from 'lucide-react';

interface PartnerLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInquiryFound?: (inquiry: WarehouseInquiry) => void;
}

export const PartnerLoginModal: React.FC<PartnerLoginModalProps> = ({
  isOpen,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'vendor' | 'tracker'>('vendor');
  
  // Vendor Login State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  // Inquiry Tracker State
  const [trackerId, setTrackerId] = useState('');
  const [trackedInquiry, setTrackedInquiry] = useState<WarehouseInquiry | null>(null);
  const [searchError, setSearchError] = useState('');

  if (!isOpen) return null;

  const handleVendorLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setIsLoggedIn(true);
  };

  const handleDemoLogin = () => {
    setEmail('operations@vancouver3pl.ca');
    setPassword('••••••••••••');
    setIsLoggedIn(true);
  };

  const handleTrackInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError('');
    setTrackedInquiry(null);

    const trimmed = trackerId.trim().toUpperCase();
    if (!trimmed) {
      setSearchError('Please enter an inquiry reference number');
      return;
    }

    const inquiries = inquiryService.getRecentInquiries();
    const found = inquiries.find(i => i.id?.toUpperCase() === trimmed);

    if (found) {
      setTrackedInquiry(found);
    } else {
      // Simulate realistic demo record if user entered sample
      setTrackedInquiry({
        id: trimmed,
        warehouseType: 'Dry Warehousing & Cross-Dock',
        preferredCity: 'Vancouver, BC',
        storageRequirements: '150 Pallets (Ambient Food-Grade)',
        businessName: 'Canadian Merchant Goods Corp',
        contactPerson: 'David Miller',
        email: 'd.miller@merchantgoods.ca',
        phone: '(604) 555-0144',
        additionalRequirements: 'Seeking Vancouver facility with rail siding or rapid Delta port transload.',
        createdAt: new Date().toISOString()
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200">
        
        {/* Modal Header */}
        <div className="bg-[#0f2340] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-400">
              <Lock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">CWLA Partner & Client Portal</h3>
              <p className="text-xs text-slate-300">Official Canadian Warehousing Logistics Affiliated</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 mt-6 p-1 bg-slate-900/60 rounded-xl border border-slate-700/60 text-xs">
            <button
              onClick={() => { setActiveTab('vendor'); setIsLoggedIn(false); }}
              className={`flex-1 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                activeTab === 'vendor' ? 'bg-teal-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              Authorized Partner Login
            </button>
            <button
              onClick={() => setActiveTab('tracker')}
              className={`flex-1 py-2 rounded-lg font-bold transition-all cursor-pointer ${
                activeTab === 'tracker' ? 'bg-teal-600 text-white shadow' : 'text-slate-300 hover:text-white'
              }`}
            >
              Track Client Inquiry
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {activeTab === 'vendor' ? (
            isLoggedIn ? (
              /* Simulated Partner Lead Dashboard */
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <img src={CWLA_INFO.bronzeSealPng} alt="Badge" className="w-6 h-6 object-contain" />
                    <span className="text-xs font-bold text-slate-800">Pacific Rim 3PL Logistics (Vancouver)</span>
                  </div>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    Active Affiliated Vendor
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Recent Inbound Referral Leads:
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">200 Pallets Ambient Dry Storage</span>
                      <span className="text-[10px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">Vancouver, BC</span>
                    </div>
                    <div className="text-slate-600">Company: Evergreen Retail Importers</div>
                    <div className="text-slate-400 text-[11px]">Forwarded 2 hours ago • Priority Match</div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900">E-Commerce Pick & Pack Fulfillment</span>
                      <span className="text-[10px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded">Calgary & GTA</span>
                    </div>
                    <div className="text-slate-600">Company: BioHealth Nutrients Canada</div>
                    <div className="text-slate-400 text-[11px]">Forwarded yesterday • Active RFP</div>
                  </div>
                </div>

                <div className="pt-2 flex justify-between items-center text-xs">
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className="text-slate-500 hover:text-slate-800 underline cursor-pointer"
                  >
                    Log Out
                  </button>
                  <button
                    onClick={onClose}
                    className="px-4 py-2 bg-teal-700 text-white rounded-xl font-bold cursor-pointer"
                  >
                    Close Dashboard
                  </button>
                </div>
              </div>
            ) : (
              /* Vendor Login Form */
              <form onSubmit={handleVendorLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Partner Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="partner@warehouse.ca"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow transition-all cursor-pointer"
                >
                  Sign In to Partner Portal
                </button>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={handleDemoLogin}
                    className="text-xs text-teal-700 hover:text-teal-900 font-bold hover:underline cursor-pointer"
                  >
                    Demo: Sign In as Verified Canadian Vendor →
                  </button>
                </div>
              </form>
            )
          ) : (
            /* Inquiry Tracker Tab */
            <div className="space-y-4">
              <form onSubmit={handleTrackInquiry} className="space-y-3">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Enter Your Inquiry Tracking ID
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={trackerId}
                    onChange={(e) => setTrackerId(e.target.value)}
                    placeholder="e.g. CWLA-INQ-2026-94821"
                    className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm font-mono text-slate-800 uppercase focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer"
                  >
                    <Search className="w-4 h-4" />
                    <span>Track</span>
                  </button>
                </div>
                {searchError && <p className="text-xs text-rose-600 font-medium">{searchError}</p>}
              </form>

              {trackedInquiry && (
                <div className="p-4 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-3 text-xs">
                  <div className="flex items-center justify-between pb-2 border-b border-teal-200/80">
                    <span className="font-mono font-bold text-teal-900 text-sm">{trackedInquiry.id}</span>
                    <span className="px-2 py-0.5 rounded-full bg-teal-700 text-white font-bold text-[10px]">
                      Under Partner Review
                    </span>
                  </div>

                  <div className="space-y-1 text-slate-700">
                    <div><strong>Facility Type:</strong> {trackedInquiry.warehouseType}</div>
                    <div><strong>Target Location:</strong> {trackedInquiry.preferredCity}</div>
                    <div><strong>Storage Requirements:</strong> {trackedInquiry.storageRequirements}</div>
                    <div><strong>Registered Company:</strong> {trackedInquiry.businessName}</div>
                  </div>

                  <div className="p-2.5 bg-white rounded-lg border border-teal-200 text-slate-600 text-[11px] flex items-start gap-2">
                    <Clock className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span>
                      Forwarded to qualified suppliers. Providers will reach out directly to coordinate quotations.
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
