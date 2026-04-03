'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Sparkles, Target, Star, FileText } from 'lucide-react';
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

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-2xl md:text-3xl font-bold text-nuit"
        >
          Trouve ton élan. Trace ta route.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-base md:text-lg text-nuit/60 font-medium"
        >
          L&apos;app qui t&apos;aide à te connaître pour mieux t&apos;orienter.
        </motion.p>

        {mounted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex flex-col sm:flex-row gap-4 items-center"
          >
            <Link
              href={onboardingDone ? '/dashboard' : '/onboarding'}
              className="flex items-center gap-2 bg-gradient-to-r from-yoou-rose to-mandarine text-white font-bold rounded-full px-8 py-4 text-base shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
            >
              <Sparkles size={20} strokeWidth={1.5} />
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

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="grid grid-cols-3 gap-4 mt-6 w-full"
        >
          {[
            { icon: <Target size={24} strokeWidth={1.5} className="text-yoou-rose" />, label: 'Découvre ton profil' },
            { icon: <Star size={24} strokeWidth={1.5} className="text-mandarine" />, label: 'Identifie tes forces' },
            { icon: <FileText size={24} strokeWidth={1.5} className="text-coral" />, label: 'Crée ton CV' },
          ].map(({ icon, label }) => (
            <div
              key={label}
              className="flex flex-col items-center gap-2 bg-white/60 rounded-2xl p-3"
            >
              {icon}
              <span className="text-xs font-semibold text-nuit/70">{label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}
