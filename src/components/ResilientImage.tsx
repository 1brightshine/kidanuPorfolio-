import { useState } from 'react';
import { Compass } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  darkSurface?: boolean;
}

export function ResilientImage({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
  darkSurface = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full flex flex-col items-center justify-center p-6 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-[#07111F] via-[#0E223D] to-[#123B63] text-slate-300'
            : 'bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 text-slate-600'
        }`}
      >
        <Compass className="w-8 h-8 mb-3 opacity-60" strokeWidth={1.5} />
        <p className="text-sm font-medium max-w-xs">{title || alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
