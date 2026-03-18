import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GALLERY_IMAGES } from '../utils/data';
import { X, ZoomIn } from 'lucide-react';

export default function Gallery() {
  const ref = useScrollReveal();
  const [lightbox, setLightbox] = useState(null);

  return (
    <section id="gallery" ref={ref} className="py-24 lg:py-32 bg-cream-50 dark:bg-chai-950">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="reveal text-chai-500 dark:text-chai-400 text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            Visual Journey
          </p>
          <h2 className="reveal reveal-delay-1 font-display font-black text-chai-900 dark:text-cream-100"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
            The Dum Chai World
          </h2>
        </div>

        {/* Masonry-like grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {GALLERY_IMAGES.map((img, idx) => (
            <div
              key={img.id}
              className="reveal break-inside-avoid group relative overflow-hidden rounded-2xl cursor-pointer"
              style={{ transitionDelay: `${(idx % 4) * 0.07}s` }}
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-chai-950/0 group-hover:bg-chai-950/40 transition-all duration-300 flex items-center justify-center">
                <ZoomIn
                  size={32}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
            aria-label="Close"
          >
            <X size={20} />
          </button>
          <img
            src={lightbox.src.replace('w=800', 'w=1400')}
            alt={lightbox.alt}
            className="max-w-full max-h-[90vh] rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}
