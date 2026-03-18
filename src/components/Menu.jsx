import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import MenuCard from './MenuCard';
import { MENU_ITEMS, MENU_CATEGORIES } from '../utils/data';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const ref = useScrollReveal();

  const filtered = activeCategory === 'All'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(i => i.category === activeCategory);

  return (
    <section id="menu" ref={ref} className="py-24 lg:py-32 bg-white dark:bg-chai-900/30">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="reveal text-chai-500 dark:text-chai-400 text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            What We Brew
          </p>
          <h2 className="reveal reveal-delay-1 font-display font-black text-chai-900 dark:text-cream-100 leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            Our Menu
          </h2>
          <p className="reveal reveal-delay-2 text-chai-600 dark:text-chai-400 mt-4 max-w-lg mx-auto">
            Every item is crafted fresh — no pre-mixes, no shortcuts. Just honest Indian flavour.
          </p>
        </div>

        {/* Category Pills */}
        <div className="reveal reveal-delay-3 flex justify-center gap-2 flex-wrap mb-12">
          {MENU_CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`
                px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200
                ${activeCategory === cat
                  ? 'bg-chai-800 dark:bg-chai-600 text-cream-50 shadow-md scale-[1.04]'
                  : 'bg-chai-100 dark:bg-chai-800 text-chai-700 dark:text-chai-300 hover:bg-chai-200 dark:hover:bg-chai-700'}
              `}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              className="reveal"
              style={{ transitionDelay: `${(idx % 4) * 0.08}s` }}
            >
              <MenuCard item={item} />
            </div>
          ))}
        </div>

        {/* Order online CTAs */}
        <div className="reveal mt-14 flex flex-wrap justify-center gap-4">
          <p className="w-full text-center text-chai-600 dark:text-chai-400 text-sm mb-2">
            Order Online via your favourite platform
          </p>
          <a
            href="https://www.swiggy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold px-7 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.03] transition-all"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png"
              alt="Swiggy"
              className="h-5 w-auto brightness-0 invert"
              loading="lazy"
            />
            Order on Swiggy
          </a>
          <a
            href="https://www.zomato.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 bg-red-600 hover:bg-red-700 text-white font-bold px-7 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.03] transition-all"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/75/Zomato_logo.png"
              alt="Zomato"
              className="h-5 w-auto brightness-0 invert"
              loading="lazy"
            />
            Order on Zomato
          </a>
        </div>
      </div>
    </section>
  );
}
