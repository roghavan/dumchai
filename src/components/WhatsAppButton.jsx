import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WA_NUMBER  = '919820012345';
const WA_MESSAGE = encodeURIComponent(
  "Hi! I'd like to place an order from Dum Chai India 🫖\n\nPlease share the menu and available delivery slots."
);
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

export default function WhatsAppButton() {
  const [tooltip, setTooltip] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Tooltip bubble */}
      {tooltip && (
        <div className="relative bg-white dark:bg-chai-900 border border-chai-200 dark:border-chai-700 rounded-2xl rounded-br-sm px-4 py-2.5 shadow-xl flex items-center gap-3 max-w-[220px]">
          <p className="text-chai-900 dark:text-cream-100 text-sm font-medium leading-snug">
            Order via WhatsApp 🫖
          </p>
          <button
            onClick={() => setTooltip(false)}
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-chai-200 dark:bg-chai-700 flex items-center justify-center hover:bg-chai-300 transition-colors"
            aria-label="Dismiss"
          >
            <X size={10} className="text-chai-700 dark:text-cream-200" />
          </button>
        </div>
      )}

      {/* Button */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order on WhatsApp"
        className="wa-pulse w-14 h-14 rounded-full bg-[#25d366] hover:bg-[#20bd5a] flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
      >
        <MessageCircle size={26} className="text-white fill-white" strokeWidth={1.5} />
      </a>
    </div>
  );
}
