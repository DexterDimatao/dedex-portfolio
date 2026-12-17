import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Icon } from './Icon';

export function Timeline() {
  const { timeline } = portfolioData;

  return (
    <section id="education" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-ink-border pb-6 md:flex-row md:items-end"
        >
          <div>
            <div className="flex items-center gap-2">
              <Icon name="education" size={18} className="text-ink" />
              <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-accent-text)]">
                04 // EDUCATION
              </span>
            </div>
            <h2 className="mt-2 font-display text-4xl tracking-wide text-ink sm:text-5xl lg:text-6xl">
              ACADEMIC TIMELINE
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
            <Icon name="location" size={14} />
            <span>SUMILAO, BUKIDNON</span>
          </span>
        </motion.div>

        {/* Vertical Timeline with Diagonal Slash Separators */}
        <div className="relative ml-2 border-l-2 border-ink pl-6 sm:ml-4 sm:pl-10">
          {timeline.map((item, idx) => (
            <React.Fragment key={item.id}>
              <motion.div
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="relative py-4"
              >
                {/* Skewed Manga Node on the timeline line */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-6 h-4 w-4 -skew-x-12 border-2 border-ink bg-accent-500 sm:-left-[49px]"
                />

                <div className="border border-ink-border bg-surface p-6 transition-colors hover:border-ink">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="skew-tag bg-ink px-3 py-1 font-mono text-xs font-bold tracking-[0.16em] text-paper">
                      <span>{item.period}</span>
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                      {item.level}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl tracking-wide text-ink sm:text-4xl">
                    {item.institution.toUpperCase()}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-[var(--color-accent-text)]">
                    {item.location}
                  </p>
                  {item.notes && (
                    <p className="mt-3 text-sm leading-relaxed text-ink-body sm:text-base">
                      {item.notes}
                    </p>
                  )}
                </div>
              </motion.div>

              {/* Diagonal Slash Separator between timeline entries */}
              {idx < timeline.length - 1 && (
                <div
                  aria-hidden="true"
                  className="my-2 flex items-center gap-2 py-2 pl-2"
                >
                  <span className="h-3 w-10 -skew-x-[32deg] bg-ink" />
                  <span className="h-3 w-4 -skew-x-[32deg] bg-accent-500" />
                  <span className="h-px flex-1 bg-ink-border" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
