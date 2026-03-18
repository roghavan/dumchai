import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { BEST_SELLERS } from '../utils/data';
import { Star, ArrowRight } from 'lucide-react';

export default function Specials() {
  const ref = useScrollReveal();

  return (
    <section
      id="specials"
      ref={ref}
      className="py-24 lg:py-32 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #321d0a 0%, #6e431b 50%, #321d0a 100%)' }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-chai-600/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <div className="reveal inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-gold-400/30 bg-gold-400/10">
            <Star size={12} className="text-gold-400 fill-gold-400" />
            <span className="text-gold-300 text-xs font-semibold tracking-[0.2em] uppercase">
              Most Loved
            </span>
          </div>
          <h2 className="reveal reveal-delay-1 font-display font-black text-cream-50 leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Our Best Sellers
          </h2>
          <p className="reveal reveal-delay-2 text-cream-300/70 mt-4 max-w-md mx-auto">
            Curated from hundreds of orders — these are the cups that keep our guests coming back.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BEST_SELLERS.map((item, idx) => (
            <article
              key={item.id}
              className="reveal group rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-gold-400/30 transition-all duration-300"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-chai-950/60 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-1 bg-gold-500/90 text-white text-[0.65rem] font-bold px-2.5 py-1 rounded-full">
                  <Star size={9} className="fill-white" />
                  Top Pick
                </div>
              </div>

              {/* Body */}
              <div className="p-5">
                <h3 className="font-display font-bold text-cream-100 text-base mb-1">{item.name}</h3>
                <p className="text-cream-300/60 text-xs line-clamp-2 leading-relaxed mb-3">{item.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-gold-400 font-bold">{item.price}</span>
                  <button className="w-8 h-8 rounded-full bg-white/10 hover:bg-gold-500/80 flex items-center justify-center transition-colors group/btn">
                    <ArrowRight size={14} className="text-cream-200 group-hover/btn:text-white" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
