import React from 'react';
import { motion } from 'framer-motion';
import { IMAGES } from '../data/mock';

const STEPS = [
  {
    version: 'V1',
    title: 'Chat écrit',
    text: 'Inscription 18+, consentement RGPD, conversation textuelle et détection de détresse.',
  },
  {
    version: 'V2',
    title: 'Voix & avancé',
    text: 'Speech-to-text, text-to-speech et personnalisation premium enrichie.',
  },
];

const Roadmap: React.FC = () => {
  return (
    <section className="relative py-16 sm:py-20 overflow-hidden bg-[var(--cream)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden aspect-[4/3] sm:aspect-[16/11]"
          >
            <img
              src={IMAGES.calm}
              alt="Espace calme et lumineux"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[var(--ink)]/50 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8">
              <p className="font-[Fraunces] text-2xl sm:text-3xl text-white">Livraison progressive</p>
              <p className="mt-1 text-sm text-white/80">Du MVP textuel à l’expérience vocale complète</p>
            </div>
          </motion.div>

          <div className="space-y-4">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.version}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ scale: 1.02 }}
                className="relative rounded-2xl bg-white border border-[var(--sky)]/40 p-5 sm:p-6 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="rounded-full bg-[var(--mint)] px-3 py-1 text-xs font-bold text-[var(--ink)]">
                    {step.version}
                  </span>
                  <h3 className="font-[Fraunces] text-xl text-[var(--ink)]">{step.title}</h3>
                </div>
                <p className="text-sm sm:text-base text-[var(--ink-soft)] leading-relaxed">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Roadmap;
