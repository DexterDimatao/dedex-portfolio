import React from 'react';
import { icons } from '../assets/icons';

/**
 * Renders any SVG icon from /src/assets/icons/ by name.
 * Uses aria-hidden="true" by default; pass `title` for an accessible label.
 */
export function Icon({ name, size = 20, className = '', title, ...rest }) {
  const SvgComponent = icons[name];
  if (!SvgComponent) {
    if (import.meta.env.DEV) {
      console.warn(`[Icon] Unknown icon name: "${name}"`);
    }
    return null;
  }

  const dimension = typeof size === 'number' ? `${size}px` : size;
  const a11yProps = title
    ? { role: 'img', 'aria-label': title }
    : { 'aria-hidden': true };

  return (
    <SvgComponent
      width={dimension}
      height={dimension}
      style={{ width: dimension, height: dimension }}
      className={`inline-block shrink-0 ${className}`}
      {...a11yProps}
      {...rest}
    />
  );
}
