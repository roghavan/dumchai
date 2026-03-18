import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Leaf, Award, Heart, Users } from 'lucide-react';

const PILLARS = [
  { icon: Leaf,  title: 'Farm-to-Cup',     desc: 'Single-estate teas sourced directly from Assam, Darjeeling & Nilgiris.' },
  { icon: Award, title: 'Award Winning',   desc: 'Recognised as Best Chai Café at Food Street Awards 2024.' },
  { icon: Heart, title: 'Made with Love',  desc: 'Every cup brewed fresh to order — never pre-mixed, never rushed.' },
  { icon: Users, title: '50 000+ Guests',  desc: 'A community of chai lovers who return week after week.' },
];

export default function About() {
  const ref = useScrollReveal();

  return (
    <section id="about" ref={ref} className="py-24 lg:py-32 bg-cream-50 dark:bg-chai-950">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Image collage */}
          <div className="reveal relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=80"
                alt="Chai being poured"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              {/* Overlay card */}
              <div className="absolute bottom-5 left-5 right-5 bg-white/90 dark:bg-chai-900/90 backdrop-blur-md rounded-2xl p-4 flex items-center gap-4 shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-chai-500 to-chai-700 flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🫖</span>
                </div>
                <div>
                  <p className="font-display font-semibold text-chai-900 dark:text-cream-100 text-sm">Established 2019</p>
                  <p className="text-chai-600 dark:text-chai-300 text-xs mt-0.5">Mumbai, Maharashtra</p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-br from-chai-500 to-gold-500 flex flex-col items-center justify-center shadow-xl text-white text-center">
              <span className="font-display font-black text-lg leading-none">5★</span>
              <span className="text-[0.6rem] font-medium uppercase tracking-wide leading-none mt-0.5">Rating</span>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="reveal text-chai-500 dark:text-chai-400 text-sm font-semibold tracking-[0.2em] uppercase mb-3">
              Our Story
            </p>
            <h2 className="reveal reveal-delay-1 font-display font-black text-chai-900 dark:text-cream-100 leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              A Cup Rooted in<br />
              <span className="text-chai-600 dark:text-chai-400 italic">Indian Tradition</span>
            </h2>
            <p className="reveal reveal-delay-2 text-chai-700 dark:text-chai-300 leading-relaxed mb-5">
              Dum Chai India was born from a single obsession: to honour the art of the Indian <em>chaiwala</em> 
              — not as nostalgia, but as a living, breathing craft. Founded in 2019 in the bylanes of Mumbai,
              we set out to reintroduce India to its own greatest beverage, brewed with patience, premium
              ingredients and an uncompromising love of flavour.
            </p>
            <p className="reveal reveal-delay-3 text-chai-700 dark:text-chai-300 leading-relaxed mb-10">
              From Kashmiri Noon Chai to Nilgiri Cold Brew, each recipe draws from a regional Indian tradition 
              and is interpreted through a modern, quality-first lens. We believe great chai should never be rushed — 
              it should be <strong className="text-chai-800 dark:text-cream-200">dum brewed</strong>: slow, covered, 
              and full of soul.
            </p>

            {/* Pillars */}
            <div className="reveal reveal-delay-4 grid grid-cols-2 gap-4">
              {PILLARS.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="p-4 rounded-2xl bg-white dark:bg-chai-900 border border-chai-100 dark:border-chai-800 hover:border-chai-300 dark:hover:border-chai-600 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-chai-100 dark:bg-chai-800 flex items-center justify-center mb-2 group-hover:bg-chai-200 dark:group-hover:bg-chai-700 transition-colors">
                    <Icon size={16} className="text-chai-700 dark:text-chai-300" />
                  </div>
                  <p className="font-semibold text-chai-900 dark:text-cream-100 text-sm">{title}</p>
                  <p className="text-chai-600 dark:text-chai-400 text-xs mt-1 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
