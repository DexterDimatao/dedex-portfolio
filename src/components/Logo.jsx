import React from 'react';
import LogoPrimarySvg from '../assets/logo/logo-primary.svg?react';
import LogoInvertedSvg from '../assets/logo/logo-inverted.svg?react';
import LogoWordmarkSvg from '../assets/logo/logo-wordmark.svg?react';

/**
 * Brand Logo component supporting "primary", "inverted", and "wordmark" variants.
 * When variant="primary" (default), automatically swaps to "inverted" in dark mode.
 */
export function Logo({
  variant = 'primary',
  className = 'h-8 w-auto',
  alt = 'Dexter P. Dimatao logo',
}) {
  if (variant === 'wordmark') {
    return (
      <LogoWordmarkSvg
        role="img"
        aria-label={alt}
        className={`text-ink ${className}`}
      />
    );
  }

  if (variant === 'inverted') {
    return (
      <LogoInvertedSvg
        role="img"
        aria-label={alt}
        className={className}
      />
    );
  }

  return (
    <>
      <LogoPrimarySvg
        role="img"
        aria-label={alt}
        className={`dark:hidden ${className}`}
      />
      <LogoInvertedSvg
        role="img"
        aria-label={alt}
        className={`hidden dark:block ${className}`}
      />
    </>
  );
}
