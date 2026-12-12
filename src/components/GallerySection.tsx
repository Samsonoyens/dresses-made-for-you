import { useState } from 'react';
import { Sparkles, Maximize2, X, MessageSquare, Tag } from 'lucide-react';
import { GALLERY_DATA } from '../data/mockData';
import { GalleryItem } from '../types';

interface GallerySectionProps {
  onEnquireAboutLook: (title: string, category: string) => void;
}

export default function GallerySection({ onEnquireAboutLook }: GallerySectionProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'traditional' | 'ready-to-wear' | 'fabrics' | 'tailoring'>('all');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Inspirations' },
    { id: 'traditional', label: 'African & Traditional' },
    { id: 'ready-to-wear', label: 'Ready-to-Wear' },
    { id: 'fabrics', label: 'Luxury Fabrics' },
    { id: 'tailoring', label: 'Tailoring Atelier' },
  ] as const;

  const filteredItems =
    activeTab === 'all'
      ? GALLERY_DATA
      : GALLERY_DATA.filter((item) => item.category === activeTab);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#141414]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C5A059] font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Fashion Gallery & Lookbook</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#121214] tracking-tight leading-tight">
              Visual Expressions of <span className="italic">Craft & Heritage</span>
            </h2>
            <p className="mt-3 text-base text-stone-600 font-light leading-relaxed">
              Explore recent bespoke creations, raw textile selections, and runway-inspired tailoring designed to inspire your personal style.
            </p>
          </div>

          {/* Interactive Filter Tabs (functional segmented controls per frontend design constitution) */}
          <div className="flex items-center gap-1.5 p-1 bg-[#EDE8DF] rounded-lg overflow-x-auto max-w-full">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                  activeTab === tab.id
                    ? 'bg-[#141417] text-white shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group relative rounded-xl overflow-hidden bg-stone-900 cursor-pointer aspect-[4/3] border border-[#E5DFD1] hover:border-[#C5A059] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                referrerPolicy="no-referrer"
                loading="lazy"
              />

              {/* Gradient scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Zoom hover affordance */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4 text-[#C5A059]" />
              </div>

              {/* Content overlay */}
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <div className="flex flex-wrap gap-1.5 mb-1.5">
                  {item.tags.map((tag, i) => (
                    <span key={i} className="text-[10px] uppercase tracking-wider text-[#C5A059] font-medium">
                      #{tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-serif text-lg font-medium text-white group-hover:text-[#DFB76C] transition-colors leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative bg-[#161619] border border-[#2E2E35] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/60 text-white hover:text-[#C5A059] flex items-center justify-center transition-colors border border-white/10"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image */}
            <div className="md:w-3/5 bg-black flex items-center justify-center max-h-80 md:max-h-none overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Modal Details & CTA */}
            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between text-white space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2 text-xs text-[#C5A059]">
                  {activeItem.tags.map((tag, i) => (
                    <span key={i} className="flex items-center gap-1 font-mono">
                      <Tag className="w-3 h-3" /> {tag}
                    </span>
                  ))}
                </div>

                <h3 className="font-serif text-2xl font-medium text-white leading-tight">
                  {activeItem.title}
                </h3>

                <p className="text-sm text-stone-300 font-light leading-relaxed">
                  {activeItem.description}
                </p>

                <div className="p-3.5 rounded-lg bg-[#202026] border border-[#2D2D38] text-xs text-stone-300 space-y-1">
                  <p className="font-medium text-[#C5A059]">Interested in this garment?</p>
                  <p>Our master tailors can recreate this look with your choice of fabric and bespoke measurements.</p>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-[#25252D]">
                <button
                  onClick={() => {
                    const title = activeItem.title;
                    const cat = activeItem.category;
                    setActiveItem(null);
                    onEnquireAboutLook(title, cat);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-md text-xs font-semibold uppercase tracking-wider text-[#0A0A0C] bg-[#C5A059] hover:bg-[#D4AF37] transition-colors shadow"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Enquire About This Look</span>
                </button>
                <button
                  onClick={() => setActiveItem(null)}
                  className="w-full py-2 text-xs text-stone-400 hover:text-white transition-colors"
                >
                  Close Preview
                </button>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
