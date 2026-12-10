import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const boxSize = size === 'sm' ? 'w-9 h-9 rounded-xl' : 'w-10 h-10 rounded-xl';
  const textSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`${boxSize} inline-flex items-center justify-center bg-[#35152D] dark:bg-[#4D2142] shadow-xs ring-1 ring-[#C6A15B]/40 shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none">
          {/* Fashion Hanger Hook */}
          <path
            d="M16 7.5C16 6.1 17.1 5 18.5 5C19.9 5 21 6.1 21 7.5C21 8.8 20 9.6 18.6 10.2L16 11.4V13.2"
            stroke="#C6A15B"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Hanger Shoulders */}
          <path
            d="M16 13.2L6.8 19.6C5.6 20.4 6.2 22.3 7.7 22.3H24.3C25.8 22.3 26.4 20.4 25.2 19.6L16 13.2Z"
            stroke="#FAF7F2"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Subtle Couture Diamond Accent */}
          <path
            d="M16 24.4L17.9 26.3L16 28.2L14.1 26.3L16 24.4Z"
            fill="#C98591"
          />
        </svg>
      </span>
      <span className={`${textSize} font-extrabold tracking-tight leading-none`}>
        <span className="text-[#29202A] dark:text-[#FAF7F2]">Raj</span>
        <span className="text-[#35152D] dark:text-[#C6A15B]">Fashion</span>
        <span className="text-[#C98591]">Box</span>
      </span>
    </span>
  );
}
