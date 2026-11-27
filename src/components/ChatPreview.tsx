import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CHAT_MESSAGES } from '../data/mock';

const ChatPreview: React.FC = () => {
  const [visible, setVisible] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (visible >= CHAT_MESSAGES.length) {
      const reset = setTimeout(() => {
        setVisible(0);
        setTyping(false);
      }, 4200);
      return () => clearTimeout(reset);
    }

    setTyping(CHAT_MESSAGES[visible]?.from === 'bot');
    const delay = CHAT_MESSAGES[visible]?.from === 'bot' ? 1100 : 700;
    const t = setTimeout(() => {
      setTyping(false);
      setVisible((v) => v + 1);
    }, delay);
    return () => clearTimeout(t);
  }, [visible]);

  const shown = CHAT_MESSAGES.slice(0, visible);

  return (
    <section id="demo-chat" className="relative py-16 sm:py-24 gradient-mesh overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
              Conversation
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl text-[var(--ink)] leading-tight">
              Un dialogue doux, encadré et responsable
            </h2>
            <p className="mt-4 text-[var(--ink-soft)] text-base sm:text-lg leading-relaxed max-w-md">
              Chaque réponse suit un cadre validé par des psychologues. En cas de détresse, Serein priorise l’orientation vers les numéros d’aide.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                'Garde-fous et limites claires',
                'Détection prioritaire de la détresse',
                'Annuaire d’aide contextuel',
              ].map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * i }}
                  className="flex items-center gap-3 text-sm sm:text-base text-[var(--ink)]"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--mint)] text-[var(--ink)] text-xs font-bold">
                    {i + 1}
                  </span>
                  {item}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center"
          >
            <div className="relative w-[min(100%,300px)] sm:w-[320px]">
              <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[var(--mint)]/40 via-[var(--sky)]/30 to-[var(--lavender)]/50 blur-2xl animate-pulse-soft" />
              <div className="relative rounded-[2.4rem] border-[6px] border-[var(--ink)] bg-[#0F1C1A] shadow-2xl overflow-hidden phone-shine">
                <div className="flex justify-center pt-3 pb-2">
                  <div className="h-5 w-24 rounded-full bg-black/80" />
                </div>
                <div className="bg-gradient-to-b from-[#1B2E2B] to-[#243B38] px-4 pb-4 pt-2 min-h-[460px] flex flex-col">
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-10 w-10 rounded-full bg-[var(--mint)] flex items-center justify-center">
                      <span className="h-3 w-3 rounded-full bg-[var(--accent)]" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-semibold">Serein</p>
                      <p className="text-[var(--mint)] text-[10px]">En ligne · Cadre sécurisé</p>
                    </div>
                  </div>

                  <div className="flex-1 space-y-3 overflow-hidden">
                    <AnimatePresence initial={false}>
                      {shown.map((msg, idx) => (
                        <motion.div
                          key={`${idx}-${msg.text.slice(0, 12)}`}
                          initial={{ opacity: 0, y: 14, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.35 }}
                          className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${
                              msg.from === 'user'
                                ? 'rounded-br-md bg-[var(--accent)] text-white'
                                : 'rounded-bl-md bg-white/10 text-white/95 border border-white/10'
                            }`}
                          >
                            {msg.text}
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    {typing && visible < CHAT_MESSAGES.length && (
                      <div className="flex justify-start">
                        <div className="rounded-2xl rounded-bl-md bg-white/10 border border-white/10 px-4 py-3 flex gap-1.5">
                          <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white/70" />
                          <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white/70" />
                          <span className="typing-dot h-1.5 w-1.5 rounded-full bg-white/70" />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 flex items-center gap-2 rounded-full bg-white/10 border border-white/10 px-3 py-2">
                    <span className="flex-1 text-xs text-white/40">Écrire un message…</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--mint)] text-[var(--ink)] text-xs font-bold">
                      ↑
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ChatPreview;
