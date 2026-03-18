import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { MapPin, Clock, Phone, Mail, ExternalLink } from 'lucide-react';

const LOCATIONS = [
  {
    id: 1,
    name: 'Fort, Mumbai',
    address: '12, Horniman Circle, Fort, Mumbai — 400 001',
    hours: 'Mon–Sun: 7:00 AM – 10:30 PM',
    phone: '+91 98200 12345',
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3773.969!2d72.8319!3d18.9322!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1c73a0ef05d%3A0x7cf7a9e4e4cf9c3f!2sHorniman%20Circle%2C%20Fort%2C%20Mumbai!5e0!3m2!1sen!2sin!4v1710000000000',
    flagship: true,
  },
  {
    id: 2,
    name: 'Koregaon Park, Pune',
    address: '5A, Lane 7, Koregaon Park, Pune — 411 001',
    hours: 'Mon–Sun: 8:00 AM – 10:00 PM',
    phone: '+91 98200 67890',
    mapSrc: null,
    flagship: false,
  },
  {
    id: 3,
    name: 'Indiranagar, Bangalore',
    address: '100 Feet Road, Indiranagar, Bangalore — 560 038',
    hours: 'Mon–Sun: 7:30 AM – 11:00 PM',
    phone: '+91 98200 54321',
    mapSrc: null,
    flagship: false,
  },
];

function InfoRow({ icon: Icon, text }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-lg bg-chai-100 dark:bg-chai-800 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={14} className="text-chai-700 dark:text-chai-300" />
      </div>
      <span className="text-chai-700 dark:text-chai-300 text-sm leading-relaxed">{text}</span>
    </div>
  );
}

export default function Location() {
  const ref = useScrollReveal();
  const flagship = LOCATIONS[0];

  return (
    <section id="location" ref={ref} className="py-24 lg:py-32 bg-cream-50 dark:bg-chai-950">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="reveal text-chai-500 dark:text-chai-400 text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            Find Us
          </p>
          <h2
            className="reveal reveal-delay-1 font-display font-black text-chai-900 dark:text-cream-100"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Visit Us
          </h2>
          <p className="reveal reveal-delay-2 text-chai-600 dark:text-chai-400 mt-4 max-w-md mx-auto">
            Three locations, one soul. Every outlet crafted to feel like a warm home.
          </p>
        </div>

        {/* Map + flagship info */}
        <div className="reveal grid lg:grid-cols-5 gap-8 mb-12 rounded-3xl overflow-hidden border border-chai-100 dark:border-chai-800 shadow-xl">
          {/* Map */}
          <div className="lg:col-span-3 h-72 lg:h-auto min-h-[320px]">
            <iframe
              title="Dum Chai India – Fort Mumbai"
              src={flagship.mapSrc}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '320px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Flagship details */}
          <div className="lg:col-span-2 bg-white dark:bg-chai-900 p-8 flex flex-col justify-center gap-5">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-gold-600 dark:text-gold-400 mb-1">
                ★ Flagship Store
              </span>
              <h3 className="font-display font-bold text-chai-900 dark:text-cream-100 text-2xl">
                {flagship.name}
              </h3>
            </div>

            <div className="flex flex-col gap-4">
              <InfoRow icon={MapPin} text={flagship.address} />
              <InfoRow icon={Clock} text={flagship.hours} />
              <InfoRow icon={Phone} text={flagship.phone} />
              <InfoRow icon={Mail} text="hello@dumchaiindia.com" />
            </div>

            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-chai-700 dark:text-chai-300 hover:text-chai-900 dark:hover:text-cream-100 font-semibold text-sm transition-colors"
            >
              Get Directions <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Other locations */}
        <div className="grid sm:grid-cols-2 gap-5">
          {LOCATIONS.slice(1).map((loc, idx) => (
            <div
              key={loc.id}
              className="reveal bg-white dark:bg-chai-900 border border-chai-100 dark:border-chai-800 rounded-2xl p-6 hover:border-chai-300 dark:hover:border-chai-600 transition-colors"
              style={{ transitionDelay: `${idx * 0.1}s` }}
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin size={16} className="text-chai-600 dark:text-chai-400" />
                <h3 className="font-display font-bold text-chai-900 dark:text-cream-100">{loc.name}</h3>
              </div>
              <div className="flex flex-col gap-3">
                <InfoRow icon={MapPin} text={loc.address} />
                <InfoRow icon={Clock} text={loc.hours} />
                <InfoRow icon={Phone} text={loc.phone} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
