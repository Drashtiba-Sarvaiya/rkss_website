import { Shield, User } from 'lucide-react';
import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackType: 'logo' | 'portrait';
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackType,
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0B1B34] text-[#DFBA62] border border-[#C59B3B]/40 ${className}`}
      >
        {fallbackType === 'logo' ? (
          <Shield className="w-1/2 h-1/2 stroke-[1.75]" aria-hidden="true" />
        ) : (
          <User className="w-12 h-12 stroke-[1.5]" aria-hidden="true" />
        )}
        {fallbackLabel && (
          <span className="mt-2 text-xs font-semibold tracking-wide text-white/90 text-center px-2">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
