import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import TestimonialCard from './TestimonialCard';
import { TESTIMONIALS } from '../utils/data';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  const ref = useScrollReveal();

  return (
    <section id="testimonials" ref={ref} className="py-24 lg:py-32 bg-white dark:bg-chai-900/30">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="reveal text-chai-500 dark:text-chai-400 text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            What People Say
          </p>
          <h2
            className="reveal reveal-delay-1 font-display font-black text-chai-900 dark:text-cream-100 leading-tight"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Loved Across India
          </h2>
          <p className="reveal reveal-delay-2 text-chai-600 dark:text-chai-400 mt-4 max-w-md mx-auto">
            Real words from our guests — the people who matter most to us.
          </p>
        </div>

        {/* Big quote decoration */}
        <div className="reveal reveal-delay-1 flex justify-center mb-8 opacity-10">
          <Quote size={80} className="text-chai-800 dark:text-cream-200" />
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.id}
              className="reveal"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <TestimonialCard testimonial={t} />
            </div>
          ))}
        </div>

        {/* Rating summary */}
        <div className="reveal mt-14 text-center">
          <div className="inline-flex flex-col items-center gap-2 bg-chai-50 dark:bg-chai-900 border border-chai-100 dark:border-chai-800 rounded-3xl px-10 py-6">
            <span className="font-display font-black text-5xl text-chai-800 dark:text-cream-100">4.9</span>
            <div className="flex gap-1">
              {[1,2,3,4,5].map(s => (
                <span key={s} className="text-gold-500 text-xl">★</span>
              ))}
            </div>
            <p className="text-chai-600 dark:text-chai-400 text-sm">Average rating from 2,400+ reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}
