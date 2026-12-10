import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#29202A]/10 dark:divide-white/10 rounded-2xl border border-[#29202A]/10 dark:border-white/10 bg-white dark:bg-[#211826] overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[15px] text-[#29202A] dark:text-[#FAF7F2] hover:bg-[#FAF7F2] dark:hover:bg-white/[0.03] transition-colors cursor-pointer"
            >
              <span>{item.question}</span>
              <ChevronDown
                className={`w-4 h-4 shrink-0 text-[#35152D] dark:text-[#C6A15B] transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 text-sm leading-relaxed text-[#29202A]/75 dark:text-[#FAF7F2]/75">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
