import React from 'react';
import { motion } from 'framer-motion';

const SOCIAL = [
  { label: 'Instagram', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'X', href: '#' },
  { label: 'YouTube', href: '#' },
];

const LEGAL = [
  { label: 'Mentions légales', href: '#' },
  { label: 'Politique de confidentialité', href: '#' },
  { label: 'CGU', href: '#' },
  { label: 'Gestion des cookies', href: '#' },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/40 bg-[var(--ink)] text-white">
      <div className="pointer-events-none absolute -top-24 left-1/4 h-48 w-48 rounded-full bg-[var(--mint)]/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[var(--sky)]/25 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#top" className="inline-flex items-center gap-2 group">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--mint)] transition-transform group-hover:scale-110">
                <span className="h-3 w-3 rounded-full bg-[var(--accent)]" />
              </span>
              <span className="font-[Fraunces] text-2xl font-semibold">Serein</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              L’application mobile de bien-être avec chatbot IA, encadrée par des psychologues et pensée pour votre sérénité.
            </p>
          </div>

          <div>
            <h4 className="font-[Fraunces] text-lg mb-4">Explorer</h4>
            <ul className="space-y-2">
              {[
                { label: 'Fonctionnalités', href: '#fonctionnalites' },
                { label: 'Sécurité', href: '#securite' },
                { label: 'Premium', href: '#premium' },
                { label: 'Aide', href: '#aide' },
              ].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/65 transition-all duration-300 hover:text-[var(--mint)] hover:pl-1 inline-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[Fraunces] text-lg mb-4">Légal</h4>
            <ul className="space-y-2">
              {LEGAL.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-white/65 transition-all duration-300 hover:text-[var(--sky)] hover:pl-1 inline-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-[Fraunces] text-lg mb-4">Réseaux</h4>
            <div className="flex flex-wrap gap-2">
              {SOCIAL.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ y: -3, scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:border-[var(--mint)] hover:bg-[var(--mint)]/15 hover:text-white"
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
            <p className="mt-6 text-xs text-white/45 leading-relaxed">
              En cas de détresse, contactez le 3114 (prévention du suicide) ou le 15.
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10 pt-8">
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} Serein — Démo visuelle. Tous droits réservés.
          </p>
          <p className="text-xs text-white/45">
            iOS & Android · Hébergement HDS · Accès 18+
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
