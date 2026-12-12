import { Phone, Mail, MapPin, Instagram, Facebook, ShieldCheck } from 'lucide-react';
import { BusinessConfig } from '../types';

interface FooterProps {
  config: BusinessConfig;
  onOpenPrivacy: () => void;
  onOpenTerms: () => void;
  onOpenAdmin: () => void;
}

export default function Footer({
  config,
  onOpenPrivacy,
  onOpenTerms,
  onOpenAdmin,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0A0A0C] text-white border-t border-[#1F1F24] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#1A1A20]">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#18181D] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059]">
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 3 L12 21 L18 3" />
                  <path d="M8 15 L16 15" />
                  <circle cx="12" cy="5" r="1.5" fill="#C5A059" />
                </svg>
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-white">
                LookUnik
              </span>
            </div>

            <p className="font-serif italic text-xs text-[#C5A059]">
              “{config.slogan}”
            </p>

            <p className="text-xs text-stone-400 font-light leading-relaxed max-w-sm">
              LookUnik Textiles and Clothing Enterprise is dedicated to fine bespoke African couture, modern ready-to-wear styling, authentic fabric sourcing, and attentive customer service.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={config.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#18181E] border border-[#2B2B36] text-stone-300 hover:text-[#C5A059] hover:border-[#C5A059] flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
              <a
                href={config.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#18181E] border border-[#2B2B36] text-stone-300 hover:text-[#C5A059] hover:border-[#C5A059] flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a
                href={config.socials.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full bg-[#18181E] border border-[#2B2B36] text-stone-300 hover:text-[#C5A059] hover:border-[#C5A059] flex items-center justify-center transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.89 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3 15.67 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.33V8.81a8.23 8.23 0 0 0 3.91 1.05v-3.17Z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-widest text-[#C5A059]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <a href="#home" className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#collections" className="hover:text-white transition-colors">
                  Our Collections
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">
                  Fashion Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Featured Collections & Services (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-widest text-[#C5A059]">
              Collections & Offerings
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>Traditional & African Wear</li>
              <li>Ready-to-Wear Outfits</li>
              <li>Authentic African Wax & Swiss Lace</li>
              <li>Men's Bespoke Tailoring</li>
              <li>Women's Couture Separates</li>
              <li>Bulk Corporate & Event Orders</li>
            </ul>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-mono tracking-widest text-[#C5A059]">
              Studio Information
            </h4>
            <ul className="space-y-2 text-xs text-stone-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                <span>{config.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <a href={`tel:${config.phoneDial}`} className="hover:text-white transition-colors">
                  {config.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <a href={`mailto:${config.email}`} className="hover:text-white transition-colors">
                  {config.email}
                </a>
              </li>
            </ul>
            <div className="pt-2 text-[11px] text-stone-500">
              Hours: {config.studioHours}
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© {currentYear} {config.brandName}. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <button
              onClick={onOpenPrivacy}
              className="hover:text-stone-300 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={onOpenTerms}
              className="hover:text-stone-300 transition-colors"
            >
              Terms & Conditions
            </button>
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1 text-stone-400 hover:text-[#C5A059] transition-colors"
              title="Enterprise Admin Portal"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Admin Access</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
