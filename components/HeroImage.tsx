'use client';

import { useState } from 'react';

interface HeroImageProps {
  src: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
}

export default function HeroImage({
  src,
  alt,
  fallbackLabel,
  className = 'h-full w-full object-cover',
}: HeroImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-ixigo-orange/25 via-orange-100 to-amber-50 px-4 text-center"
      >
        <span className="text-2xl opacity-60">🌍</span>
        <span className="mt-1 text-sm font-semibold text-ixigo-dark/70">
          {fallbackLabel}
        </span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
