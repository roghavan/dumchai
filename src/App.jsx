import React, { useEffect } from 'react';
import { useDarkMode }    from './hooks/useDarkMode';

// Components
import Navbar        from './components/Navbar';
import Hero          from './components/Hero';
import Marquee       from './components/Marquee';
import About         from './components/About';
import Menu          from './components/Menu';
import Specials      from './components/Specials';
import Gallery       from './components/Gallery';
import Testimonials  from './components/Testimonials';
import Location      from './components/Location';
import Contact       from './components/Contact';
import Footer        from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTop   from './components/ScrollToTop';

export default function App() {
  const [dark, setDark] = useDarkMode();

  // Global scroll-reveal bootstrap (catches any .reveal elements missed by per-section hooks)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="grain-overlay min-h-screen bg-cream-50 dark:bg-chai-950 transition-colors duration-300">
      {/* ── Sticky navigation ── */}
      <Navbar dark={dark} setDark={setDark} />

      {/* ── Page sections ── */}
      <main>
        <Hero />
        <Marquee />
        <About />
        <Menu />
        <Specials />
        <Gallery />
        <Testimonials />
        <Location />
        <Contact />
      </main>

      {/* ── Footer ── */}
      <Footer />

      {/* ── Floating widgets ── */}
      <WhatsAppButton />
      <ScrollToTop />
    </div>
  );
}
