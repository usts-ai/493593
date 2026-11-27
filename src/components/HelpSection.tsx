import React from 'react';
import { motion } from 'framer-motion';
import { HELP_NUMBERS } from '../data/mock';

const HelpSection: React.FC = () => {
  return (
    <section id="aide" className="relative py-16 sm:py-24 gradient-mesh">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
            Annuaire d’aide
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[var(--ink)] leading-tight">
            Toujours orienté vers le bon soutien
          </h2>
          <p className="mt-4 text-[var(--ink-soft)] text-base sm:text-lg">
            Lorsqu’une détresse est détectée, Serein affiche les numéros adaptés — sans jamais remplacer les professionnels.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {HELP_NUMBERS.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className="group rounded-3xl bg-white/80 border border-white p-5 sm:p-6 shadow-sm hover:shadow-xl hover:shadow-[rgba(152,255,152,0.25)] transition-shadow duration-300"
            >
              <p className="font-[Fraunces] text-2xl sm:text-3xl text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                {item.name}
              </p>
              <p className="mt-2 text-sm text-[var(--ink-soft)] leading-snug">{item.desc}</p>
              <p className="mt-4 inline-block rounded-full bg-[var(--lavender)] px-3 py-1 text-[11px] font-semibold text-[var(--ink)]">
                {item.note}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HelpSection;
