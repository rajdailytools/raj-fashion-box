import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  aspectClass = 'aspect-[16/9]',
  fallbackTitle = 'RajFashionBox Editorial',
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${aspectClass} ${className} flex flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-[#35152D] via-[#4D2142] to-[#29202A] p-6 text-center text-[#FAF7F2]`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-8 h-8 text-[#C6A15B] mb-2" />
        <p className="text-sm font-semibold tracking-tight">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} overflow-hidden rounded-2xl bg-[#EAE2D8] dark:bg-[#231928] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out"
      />
    </div>
  );
}
