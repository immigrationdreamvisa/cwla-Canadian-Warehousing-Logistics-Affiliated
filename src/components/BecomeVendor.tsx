import React, { useState } from 'react';
import { CWLA_INFO } from '../data/cwlaData';
import { VendorApplication } from '../types';
import { inquiryService } from '../services/inquiryService';
import { 
  Building2, 
  TrendingUp, 
  Users2, 
  BadgeCheck, 
  Megaphone, 
  FileCheck2, 
  CheckCircle2, 
  Loader2, 
  AlertCircle,
  Copy,
  ArrowRight
} from 'lucide-react';

interface BecomeVendorProps {
  onSuccessRegistered?: (appId: string) => void;
}

export const BecomeVendor: React.FC<BecomeVendorProps> = ({
  onSuccessRegistered
}) => {
  const [formData, setFormData] = useState<Omit<VendorApplication, 'id' | 'createdAt'>>({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    primaryCity: 'Vancouver, BC',
    servicesOffered: ['Dry Warehousing'],
    facilitySizeSqFt: '25,000 - 100,000 sq ft',
    website: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    success: boolean;
    applicationId: string;
    message: string;
  } | null>(null);

  const [copied, setCopied] = useState(false);

  const availableServices = [
    'Dry Warehousing',
    'Co-Packing / Contract Packaging',
    'E-Commerce Fulfillment',
    'Refrigerated / Cold Storage',
    '3PL Transportation / Freight',
    'Cross-Docking & Transloading'
  ];

  const cityOptions = [
    'Vancouver, BC',
    'Calgary, AB',
    'Edmonton, AB',
    'Winnipeg, MB',
    'Toronto / GTA, ON',
    'Montreal, QC',
    'Halifax / Nova Scotia',
    'Other Canadian City'
  ];

  const facilitySizes = [
    'Under 25,000 sq ft',
    '25,000 - 100,000 sq ft',
    '100,000 - 250,000 sq ft',
    '250,000+ sq ft'
  ];

  const toggleService = (svc: string) => {
    if (formData.servicesOffered.includes(svc)) {
      if (formData.servicesOffered.length > 1) {
        setFormData({
          ...formData,
          servicesOffered: formData.servicesOffered.filter((s) => s !== svc)
        });
      }
    } else {
      setFormData({
        ...formData,
        servicesOffered: [...formData.servicesOffered, svc]
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.contactPerson.trim()) newErrors.contactPerson = 'Contact person is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Business email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const result = await inquiryService.submitVendorApplication(formData);
      setSubmissionResult(result);
      if (onSuccessRegistered) {
        onSuccessRegistered(result.applicationId);
      }
    } catch {
      setErrors({ form: 'Submission failed. Please try again or reach out to info@cwla.ca.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="become-vendor" className="scroll-mt-20 py-16 lg:py-24 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Partnership Network</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Become A Warehouse (FAW) Vendor For CWLA
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Are you a Canadian warehousing, trucking, co-packing, or fulfillment business? CWLA provides marketing, partner networking, and customer referral services for our registered partners.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Priority Business Leads</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              When customers contact CWLA searching for space in Vancouver, Toronto, Montreal, or Calgary, verified partners receive priority referrals.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
              <Users2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Cross-Canada Partner Network</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Connect with complementary freight carriers, co-packers, and distribution operators from Victoria to Halifax to handle overflow and joint tenders.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-4">
              <BadgeCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Authorized CWLA Seal</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Authorized vendors obtain the print & digital CWLA seal to showcase reliability on marketing proposals, company websites, and RFP bids.
            </p>
          </div>

        </div>

        {/* Split Layout: Seal Spotlight + Registration Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Industrial Facility Showcase & Official Bronze Seal */}
          <div className="lg:col-span-5 space-y-6">
            {/* Vendor Facility Industrial Operations Showcase */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                <img
                  src={CWLA_INFO.vendorFacilityImg}
                  alt="Modern Canadian Industrial Distribution Center & Warehouse Logistics"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                
                <div className="absolute top-3 left-3 bg-[#0a192f]/90 backdrop-blur-md text-teal-300 text-[11px] font-bold px-2.5 py-1 rounded-md border border-teal-500/30 flex items-center gap-1.5 shadow-sm">
                  <Building2 className="w-3.5 h-3.5 text-teal-400" />
                  <span>CWLA Facility Network</span>
                </div>

                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <p className="text-xs font-semibold text-slate-200 leading-snug drop-shadow-sm">
                    Verified Canadian 3PL warehouse facilities, intermodal hubs & freight handling centers.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md text-center">
              <div className="max-w-[180px] mx-auto mb-4">
                <img
                  src={CWLA_INFO.bronzeSealPng}
                  alt="CWLA Authorized Vendor Seal"
                  className="w-full h-auto object-contain drop-shadow"
                />
              </div>

              <h4 className="text-xl font-bold text-slate-900">
                Official CWLA Authorized Vendor
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-2">
                Join our verified roster of Canadian logistics providers. CWLA advertises and routes qualified commercial leads directly to you.
              </p>

              <div className="mt-6 pt-6 border-t border-slate-100 text-left space-y-2.5 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>No commission taken on contract revenues</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>Direct client contact with verified decision makers</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                  <span>Exclusive member portal access for RFP review</span>
                </div>
              </div>
            </div>

            {/* Direct Inquiry Contact Info */}
            <div className="p-5 rounded-2xl bg-[#0f2340] text-white">
              <h5 className="text-sm font-bold text-white mb-1">
                Have questions regarding vendor affiliation?
              </h5>
              <p className="text-xs text-slate-300 mb-3">
                Speak directly with CWLA Administration at our Vancouver office.
              </p>
              <a
                href="mailto:info@cwla.ca?subject=CWLA%20Vendor%20Affiliation%20Inquiry"
                className="text-xs font-bold text-teal-300 hover:text-white underline flex items-center gap-1"
              >
                <span>Email: info@cwla.ca</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Registration Form */}
          <div className="lg:col-span-7">
            {submissionResult ? (
              <div className="bg-white rounded-2xl border-2 border-teal-500/40 p-8 shadow-xl text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-teal-100 text-teal-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Vendor Application Received
                </h3>
                <p className="text-sm text-slate-600">
                  {submissionResult.message}
                </p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-1">
                  <div className="text-slate-400 font-semibold uppercase">Application Reference:</div>
                  <div className="text-base font-mono font-bold text-teal-700">{submissionResult.applicationId}</div>
                  <div className="text-slate-600 pt-1">
                    Company: <strong className="text-slate-800">{formData.companyName}</strong> ({formData.primaryCity})
                  </div>
                </div>
                <button
                  onClick={() => setSubmissionResult(null)}
                  className="px-6 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm cursor-pointer"
                >
                  Submit Another Facility
                </button>
              </div>
            ) : (
              <form 
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8 space-y-6"
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Vendor Registration Form
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Provide your facility details to join our Canadian referral network.
                  </p>
                </div>

                {errors.form && (
                  <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                    <span>{errors.form}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      placeholder="e.g. Trans-Canada Logistics Corp"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                    />
                    {errors.companyName && <p className="text-xs text-rose-600 mt-1">{errors.companyName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Contact Person *
                    </label>
                    <input
                      type="text"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      placeholder="Full name & title"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                    />
                    {errors.contactPerson && <p className="text-xs text-rose-600 mt-1">{errors.contactPerson}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Business Email *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="operations@company.ca"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                    />
                    {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Direct Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(604) 555-0188"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                    />
                    {errors.phone && <p className="text-xs text-rose-600 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Primary Operational Hub *
                    </label>
                    <select
                      value={formData.primaryCity}
                      onChange={(e) => setFormData({ ...formData, primaryCity: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                    >
                      {cityOptions.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Facility Square Footage
                    </label>
                    <select
                      value={formData.facilitySizeSqFt}
                      onChange={(e) => setFormData({ ...formData, facilitySizeSqFt: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                    >
                      {facilitySizes.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Services Provided Checkboxes */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Services Offered (Select all that apply)
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {availableServices.map((svc) => {
                      const isChecked = formData.servicesOffered.includes(svc);
                      return (
                        <button
                          type="button"
                          key={svc}
                          onClick={() => toggleService(svc)}
                          className={`p-2.5 rounded-lg text-left text-xs font-medium border flex items-center justify-between transition-all cursor-pointer ${
                            isChecked
                              ? 'bg-teal-50 border-teal-500 text-teal-900 font-bold'
                              : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <span>{svc}</span>
                          {isChecked && <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Facility Notes & Certifications (e.g., CFIA, HACCP, Organic, High-Cube Clear)
                  </label>
                  <textarea
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Provide any key equipment or certifications your facility possesses."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Registration...</span>
                    </>
                  ) : (
                    <span>Register as CWLA Vendor</span>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
