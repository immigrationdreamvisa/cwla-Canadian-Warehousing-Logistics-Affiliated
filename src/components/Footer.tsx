import React from 'react';
import { PageView } from '../types';
import { CWLA_INFO } from '../data/cwlaData';
import { 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ExternalLink, 
  Building2, 
  ArrowUp,
  Linkedin
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageView, filterType?: string) => void;
  onOpenLogin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLogin }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#071322] text-slate-400 border-t border-slate-800 relative z-10">
      
      {/* Top Banner / Trust Bar */}
      <div className="border-b border-slate-800/80 bg-[#0a192f] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <img 
              src={CWLA_INFO.goldSealSvg} 
              alt="CWLA Certification Gold Seal" 
              className="w-12 h-12 object-contain flex-shrink-0 mx-auto md:mx-0 drop-shadow" 
            />
            <div>
              <h4 className="text-white font-bold text-base">
                Canadian Warehousing Service Quality (WSQ) Standard
              </h4>
              <p className="text-xs text-slate-400">
                Audited principles of ethics, safety, cleanliness, and accounting precision across Canada.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onNavigate('certification')}
              className="px-4 py-2 rounded-lg text-xs font-bold text-teal-300 bg-teal-950/80 border border-teal-500/30 hover:bg-teal-900 transition-colors cursor-pointer"
            >
              Certification Details
            </button>
            <button
              onClick={() => onNavigate('find-warehouse')}
              className="px-4 py-2 rounded-lg text-xs font-bold text-slate-950 bg-teal-400 hover:bg-teal-300 transition-colors cursor-pointer"
            >
              Request Warehouse Quotes
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Col 1: Brand & Logo (Original CWLA Reverse Logo) */}
          <div className="lg:col-span-4 space-y-5">
            <div 
              onClick={() => onNavigate('home')}
              className="cursor-pointer inline-block"
            >
              <img
                src={CWLA_INFO.logoReverseSvg}
                alt="Canadian Warehousing Logistics Affiliated"
                className="h-12 w-auto object-contain"
              />
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Canadian Warehousing Logistics Affiliated connects Canadian businesses with reliable warehousing, fulfillment, co-packing, and 3PL service providers from British Columbia to Nova Scotia.
            </p>

            <div className="space-y-2 pt-2">
              <div className="flex items-start gap-2.5 text-xs text-slate-300">
                <MapPin className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                <span>1188 West Georgia Street, Vancouver, BC V6E 4A2</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <Mail className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <a href="mailto:info@cwla.ca" className="hover:text-teal-300 transition-colors">
                  info@cwla.ca
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <Clock className="w-4 h-4 text-teal-400 flex-shrink-0" />
                <span>Monday to Friday: 9:00 AM – 5:00 PM PST</span>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={CWLA_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-white transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#0077b5]" />
                <span>Follow on LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Col 2: Find a Warehouse Specialties */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Warehouse Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('find-warehouse', 'Dry Warehouse')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Find a Dry Warehouse
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('find-warehouse', 'Co-Packing Facility')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Find a Co-Packing Facility
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('find-warehouse', 'Fulfillment Warehouse')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Find a Fulfillment Warehouse
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('find-warehouse', 'Refrigerated Warehouse')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Find a Refrigerated Warehouse
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('find-warehouse', '3PL & Distribution')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Third-Party Logistics (3PL)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('find-warehouse', 'Cross-Docking')}
                  className="hover:text-teal-300 transition-colors text-left"
                >
                  Cross-Docking & Transloading
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Organization & Certification */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Company & Standards
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-teal-300 transition-colors text-left">
                  About CWLA
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('how-it-works')} className="hover:text-teal-300 transition-colors text-left">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('certification')} className="hover:text-teal-300 transition-colors text-left">
                  CWLA Certification Standards
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('become-vendor')} className="hover:text-teal-300 transition-colors text-left">
                  Become a Vendor / Join CWLA
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('resources')} className="hover:text-teal-300 transition-colors text-left">
                  Resources & Industry Articles
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('verify-offer')} className="hover:text-teal-300 transition-colors text-left">
                  Offer Letter Verification
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-teal-300 transition-colors text-left">
                  Contact Office (Vancouver, BC)
                </button>
              </li>
              <li>
                <button onClick={onOpenLogin} className="hover:text-teal-300 transition-colors text-left">
                  Partner Portal Login
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Regional Hubs */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Canadian Hubs
            </h4>
            <ul className="space-y-1.5 text-xs">
              <li className="text-slate-300">Vancouver & Fraser Valley</li>
              <li className="text-slate-300">Calgary & Edmonton</li>
              <li className="text-slate-300">Winnipeg (CentrePort)</li>
              <li className="text-slate-300">Greater Toronto (GTA)</li>
              <li className="text-slate-300">Montreal & Quebec</li>
              <li className="text-slate-300">Halifax & Nova Scotia</li>
            </ul>
          </div>

        </div>

        {/* Legal Disclaimer Box (Exact from official CWLA site) */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-400 leading-relaxed">
            <span className="font-bold text-slate-300">Legal Disclosure: </span>
            {CWLA_INFO.disclaimer}
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            {CWLA_INFO.copyright}
          </div>

          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400">Privacy Policy</span>
            <span className="hover:text-slate-400">Terms of Service</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
