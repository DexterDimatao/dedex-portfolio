import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Timeline } from './components/Timeline';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { SlashedDivider } from './components/MangaDecorations';

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('dedex-theme') === 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('dedex-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('dedex-theme', 'light');
    }
  }, [isDark]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-crosshair-grid min-h-screen text-ink-body transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border-2 focus:border-accent-500 focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-paper"
        >
          Skip to main content
        </a>

        <CustomCursor />
        <Nav isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

        <main id="main-content" className="overflow-x-clip">
          <Hero />
          <SlashedDivider number="01" label="BIOGRAPHY" />
          <About />
          <SlashedDivider number="02" label="CAPABILITIES" accentFlip />
          <Skills />
          <SlashedDivider number="03" label="SELECTED WORK" />
          <Projects />
          <SlashedDivider number="04" label="TIMELINE" accentFlip />
          <Timeline />
          <SlashedDivider number="05" label="CONNECT" />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
