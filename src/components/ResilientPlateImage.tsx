import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientPlateImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
}

export const ResilientPlateImage: React.FC<ResilientPlateImageProps> = ({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-[#0E1726] via-[#17253B] to-[#23324A] flex flex-col items-center justify-center p-6 text-center text-[#FAF8F3] border border-[#2C3C56] ${className}`}
      >
        <Layers className="w-7 h-7 text-[#C5A059] mb-3" aria-hidden="true" />
        <p className="font-serif text-base max-w-xs text-white/90">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-[#101A28] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
};
