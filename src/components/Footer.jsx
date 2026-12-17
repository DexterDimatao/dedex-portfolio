import React from 'react';
import { portfolioData } from '../data/portfolio';
import { HazardStripeMark } from './MangaDecorations';
import { Logo } from './Logo';

export function Footer() {
  const { copyright, note } = portfolioData.footer;

  return (
    <footer className="mt-10 bg-black text-[#F4F4F2]">
      {/* Hazard-stripe pattern accent */}
      <div className="bg-hazard-stripe h-3 w-full" aria-hidden="true" />

      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Logo variant="inverted" className="h-7 w-auto" alt="Dexter P. Dimatao mark" />
          <p className="font-mono text-xs tracking-[0.14em]">{copyright}</p>
        </div>
        <div className="flex items-center gap-3">
          <HazardStripeMark className="h-3.5 w-auto text-accent-500" />
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B0B0B0]">
            {note}
          </p>
        </div>
      </div>
    </footer>
  );
}
