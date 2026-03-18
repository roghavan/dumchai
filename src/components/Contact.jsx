import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Send, Phone, Mail, MapPin, CheckCircle } from 'lucide-react';

export default function Contact() {
  const ref = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate send
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" ref={ref} className="py-24 lg:py-32 bg-white dark:bg-chai-900/30">
      <div className="max-w-5xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="reveal text-chai-500 dark:text-chai-400 text-sm font-semibold tracking-[0.2em] uppercase mb-2">
            Reach Out
          </p>
          <h2
            className="reveal reveal-delay-1 font-display font-black text-chai-900 dark:text-cream-100"
            style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}
          >
            Get In Touch
          </h2>
          <p className="reveal reveal-delay-2 text-chai-600 dark:text-chai-400 mt-4 max-w-md mx-auto">
            Catering enquiries, franchise opportunities, or just want to say hi — we're always happy to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact info */}
          <div className="reveal flex flex-col gap-6">
            {[
              { icon: Phone, label: 'Call Us',      value: '+91 98200 12345',          href: 'tel:+919820012345' },
              { icon: Mail,  label: 'Email Us',     value: 'hello@dumchaiindia.com',   href: 'mailto:hello@dumchaiindia.com' },
              { icon: MapPin,label: 'Flagship',     value: '12, Horniman Circle, Fort, Mumbai', href: '#location' },
            ].map(({ icon: Icon, label, value, href }) => (
              <a
                key={label}
                href={href}
                className="flex items-center gap-4 group p-4 rounded-2xl hover:bg-chai-50 dark:hover:bg-chai-900 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-chai-100 dark:bg-chai-800 group-hover:bg-chai-200 dark:group-hover:bg-chai-700 flex items-center justify-center transition-colors">
                  <Icon size={18} className="text-chai-700 dark:text-chai-300" />
                </div>
                <div>
                  <p className="text-xs text-chai-500 dark:text-chai-500 uppercase tracking-wider font-medium">{label}</p>
                  <p className="text-chai-900 dark:text-cream-100 font-semibold mt-0.5 text-sm">{value}</p>
                </div>
              </a>
            ))}

            {/* Social links */}
            <div className="mt-2">
              <p className="text-chai-500 dark:text-chai-400 text-xs font-semibold tracking-[0.2em] uppercase mb-3">
                Follow Us
              </p>
              <div className="flex gap-3">
                {[
                  { label: 'Instagram', href: '#', icon: '📸' },
                  { label: 'Facebook',  href: '#', icon: '👍' },
                  { label: 'Twitter',   href: '#', icon: '🐦' },
                  { label: 'YouTube',   href: '#', icon: '▶️' },
                ].map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-full bg-chai-100 dark:bg-chai-800 hover:bg-chai-200 dark:hover:bg-chai-700 flex items-center justify-center text-base transition-colors hover:scale-110"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="reveal reveal-delay-2">
            {sent ? (
              <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center bg-chai-50 dark:bg-chai-900 rounded-3xl border border-chai-100 dark:border-chai-800">
                <CheckCircle size={48} className="text-green-500" />
                <h3 className="font-display font-bold text-chai-900 dark:text-cream-100 text-xl">Message Sent!</h3>
                <p className="text-chai-600 dark:text-chai-400 text-sm max-w-xs">
                  Thanks for reaching out. We'll get back to you within 24 hours over a cup of chai ☕
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 bg-chai-50 dark:bg-chai-900 p-8 rounded-3xl border border-chai-100 dark:border-chai-800"
              >
                <div>
                  <label className="block text-xs font-semibold text-chai-700 dark:text-chai-300 uppercase tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    placeholder="Priya Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-chai-800 border border-chai-200 dark:border-chai-700 text-chai-900 dark:text-cream-100 placeholder-chai-400 text-sm focus:outline-none focus:ring-2 focus:ring-chai-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-chai-700 dark:text-chai-300 uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    placeholder="priya@email.com"
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-chai-800 border border-chai-200 dark:border-chai-700 text-chai-900 dark:text-cream-100 placeholder-chai-400 text-sm focus:outline-none focus:ring-2 focus:ring-chai-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-chai-700 dark:text-chai-300 uppercase tracking-wider mb-1.5">
                    Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    placeholder="Tell us about your enquiry..."
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-chai-800 border border-chai-200 dark:border-chai-700 text-chai-900 dark:text-cream-100 placeholder-chai-400 text-sm focus:outline-none focus:ring-2 focus:ring-chai-500 focus:border-transparent transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 btn-shimmer text-white font-bold py-3.5 rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
                >
                  <Send size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
