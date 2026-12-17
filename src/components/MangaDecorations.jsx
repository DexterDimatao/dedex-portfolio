import React from 'react';
import { motion } from 'framer-motion';
import inkSplatterWebp from '../assets/logo/mark-ink-splatter.webp';
import MarkCrosshairSvg from '../assets/logo/mark-crosshair.svg?react';
import MarkHazardStripeSvg from '../assets/logo/mark-hazard-stripe.svg?react';

/**
 * Sliced ink-splatter mark rendered with lazy loading and aria-hidden.
 */
export function InkSplatter({ className = '', accent = false }) {
  return (
    <img
      src={inkSplatterWebp}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`pointer-events-none select-none object-contain ${
        accent ? 'opacity-85 hue-rotate-15 saturate-150' : 'dark:invert'
      } ${className}`}
    />
  );
}

/**
 * Sliced crosshair registration mark.
 */
export function CrosshairMark({ className = '' }) {
  return (
    <MarkCrosshairSvg
      aria-hidden="true"
      className={`pointer-events-none select-none text-ink-muted/60 ${className}`}
    />
  );
}

/**
 * Sliced diagonal hazard-stripe mark.
 */
export function HazardStripeMark({ className = '' }) {
  return (
    <MarkHazardStripeSvg
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}

/**
 * Radial manga speed-lines SVG background behind hero visual.
 */
export function SpeedLines({ className = '' }) {
  const rays = Array.from({ length: 28 }, (_, index) => {
    const angle = (index * 360) / 28;
    const inner = index % 3 === 0 ? 78 : 96;
    const outer = 195;
    const rad = (angle * Math.PI) / 180;
    const x1 = 200 + inner * Math.cos(rad);
    const y1 = 200 + inner * Math.sin(rad);
    const x2 = 200 + outer * Math.cos(rad);
    const y2 = 200 + outer * Math.sin(rad);
    return { x1, y1, x2, y2, strokeWidth: index % 4 === 0 ? 2.2 : 1 };
  });

  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {rays.map((ray, idx) => (
        <line
          key={idx}
          x1={ray.x1}
          y1={ray.y1}
          x2={ray.x2}
          y2={ray.y2}
          stroke="currentColor"
          strokeWidth={ray.strokeWidth}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

/**
 * Diagonal manga slashed section divider with sliced crosshair & hazard accents.
 */
export function SlashedDivider({ label, number, accentFlip = false }) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto my-2 w-full max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <div className="relative flex items-center gap-4 overflow-hidden py-4">
        <CrosshairMark className="hidden h-4 w-4 shrink-0 sm:block" />
        <div className="h-px flex-1 bg-ink-border/70" />
        <div className="flex items-center gap-2">
          <span
            className={`inline-block h-3 w-8 -skew-x-[28deg] ${
              accentFlip ? 'bg-accent-500' : 'bg-ink'
            }`}
          />
          <span
            className={`inline-block h-3 w-3 -skew-x-[28deg] ${
              accentFlip ? 'bg-ink' : 'bg-accent-500'
            }`}
          />
        </div>
        {label && (
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-ink-muted">
            {number ? `${number} // ${label}` : label}
          </span>
        )}
        <div className="h-px flex-1 bg-ink-border/70" />
        <CrosshairMark className="hidden h-4 w-4 shrink-0 sm:block" />
      </div>
    </div>
  );
}

/**
 * Animated ink-brush stroke bar for skill cards (replaces generic progress bars).
 */
export function InkBrushBar({ percent }) {
  const targetWidth = Math.max(10, Math.min(100, percent));

  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 260 22"
        className="h-5 w-full overflow-visible"
        role="img"
        aria-label={`Proficiency ${percent} percent`}
      >
        {/* Faint paper guide stroke */}
        <path
          d="M4 12 C 62 9, 148 14, 256 10"
          fill="none"
          stroke="var(--color-border)"
          strokeWidth="6"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
        {/* Animated ink brush stroke */}
        <motion.path
          d="M4 12 C 56 8, 134 15, 254 10"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="7"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: targetWidth / 100 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
        {/* Purple ink accent flick at stroke tip */}
        <motion.circle
          cx={(targetWidth / 100) * 250}
          cy={11}
          r="4"
          fill="#CC47FE"
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ delay: 0.65, duration: 0.25 }}
        />
      </svg>
    </div>
  );
}
