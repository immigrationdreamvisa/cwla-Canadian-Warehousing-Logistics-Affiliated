import React, { useState, useEffect } from 'react';
import { WarehouseInquiry, WarehouseType } from '../types';
import { inquiryService } from '../services/inquiryService';
import { 
  Building2, 
  MapPin, 
  Boxes, 
  Mail, 
  Phone, 
  User, 
  Briefcase, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  ShieldCheck, 
  Clock, 
  HelpCircle,
  Copy,
  Printer
} from 'lucide-react';

interface WarehouseFinderProps {
  initialType?: string;
  onSuccessSubmitted?: (inquiryId: string) => void;
}

export const WarehouseFinder: React.FC<WarehouseFinderProps> = ({
  initialType,
  onSuccessSubmitted
}) => {
  const [formData, setFormData] = useState<Omit<WarehouseInquiry, 'id' | 'createdAt'>>({
    warehouseType: initialType || 'Dry Warehouse',
    preferredCity: 'Vancouver, BC',
    storageRequirements: '50 - 200 Pallets',
    businessName: '',
    contactPerson: '',
    email: '',
    phone: '',
    additionalRequirements: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    success: boolean;
    inquiryId: string;
    message: string;
  } | null>(null);

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialType) {
      setFormData(prev => ({ ...prev, warehouseType: initialType }));
    }
  }, [initialType]);

  const warehouseTypes: WarehouseType[] = [
    'Dry Warehouse',
    'Co-Packing Facility',
    'Fulfillment Warehouse',
    'Refrigerated Warehouse',
    '3PL & Distribution',
    'Cross-Docking'
  ];

  const canadianCities = [
    'Vancouver, BC',
    'Surrey / Delta / Richmond, BC',
    'Calgary, AB',
    'Edmonton, AB',
    'Winnipeg, MB',
    'Greater Toronto Area (GTA), ON',
    'Ottawa, ON',
    'Montreal, QC',
    'Halifax / Nova Scotia',
    'Other Canadian City (Specify Below)'
  ];

  const storageTiers = [
    '1 - 49 Pallets (Flexible LTL)',
    '50 - 200 Pallets (Standard Mid-Volume)',
    '201 - 1,000 Pallets (Dedicated Bays)',
    '1,000+ Pallets (Enterprise High-Cube)',
    'Contract Packaging / Kitting Only',
    'Short-Term Cross-Dock Transload'
  ];

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.businessName.trim()) {
      newErrors.businessName = 'Business name is required';
    }
    if (!formData.contactPerson.trim()) {
      newErrors.contactPerson = 'Contact person name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Valid email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required for quote dispatch';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const result = await inquiryService.submitWarehouseInquiry(formData);
      setSubmissionResult(result);
      if (onSuccessSubmitted) {
        onSuccessSubmitted(result.inquiryId);
      }
    } catch {
      setErrors({ form: 'An unexpected error occurred. Please try again or email info@cwla.ca directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setSubmissionResult(null);
    setFormData({
      warehouseType: 'Dry Warehouse',
      preferredCity: 'Vancouver, BC',
      storageRequirements: '50 - 200 Pallets',
      businessName: '',
      contactPerson: '',
      email: '',
      phone: '',
      additionalRequirements: ''
    });
    setErrors({});
  };

  const copyInquiryId = () => {
    if (submissionResult?.inquiryId) {
      navigator.clipboard.writeText(submissionResult.inquiryId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="find-warehouse" className="scroll-mt-20 py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Direct Provider Referral Service</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Find the Right Warehouse for Your Business
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Submit your cargo and facility requirements below. CWLA coordinates with qualified Canadian warehousing and 3PL partners to provide you with direct, competitive quotations.
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto">
          {submissionResult ? (
            /* Confirmation State */
            <div className="bg-gradient-to-br from-teal-50 via-white to-slate-50 rounded-2xl border-2 border-teal-500/40 p-8 sm:p-10 shadow-xl">
              <div className="text-center max-w-xl mx-auto space-y-4">
                <div className="w-16 h-16 rounded-full bg-teal-100 text-teal-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                
                <h3 className="text-2xl font-extrabold text-slate-900">
                  Inquiry Successfully Received
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {submissionResult.message}
                </p>

                {/* Inquiry Reference Card */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm text-left my-6">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div>
                      <div className="text-xs text-slate-400 font-semibold uppercase">Inquiry Tracking Reference</div>
                      <div className="text-lg font-mono font-bold text-teal-700">{submissionResult.inquiryId}</div>
                    </div>
                    <button
                      onClick={copyInquiryId}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copied ? 'Copied!' : 'Copy ID'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-3 text-xs">
                    <div>
                      <span className="text-slate-400 block">Facility Type</span>
                      <span className="font-bold text-slate-800">{formData.warehouseType}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Target City</span>
                      <span className="font-bold text-slate-800">{formData.preferredCity}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Company</span>
                      <span className="font-bold text-slate-800">{formData.businessName}</span>
                    </div>
                  </div>
                </div>

                {/* Process Next Steps Notice */}
                <div className="p-4 rounded-xl bg-slate-100/80 border border-slate-200 text-xs text-slate-600 text-left space-y-1.5">
                  <div className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-teal-600" />
                    <span>What Happens Next:</span>
                  </div>
                  <ol className="list-decimal pl-4 space-y-1">
                    <li>CWLA reviews your storage specifications against vetted partner capacities in {formData.preferredCity}.</li>
                    <li>Appropriate Canadian warehouse suppliers will review your cargo specs.</li>
                    <li>Partners will contact you directly at <strong className="text-slate-800">{formData.email}</strong> to provide comprehensive rate proposals.</li>
                  </ol>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                  <button
                    onClick={handleResetForm}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm shadow cursor-pointer"
                  >
                    Submit Another Inquiry
                  </button>
                  <a
                    href="mailto:info@cwla.ca?subject=CWLA%20Inquiry%20Assistance"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm text-center"
                  >
                    Speak with Coordinator
                  </a>
                </div>

              </div>
            </div>
          ) : (
            /* Inquiry Form */
            <form 
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden p-6 sm:p-10"
            >
              {errors.form && (
                <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 text-rose-600 mt-0.5" />
                  <span>{errors.form}</span>
                </div>
              )}

              <div className="space-y-8">
                
                {/* Step 1: Storage Parameters */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                    <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center font-bold">1</span>
                    <span>Facility Specifications & Location</span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    
                    {/* Warehouse Type */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Required Warehouse Type *
                      </label>
                      <div className="relative">
                        <select
                          value={formData.warehouseType}
                          onChange={(e) => setFormData({ ...formData, warehouseType: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 font-medium"
                        >
                          {warehouseTypes.map((type) => (
                            <option key={type} value={type}>{type}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Preferred Canadian City */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Preferred Canadian City *
                      </label>
                      <div className="relative">
                        <select
                          value={formData.preferredCity}
                          onChange={(e) => setFormData({ ...formData, preferredCity: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 font-medium"
                        >
                          {canadianCities.map((city) => (
                            <option key={city} value={city}>{city}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Storage Requirements Tier */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Storage Requirements / Estimated Volume *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {storageTiers.map((tier) => (
                          <button
                            type="button"
                            key={tier}
                            onClick={() => setFormData({ ...formData, storageRequirements: tier })}
                            className={`p-3 rounded-xl text-left text-xs font-medium border transition-all cursor-pointer ${
                              formData.storageRequirements === tier
                                ? 'bg-teal-50/80 border-teal-600 text-teal-900 shadow-sm'
                                : 'bg-slate-50/80 border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span>{tier}</span>
                              {formData.storageRequirements === tier && (
                                <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0 ml-1" />
                              )}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

                {/* Step 2: Business & Contact Information */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                    <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center font-bold">2</span>
                    <span>Company & Contact Details</span>
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    
                    {/* Business Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Business Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.businessName}
                          onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                          placeholder="e.g. Apex Consumer Brands Ltd."
                          className={`w-full rounded-xl border px-3.5 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium ${
                            errors.businessName ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                          }`}
                        />
                      </div>
                      {errors.businessName && (
                        <p className="mt-1 text-xs text-rose-600 font-medium">{errors.businessName}</p>
                      )}
                    </div>

                    {/* Contact Person */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Contact Person *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={formData.contactPerson}
                          onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                          placeholder="Full name & title"
                          className={`w-full rounded-xl border px-3.5 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium ${
                            errors.contactPerson ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                          }`}
                        />
                      </div>
                      {errors.contactPerson && (
                        <p className="mt-1 text-xs text-rose-600 font-medium">{errors.contactPerson}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Corporate Email *
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="name@company.ca"
                          className={`w-full rounded-xl border px-3.5 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium ${
                            errors.email ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                          }`}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-600 font-medium">{errors.email}</p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="(604) 555-0199 or (416) 555-0188"
                          className={`w-full rounded-xl border px-3.5 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium ${
                            errors.phone ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
                          }`}
                        />
                      </div>
                      {errors.phone && (
                        <p className="mt-1 text-xs text-rose-600 font-medium">{errors.phone}</p>
                      )}
                    </div>

                  </div>
                </div>

                {/* Step 3: Additional Requirements */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4 pb-2 border-b border-slate-100">
                    <span className="w-6 h-6 rounded-full bg-teal-600 text-white text-xs flex items-center justify-center font-bold">3</span>
                    <span>Additional Requirements & Operational Notes</span>
                  </h3>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Specific Needs (Temperature, Target Start Date, Packaging Specs, Cross-docking, etc.)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.additionalRequirements}
                      onChange={(e) => setFormData({ ...formData, additionalRequirements: e.target.value })}
                      placeholder="Please mention any special cargo characteristics (e.g., standard GMA 40x48 pallets, stackable, required temperature +4°C, dock high access required, etc.)."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                    />
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-teal-600" />
                    <span>Free service. No obligation. Confidential forwarding to verified suppliers.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white font-extrabold text-base shadow-lg shadow-teal-600/25 transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span>Processing Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>
                </div>

              </div>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};
