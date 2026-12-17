import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Icon } from './Icon';

function ProjectPanelPreview({ project }) {
  if (project.image) {
    return (
      <div className="relative overflow-hidden border border-ink bg-paper">
        {/* Top browser strip */}
        <div className="flex items-center justify-between border-b border-ink-border bg-surface px-3.5 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 bg-ink" />
            <span className="h-2 w-2 bg-accent-500" />
            <span className="h-2 w-2 border border-ink" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
            early-learn-hub.vercel.app
          </span>
        </div>

        {/* Monochrome + purple-accented screenshot matching system palette */}
        <div className="relative aspect-[16/9] overflow-hidden bg-ink">
          <img
            src={project.image}
            alt={project.imageAlt || project.title}
            loading="lazy"
            className="h-full w-full object-cover object-center grayscale contrast-115 transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-accent-500/15 mix-blend-color transition-colors duration-300 group-hover:bg-accent-500/40"
          />
          <span className="absolute bottom-2.5 left-2.5 border border-ink bg-surface px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-ink">
            ECCD // MANOLO FORTICH
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-36 items-center justify-center overflow-hidden border border-dashed border-ink-border bg-paper p-4">
      <div className="bg-halftone absolute inset-0 opacity-40" aria-hidden="true" />
      <div className="relative z-10 flex flex-col items-center gap-2 text-center text-ink-muted">
        <Icon name={project.number === '02' ? 'pc-tower' : 'tools-troubleshoot'} size={28} />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          {project.previewLabel}
        </span>
      </div>
    </div>
  );
}

export function Projects() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-ink-border pb-6 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-2">
              <Icon name="projects" size={16} className="text-ink" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-accent-text)]">
                03 // SELECTED WORK
              </span>
            </div>
            <h2 className="mt-2 font-display text-4xl tracking-wide text-ink sm:text-5xl lg:text-6xl">
              PROJECTS &amp; BUILDS
            </h2>
          </div>
          <span className="font-jp text-xs font-bold tracking-[0.25em] text-ink-muted">
            プロジェクト // 記録
          </span>
        </motion.div>

        {/* Asymmetric Manga-Panel Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {projects.map((project, idx) => {
            const isFeatured = project.featured;
            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`group relative flex flex-col justify-between overflow-hidden border-2 border-ink bg-surface p-6 transition-transform duration-200 hover:-translate-y-1 sm:p-7 ${
                  isFeatured
                    ? 'shadow-[7px_7px_0px_0px_#000000] dark:shadow-[7px_7px_0px_0px_#CC47FE] lg:col-span-7 lg:row-span-2'
                    : 'shadow-[5px_5px_0px_0px_#000000] dark:shadow-[5px_5px_0px_0px_#842AA6] lg:col-span-5'
                }`}
              >
                {/* Halftone hover tint */}
                <div
                  aria-hidden="true"
                  className="bg-halftone-purple pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-45"
                />

                <div className="relative z-10 flex flex-col gap-5">
                  {/* Top metadata row */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xl font-bold text-[var(--color-accent-text)]">
                        {project.number}
                      </span>
                      <span className="h-4 w-px bg-ink-border" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                        {project.subtitle}
                      </span>
                    </div>

                    <span
                      className={`skew-tag shrink-0 whitespace-nowrap px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest ${
                        project.status === 'LIVE'
                          ? 'bg-accent-500 text-black'
                          : 'border border-ink-border bg-paper text-ink-muted'
                      }`}
                    >
                      <span>{project.status}</span>
                    </span>
                  </div>

                  {/* Preview Panel */}
                  <ProjectPanelPreview project={project} />

                  {/* Title & Description */}
                  <div>
                    <h3 className="font-display text-3xl tracking-wide text-ink sm:text-4xl">
                      {project.title.toUpperCase()}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-body sm:text-base">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Tags + Visit Link */}
                <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink-border/70 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="skew-tag border border-ink-border bg-paper px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-ink"
                      >
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>

                  {project.url ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-ink bg-ink px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.16em] text-paper transition-all duration-200 hover:-skew-x-6 hover:border-accent-500 hover:bg-accent-500 hover:text-black"
                    >
                      <span>{project.ctaLabel}</span>
                      <Icon name="arrow-up-right" size={14} />
                    </a>
                  ) : (
                    <span className="inline-flex items-center border border-dashed border-ink-border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                      {project.ctaLabel}
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
