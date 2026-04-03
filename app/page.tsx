'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { getOnboarding } from '@/lib/storage';

export default function HomePage() {
  const [onboardingDone, setOnboardingDone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const answers = getOnboarding();
    setOnboardingDone(answers !== null);
    setMounted(true);
  }, []);

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="flex flex-col items-center gap-6 max-w-xl"
      >
        {/* Logo géant */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="font-extrabold text-8xl md:text-9xl leading-none select-none">
            <span className="text-yoou-rose">y</span>
            <span className="text-mandarine">oou</span>
          </span>
        </motion.div>

        {/* Slogan */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-2xl md:text-3xl font-bold text-nuit"
        >
          Trouve ton élan. Trace ta route.
        </motion.h1>

        {/* Sous-titre */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-base md:text-lg text-nuit/60 font-medium"
        >
          L&apos;app qui t&apos;aide à te connaître pour mieux t&apos;orienter.
        </motion.p>

        {/* CTA */}
        {mounted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-4 items-center"
          >
            <Link
              href={onboardingDone ? '/profil' : '/onboarding'}
              className="bg-gradient-to-r from-coral to-mandarine text-white font-bold rounded-full px-8 py-4 text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
            >
              {onboardingDone ? 'Reprendre mon parcours' : 'Commencer mon parcours'}
            </Link>
            {onboardingDone && (
              <Link
                href="/onboarding"
                className="text-sm text-nuit/50 hover:text-nuit transition-colors font-medium"
              >
                Recommencer le questionnaire
              </Link>
            )}
          </motion.div>
        )}

        {/* Features résumé */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="grid grid-cols-3 gap-4 mt-6 w-full"
        >
          {[
            { emoji: '🎯', label: 'Découvre ton profil' },
            { emoji: '✨', label: 'Identifie tes forces' },
            { emoji: '📄', label: 'Crée ton CV' },
          ].map(({ emoji, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 bg-white/60 rounded-2xl p-3"
            >
              <span className="text-2xl">{emoji}</span>
              <span className="text-xs font-semibold text-nuit/70">{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
