import React from 'react';
import { motion } from 'framer-motion';
import { STATS } from '../data/mock';

const StatsBar: React.FC = () => {
  return (
    <section className="relative -mt-8 sm:-mt-12 z-20 px-4 sm:px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl glass rounded-3xl shadow-xl shadow-[rgba(42,157,143,0.12)] px-4 py-6 sm:px-8 sm:py-8"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-[Fraunces] text-2xl sm:text-3xl md:text-4xl text-[var(--ink)]">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[var(--ink-soft)] font-medium">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default StatsBar;
