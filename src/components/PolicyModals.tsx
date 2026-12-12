import { X, ShieldCheck, FileText } from 'lucide-react';
import { BusinessConfig } from '../types';

interface PolicyModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
  config: BusinessConfig;
}

export default function PolicyModals({ type, onClose, config }: PolicyModalProps) {
  if (!type) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-[#141418] border border-[#2B2B33] rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 text-white shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 text-stone-400 hover:text-white rounded-md hover:bg-stone-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {type === 'privacy' ? (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#C5A059]">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-xs uppercase font-mono tracking-widest">Enterprise Privacy</span>
            </div>
            <h3 className="font-serif text-2xl font-medium text-white">
              Privacy Policy
            </h3>
            <div className="text-xs text-stone-300 space-y-3 font-light leading-relaxed">
              <p>
                At <strong>{config.brandName}</strong>, we respect your privacy regarding any personal information collected through our website, enquiry forms, and WhatsApp consultations.
              </p>
              <h4 className="text-white font-medium text-sm pt-2">1. Information We Collect</h4>
              <p>
                We collect information you choose to provide directly to us: your full name, email address, telephone/WhatsApp contact, garment measurements, and specific styling preferences.
              </p>
              <h4 className="text-white font-medium text-sm pt-2">2. How We Use Your Information</h4>
              <p>
                We use your details solely to respond to your fashion and textile inquiries, arrange bespoke fitting sessions, provide pricing quotes, and coordinate deliveries. We do not sell or rent your personal contact information to third parties.
              </p>
              <h4 className="text-white font-medium text-sm pt-2">3. Data Security & Retention</h4>
              <p>
                Enquiry records and sizing dimensions are maintained securely for order fulfillment and repeat bespoke tailoring requests. You may request deletion of your information at any time by contacting{' '}
                <a href={`mailto:${config.email}`} className="text-[#C5A059] underline">
                  {config.email}
                </a>.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#C5A059]">
              <FileText className="w-5 h-5" />
              <span className="text-xs uppercase font-mono tracking-widest">Client Agreement</span>
            </div>
            <h3 className="font-serif text-2xl font-medium text-white">
              Terms & Conditions
            </h3>
            <div className="text-xs text-stone-300 space-y-3 font-light leading-relaxed">
              <p>
                Welcome to <strong>{config.brandName}</strong>. By submitting an enquiry or engaging our tailoring and textile services, you agree to the following business terms.
              </p>
              <h4 className="text-white font-medium text-sm pt-2">1. Bespoke Orders & Measurements</h4>
              <p>
                Made-to-measure tailoring commences once fabric selections, silhouette designs, and initial production deposits are confirmed. Sizing alterations are accommodated within our fitting window to ensure optimal satisfaction.
              </p>
              <h4 className="text-white font-medium text-sm pt-2">2. Fabric Availability</h4>
              <p>
                Authentic African prints, brocades, and imported laces are subject to seasonal batch availability. In the rare event a specific print is exhausted, our styling desk will provide equivalent premium alternatives.
              </p>
              <h4 className="text-white font-medium text-sm pt-2">3. Delivery & Dispatch</h4>
              <p>
                Turnaround timelines for custom outfits vary depending on embroidery complexity (typically 7–14 business days). Expedited production is available upon consultation.
              </p>
            </div>
          </div>
        )}

        <div className="pt-6 mt-6 border-t border-[#22222B] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold uppercase tracking-wider text-black bg-[#C5A059] hover:bg-[#D4AF37] rounded-md transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
