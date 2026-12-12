import { ArrowUpRight, Sparkles, Check } from 'lucide-react';
import { COLLECTIONS_DATA } from '../data/mockData';
import { CollectionItem } from '../types';

interface FeaturedCollectionsProps {
  onSelectCollection: (collection: CollectionItem) => void;
}

export default function FeaturedCollections({ onSelectCollection }: FeaturedCollectionsProps) {
  return (
    <section id="collections" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#141414]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C5A059] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated LookUnik Collections</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#121214] tracking-tight leading-tight">
            Exquisite Outfits & <span className="italic">Authentic Textiles</span>
          </h2>
          <p className="mt-4 text-base text-stone-600 font-light leading-relaxed">
            From regal traditional silhouettes to sharp ready-to-wear pieces and luxurious raw fabrics, each collection reflects our passion for individuality and fine finishing.
          </p>
        </div>

        {/* 6-Card Collection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COLLECTIONS_DATA.map((col) => (
            <div
              key={col.id}
              className="group bg-white rounded-xl overflow-hidden border border-[#E7E2D6] hover:border-[#C5A059]/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image Container with subtle ratio and fallback */}
                <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  
                  {/* Subtle top badge for category */}
                  <div className="absolute top-4 left-4 bg-[#141417]/80 backdrop-blur-md px-3 py-1 rounded text-[11px] font-medium tracking-wide uppercase text-white border border-[#C5A059]/30">
                    {col.category}
                  </div>

                  {col.highlight && (
                    <div className="absolute top-4 right-4 bg-[#C5A059] px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-[#0A0A0C]">
                      {col.highlight}
                    </div>
                  )}
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <p className="text-xs font-serif italic text-[#C5A059] mb-1">{col.subtitle}</p>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#141414] tracking-tight group-hover:text-[#997736] transition-colors">
                    {col.title}
                  </h3>
                  <p className="mt-2 text-sm text-stone-600 line-clamp-3 leading-relaxed font-light">
                    {col.description}
                  </p>

                  {/* Bullet features */}
                  <ul className="mt-4 space-y-1.5 border-t border-stone-100 pt-3">
                    {col.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-stone-500">
                        <Check className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-6 pb-6 pt-2">
                <button
                  onClick={() => onSelectCollection(col)}
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md text-xs font-semibold uppercase tracking-wider text-[#141414] bg-[#FAF8F5] hover:bg-[#C5A059] hover:text-[#0A0A0C] border border-[#DCD5C6] hover:border-[#C5A059] transition-all duration-200 active:scale-98 group/btn"
                >
                  <span>Enquire Now</span>
                  <ArrowUpRight className="w-4 h-4 text-stone-500 group-hover/btn:text-[#0A0A0C] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-xl bg-[#141417] text-white border border-[#2B2B30] flex flex-col md:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif text-xl sm:text-2xl font-medium text-white">
              Looking for a custom fabric or specialized pattern?
            </h4>
            <p className="text-sm text-stone-400 font-light">
              We source limited-edition luxury laces, guinea brocades, and wax prints on demand.
            </p>
          </div>
          <button
            onClick={() =>
              onSelectCollection({
                id: 'custom-fab',
                title: 'Bespoke Fabric Sourcing',
                subtitle: 'Custom Request',
                category: 'Raw Textiles',
                description: 'Custom textile sourcing inquiry',
                image: '',
                features: [],
                enquiryType: 'Fabrics and Textiles',
              })
            }
            className="px-6 py-3 text-xs uppercase tracking-wider font-semibold text-[#0A0A0C] bg-[#C5A059] hover:bg-[#D4AF37] rounded-md transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            Request Fabric Sourcing
          </button>
        </div>

      </div>
    </section>
  );
}
