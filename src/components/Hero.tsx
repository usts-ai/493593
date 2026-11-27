import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IMAGES } from '../data/mock';

const Hero: React.FC = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] flex items-end overflow-hidden"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Moment de méditation et de calme"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1B2E2B]/90 via-[#1B2E2B]/35 to-[#ADD8E6]/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B2E2B]/50 via-transparent to-transparent" />
      </motion.div>

      <div className="pointer-events-none absolute top-28 right-8 sm:right-16 h-32 w-32 sm:h-48 sm:w-48 rounded-full bg-[var(--mint)]/30 blur-3xl animate-pulse-soft" />
      <div className="pointer-events-none absolute bottom-40 left-6 h-24 w-24 rounded-full bg-[var(--sky)]/40 blur-2xl animate-float" />

      <motion.div
        style={{ opacity }}
        className="relative z-10 w-full mx-auto max-w-6xl px-4 sm:px-6 pb-16 sm:pb-24 pt-32"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="mb-4 font-[Fraunces] text-3xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight"
        >
          Serein
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-2xl sm:text-3xl md:text-4xl font-medium text-white/95 leading-tight"
        >
          Votre compagnon IA de bien-être, à l’écoute
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-4 max-w-lg text-base sm:text-lg text-white/75 leading-relaxed"
        >
          Une application iOS et Android pensée avec des psychologues : dialogue sécurisé, détection de détresse et orientation vers l’aide.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4"
        >
          <a
            href="#fonctionnalites"
            className="inline-flex items-center justify-center rounded-full bg-[var(--mint)] px-7 py-3.5 text-sm font-bold text-[var(--ink)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_12px_40px_rgba(152,255,152,0.45)]"
          >
            Explorer l’expérience
          </a>
          <a
            href="#demo-chat"
            className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:border-white/70"
          >
            Voir le chat
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
