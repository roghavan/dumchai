import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ShoppingBag } from 'lucide-react';
import { NAV_LINKS } from '../utils/data';

export default function Navbar({ dark, setDark }) {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive]   = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href) => {
    setActive(href);
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`
        fixed top-0 inset-x-0 z-50 transition-all duration-500
        ${scrolled
          ? 'bg-cream-50/95 dark:bg-chai-950/95 backdrop-blur-md shadow-[0_2px_20px_rgba(110,67,27,0.12)]'
          : 'bg-transparent'}
      `}
    >
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between h-16 lg:h-20">

        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNav('#home'); }}
          className="flex items-center gap-2.5 group"
          aria-label="Dum Chai India – Home"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-chai-600 to-chai-800 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <span className="text-cream-50 font-display font-bold text-base leading-none">ड</span>
          </div>
          <div className="leading-tight">
            <span className="block font-display font-bold text-chai-800 dark:text-cream-100 text-[1.05rem] tracking-wide">
              Dum Chai
            </span>
            <span className="block font-body text-[0.62rem] text-chai-500 dark:text-chai-300 tracking-[0.15em] uppercase">
              India
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <button
                onClick={() => handleNav(href)}
                className={`
                  px-3 py-1.5 rounded-full text-sm font-body font-medium transition-all duration-200
                  ${active === href
                    ? 'text-chai-700 dark:text-chai-300 bg-chai-100 dark:bg-chai-900'
                    : 'text-chai-700 dark:text-cream-200 hover:text-chai-800 dark:hover:text-cream-50 hover:bg-chai-50 dark:hover:bg-chai-900/50'}
                `}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Dark mode toggle */}
          <button
            onClick={() => setDark(d => !d)}
            className="w-9 h-9 rounded-full flex items-center justify-center text-chai-700 dark:text-cream-200 hover:bg-chai-100 dark:hover:bg-chai-900 transition-colors"
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* CTA */}
          <a
            href="https://www.swiggy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 btn-shimmer text-white text-sm font-semibold px-5 py-2 rounded-full shadow-md hover:shadow-lg hover:scale-[1.03] transition-transform"
          >
            <ShoppingBag size={15} />
            Order Now
          </a>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(o => !o)}
            className="lg:hidden w-9 h-9 rounded-full flex items-center justify-center text-chai-700 dark:text-cream-200 hover:bg-chai-100 dark:hover:bg-chai-900 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`
          lg:hidden transition-all duration-400 overflow-hidden
          ${open ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}
          bg-cream-50/98 dark:bg-chai-950/98 backdrop-blur-md border-t border-chai-100 dark:border-chai-900
        `}
      >
        <ul className="px-5 pb-6 pt-3 flex flex-col gap-1">
          {NAV_LINKS.map(({ label, href }) => (
            <li key={href}>
              <button
                onClick={() => handleNav(href)}
                className="w-full text-left px-4 py-2.5 rounded-xl text-chai-800 dark:text-cream-100 font-medium hover:bg-chai-100 dark:hover:bg-chai-900 transition-colors"
              >
                {label}
              </button>
            </li>
          ))}
          <li className="mt-3">
            <a
              href="https://www.swiggy.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 btn-shimmer text-white font-semibold py-3 rounded-full shadow-md"
            >
              <ShoppingBag size={16} />
              Order Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
