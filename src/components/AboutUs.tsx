import { Sparkles, Shield, HeartHandshake, Compass, CheckCircle2 } from 'lucide-react';
import { TAILORING_IMAGE } from '../data/mockData';

export default function AboutUs() {
  const commitments = [
    {
      icon: Shield,
      title: 'Quality-First Materials',
      description:
        'We believe every great outfit begins with exceptional raw cloth. We hand-select premium textiles with rich textures, durable weaves, and authentic dyes that hold their brilliance over time.',
    },
    {
      icon: Sparkles,
      title: 'Creative & Bespoke Designs',
      description:
        'Fashion should reflect who you are. Our creative process harmonizes contemporary tailoring trends with timeless cultural heritage to create garments as unique as the individuals who wear them.',
    },
    {
      icon: HeartHandshake,
      title: 'Dedicated Customer Care',
      description:
        'From your first design consultation to the final hem and delivery, we treat your clothing with utmost reverence, ensuring clear communication, honest timelines, and attentive service.',
    },
    {
      icon: Compass,
      title: 'Customer Satisfaction',
      description:
        'Your confidence in our garments is our highest benchmark. We work closely with you through fittings, adjustments, and styling advice until your vision is completely realized.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F3EFEA] text-[#141414] border-y border-[#E4DDD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Craftsmanship Visual */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-xl overflow-hidden shadow-xl border border-[#D5CDBD] bg-stone-900 group aspect-[4/3] sm:aspect-square">
              <img
                src={TAILORING_IMAGE}
                alt="LookUnik master tailoring craftsmanship atelier"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="text-[11px] uppercase tracking-widest text-[#C5A059] font-medium block">
                  The Atelier Standard
                </span>
                <p className="font-serif text-lg font-medium text-white">
                  Precision measurement, artisanal cutting, and timeless tailoring.
                </p>
              </div>
            </div>
          </div>

          {/* Right Brand Introduction */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#C5A059] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About LookUnik Textiles and Clothing Enterprise</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#121214] tracking-tight leading-tight [text-wrap:balance]">
              Where Style Meets Quality and <span className="italic">Every Outfit Tells a Story</span>
            </h2>

            <div className="space-y-4 text-stone-700 text-base font-light leading-relaxed">
              <p>
                LookUnik Textiles and Clothing Enterprise was born from a singular passion: creating distinctive, high-quality clothing and curating premium textiles that empower individuals to express their authentic selves with confidence.
              </p>
              <p>
                In a world of mass-produced fashion, LookUnik stands for the beauty of individuality. We understand that what you wear is your voice before you speak. Whether it is an imposing traditional Agbada for a sacred celebration, a sharply tailored suit for the boardroom, or luxury raw fabric for a personal creation, our purpose is to help you stand out with elegance and poise.
              </p>
            </div>

            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5 text-sm text-stone-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Bespoke made-to-measure tailoring</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-stone-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Premium authentic African prints & textiles</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-stone-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Modern executive ready-to-wear pieces</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-stone-800 font-medium">
                <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>One-on-one personal styling consultations</span>
              </div>
            </div>

            <div className="pt-2 text-xs text-stone-500 italic">
              "Your Style, Your Identity, Your Uniqueness." — LookUnik Brand Slogan
            </div>
          </div>

        </div>

        {/* 4 Pillars of Commitment */}
        <div className="mt-20 pt-16 border-t border-[#DFD7C7]">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#121214]">
              Our Enduring Commitments to You
            </h3>
            <p className="mt-2 text-sm text-stone-600 font-light">
              Built on transparency, respect for craft, and attentive client relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commitments.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-xl bg-white border border-[#E5DFD1] shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#FAF8F5] border border-[#C5A059]/40 flex items-center justify-center text-[#997736] mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-lg font-medium text-[#141414] mb-2">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
