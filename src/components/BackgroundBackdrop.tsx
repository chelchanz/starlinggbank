import { useState } from 'react';

interface BackgroundBackdropProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  scrimClassName: string;
}

export function BackgroundBackdrop({
  src,
  fallbackSrc,
  alt,
  scrimClassName,
}: BackgroundBackdropProps) {
  const [primaryLoaded, setPrimaryLoaded] = useState(false);
  const [primaryFailed, setPrimaryFailed] = useState(false);
  const [fallbackFailed, setFallbackFailed] = useState(false);

  return (
    <>
      {fallbackSrc && !fallbackFailed ? (
        <img
          src={fallbackSrc}
          alt={alt}
          onError={() => setFallbackFailed(true)}
          className="absolute inset-0 w-full h-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-light-surface-container-low via-light-surface to-light-surface-container"
        />
      )}

      {!primaryFailed && (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onLoad={() => setPrimaryLoaded(true)}
          onError={() => setPrimaryFailed(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            primaryLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}

      <div aria-hidden="true" className={`absolute inset-0 ${scrimClassName}`} />
    </>
  );
}
