import { Shirt, Scissors, Layers, Sparkles, Users, PackageCheck, ArrowRight, Check } from 'lucide-react';
import { SERVICES_DATA } from '../data/mockData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Shirt':
        return <Shirt className="w-5 h-5 text-[#C5A059]" />;
      case 'Scissors':
        return <Scissors className="w-5 h-5 text-[#C5A059]" />;
      case 'Layers':
        return <Layers className="w-5 h-5 text-[#C5A059]" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-[#C5A059]" />;
      case 'Users':
        return <Users className="w-5 h-5 text-[#C5A059]" />;
      case 'PackageCheck':
        return <PackageCheck className="w-5 h-5 text-[#C5A059]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#C5A059]" />;
    }
  };

  return (
    <section id="services" className="py-20 lg:py-28 bg-[#121215] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C5A059] font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Our Fashion & Textile Services</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-tight leading-tight">
            Tailored Solutions for <span className="gold-gradient-text italic font-normal">Individuals & Enterprises</span>
          </h2>
          <p className="mt-4 text-base text-stone-300 font-light leading-relaxed">
            Whether you are curating your private bespoke wardrobe, acquiring exclusive African textiles by the yard, or ordering coordinated ensembles for large groups, LookUnik delivers precision, elegance, and reliable turnaround.
          </p>
        </div>

        {/* 6-Card Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((srv) => (
            <div
              key={srv.id}
              className="group bg-[#1A1A1F] hover:bg-[#202026] rounded-xl p-7 border border-[#2B2B33] hover:border-[#C5A059]/60 transition-all duration-300 flex flex-col justify-between shadow-lg"
            >
              <div>
                {/* Icon & Tagline */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-lg bg-[#25252D] border border-[#383842] flex items-center justify-center group-hover:border-[#C5A059]/60 transition-colors">
                    {getIcon(srv.iconName)}
                  </div>
                  <span className="text-[11px] font-mono text-stone-400 uppercase tracking-wider">
                    Service 0{srv.id.replace('srv-', '')}
                  </span>
                </div>

                <p className="text-xs uppercase tracking-wider text-[#C5A059] font-medium mb-1">
                  {srv.tagline}
                </p>
                <h3 className="font-serif text-2xl font-medium text-white mb-3 group-hover:text-[#DFB76C] transition-colors">
                  {srv.title}
                </h3>
                <p className="text-sm text-stone-300 font-light leading-relaxed mb-6">
                  {srv.description}
                </p>

                {/* Deliverables */}
                <div className="border-t border-[#292930] pt-4 space-y-2 mb-6">
                  {srv.deliverables.map((del, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-stone-400">
                      <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onSelectService(srv)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-xs font-semibold uppercase tracking-wider text-[#0A0A0C] bg-[#C5A059] hover:bg-[#D4AF37] transition-all duration-200 active:scale-98 group/btn shadow"
              >
                <span>Make an Enquiry</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
