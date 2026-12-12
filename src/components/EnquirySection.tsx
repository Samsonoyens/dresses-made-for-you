import { useState, useEffect } from 'react';
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  MessageCircle,
  Sparkles,
  ShieldAlert,
  RotateCcw,
} from 'lucide-react';
import { EnquiryType, ContactMethod, Enquiry } from '../types';
import { submitEnquiry, createWhatsAppChatUrl } from '../services/enquiryService';
import { BusinessConfig } from '../types';

interface EnquirySectionProps {
  config: BusinessConfig;
  preselectedType?: EnquiryType;
  preselectedProduct?: string;
  onClearPreselected?: () => void;
}

export default function EnquirySection({
  config,
  preselectedType,
  preselectedProduct,
  onClearPreselected,
}: EnquirySectionProps) {
  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('General Enquiry');
  const [productOrService, setProductOrService] = useState('');
  const [preferredBudget, setPreferredBudget] = useState('');
  const [quantityRequired, setQuantityRequired] = useState('');
  const [message, setMessage] = useState('');
  const [preferredContactMethod, setPreferredContactMethod] = useState<ContactMethod>('WhatsApp');

  // Anti-spam honeypot
  const [honeypot, setHoneypot] = useState('');

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<Enquiry | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Sync preselected properties if passed from collection or service cards
  useEffect(() => {
    if (preselectedType) {
      setEnquiryType(preselectedType);
    }
    if (preselectedProduct) {
      setProductOrService(preselectedProduct);
    }
  }, [preselectedType, preselectedProduct]);

  const enquiryTypes: EnquiryType[] = [
    'General Enquiry',
    'Clothing Purchase',
    'Fabrics and Textiles',
    'Custom Tailoring',
    'Traditional Wear',
    "Men's Fashion",
    "Women's Fashion",
    'Bulk Order',
    'Other',
  ];

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!fullName.trim()) {
      errs.fullName = 'Full Name is required.';
    } else if (fullName.trim().length < 2) {
      errs.fullName = 'Please enter your complete name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!emailRegex.test(email.trim())) {
      errs.email = 'Please provide a valid email address (e.g. name@example.com).';
    }

    if (!phone.trim()) {
      errs.phone = 'Phone number or WhatsApp number is required.';
    } else if (phone.trim().length < 7) {
      errs.phone = 'Please enter a valid reachable telephone/WhatsApp number.';
    }

    if (!message.trim()) {
      errs.message = 'Please provide details or requirements for your enquiry.';
    } else if (message.trim().length < 10) {
      errs.message = 'Please describe your request in at least 10 characters.';
    }

    // Bot detection
    if (honeypot.trim()) {
      errs.general = 'Automated submission detected.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    try {
      const result = await submitEnquiry({
        fullName,
        email,
        phone,
        enquiryType,
        productOrService: productOrService || undefined,
        preferredBudget: preferredBudget || undefined,
        quantityRequired: quantityRequired || undefined,
        message,
        preferredContactMethod,
        formspreeEndpoint: config.formspreeEndpoint,
      });

      setSubmittedEnquiry(result);
      if (onClearPreselected) onClearPreselected();
    } catch (error) {
      console.error('Enquiry submission error', error);
      const message =
        error instanceof Error && error.message
          ? error.message
          : 'An error occurred while sending your enquiry. Please try again or reach out on WhatsApp.';
      setErrors({
        general: message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName('');
    setEmail('');
    setPhone('');
    setEnquiryType('General Enquiry');
    setProductOrService('');
    setPreferredBudget('');
    setQuantityRequired('');
    setMessage('');
    setPreferredContactMethod('WhatsApp');
    setErrors({});
    setSubmittedEnquiry(null);
    setCopiedRef(false);
  };

  const copyReference = () => {
    if (!submittedEnquiry) return;
    navigator.clipboard.writeText(submittedEnquiry.referenceNumber);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2500);
  };

  return (
    <section id="enquiry" className="py-20 lg:py-28 bg-[#0F0F12] text-white relative">
      {/* Background soft ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C5A059] font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Direct Client Desk</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-tight">
            Make an <span className="gold-gradient-text italic font-normal">Enquiry</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-300 font-light max-w-2xl mx-auto leading-relaxed">
            Whether inquiring about bespoke tailoring, fabric yardage, ready-to-wear sizing, or a bulk corporate order, our atelier responds promptly.
          </p>
        </div>

        {/* Success Confirmation Card */}
        {submittedEnquiry ? (
          <div className="bg-[#18181E] border border-[#C5A059]/50 rounded-2xl p-6 sm:p-10 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="text-center space-y-4 max-w-xl mx-auto">
              <div className="w-16 h-16 rounded-full bg-[#C5A059]/20 border border-[#C5A059] flex items-center justify-center mx-auto text-[#C5A059]">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <span className="text-xs font-mono uppercase tracking-widest text-[#C5A059] block">
                Enquiry Successfully Logged
              </span>

              <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white">
                Thank You, {submittedEnquiry.fullName}!
              </h3>

              <p className="text-sm text-stone-300 font-light leading-relaxed">
                Your enquiry has been sent directly to our team and registered with your reference number. We will review your requirements and reach out via your preferred method ({submittedEnquiry.preferredContactMethod}).
              </p>

              {/* Reference Number Box */}
              <div className="p-4 rounded-xl bg-[#202028] border border-[#30303D] flex items-center justify-between gap-4 text-left">
                <div>
                  <span className="text-[11px] text-stone-400 uppercase tracking-wider block">
                    Your Reference Number
                  </span>
                  <span className="text-lg sm:text-xl font-mono font-bold text-[#DFB76C]">
                    {submittedEnquiry.referenceNumber}
                  </span>
                </div>
                <button
                  onClick={copyReference}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2B2B36] hover:bg-[#383847] text-xs text-stone-200 transition-colors"
                >
                  {copiedRef ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Enquiry details recap */}
              <div className="text-left text-xs text-stone-400 bg-[#141418] p-4 rounded-lg space-y-1.5 border border-[#25252E]">
                <div className="flex justify-between">
                  <span className="text-stone-500">Type:</span>
                  <span className="text-stone-200 font-medium">{submittedEnquiry.enquiryType}</span>
                </div>
                {submittedEnquiry.productOrService && (
                  <div className="flex justify-between">
                    <span className="text-stone-500">Product / Service:</span>
                    <span className="text-stone-200 font-medium">{submittedEnquiry.productOrService}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-stone-500">Contact Method:</span>
                  <span className="text-stone-200 font-medium">{submittedEnquiry.preferredContactMethod}</span>
                </div>
              </div>

              {/* Action Buttons: WhatsApp Continuation & New Enquiry */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href={createWhatsAppChatUrl({
                    referenceNumber: submittedEnquiry.referenceNumber,
                    fullName: submittedEnquiry.fullName,
                    enquiryType: submittedEnquiry.enquiryType,
                    productOrService: submittedEnquiry.productOrService,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#20BE5B] text-black font-semibold text-xs uppercase tracking-wider transition-all shadow-md active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 fill-black" />
                  <span>Continue on WhatsApp with Reference</span>
                </a>

                <button
                  onClick={resetForm}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#25252D] hover:bg-[#30303A] text-stone-300 hover:text-white text-xs font-medium transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Submit Another Enquiry</span>
                </button>
              </div>

              <p className="text-[11px] text-stone-500 pt-2">
                Note: Clicking the WhatsApp button opens WhatsApp with your reference number already prefilled for immediate follow-up.
              </p>
            </div>
          </div>
        ) : (
          /* The 9-Field Customer Enquiry Form */
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-[#16161B] border border-[#2B2B33] rounded-2xl p-6 sm:p-10 shadow-xl space-y-6"
          >
            {/* General alert banner if any */}
            {errors.general && (
              <div className="p-4 rounded-lg bg-red-950/50 border border-red-500/50 text-red-200 text-xs flex items-center gap-2.5">
                <ShieldAlert className="w-4 h-4 text-red-400 shrink-0" />
                <span>{errors.general}</span>
              </div>
            )}

            {/* Anti-spam honeypot (hidden from human visitors) */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="hp_company_field">Do not fill this</label>
              <input
                id="hp_company_field"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {/* Grid Row 1: Full Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider mb-2">
                  1. Full Name <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  placeholder="e.g. Adebayo Ogunlesi"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors({ ...errors, fullName: '' });
                  }}
                  className={`w-full bg-[#1F1F26] border rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors ${
                    errors.fullName
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#33333F] focus:border-[#C5A059]'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider mb-2">
                  2. Email Address <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  className={`w-full bg-[#1F1F26] border rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors ${
                    errors.email
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#33333F] focus:border-[#C5A059]'
                  }`}
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Grid Row 2: Phone & Type of Enquiry */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider mb-2">
                  3. Phone Number / WhatsApp <span className="text-[#C5A059]">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="e.g. +234 803 123 4567"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors({ ...errors, phone: '' });
                  }}
                  className={`w-full bg-[#1F1F26] border rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors ${
                    errors.phone
                      ? 'border-red-500 focus:border-red-500'
                      : 'border-[#33333F] focus:border-[#C5A059]'
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" /> {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider mb-2">
                  4. Type of Enquiry <span className="text-[#C5A059]">*</span>
                </label>
                <select
                  name="enquiryType"
                  value={enquiryType}
                  onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
                  className="w-full bg-[#1F1F26] border border-[#33333F] focus:border-[#C5A059] rounded-lg px-4 py-3 text-sm text-white focus:outline-none transition-colors"
                >
                  {enquiryTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#1C1C22] text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Grid Row 3: Product of Interest & Preferred Budget */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="sm:col-span-1">
                <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider mb-2">
                  5. Product / Service of Interest <span className="text-stone-500 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  name="productOrService"
                  placeholder="e.g. Emerald Velvet Agbada"
                  value={productOrService}
                  onChange={(e) => setProductOrService(e.target.value)}
                  className="w-full bg-[#1F1F26] border border-[#33333F] focus:border-[#C5A059] rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider mb-2">
                  6. Preferred Budget <span className="text-stone-500 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  name="preferredBudget"
                  placeholder="e.g. ₦80,000 - ₦150,000 / $200"
                  value={preferredBudget}
                  onChange={(e) => setPreferredBudget(e.target.value)}
                  className="w-full bg-[#1F1F26] border border-[#33333F] focus:border-[#C5A059] rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider mb-2">
                  7. Quantity Required <span className="text-stone-500 font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  name="quantityRequired"
                  placeholder="e.g. 1 outfit / 12 yards"
                  value={quantityRequired}
                  onChange={(e) => setQuantityRequired(e.target.value)}
                  className="w-full bg-[#1F1F26] border border-[#33333F] focus:border-[#C5A059] rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Row 4: Message or Enquiry Details */}
            <div>
              <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider mb-2">
                8. Message or Enquiry Details <span className="text-[#C5A059]">*</span>
              </label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Please describe your specific requirements (e.g., event date, desired color scheme, body measurement notes, or fabric queries)..."
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors({ ...errors, message: '' });
                }}
                className={`w-full bg-[#1F1F26] border rounded-lg px-4 py-3 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors resize-y ${
                  errors.message
                    ? 'border-red-500 focus:border-red-500'
                    : 'border-[#33333F] focus:border-[#C5A059]'
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                </p>
              )}
            </div>

            {/* Row 5: Preferred Contact Method */}
            <div>
              <label className="block text-xs font-medium text-stone-300 uppercase tracking-wider mb-2">
                9. Preferred Contact Method
              </label>
              <div className="grid grid-cols-3 gap-3">
                {(['WhatsApp', 'Phone', 'Email'] as ContactMethod[]).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPreferredContactMethod(method)}
                    className={`py-2.5 px-3 rounded-lg text-xs font-medium transition-all border flex items-center justify-center gap-2 ${
                      preferredContactMethod === method
                        ? 'bg-[#C5A059] text-[#0A0A0C] border-[#C5A059] font-semibold'
                        : 'bg-[#1F1F26] text-stone-300 border-[#33333F] hover:border-stone-500'
                    }`}
                  >
                    {method === 'WhatsApp' && <MessageCircle className="w-3.5 h-3.5" />}
                    <span>{method}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-[#26262F] flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-stone-400 font-light">
                Your data is stored securely in our enterprise database. We do not share your contact details.
              </p>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-md text-xs font-semibold uppercase tracking-wider text-[#0A0A0C] bg-[#C5A059] hover:bg-[#D4AF37] disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md active:scale-95 whitespace-nowrap shrink-0"
              >
                {isSubmitting ? (
                  <div className="w-4 h-4 border-2 border-[#0A0A0C] border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                <span>{isSubmitting ? 'Registering Enquiry...' : 'Submit Enquiry'}</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </section>
  );
}
