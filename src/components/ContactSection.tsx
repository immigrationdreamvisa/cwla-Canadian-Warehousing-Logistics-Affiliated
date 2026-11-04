import React, { useState } from 'react';
import { CWLA_INFO } from '../data/cwlaData';
import { ContactMessage } from '../types';
import { inquiryService } from '../services/inquiryService';
import { 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Building,
  ExternalLink,
  ShieldCheck,
  MessageSquare
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState<Omit<ContactMessage, 'id' | 'createdAt'>>({
    fullName: '',
    email: '',
    subject: 'General Warehouse Search Inquiry',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<{
    success: boolean;
    ticketId: string;
    message: string;
  } | null>(null);

  const subjects = [
    'General Warehouse Search Inquiry',
    'CWLA Certification Program',
    'Become a CWLA Authorized Vendor',
    'Canadian 3PL Partnership Question',
    'Media & Industry Advisory'
  ];

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please provide a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Please provide a brief message';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const result = await inquiryService.submitContactMessage(formData);
      setSubmissionResult(result);
    } catch {
      setErrors({ form: 'Unable to send message. Please email info@cwla.ca directly.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-16 lg:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider mb-3">
            <span>Official Communications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Contact CWLA Administration
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Reach out directly to our Vancouver office for warehouse matching, certification audits, or vendor affiliation inquiries.
          </p>
        </div>

        {/* Contact Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Card 1: Official Address */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Office Location</h3>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-2">
                Canadian Headquarters
              </p>
              <address className="not-italic text-sm text-slate-700 leading-relaxed">
                {CWLA_INFO.address.street}<br />
                {CWLA_INFO.address.city}, {CWLA_INFO.address.province} {CWLA_INFO.address.postalCode}<br />
                {CWLA_INFO.address.country}
              </address>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200 text-xs text-teal-700 font-bold">
              Downtown Vancouver Business District
            </div>
          </div>

          {/* Card 2: Official Email */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Direct Email</h3>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-2">
                All Inquiries & Dispatches
              </p>
              <p className="text-base font-bold text-slate-900 break-all">
                {CWLA_INFO.email}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Monitored during business hours for expedited response.
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200">
              <a
                href={`mailto:${CWLA_INFO.email}?subject=Canadian%20Logistics%20Warehousing%20Affiliation%20-%20Inquiry`}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:text-teal-800 hover:underline"
              >
                <span>Email Us Directly</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 3: Business Hours */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Business Hours</h3>
              <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider mb-2">
                Pacific Standard Time
              </p>
              <div className="text-sm text-slate-700 font-semibold space-y-1">
                <div>Monday to Friday</div>
                <div className="text-base font-bold text-slate-900">9:00 AM – 5:00 PM PST</div>
                <div className="text-xs text-slate-500 font-normal">Closed Weekends & Canadian Statutory Holidays</div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-slate-200 text-xs text-slate-500">
              Timezone: Canada / Pacific (Vancouver)
            </div>
          </div>

        </div>

        {/* Form and Google Maps Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Working Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xl p-6 sm:p-8">
            <h3 className="text-xl font-bold text-slate-900 mb-1">
              Send a Message to CWLA
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              All communications are routed directly to our coordinator team at <span className="font-semibold text-slate-700">{CWLA_INFO.email}</span>.
            </p>

            {submissionResult ? (
              <div className="bg-teal-50 border border-teal-200 rounded-xl p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-teal-100 text-teal-700 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-lg font-bold text-slate-900">Message Dispatched</h4>
                <p className="text-sm text-slate-600">{submissionResult.message}</p>
                <div className="p-3 bg-white rounded-lg border border-slate-200 text-xs">
                  <span className="text-slate-400">Communication Reference: </span>
                  <strong className="text-teal-700 font-mono">{submissionResult.ticketId}</strong>
                </div>
                <button
                  onClick={() => setSubmissionResult(null)}
                  className="px-5 py-2 text-xs font-bold bg-teal-600 text-white rounded-lg hover:bg-teal-700"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {errors.form && (
                  <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0" />
                    <span>{errors.form}</span>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Your Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                  />
                  {errors.fullName && <p className="text-xs text-rose-600 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Your Business Email *
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.ca"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                  />
                  {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Subject of Inquiry
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                  >
                    {subjects.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Message / Inquiry Details *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can CWLA assist your Canadian warehousing or logistics operations?"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-teal-500 font-medium"
                  />
                  {errors.message && <p className="text-xs text-rose-600 mt-1">{errors.message}</p>}
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    Official address: 1188 West Georgia St, Vancouver
                  </span>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Google Maps Location Embed & Verification */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 shadow-xl">
              <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-teal-400" />
                  <span className="text-xs font-bold uppercase tracking-wider">CWLA Headquarters Map</span>
                </div>
                <span className="text-[11px] text-slate-400">Vancouver, BC V6E 4A2</span>
              </div>

              {/* Verified Google Maps iframe for 1188 West Georgia Street, Vancouver, BC */}
              <div className="relative w-full h-[360px] bg-slate-100">
                <iframe
                  title="CWLA Location - 1188 West Georgia Street, Vancouver, BC"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src="https://maps.google.com/maps?q=1188+West+Georgia+Street,+Vancouver,+BC+V6E+4A2,+Canada&t=&z=15&ie=UTF8&iwloc=&output=embed"
                ></iframe>
              </div>

              <div className="p-4 bg-slate-900 text-xs text-slate-300 flex items-center justify-between">
                <span>1188 West Georgia St, Vancouver, BC</span>
                <a
                  href="https://maps.google.com/?q=1188+West+Georgia+Street,+Vancouver,+BC+V6E+4A2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-400 hover:underline flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Verification Note */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-teal-700 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Verified Canadian Entity:</strong> Canadian Warehousing Logistics Affiliated is a registered commercial business connecting businesses with trusted warehousing partners.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
