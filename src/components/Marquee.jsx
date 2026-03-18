import React from 'react';
import { MARQUEE_ITEMS } from '../utils/data';

export default function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="bg-chai-800 dark:bg-chai-950 overflow-hidden py-3 border-y border-chai-700">
      <div className="marquee-track flex whitespace-nowrap">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-block text-cream-200 text-sm font-medium px-8 opacity-90"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
