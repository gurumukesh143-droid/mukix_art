import React, { useState } from 'react';
import { Palette } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps): React.ReactElement {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EFE7] via-[#E7DFD1] to-[#D4C8B4] text-[#5E564C] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Palette className="w-7 h-7 text-[#A6813B] mb-2" strokeWidth={1.3} />
        <span className="font-serif text-lg text-[#141311]">{fallbackTitle || 'MUKIX_ART'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
