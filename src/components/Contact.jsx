import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

function BrandIcon({ id }) {
  if (id === 'email') {
    return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.24 2.76.12 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.4-5.26 5.69.42.36.79 1.07.79 2.16v3.2c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
      </svg>
    );
  }
  if (id === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12c-.29-.04-1.3-.12-2.48-.12-2.45 0-4.13 1.5-4.13 4.24v2.36H7.4v3.2h2.78V22h3.32Z" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.03-1.62-4.77-4.08-4.77-1.88 0-2.72 1.03-3.19 1.76V8.5H9.8c.04.96 0 11 0 11h3.37v-6.14c0-.33.02-.66.12-.9.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1 1.85 2.47V19.5h3.43v-6.48Z" />
      </svg>
    );
  }
  return null;
}

export function Contact() {
  const { headline, subcopy, email, links } = portfolioData.contact;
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
                    <BrandIcon id={item.id} />
                    <div className="min-w-0">
                      <span className="block font-mono text-xs font-bold uppercase tracking-[0.14em]">
                        {item.label}
                      </span>
                      <span className="block truncate font-mono text-[11px] opacity-75">
                        {item.handle}
                      </span>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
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
                    <Send className="h-3.5 w-3.5" />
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
