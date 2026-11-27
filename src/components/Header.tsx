import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS } from '../data/mock';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-2' : 'py-4'
      }`}
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 transition-all duration-500 ${
          scrolled
            ? 'glass rounded-2xl shadow-[0_8px_40px_rgba(42,157,143,0.12)] py-3'
            : 'py-1'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[var(--mint)] shadow-sm transition-transform duration-300 group-hover:scale-110">
              <span className="h-3 w-3 rounded-full bg-[var(--accent)]" />
            </span>
            <span className="font-[Fraunces] text-xl sm:text-2xl font-semibold tracking-tight text-[var(--ink)]">
              Serein
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-3 py-2 text-sm font-medium text-[var(--ink-soft)] transition-colors hover:text-[var(--ink)] group"
              >
                {link.label}
                <span className="absolute left-3 right-3 bottom-1 h-[2px] origin-left scale-x-0 rounded-full bg-[var(--mint-deep)] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#premium"
              className="rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[var(--accent)] hover:shadow-lg hover:shadow-[rgba(42,157,143,0.35)]"
            >
              Découvrir Premium
            </a>
          </div>

          <button
            type="button"
            aria-label="Menu"
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-full glass"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="flex flex-col gap-1.5">
              <span className={`block h-0.5 w-5 bg-[var(--ink)] transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-5 bg-[var(--ink)] transition-opacity ${open ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-5 bg-[var(--ink)] transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="md:hidden mx-4 mt-2 glass rounded-2xl p-4 shadow-xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-base font-medium text-[var(--ink)] hover:bg-white/60"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#premium"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-[var(--ink)] px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Découvrir Premium
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
