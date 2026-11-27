import React from 'react';
import { motion } from 'framer-motion';
import { PREMIUM_PERKS, IMAGES } from '../data/mock';

const Premium: React.FC = () => {
  return (
    <section id="premium" className="relative py-16 sm:py-24 bg-[var(--ink)] text-white overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 w-1/2 h-full opacity-40">
        <img
          src={IMAGES.spa}
          alt="Ambiance bien-être"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-[var(--ink)]/70 to-[var(--ink)]" />
      </div>
      <div className="pointer-events-none absolute -left-20 top-20 h-64 w-64 rounded-full bg-[var(--mint)]/20 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-xl">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--mint)] mb-3"
          >
            Abonnement Premium
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl leading-tight"
          >
            Personnalisez votre compagnon
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 text-white/70 text-base sm:text-lg leading-relaxed"
          >
            Débloquez une expérience sur-mesure via les achats in-app, tout en respectant les règles des stores Apple et Google.
          </motion.p>

          <ul className="mt-8 space-y-3">
            {PREMIUM_PERKS.map((perk, i) => (
              <motion.li
                key={perk}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3"
              >
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--mint)] text-[var(--ink)] text-[10px] font-bold">
                  ✓
                </span>
                <span className="text-sm sm:text-base text-white/90">{perk}</span>
              </motion.li>
            ))}
          </ul>

          <motion.a
            href="#top"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            className="mt-10 inline-flex rounded-full bg-[var(--mint)] px-8 py-3.5 text-sm font-bold text-[var(--ink)] shadow-[0_12px_40px_rgba(152,255,152,0.3)]"
          >
            Essayer Premium
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Premium;
