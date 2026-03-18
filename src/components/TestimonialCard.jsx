import React from 'react';
import { Star } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  const { name, role, review, rating, avatar } = testimonial;

  return (
    <article className="card-hover bg-white dark:bg-chai-900 border border-chai-100 dark:border-chai-800 rounded-3xl p-6 flex flex-col gap-4 shadow-sm">
      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} size={14} className="text-gold-500 fill-gold-500" />
        ))}
      </div>

      {/* Review */}
      <p className="text-chai-700 dark:text-chai-300 text-sm leading-relaxed flex-1 italic">
        &ldquo;{review}&rdquo;
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 pt-2 border-t border-chai-100 dark:border-chai-800">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-chai-500 to-chai-700 flex items-center justify-center text-cream-100 font-bold text-sm flex-shrink-0">
          {avatar}
        </div>
        <div>
          <p className="font-semibold text-chai-900 dark:text-cream-100 text-sm">{name}</p>
          <p className="text-chai-500 dark:text-chai-400 text-xs">{role}</p>
        </div>
      </div>
    </article>
  );
}
