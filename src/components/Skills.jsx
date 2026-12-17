import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Terminal, Wrench, Activity } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { InkBrushBar } from './MangaDecorations';

const iconMap = {
  '01': Cpu,
  '02': Activity,
  '03': Wrench,
  '04': Terminal,
};

export function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-16 sm:py-24">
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
            <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-accent-text)]">
              02 // CAPABILITIES
            </span>
            <h2 className="mt-2 font-display text-4xl tracking-wide text-ink sm:text-5xl lg:text-6xl">
              HARDWARE &amp; STACK
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-ink-body">
            Grounded in physical PC hardware — building, diagnosing, and restoring
            systems — paired with growing front-end web skills.
          </p>
        </motion.div>

        {/* Numbered Swiss-Grid Cards with Halftone Hover */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skills.map((skill, idx) => {
            const Icon = iconMap[skill.number] || Cpu;
            return (
              <motion.article
                key={skill.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="group relative overflow-hidden border border-ink-border bg-surface p-6 transition-colors duration-200 hover:border-ink sm:p-8"
              >
                {/* Halftone overlay on hover */}
                <div
                  aria-hidden="true"
                  className="bg-halftone pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-60"
                />

                {/* Top corner purple accent on hover */}
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-1 w-0 bg-accent-500 transition-all duration-300 group-hover:w-full"
                />

                <div className="relative z-10 flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                        {skill.category}
                      </span>
                      <h3 className="mt-1.5 font-display text-3xl tracking-wide text-ink">
                        {skill.title.toUpperCase()}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-2xl font-bold text-[var(--color-accent-text)]">
                        {skill.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center border border-ink-border bg-paper text-ink transition-colors group-hover:border-accent-500 group-hover:bg-accent-500 group-hover:text-black">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-ink-body sm:text-base">
                    {skill.description}
                  </p>

                  {/* Ink-brush stroke skill meter */}
                  <div className="pt-1">
                    <div className="mb-1 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
                      <span className="text-ink-muted">{skill.levelLabel}</span>
                      <span className="font-bold text-ink">{skill.levelPercent}%</span>
                    </div>
                    <InkBrushBar percent={skill.levelPercent} />
                  </div>

                  {/* Skewed parallelogram tags */}
                  <div className="flex flex-wrap gap-2 pt-1">
                    {skill.tags.map((tag) => (
                      <span
                        key={tag}
                        className="skew-tag border border-ink-border bg-paper px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors group-hover:border-ink"
                      >
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
