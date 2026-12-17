import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Icon } from './Icon';
import { CrosshairMark, InkSplatter, SpeedLines } from './MangaDecorations';

export function Hero() {
  const {
    firstName,
    lastNamePrefix,
    lastNameRest,
    birthYearSpan,
    jpAccent,
    jpSubAccent,
    tagline,
    heroPhoto,
    location,
    cv,
  } = portfolioData.owner;

  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-16 lg:pt-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Swiss meta bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-ink-border/70 pb-3"
        >
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 bg-accent-500" />
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-ink-muted">
              {birthYearSpan}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted sm:inline-flex">
              <Icon name="location" size={14} />
              <span>{location}</span>
            </span>
            <span className="font-jp text-xs font-bold tracking-[0.24em] text-[var(--color-accent-text)]">
              {jpAccent}
            </span>
          </div>
        </motion.div>

        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left: Giant Swiss + Condensed Manga Typography */}
          <div className="relative z-10 lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.04 }}
              className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-ink-muted"
            >
              <CrosshairMark className="h-3.5 w-3.5" />
              <span>HARDWARE BUILDER // WEB EXPLORER</span>
            </motion.p>

            {/* Massive Swiss Wordmark + Condensed Split-Color Last Name */}
            <h1 className="flex flex-col leading-[0.88] text-ink">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="font-sans font-light tracking-[-0.04em]"
                style={{ fontSize: 'clamp(3.1rem, 11vw, 7.6rem)' }}
              >
                {firstName}
              </motion.span>

              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="font-display tracking-[0.02em]"
                style={{ fontSize: 'clamp(3.6rem, 12.5vw, 8.8rem)' }}
              >
                <span className="text-[var(--color-accent-text)] dark:text-accent-500">
                  {lastNamePrefix}
                </span>
                <span>{lastNameRest}</span>
              </motion.span>
            </h1>

            {/* Diagonal purple slash accent bar */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.35, delay: 0.16 }}
              className="my-6 flex origin-left items-center gap-3"
            >
              <span className="h-2.5 w-20 -skew-x-[24deg] bg-accent-500" />
              <span className="h-px flex-1 max-w-[220px] bg-ink-border" />
              <span className="hidden font-jp text-[11px] tracking-widest text-ink-muted sm:inline">
                {jpSubAccent}
              </span>
            </motion.div>

            {/* One-line tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.2 }}
              className="max-w-xl text-base leading-relaxed text-ink-body sm:text-lg"
            >
              {tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              {/* Primary Black Parallelogram Button */}
              <a
                href="#projects"
                className="skew-tag group inline-flex items-center justify-center border-2 border-ink bg-ink px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-paper transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-500 hover:bg-accent-500 hover:text-black"
              >
                <span>VIEW PROJECTS</span>
              </a>

              {/* Secondary Thin Outlined Button */}
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 border border-ink bg-surface px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink transition-all duration-200 hover:-skew-x-6 hover:border-accent-500 hover:bg-accent-500 hover:text-black"
              >
                <span>CONTACT</span>
                <Icon
                  name="arrow-up-right"
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              {/* Download CV Button */}
              <a
                href={cv.href}
                download={cv.filename}
                className="group inline-flex items-center gap-2 border border-ink-border bg-paper px-5 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.18em] text-ink transition-all duration-200 hover:-skew-x-6 hover:border-accent-500 hover:bg-accent-500 hover:text-black"
              >
                <Icon name="download" size={16} />
                <span>{cv.label.toUpperCase()}</span>
              </a>
            </motion.div>
          </div>

          {/* Right: Manga-Panel-Framed Photo with Speed Lines & Sliced Ink Splatter */}
          <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[400px] lg:col-span-5 lg:max-w-none">
            {/* Speed lines & Ink Splatter (simplified/hidden on very small screens) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="pointer-events-none absolute -inset-12 hidden items-center justify-center text-ink/15 sm:flex"
            >
              <SpeedLines className="h-full w-full" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5, rotate: -14 }}
              animate={{ opacity: 1, scale: 1, rotate: -6 }}
              transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute -right-8 -top-9 hidden h-36 w-36 sm:block"
            >
              <InkSplatter className="h-full w-full" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 0.9, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="pointer-events-none absolute -bottom-7 -left-8 hidden h-28 w-28 sm:block"
            >
              <InkSplatter accent className="h-full w-full" />
            </motion.div>

            {/* Vertical Katakana margin tag */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 top-6 hidden select-none font-jp text-xs font-bold tracking-[0.35em] text-ink-muted lg:block"
              style={{ writingMode: 'vertical-rl' }}
            >
              {jpAccent} // 001
            </span>

            {/* Skewed Manga Panel Frame */}
            <motion.div
              initial={{ y: 14 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.35, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative z-10 border-[3px] border-ink bg-surface p-2.5 shadow-[8px_8px_0px_0px_#000000] dark:shadow-[8px_8px_0px_0px_#CC47FE] sm:-rotate-1"
            >
              <div className="relative aspect-[4/5] overflow-hidden border border-ink bg-paper">
                <img
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  className="h-full w-full object-cover object-top grayscale contrast-115 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {/* Purple tint on hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-accent-500/0 mix-blend-color transition-colors duration-300 group-hover:bg-accent-500/35"
                />
                {/* Corner panel badge */}
                <div className="absolute left-3 top-3 border border-ink bg-surface px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink">
                  PANEL // 01
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  {heroPhoto.caption}
                </span>
                <span className="h-2 w-6 -skew-x-12 bg-accent-500" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
