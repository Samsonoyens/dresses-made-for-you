import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Instagram,
  Facebook,
  MessageCircle,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { BusinessConfig } from '../types';

interface ContactSectionProps {
  config: BusinessConfig;
  onOpenEnquiry: () => void;
}

export default function ContactSection({ config, onOpenEnquiry }: ContactSectionProps) {
  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#141414] border-t border-[#E7E2D6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C5A059] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Connect with Our Atelier</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#121214] tracking-tight leading-tight">
            Visit Our Showroom or <span className="italic">Reach Out Directly</span>
          </h2>
          <p className="mt-3 text-base text-stone-600 font-light leading-relaxed">
            We welcome personal consultations, fitting visits, and inquiries from anywhere in the world. Contact details are easily configurable for company administration.
          </p>
        </div>

        {/* Contact Info Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          
          {/* Phone */}
          <div className="p-6 rounded-xl bg-white border border-[#E5DFD1] shadow-sm hover:border-[#C5A059] transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#C5A059]/40 flex items-center justify-center text-[#997736] mb-4">
              <Phone className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-medium text-[#141414] mb-1">Telephone Support</h3>
            <p className="text-xs text-stone-500 mb-3">Direct calls during studio hours</p>
            <a
              href={`tel:${config.phoneDial}`}
              className="text-sm font-semibold text-stone-900 hover:text-[#997736] transition-colors block"
            >
              {config.phoneDisplay}
            </a>
          </div>

          {/* WhatsApp */}
          <div className="p-6 rounded-xl bg-white border border-[#E5DFD1] shadow-sm hover:border-[#25D366] transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#EBFBF1] border border-[#25D366]/40 flex items-center justify-center text-[#25D366] mb-4">
              <MessageCircle className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-medium text-[#141414] mb-1">WhatsApp Instant</h3>
            <p className="text-xs text-stone-500 mb-3">Quick inquiries & fabric swatches</p>
            <a
              href={`https://wa.me/${config.whatsAppNumber}?text=${encodeURIComponent(
                'Hello LookUnik Textiles and Clothing Enterprise. I would like to make an enquiry about your clothing and fashion products.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#1F9D4D] hover:underline flex items-center gap-1.5"
            >
              <span>{config.whatsAppDisplay}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Email */}
          <div className="p-6 rounded-xl bg-white border border-[#E5DFD1] shadow-sm hover:border-[#C5A059] transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#C5A059]/40 flex items-center justify-center text-[#997736] mb-4">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-medium text-[#141414] mb-1">Official Email</h3>
            <p className="text-xs text-stone-500 mb-3">Corporate & detailed specs</p>
            <a
              href={`mailto:${config.email}?subject=LookUnik%20Fashion%20Enquiry`}
              className="text-sm font-semibold text-stone-900 hover:text-[#997736] transition-colors break-all"
            >
              {config.email}
            </a>
          </div>

          {/* Working Hours */}
          <div className="p-6 rounded-xl bg-white border border-[#E5DFD1] shadow-sm hover:border-[#C5A059] transition-colors">
            <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#C5A059]/40 flex items-center justify-center text-[#997736] mb-4">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="font-serif text-lg font-medium text-[#141414] mb-1">Atelier Hours</h3>
            <p className="text-xs text-stone-500 mb-3">Studio consultations & fittings</p>
            <p className="text-xs text-stone-800 font-medium leading-relaxed">
              {config.studioHours}
            </p>
          </div>

        </div>

        {/* Address and Interactive Studio Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          <div className="lg:col-span-7 bg-white rounded-xl p-8 border border-[#E5DFD1] shadow-sm flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#997736]">
                <MapPin className="w-4 h-4 text-[#C5A059]" />
                <span>Showroom & Atelier Address</span>
              </div>
              <h3 className="font-serif text-2xl font-medium text-[#141414]">
                {config.brandName}
              </h3>
              <p className="text-base text-stone-700 font-light leading-relaxed max-w-xl">
                {config.address}
              </p>
              <div className="pt-2 text-xs text-stone-500 space-y-1">
                <p>• Valet parking and secure studio reception on site.</p>
                <p>• Private VIP consultations available upon appointment request.</p>
                <p>• International DHL & FedEx global delivery options for all orders.</p>
              </div>
            </div>

            <div className="pt-8 border-t border-stone-100 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-xs text-stone-500 block mb-1">Follow our official channels:</span>
                <div className="flex items-center gap-3">
                  <a
                    href={config.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#DDD5C7] text-stone-700 hover:text-[#C5A059] hover:border-[#C5A059] flex items-center justify-center transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={config.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#DDD5C7] text-stone-700 hover:text-[#C5A059] hover:border-[#C5A059] flex items-center justify-center transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                  <a
                    href={config.socials.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full bg-[#FAF8F5] border border-[#DDD5C7] text-stone-700 hover:text-[#C5A059] hover:border-[#C5A059] flex items-center justify-center transition-colors"
                    aria-label="TikTok"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.89 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3 15.67 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.33V8.81a8.23 8.23 0 0 0 3.91 1.05v-3.17Z" />
                    </svg>
                  </a>
                </div>
              </div>

              <button
                onClick={onOpenEnquiry}
                className="px-5 py-2.5 rounded-md text-xs font-semibold uppercase tracking-wider text-[#0A0A0C] bg-[#C5A059] hover:bg-[#D4AF37] transition-colors shadow-sm"
              >
                Send Showroom Enquiry
              </button>
            </div>
          </div>

          {/* Interactive Showroom Map Representation */}
          <div className="lg:col-span-5 rounded-xl overflow-hidden border border-[#E5DFD1] bg-[#141418] text-white p-7 flex flex-col justify-between shadow-md relative">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#C5A059] font-medium block">
                Studio Location & Appointments
              </span>
              <h4 className="font-serif text-2xl font-medium text-white">
                Book a Private Fitting
              </h4>
              <p className="text-sm text-stone-300 font-light leading-relaxed">
                Step into our Victoria Island atelier for an uninterrupted bespoke fitting session, tactile examination of premium fabric bolts, and personal garment measurements.
              </p>
            </div>

            <div className="my-6 p-4 rounded-lg bg-[#1F1F26] border border-[#2B2B36] text-xs text-stone-300 space-y-2">
              <div className="flex items-center justify-between text-stone-400">
                <span>Appointment Duration:</span>
                <span className="text-white font-mono">45–60 Mins</span>
              </div>
              <div className="flex items-center justify-between text-stone-400">
                <span>Fabric Swatches:</span>
                <span className="text-white">Complimentary</span>
              </div>
              <div className="flex items-center justify-between text-stone-400">
                <span>Virtual Video Fitting:</span>
                <span className="text-[#DFB76C]">Available via WhatsApp</span>
              </div>
            </div>

            <a
              href={`https://wa.me/${config.whatsAppNumber}?text=${encodeURIComponent(
                'Hello LookUnik. I would like to schedule a private fitting appointment or studio visit.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-md text-xs font-semibold uppercase tracking-wider bg-[#25D366] text-black hover:bg-[#20BE5B] transition-colors shadow"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>Book Appointment on WhatsApp</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
