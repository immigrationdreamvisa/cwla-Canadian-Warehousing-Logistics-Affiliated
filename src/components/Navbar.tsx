import React, { useState, useEffect } from 'react';
import { PageView } from '../types';
import { CWLA_INFO } from '../data/cwlaData';
import {
  Menu,
  X,
  Search,
  Lock,
  Mail,
  UserPlus,
  HelpCircle,
  ShieldCheck
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView, filterType?: string) => void;
  onOpenLogin: () => void;
  onOpenQuickInquiry: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenLogin,
  onOpenQuickInquiry
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>



      {/* 2. Main Sticky Navigation Bar (Responsive on all viewports) */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-2.5 sm:py-3'
          : 'bg-white border-b border-slate-200 py-3 sm:py-4'
          }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-3 lg:gap-6">

            {/* EXACT Official CWLA Logo */}
            <div
              onClick={() => onNavigate('home')}
              className="flex items-center cursor-pointer group flex-shrink-0"
              title="CWLA - Canadian Warehousing Logistics Affiliated"
            >
              <img
                src={CWLA_INFO.logoSvg}
                alt="Canadian Warehousing Logistics Affiliated"
                className="h-9 sm:h-11 md:h-12 w-auto object-contain transition-transform group-hover:scale-[1.02]"
              />
            </div>

            {/* Desktop / Tablet Navigation Links (Visible from medium screens up) */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              <button
                onClick={() => onNavigate('about')}
                className={`px-2.5 xl:px-3 py-2 text-xs xl:text-sm font-bold rounded-lg transition-colors cursor-pointer ${currentPage === 'about'
                  ? 'text-teal-800 bg-teal-50'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
              >
                About CWLA
              </button>

              <button
                onClick={() => onNavigate('find-warehouse')}
                className={`px-2.5 xl:px-3 py-2 text-xs xl:text-sm font-bold rounded-lg transition-colors cursor-pointer ${currentPage === 'find-warehouse'
                  ? 'text-teal-800 bg-teal-50'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
              >
                Find a Warehouse
              </button>

              <button
                onClick={() => onNavigate('become-vendor')}
                className={`px-2.5 xl:px-3 py-2 text-xs xl:text-sm font-bold rounded-lg transition-colors cursor-pointer ${currentPage === 'become-vendor'
                  ? 'text-teal-800 bg-teal-50'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
              >
                Become a Vendor
              </button>

              <button
                onClick={() => onNavigate('how-it-works')}
                className={`px-2.5 xl:px-3 py-2 text-xs xl:text-sm font-bold rounded-lg transition-colors cursor-pointer ${currentPage === 'how-it-works'
                  ? 'text-teal-800 bg-teal-50'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
              >
                How It Works
              </button>

              <button
                onClick={() => onNavigate('verify-offer')}
                className={`px-2.5 xl:px-3 py-2 text-xs xl:text-sm font-bold rounded-lg transition-colors cursor-pointer inline-flex items-center gap-1.5 ${currentPage === 'verify-offer'
                  ? 'text-indigo-800 bg-indigo-50'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
                <span>Verify Offer</span>
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className={`px-2.5 xl:px-3 py-2 text-xs xl:text-sm font-bold rounded-lg transition-colors cursor-pointer ${currentPage === 'contact'
                  ? 'text-teal-800 bg-teal-50'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
              >
                Contact
              </button>
            </nav>




          </div>
        </div>

        {/* 4. Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 max-h-[85vh] overflow-y-auto">
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('about'); }}
              className={`w-full text-left px-3 py-2 text-base font-bold rounded-lg ${currentPage === 'about' ? 'bg-teal-50 text-teal-800' : 'text-slate-800'
                }`}
            >
              About CWLA
            </button>

            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('find-warehouse'); }}
              className={`w-full text-left px-3 py-2 text-base font-bold rounded-lg ${currentPage === 'find-warehouse' ? 'bg-teal-50 text-teal-800' : 'text-slate-800'
                }`}
            >
              Find a Warehouse
            </button>

            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('become-vendor'); }}
              className={`w-full text-left px-3 py-2 text-base font-bold rounded-lg ${currentPage === 'become-vendor' ? 'bg-teal-50 text-teal-800' : 'text-slate-800'
                }`}
            >
              Become a Vendor
            </button>

            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('how-it-works'); }}
              className={`w-full text-left px-3 py-2 text-base font-bold rounded-lg ${currentPage === 'how-it-works' ? 'bg-teal-50 text-teal-800' : 'text-slate-800'
                }`}
            >
              How It Works
            </button>

            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('verify-offer'); }}
              className={`w-full text-left px-3 py-2 text-base font-bold rounded-lg ${currentPage === 'verify-offer' ? 'bg-indigo-50 text-indigo-800' : 'text-slate-800'
                }`}
            >
              Verify Offer Letter
            </button>

            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('contact'); }}
              className={`w-full text-left px-3 py-2 text-base font-bold rounded-lg ${currentPage === 'contact' ? 'bg-teal-50 text-teal-800' : 'text-slate-800'
                }`}
            >
              Contact Us (Vancouver, BC)
            </button>

            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2.5">
              <button
                onClick={() => { setMobileMenuOpen(false); onNavigate('find-warehouse'); }}
                className="w-full text-center py-2.5 text-sm font-bold bg-teal-600 text-white rounded-lg hover:bg-teal-700 shadow-sm"
              >
                Find a Warehouse Now
              </button>
            </div>
          </div>
        )}
      </header>

      {/* 5. Mobile Fixed Bottom Navigation Bar (App-like 1-tap navigation) */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 py-1.5 px-3 flex justify-around items-center shadow-[0_-4px_16px_rgba(0,0,0,0.06)]"
        aria-label="Mobile Bottom Navigation"
      >
        <button
          onClick={() => onNavigate('find-warehouse')}
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-bold transition-colors cursor-pointer ${currentPage === 'find-warehouse' ? 'text-teal-700' : 'text-slate-500 hover:text-slate-800'
            }`}
        >
          <Search className="w-5 h-5" />
          <span>Find Space</span>
        </button>

        <button
          onClick={() => onNavigate('how-it-works')}
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-bold transition-colors cursor-pointer ${currentPage === 'how-it-works' ? 'text-teal-700' : 'text-slate-500 hover:text-slate-800'
            }`}
        >
          <HelpCircle className="w-5 h-5" />
          <span>How It Works</span>
        </button>

        <button
          onClick={() => onNavigate('become-vendor')}
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-bold transition-colors cursor-pointer ${currentPage === 'become-vendor' ? 'text-teal-700' : 'text-slate-500 hover:text-slate-800'
            }`}
        >
          <UserPlus className="w-5 h-5" />
          <span>Vendors</span>
        </button>

        <button
          onClick={() => onNavigate('verify-offer')}
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-bold transition-colors cursor-pointer ${currentPage === 'verify-offer' ? 'text-indigo-700' : 'text-slate-500 hover:text-slate-800'
            }`}
        >
          <ShieldCheck className="w-5 h-5" />
          <span>Verify Offer</span>
        </button>

        <button
          onClick={() => onNavigate('contact')}
          className={`flex flex-col items-center gap-0.5 p-1 text-[10px] font-bold transition-colors cursor-pointer ${currentPage === 'contact' ? 'text-teal-700' : 'text-slate-500 hover:text-slate-800'
            }`}
        >
          <Mail className="w-5 h-5" />
          <span>Contact</span>
        </button>
      </nav>
    </>
  );
};
