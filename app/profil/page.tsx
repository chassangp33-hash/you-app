'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getOnboarding, clearAll, OnboardingAnswers } from '@/lib/storage';
import { generateProfile, Profile } from '@/lib/profile';

const VALEUR_COLORS = [
  'bg-coral text-white',
  'bg-mandarine text-white',
  'bg-soleil text-nuit',
  'bg-yoou-rose text-white',
];

const SKILL_EMOJIS: Record<string, string> = {
  'Empathie': '🤝',
  'Créativité': '🎨',
  'Rigueur': '🎯',
  'Leadership': '🚀',
  'Pensée créative': '💡',
  'Esprit analytique': '🔍',
  'Communication': '💬',
  'Organisation': '📋',
  "Apprentissage par l'action": '⚡',
  'Capacité d\'auto-formation': '📚',
  'Écoute active': '👂',
  'Observation fine': '🔭',
  'Expression créative': '✨',
  'Curiosité intellectuelle': '🧠',
  'Intelligence sociale': '🌟',
  'Sens de la planification': '📅',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ProfilPage() {
  const router = useRouter();
  const [answers, setAnswers] = useState<OnboardingAnswers | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = getOnboarding();
    setAnswers(saved);
    if (saved) {
      setProfile(generateProfile(saved));
    }
    setMounted(true);
  }, []);

  function handleReset() {
    clearAll();
    router.push('/onboarding');
  }

  if (!mounted) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center">
        <div className="animate-pulse text-nuit/40 font-semibold">Chargement...</div>
      </div>
    );
  }

  if (!answers || !profile) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center px-4 text-center gap-6">
        <span className="text-5xl">🌱</span>
        <h1 className="text-2xl font-bold text-nuit">Ton profil t&apos;attend !</h1>
        <p className="text-nuit/60 max-w-sm">
          Tu n&apos;as pas encore répondu au questionnaire. Prends 2 minutes pour découvrir qui tu es vraiment.
        </p>
        <Link
          href="/onboarding"
          className="bg-gradient-to-r from-coral to-mandarine text-white font-bold rounded-full px-8 py-4 hover:shadow-lg transition-all"
        >
          Commencer le questionnaire
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col gap-6"
      >
        {/* Titre profil */}
        <motion.div variants={itemVariants} className="text-center">
          <p className="text-sm font-semibold text-nuit/40 uppercase tracking-widest mb-2">Ton profil</p>
          <h1 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-coral to-yoou-rose bg-clip-text text-transparent leading-tight">
            {profile.titre}
          </h1>
        </motion.div>

        {/* Valeurs */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-sm font-bold text-nuit/40 uppercase tracking-widest mb-4">Tes valeurs</h2>
          <div className="flex flex-wrap gap-2">
            {profile.valeurs.map((valeur, i) => (
              <motion.span
                key={valeur}
                variants={itemVariants}
                className={`px-4 py-2 rounded-full text-sm font-bold ${VALEUR_COLORS[i % VALEUR_COLORS.length]}`}
              >
                {valeur}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Soft skills */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-sm font-bold text-nuit/40 uppercase tracking-widest mb-4">Tes soft skills</h2>
          <div className="grid grid-cols-2 gap-3">
            {profile.softSkills.map((skill) => (
              <motion.div
                key={skill}
                variants={itemVariants}
                className="flex items-center gap-3 bg-creme rounded-2xl p-4"
              >
                <span className="text-2xl">{SKILL_EMOJIS[skill] || '⭐'}</span>
                <span className="text-sm font-semibold text-nuit">{skill}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Paragraphe "Qui tu es" */}
        <motion.div variants={itemVariants} className="bg-white rounded-2xl p-6 shadow-sm">
          <h2 className="text-sm font-bold text-nuit/40 uppercase tracking-widest mb-4">Qui tu es</h2>
          <p className="text-nuit/80 leading-relaxed font-medium">
            {profile.paragraphe}
          </p>
        </motion.div>

        {/* Prochaine étape */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-coral to-mandarine rounded-2xl p-6 text-white shadow-md"
        >
          <h2 className="text-sm font-bold text-white/70 uppercase tracking-widest mb-3">Ta prochaine étape</h2>
          <p className="font-semibold text-base mb-4 leading-relaxed">
            Construis ton CV en t&apos;appuyant sur ton profil — tes soft skills sont déjà prêts à être intégrés.
          </p>
          <Link
            href="/cv"
            className="inline-block bg-white text-coral font-bold rounded-full px-6 py-3 text-sm hover:shadow-lg hover:scale-105 transition-all"
          >
            Créer mon CV →
          </Link>
        </motion.div>

        {/* Actions */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 items-center justify-center pt-2">
          <Link
            href="/cv"
            className="w-full sm:w-auto text-center bg-nuit text-white font-bold rounded-full px-8 py-3 hover:bg-nuit/90 transition-all"
          >
            Voir mon CV
          </Link>
          <button
            onClick={handleReset}
            className="w-full sm:w-auto text-center text-nuit/50 hover:text-nuit font-semibold text-sm transition-colors"
          >
            Refaire le questionnaire
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
