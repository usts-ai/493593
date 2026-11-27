import React from 'react';
import { motion } from 'framer-motion';
import { SECURITY_POINTS, IMAGES } from '../data/mock';

const Security: React.FC = () => {
  return (
    <section id="securite" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={IMAGES.nature}
          alt="Nature apaisante"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[var(--lavender)]/90 via-[var(--cream)]/95 to-[var(--sky)]/40" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
              Sécurité
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-[var(--ink)] leading-tight">
              Vos données de santé, protégées
            </h2>
            <p className="mt-4 text-[var(--ink-soft)] text-base sm:text-lg leading-relaxed">
              Serein s’appuie sur un hébergement certifié HDS, le chiffrement des conversations et un parcours de consentement RGPD transparent.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            {SECURITY_POINTS.map((point, i) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="glass rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-xl hover:shadow-[rgba(126,184,204,0.25)] transition-shadow duration-300"
              >
                <div className="mb-3 h-10 w-10 rounded-xl bg-gradient-to-br from-[var(--mint)] to-[var(--sky)] flex items-center justify-center">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--ink)]" />
                </div>
                <h3 className="font-[Fraunces] text-lg text-[var(--ink)]">{point.title}</h3>
                <p className="mt-2 text-sm text-[var(--ink-soft)] leading-relaxed">{point.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Security;
