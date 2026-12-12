import { ArrowRight, MessageSquare, Sparkles, Scissors, Gem, Award } from 'lucide-react';
import { HERO_IMAGE } from '../data/mockData';

interface HeroProps {
  onExploreCollections: () => void;
  onMakeEnquiry: () => void;
}

export default function Hero({ onExploreCollections, onMakeEnquiry }: HeroProps) {
  return (
    <section id="home" className="relative bg-[#0F0F12] text-white overflow-hidden">
      {/* Background radial atmosphere */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#C5A059]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Hero Split Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 z-10">
            {/* Brand Kicker */}
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C5A059] font-medium">
              <Sparkles className="w-4 h-4 text-[#C5A059]" />
              <span>Haute Couture & Heritage Textiles</span>
              <span className="text-stone-600">·</span>
              <span className="text-stone-400">Lagos Atelier</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white leading-[1.12] [text-wrap:balance]">
              Discover Your Style.{' '}
              <span className="gold-gradient-text block italic font-normal">
                Express Your Uniqueness.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-stone-300 font-light leading-relaxed max-w-2xl">
              Welcome to LookUnik Textiles and Clothing Enterprise, where style meets quality and every outfit tells a story. Explore fashion, textiles, and clothing designed to help you stand out.
            </p>

            {/* Two Call-to-Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onExploreCollections}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold text-[#0A0A0C] bg-[#C5A059] hover:bg-[#D4AF37] rounded-md transition-all shadow-md hover:shadow-xl active:scale-95 whitespace-nowrap shrink-0 group"
              >
                <span>Explore Our Collections</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onMakeEnquiry}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-stone-200 hover:text-white bg-[#1A1A1E] hover:bg-[#25252A] border border-[#333338] hover:border-[#C5A059]/60 rounded-md transition-all active:scale-95 whitespace-nowrap shrink-0"
              >
                <MessageSquare className="w-4 h-4 text-[#C5A059]" />
                <span>Make an Enquiry</span>
              </button>
            </div>

            {/* Slogan Badge */}
            <div className="pt-4 border-t border-[#26262B] flex items-center gap-3 text-xs text-stone-400">
              <span className="text-[#C5A059] font-serif italic text-sm">“Your Style, Your Identity, Your Uniqueness.”</span>
            </div>
          </div>

          {/* Right Column: Hero Visual Photo */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative gold hairline outline */}
              <div className="absolute -inset-2 rounded-2xl border border-[#C5A059]/30 pointer-events-none transform translate-x-2 translate-y-2 hidden sm:block" />

              <div className="relative rounded-xl overflow-hidden bg-[#18181B] border border-[#2B2B30] shadow-2xl aspect-[4/5] group">
                <img
                  src={HERO_IMAGE}
                  alt="LookUnik African tailored contemporary luxury fashion"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="eager"
                />

                {/* Scrim overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-transparent to-transparent opacity-80" />

                {/* Floating caption card */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-lg bg-[#141417]/90 backdrop-blur-md border border-[#C5A059]/30 text-white shadow-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#C5A059] font-medium">Bespoke Couture</p>
                      <h4 className="font-serif text-lg font-semibold text-white">Signature Contemporary Ankara Suit</h4>
                    </div>
                    <span className="text-xs text-stone-400 font-mono">2026 Edition</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 4-Item Feature Strip below Hero */}
        <div className="mt-16 pt-8 border-t border-[#222227] grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-[#18181D] text-[#C5A059] border border-[#2D2D33] shrink-0">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Custom Tailoring</h4>
              <p className="text-xs text-stone-400 mt-0.5">Millimeter-precise made to measure cuts</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-[#18181D] text-[#C5A059] border border-[#2D2D33] shrink-0">
              <Gem className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Authentic Fabrics</h4>
              <p className="text-xs text-stone-400 mt-0.5">Premium wax prints, laces, and brocades</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-[#18181D] text-[#C5A059] border border-[#2D2D33] shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Quality Guaranteed</h4>
              <p className="text-xs text-stone-400 mt-0.5">Durable hems, vibrant colors, rich feel</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-[#18181D] text-[#C5A059] border border-[#2D2D33] shrink-0">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-white">Direct Enquiry & WhatsApp</h4>
              <p className="text-xs text-stone-400 mt-0.5">Fast, friendly personal customer service</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
