import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FEATURES, IMAGES } from '../data/mock';

const toneBg: Record<string, string> = {
  mint: 'from-[var(--mint)]/50 to-white',
  sky: 'from-[var(--sky)]/60 to-white',
  lavender: 'from-[var(--lavender)] to-white',
};

const Features: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="fonctionnalites" className="relative py-16 sm:py-24 bg-[var(--cream)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-10 sm:mb-14"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
            Fonctionnalités
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-[var(--ink)] leading-tight">
            Tout pour un accompagnement serein
          </h2>
          <p className="mt-4 text-[var(--ink-soft)] text-base sm:text-lg">
            De l’onboarding à la conversation vocale, chaque étape est conçue pour la confiance et la clarté.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8">
          <div className="lg:col-span-5 flex flex-col gap-2">
            {FEATURES.map((f, i) => (
              <motion.button
                key={f.id}
                type="button"
                onClick={() => setActive(i)}
                whileHover={{ x: 4 }}
                className={`text-left rounded-2xl px-4 sm:px-5 py-4 transition-all duration-300 border ${
                  active === i
                    ? 'bg-white border-[var(--mint-deep)]/40 shadow-lg shadow-[rgba(95,207,122,0.15)]'
                    : 'bg-transparent border-transparent hover:bg-white/70'
                }`}
              >
                <span className="text-xs font-bold text-[var(--accent)]">0{i + 1}</span>
                <h3 className="mt-1 font-[Fraunces] text-lg sm:text-xl text-[var(--ink)]">{f.title}</h3>
                <AnimatePresence>
                  {active === i && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-2 text-sm text-[var(--ink-soft)] leading-relaxed overflow-hidden"
                    >
                      {f.text}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.button>
            ))}
          </div>

          <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[420px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={FEATURES[active].id}
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.02, y: -8 }}
                transition={{ duration: 0.45 }}
                className={`absolute inset-0 rounded-3xl overflow-hidden bg-gradient-to-br ${toneBg[FEATURES[active].tone]} p-1`}
              >
                <div className="relative h-full w-full rounded-[1.35rem] overflow-hidden">
                  <img
                    src={
                      active % 3 === 0
                        ? IMAGES.meditation
                        : active % 3 === 1
                          ? IMAGES.yoga
                          : IMAGES.breath
                    }
                    alt={FEATURES[active].title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                    <p className="font-[Fraunces] text-2xl sm:text-3xl text-white">
                      {FEATURES[active].title}
                    </p>
                    <p className="mt-2 text-sm sm:text-base text-white/80 max-w-md">
                      {FEATURES[active].text}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
