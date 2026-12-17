import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { Icon } from './Icon';

export function Contact() {
  const { headline, subcopy, email, links } = portfolioData.contact;
  const { cv } = portfolioData.owner;
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim() || 'N/A'}\nReply-To: ${senderEmail.trim() || 'N/A'}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left: Giant LET'S TALK + Outlined Social Buttons */}
          <div className="lg:col-span-6">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-accent-text)]">
              05 // CONTACT
            </span>
            <h2
              className="mt-2 font-display leading-[0.9] tracking-tight text-ink"
              style={{ fontSize: 'clamp(3.6rem, 9vw, 6.5rem)' }}
            >
              {headline}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-body">
              {subcopy}
            </p>

            {/* Outlined Link Buttons */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {links.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between border border-ink bg-surface px-4 py-3.5 text-ink transition-all duration-200 hover:-skew-x-3 hover:border-accent-500 hover:bg-accent-500 hover:text-black"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon name={item.id} size={20} />
                    <div className="min-w-0">
                      <span className="block font-mono text-xs font-bold uppercase tracking-[0.14em]">
                        {item.label}
                      </span>
                      <span className="block truncate font-mono text-[11px] opacity-75">
                        {item.handle}
                      </span>
                    </div>
                  </div>
                  <Icon
                    name="arrow-up-right"
                    size={16}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              ))}
            </div>

            {/* Download CV quick action */}
            <div className="mt-4">
              <a
                href={cv.href}
                download={cv.filename}
                className="group flex w-full items-center justify-between border border-dashed border-ink bg-paper px-4 py-3 text-ink transition-all duration-200 hover:-skew-x-3 hover:border-solid hover:border-accent-500 hover:bg-accent-500 hover:text-black"
              >
                <span className="inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.16em]">
                  <Icon name="download" size={18} />
                  <span>{cv.label} (A4 PDF)</span>
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-75">
                  {cv.filename}
                </span>
              </a>
            </div>
          </div>

          {/* Right: Simple Mailto Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              className="border-2 border-ink bg-surface p-6 shadow-[6px_6px_0px_0px_#000000] dark:shadow-[6px_6px_0px_0px_#CC47FE] sm:p-8"
            >
              <div className="mb-5 flex items-center justify-between border-b border-ink-border pb-3">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-ink">
                  DIRECT MESSAGE // MAILTO
                </span>
                <span className="font-jp text-[11px] font-bold text-[var(--color-accent-text)]">
                  連絡先
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Juan Dela Cruz"
                    className="w-full border border-ink-border bg-paper px-3.5 py-2.5 font-sans text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-ink-border bg-paper px-3.5 py-2.5 font-sans text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted"
                  >
                    Project or Build Details
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your PC build, hardware issue, or web idea..."
                    className="w-full resize-y border border-ink-border bg-paper px-3.5 py-2.5 font-sans text-sm text-ink placeholder:text-ink-muted/60 focus:border-accent-500"
                  />
                </div>

                <button
                  type="submit"
                  className="skew-tag inline-flex w-full items-center justify-center gap-2 border-2 border-ink bg-ink px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-paper transition-all duration-200 hover:border-accent-500 hover:bg-accent-500 hover:text-black"
                >
                  <span className="inline-flex items-center gap-2">
                    <Icon name="send" size={16} />
                    OPEN IN EMAIL CLIENT
                  </span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
