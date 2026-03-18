import React from 'react';
import { NAV_LINKS } from '../utils/data';
import { Heart } from 'lucide-react';

const FOOTER_SECTIONS = [
  {
    title: 'Quick Links',
    links: NAV_LINKS.slice(0, 5),
  },
  {
    title: 'More',
    links: NAV_LINKS.slice(5),
  },
  {
    title: 'Order Online',
    links: [
      { label: 'Swiggy',   href: 'https://www.swiggy.com',  external: true },
      { label: 'Zomato',   href: 'https://www.zomato.com',  external: true },
      { label: 'WhatsApp', href: 'https://wa.me/919820012345?text=Hi%2C+I%27d+like+to+place+an+order+from+Dum+Chai+India!', external: true },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTo = (href) => {
    if (href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-chai-950 text-cream-200" aria-label="Site footer">

      {/* Top CTA band */}
      <div className="border-b border-chai-800">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="font-display font-bold text-cream-50 text-2xl mb-1">
              Ready for your next cup?
            </h3>
            <p className="text-chai-400 text-sm">Order fresh chai delivered to your door.</p>
          </div>
          <div className="flex gap-3 flex-wrap justify-center">
            <a
              href="https://www.swiggy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2.5 rounded-full text-sm transition-colors"
            >
              Order on Swiggy
            </a>
            <a
              href="https://www.zomato.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2.5 rounded-full text-sm transition-colors"
            >
              Order on Zomato
            </a>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-chai-500 to-chai-700 flex items-center justify-center">
              <span className="text-cream-50 font-display font-bold text-base">ड</span>
            </div>
            <div>
              <span className="block font-display font-bold text-cream-100 text-[1.05rem] tracking-wide">Dum Chai</span>
              <span className="block text-[0.62rem] text-chai-400 tracking-[0.15em] uppercase">India</span>
            </div>
          </div>
          <p className="text-chai-400 text-sm leading-relaxed max-w-[200px] mb-5">
            Handcrafted chai rooted in Indian tradition. Brewed slow, served with soul.
          </p>
          <p className="text-chai-500 text-xs">
            FSSAI Lic. No. 10019022003051
          </p>
        </div>

        {/* Nav sections */}
        {FOOTER_SECTIONS.map((section) => (
          <div key={section.title}>
            <h4 className="text-cream-100 font-semibold text-sm uppercase tracking-[0.15em] mb-4">
              {section.title}
            </h4>
            <ul className="flex flex-col gap-2.5">
              {section.links.map(({ label, href, external }) => (
                <li key={label}>
                  {external ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-chai-400 hover:text-cream-200 text-sm transition-colors"
                    >
                      {label} ↗
                    </a>
                  ) : (
                    <button
                      onClick={() => scrollTo(href)}
                      className="text-chai-400 hover:text-cream-200 text-sm transition-colors text-left"
                    >
                      {label}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="border-t border-chai-900">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-chai-500 text-xs">
          <p>© {year} Dum Chai India Pvt. Ltd. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={11} className="text-red-500 fill-red-500" /> in India
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-cream-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-cream-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
