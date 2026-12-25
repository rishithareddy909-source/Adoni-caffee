import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface CafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function CafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}: CafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container to-surface-container-high text-on-surface-variant px-4 text-center ${className}`}
      >
        <Coffee className="h-7 w-7 text-secondary/70" aria-hidden="true" />
        <span className="font-headline-sm text-base text-primary-container">
          {fallbackLabel ?? 'Adoni Brew Café'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
