import React from 'react';
import { Plus } from 'lucide-react';

const BADGE_COLORS = {
  Bestseller: 'bg-amber-500 text-white',
  Regional:   'bg-teal-600 text-white',
  'Immunity+':'bg-green-600 text-white',
  Premium:    'bg-chai-700 text-cream-100',
  'Crowd Fav':'bg-rose-500 text-white',
  '🌶 Spicy': 'bg-red-600 text-white',
  Signature:  'bg-gold-600 text-white',
  Seasonal:   'bg-sky-600 text-white',
  New:        'bg-violet-600 text-white',
};

export default function MenuCard({ item }) {
  const { name, desc, price, badge, img, category } = item;
  const badgeClass = BADGE_COLORS[badge] || 'bg-chai-600 text-white';

  return (
    <article className="card-hover group rounded-3xl overflow-hidden bg-white dark:bg-chai-900 border border-chai-100 dark:border-chai-800 shadow-sm">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={img}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        {badge && (
          <span className={`absolute top-3 left-3 text-[0.65rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${badgeClass}`}>
            {badge}
          </span>
        )}
        <span className="absolute top-3 right-3 text-[0.65rem] font-medium text-cream-100 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full">
          {category}
        </span>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-chai-900 dark:text-cream-100 text-lg leading-snug">
            {name}
          </h3>
          <span className="font-bold text-chai-600 dark:text-chai-400 text-base whitespace-nowrap">{price}</span>
        </div>
        <p className="text-chai-600 dark:text-chai-400 text-sm leading-relaxed line-clamp-2 mb-4">{desc}</p>

        {/* Add CTA */}
        <button className="w-full flex items-center justify-center gap-2 bg-chai-800 hover:bg-chai-700 dark:bg-chai-700 dark:hover:bg-chai-600 text-cream-100 font-semibold text-sm py-2.5 rounded-xl transition-colors">
          <Plus size={16} />
          Add to Order
        </button>
      </div>
    </article>
  );
}
