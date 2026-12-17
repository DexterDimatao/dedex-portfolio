import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Icon } from './Icon';

export function About() {
  const { bio, quickFacts, aboutPhoto, cv } = portfolioData.owner;

  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12"
        >
          {/* Left: Skewed Manga-Panel Photo */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-2 -z-10 translate-x-2 translate-y-2 border border-ink bg-halftone-purple opacity-60 sm:-rotate-2"
              />
              <div className="group border-[2.5px] border-ink bg-surface p-2.5 shadow-[6px_6px_0px_0px_#000000] dark:shadow-[6px_6px_0px_0px_#CC47FE] sm:-rotate-1">
                <div className="relative aspect-[4/5] overflow-hidden border border-ink bg-paper">
                  <img
                    src={aboutPhoto.src}
                    alt={aboutPhoto.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-[58%_center] grayscale contrast-115 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-accent-500/0 mix-blend-color transition-colors duration-300 group-hover:bg-accent-500/35"
                  />
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-3 px-1">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                    {aboutPhoto.caption}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-jp text-[11px] font-bold text-[var(--color-accent-text)]">
                    自己紹介
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Intro & Quick-Facts Grid */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-3">
              <Icon name="user" size={16} className="text-ink" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-accent-text)]">
                01 // ABOUT ME
              </span>
              <span className="h-px flex-1 bg-ink-border" />
            </div>

            <h2 className="font-display text-4xl tracking-wide text-ink sm:text-5xl lg:text-6xl">
              HANDS-ON WITH HARDWARE.{' '}
              <span className="text-[var(--color-accent-text)] dark:text-accent-500">
                CURIOUS
              </span>{' '}
              ON THE WEB.
            </h2>

            <p className="mt-6 text-base leading-relaxed text-ink-body sm:text-lg">
              {bio}
            </p>

            {/* Quick Facts Swiss Grid */}
            <div className="mt-10 grid grid-cols-1 gap-px border border-ink-border bg-ink-border sm:grid-cols-2">
              {quickFacts.map((fact, idx) => (
                <div
                  key={fact.label}
                  className="group bg-surface p-5 transition-colors hover:bg-paper"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                      {fact.label}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--color-accent-text)]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-base font-semibold text-ink">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>

            {/* CV Download & Preview Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={cv.href}
                download={cv.filename}
                className="skew-tag inline-flex items-center gap-2 border-2 border-ink bg-ink px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-paper transition-all duration-200 hover:border-accent-500 hover:bg-accent-500 hover:text-black"
              >
                <span className="inline-flex items-center gap-2">
                  <Icon name="download" size={16} />
                  <span>{cv.label.toUpperCase()} (PDF)</span>
                </span>
              </a>

              <a
                href={cv.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 border border-ink bg-surface px-4 py-3 font-mono text-xs uppercase tracking-[0.16em] text-ink transition-all duration-200 hover:-skew-x-6 hover:border-accent-500 hover:bg-accent-500 hover:text-black"
              >
                <span>VIEW CV</span>
                <Icon
                  name="arrow-up-right"
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
