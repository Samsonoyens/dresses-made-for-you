import { useState } from 'react';
import { Menu, X, Phone, MessageSquare, ShieldCheck, Sparkles } from 'lucide-react';
import { BusinessConfig } from '../types';

interface NavbarProps {
  config: BusinessConfig;
  onOpenEnquiry: (type?: string, product?: string) => void;
  onOpenAdmin: () => void;
}

export default function Navbar({ config, onOpenEnquiry, onOpenAdmin }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Our Collections', href: '#collections' },
    { label: 'Our Services', href: '#services' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact Us', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#121214]/95 backdrop-blur-md border-b border-[#2A2A2E] text-white">
      {/* Top micro announcement bar */}
      <div className="bg-[#0A0A0C] border-b border-[#1F1F24] px-4 py-1.5 text-xs text-[#A8A29E]">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[#C5A059] font-medium flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> LookUnik Atelier & Showroom
            </span>
            <span className="hidden sm:inline text-stone-500">·</span>
            <span className="hidden sm:inline">Bespoke African Wear & Fine Textiles</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <a
              href={`tel:${config.phoneDial}`}
              className="flex items-center gap-1 text-stone-300 hover:text-[#C5A059] transition-colors"
            >
              <Phone className="w-3 h-3 text-[#C5A059]" />
              <span>{config.phoneDisplay}</span>
            </a>
            <span className="text-stone-600">|</span>
            <button
              onClick={onOpenAdmin}
              className="flex items-center gap-1 text-stone-400 hover:text-white transition-colors"
              title="Admin Portal"
            >
              <ShieldCheck className="w-3 h-3 text-[#C5A059]" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Top Bar Contract: 3 zones (Brand wordmark — Nav links — Primary action) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark & Icon */}
        <a href="#home" className="flex items-center gap-3 shrink-0 group">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1C1C20] to-[#0D0D0E] border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059] font-bold text-lg shadow-sm group-hover:border-[#C5A059] transition-colors">
            <svg
              className="w-6 h-6"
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
          <div className="flex flex-col">
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#C5A059] transition-colors">
              LookUnik
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-medium -mt-1">
              Textiles & Clothing
            </span>
          </div>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-300">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#C5A059] transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#C5A059] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action & Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onOpenEnquiry()}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0A0A0C] bg-[#C5A059] hover:bg-[#D4AF37] rounded-md transition-all duration-150 shadow-md hover:shadow-lg whitespace-nowrap shrink-0 active:scale-95"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Make an Enquiry</span>
          </button>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-stone-300 hover:text-white rounded-md hover:bg-stone-800 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#161619] border-b border-[#2A2A2E] px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 text-base font-medium text-stone-200 hover:text-[#C5A059] hover:bg-[#202024] rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-3 border-t border-[#26262B] space-y-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiry();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold uppercase tracking-wider text-[#0A0A0C] bg-[#C5A059] hover:bg-[#D4AF37] rounded-md transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Make an Enquiry</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs text-stone-400 hover:text-white bg-[#1F1F24] rounded-md transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <span>Admin Management Dashboard</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
