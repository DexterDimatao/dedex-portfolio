import React from 'react';
import { motion } from 'framer-motion';

/**
 * Hand-crafted SVG ink splatter accent.
 * Pure vector, zero raster overhead, scales cleanly.
 */
export function InkSplatter({ className = '', accent = false }) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M116 42c8-15 21-24 23-18 2 6-10 22-4 30 6 8 25-6 33 2 8 8-12 20-9 29 3 9 29 12 28 22-1 10-24 4-28 15-4 11 19 25 11 33-8 8-22-13-33-9-11 4-8 28-19 28-11 0-7-23-17-27-10-4-28 17-35 9-7-8 14-24 9-33-5-9-31-3-32-14-1-11 23-11 27-21 4-10-16-26-7-33 9-7 22 14 32 10 10-4 14-16 22-23z"
        fill={accent ? '#CC47FE' : 'currentColor'}
      />
      <circle cx="34" cy="64" r="6" fill="currentColor" />
      <circle cx="184" cy="52" r="5" fill={accent ? '#CC47FE' : 'currentColor'} />
      <circle cx="176" cy="176" r="7" fill="currentColor" />
      <circle cx="48" cy="174" r="4.5" fill={accent ? '#CC47FE' : 'currentColor'} />
      <circle cx="198" cy="112" r="3.5" fill="currentColor" />
      <circle cx="22" cy="122" r="3" fill="currentColor" />
    </svg>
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
 * Diagonal manga slashed section divider.
 */
export function SlashedDivider({ label, number, accentFlip = false }) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto my-2 w-full max-w-6xl px-4 sm:px-6 lg:px-8"
    >
      <div className="relative flex items-center gap-4 overflow-hidden py-4">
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
