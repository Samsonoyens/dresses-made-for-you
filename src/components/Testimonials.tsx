import { Star, Quote, Sparkles } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/mockData';

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-24 bg-[#141417] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C5A059] font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Client Perspectives</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white tracking-tight">
            Customer <span className="gold-gradient-text italic font-normal">Experiences</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-400 font-light leading-relaxed">
            Sample client feedback illustrating how our tailoring, fabric curation, and communication make a difference. (Customer reviews can be customized in the admin portal).
          </p>
        </div>

        {/* Testimonials 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="bg-[#1C1C22] p-8 rounded-xl border border-[#2B2B33] flex flex-col justify-between relative shadow-lg"
            >
              <Quote className="w-8 h-8 text-[#C5A059]/30 mb-4" />

              <p className="font-serif text-base text-stone-200 italic leading-relaxed mb-6 font-light">
                “{t.quote}”
              </p>

              <div>
                <div className="flex items-center gap-1 mb-3 text-[#C5A059]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#C5A059]" />
                  ))}
                </div>

                <div className="border-t border-[#2B2B33] pt-3 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-white">{t.author}</h4>
                    <p className="text-xs text-stone-400">{t.role}</p>
                  </div>
                  <span className="text-xs text-[#C5A059] font-mono">{t.city}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-xs text-stone-500">
            Have you worked with LookUnik? Send us your feedback with your order reference number via WhatsApp or Email.
          </p>
        </div>

      </div>
    </section>
  );
}
