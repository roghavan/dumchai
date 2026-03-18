import React, { useEffect, useRef } from 'react';
import { ChevronDown, ShoppingBag, UtensilsCrossed } from 'lucide-react';

export default function Hero() {
  const subtitleRef = useRef(null);

  // Simple typewriter for the subtitle
  useEffect(() => {
    const texts = [
      'Brewed with Tradition.',
      'Crafted with Love.',
      'Poured with Soul.',
    ];
    let ti = 0, ci = 0, deleting = false, timeout;

    const type = () => {
      const el = subtitleRef.current;
      if (!el) return;
      const current = texts[ti];

      if (!deleting) {
        el.textContent = current.slice(0, ++ci);
        if (ci === current.length) { deleting = true; timeout = setTimeout(type, 1800); return; }
      } else {
        el.textContent = current.slice(0, --ci);
        if (ci === 0) { deleting = false; ti = (ti + 1) % texts.length; }
      }
      timeout = setTimeout(type, deleting ? 40 : 80);
    };

    timeout = setTimeout(type, 600);
    return () => clearTimeout(timeout);
  }, []);

  const scrollTo = (id) =>
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=1600&q=85)',
      }}
      aria-label="Hero – Dum Chai India"
    >
      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-chai-950/75 via-chai-950/55 to-chai-950/80" />

      {/* Warm glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-chai-600/20 blur-[120px] rounded-full pointer-events-none" />

      {/* Decorative ring */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-white/[0.03] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-4xl mx-auto">
        {/* Label */}
        <div
          className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-chai-400/40 bg-chai-900/40 backdrop-blur-sm"
          style={{ animation: 'fadeUp 0.6s ease forwards', opacity: 0 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse-slow" />
          <span className="text-cream-200 text-xs font-medium tracking-[0.2em] uppercase">
            Premium Indian Chai Experience
          </span>
        </div>

        {/* Headline */}
        <h1
          className="font-display font-black text-cream-50 leading-[1.05] mb-4"
          style={{
            fontSize: 'clamp(2.8rem, 7vw, 6rem)',
            animation: 'fadeUp 0.8s 0.2s ease forwards',
            opacity: 0,
          }}
        >
          Where Every Cup<br />
          <span className="text-transparent bg-clip-text"
            style={{ backgroundImage: 'linear-gradient(135deg, #e5c07b 0%, #f59e0b 50%, #c8892a 100%)' }}>
            Tells a Story
          </span>
        </h1>

        {/* Typewriter */}
        <p
          className="text-cream-200/80 text-xl md:text-2xl font-light mb-10 h-8"
          style={{ animation: 'fadeUp 0.8s 0.4s ease forwards', opacity: 0 }}
        >
          <span ref={subtitleRef} />
          <span className="animate-pulse">|</span>
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          style={{ animation: 'fadeUp 0.8s 0.6s ease forwards', opacity: 0 }}
        >
          <a
            href="https://www.swiggy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2.5 btn-shimmer text-white font-bold px-8 py-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-[1.04] transition-all text-base"
          >
            <ShoppingBag size={18} className="group-hover:rotate-12 transition-transform" />
            Order Now
          </a>
          <button
            onClick={() => scrollTo('#menu')}
            className="flex items-center justify-center gap-2.5 bg-white/10 backdrop-blur-sm border border-white/25 text-cream-50 font-semibold px-8 py-4 rounded-full hover:bg-white/20 hover:border-white/40 transition-all text-base"
          >
            <UtensilsCrossed size={18} />
            View Menu
          </button>
        </div>

        {/* Stats bar */}
        <div
          className="mt-14 flex flex-wrap justify-center gap-8"
          style={{ animation: 'fadeUp 0.8s 0.8s ease forwards', opacity: 0 }}
        >
          {[
            { n: '50K+', label: 'Happy Customers' },
            { n: '6',    label: 'Signature Blends' },
            { n: '3',    label: 'Locations' },
            { n: '5★',   label: 'Avg Rating' },
          ].map(({ n, label }) => (
            <div key={label} className="text-center">
              <div className="font-display font-bold text-2xl text-gold-400">{n}</div>
              <div className="text-cream-300/70 text-xs tracking-wide uppercase mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll cue */}
      <button
        onClick={() => scrollTo('#about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream-200/60 hover:text-cream-100 transition-colors"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} className="animate-bounce" />
      </button>
    </section>
  );
}
