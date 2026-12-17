import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Icon } from './Icon';
import { Logo } from './Logo';

export function Nav({ isDark, onToggleTheme }) {
  const { wordmark, links, ctaLabel, ctaHref } = portfolioData.nav;
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const sectionIds = links.map((l) => l.href.replace('#', ''));
    const onScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHash(`#${sectionIds[i]}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [links]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-border/60 bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo + Small Swiss Wordmark */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 font-sans text-sm font-semibold tracking-[0.28em] text-ink"
        >
          <Logo
            variant="primary"
            className="h-7 w-auto transition-transform duration-200 group-hover:scale-105"
            alt="Dexter P. Dimatao mark"
          />
          <span>{wordmark}</span>
        </a>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {links.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                  isActive
                    ? 'font-bold text-[var(--color-accent-text)]'
                    : 'text-ink-body hover:text-ink'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1 left-0 h-[2px] w-full bg-accent-500"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions: Theme toggle + Hire Me + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center border border-ink-border bg-surface text-ink transition-colors hover:border-accent-500 hover:bg-accent-500 hover:text-black"
          >
            <Icon name={isDark ? 'sun' : 'moon'} size={18} />
          </button>

          <a
            href={ctaHref}
            className="hidden items-center gap-1.5 border border-ink px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-all duration-200 hover:-skew-x-6 hover:border-accent-500 hover:bg-accent-500 hover:text-black sm:inline-flex"
          >
            <span>{ctaLabel}</span>
            <Icon name="arrow-up-right" size={14} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center border border-ink text-ink md:hidden"
          >
            <Icon name="menu" size={18} />
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-ink p-6 text-paper md:hidden"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-4">
              <div className="flex items-center gap-2.5">
                <Logo variant="inverted" className="h-7 w-auto" />
                <span className="font-sans text-sm font-semibold tracking-[0.28em]">
                  {wordmark} // MENU
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center border border-white/30 text-paper hover:border-accent-500 hover:bg-accent-500 hover:text-black"
              >
                <Icon name="close" size={18} />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="my-auto flex flex-col gap-5">
              {links.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * idx }}
                  className="group flex items-baseline gap-4 border-b border-white/10 pb-3"
                >
                  <span className="font-mono text-xs text-accent-200">0{idx + 1}</span>
                  <span className="font-display text-5xl tracking-wide transition-colors group-hover:text-accent-500">
                    {item.label.toUpperCase()}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-white/15 pt-4">
              <span className="font-jp text-xs tracking-widest text-white/60">
                ポートフォリオ
              </span>
              <a
                href={ctaHref}
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-1.5 border border-accent-500 bg-accent-500 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black"
              >
                <span>{ctaLabel}</span>
                <Icon name="arrow-up-right" size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
