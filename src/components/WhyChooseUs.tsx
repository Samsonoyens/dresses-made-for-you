import { Sparkles, Palette, ShieldCheck, HeartHandshake, FileText } from 'lucide-react';
import { WHY_CHOOSE_US_DATA } from '../data/mockData';

export default function WhyChooseUs() {
  const icons = [Palette, ShieldCheck, HeartHandshake, FileText];

  return (
    <section className="py-20 lg:py-24 bg-[#F5F2EB] text-[#141414] border-t border-[#E5DFD1]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C5A059] font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The LookUnik Advantage</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#121214] tracking-tight">
            Why Choose <span className="italic">LookUnik Enterprises</span>
          </h2>
          <p className="mt-3 text-base text-stone-600 font-light leading-relaxed">
            Our honest reputation rests on dependable craftsmanship, respect for fine textiles, and personalized attention for every customer.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US_DATA.map((benefit, idx) => {
            const Icon = icons[idx] || Sparkles;
            return (
              <div
                key={idx}
                className="p-7 rounded-xl bg-white border border-[#E2DBD0] hover:border-[#C5A059] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-[#FAF8F5] border border-[#C5A059]/40 flex items-center justify-center text-[#997736] mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#141414] mb-2.5">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-stone-600 font-light leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400 font-mono">
                  <span>Pillar 0{idx + 1}</span>
                  <span className="text-[#C5A059]">Verified standard</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
