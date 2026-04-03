'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, CheckCircle } from 'lucide-react';
import QuizStep from '@/components/ui/QuizStep';
import Badge from '@/components/ui/Badge';
import { markQuizCompleted } from '@/lib/gamification';

const QUESTIONS = [
  { id: 'q1', question: 'Dans une relation, tu as besoin de...', options: ['Beaucoup de temps seul·e pour te ressourcer', 'Être souvent ensemble et connecté·e', 'Un équilibre bien dosé', 'De l\'espace mais de la proximité émotionnelle'] },
  { id: 'q2', question: 'En cas de dispute, tu as tendance à...', options: ['Avoir besoin de distance pour te calmer', 'Vouloir régler les choses tout de suite', 'Éviter le conflit et espérer que ça passe', 'Chercher une solution ensemble calmement'] },
  { id: 'q3', question: 'Tu te sens aimé·e quand...', options: ['On te dit des choses tendres', 'On passe du temps de qualité avec toi', 'On te rend des services concrets', 'On te fait de petits cadeaux attentionnés'] },
  { id: 'q4', question: 'En amour, ce qui te fait le plus peur ?', options: ['L\'abandon ou la distance', 'La perte d\'indépendance', 'Le conflit ou les tensions', 'Ne pas être à la hauteur'] },
  { id: 'q5', question: 'Ta définition d\'une relation saine ?', options: ['Deux personnes libres qui choisissent d\'être ensemble', 'Une fusion totale et passionnée', 'Une amitié profonde avec de l\'amour', 'Un partenariat solide et organisé'] },
  { id: 'q6', question: 'Ce dont tu as le plus besoin chez un·e partenaire ?', options: ['La sécurité émotionnelle', 'L\'indépendance et le respect de ton espace', 'L\'aventure et la complicité', 'La loyauté et la stabilité'] },
];

const STYLES = [
  {
    id: 'secure',
    label: 'Style Sécure',
    description: 'Tu es à l\'aise avec l\'intimité et l\'indépendance. Tu sais exprimer tes besoins et tu es stable dans tes relations.',
    conseils: ['Communique clairement tes besoins — c\'est ta force', 'Aide tes partenaires moins stables à se sentir en sécurité', 'Ton style est rare et précieux'],
    color: 'coral' as const,
  },
  {
    id: 'anxieux',
    label: 'Style Anxieux',
    description: 'Tu es profondément investi·e dans tes relations et tu as parfois peur de l\'abandon. Tu as besoin de beaucoup de réassurance.',
    conseils: ['Travaille sur ta sécurité intérieure — elle ne dépend pas des autres', 'Communique tes peurs clairement plutôt que d\'attendre que l\'autre devine', 'L\'intensité que tu ressens est une force quand elle est bien canalisée'],
    color: 'yoou-rose' as const,
  },
  {
    id: 'evitant',
    label: 'Style Évitant',
    description: 'Tu valorises beaucoup ton indépendance et tu peux avoir du mal à t\'ouvrir émotionnellement. Tu as besoin d\'espace.',
    conseils: ['L\'intimité ne signifie pas perdre ton indépendance', 'Essaie de nommer ce que tu ressens — même brièvement', 'Ton autonomie est une qualité, pas une barrière'],
    color: 'mandarine' as const,
  },
];

function computeStyle(answers: Partial<Record<string, number>>): typeof STYLES[number] {
  const scores = { secure: 0, anxieux: 0, evitant: 0 };
  const mapping: Record<string, Record<number, keyof typeof scores>> = {
    q1: { 0: 'evitant', 1: 'anxieux', 2: 'secure', 3: 'secure' },
    q2: { 0: 'evitant', 1: 'anxieux', 2: 'anxieux', 3: 'secure' },
    q3: { 0: 'anxieux', 1: 'secure', 2: 'secure', 3: 'secure' },
    q4: { 0: 'anxieux', 1: 'evitant', 2: 'anxieux', 3: 'secure' },
    q5: { 0: 'evitant', 1: 'anxieux', 2: 'secure', 3: 'secure' },
    q6: { 0: 'anxieux', 1: 'evitant', 2: 'secure', 3: 'secure' },
  };
  Object.entries(answers).forEach(([key, val]) => {
    if (val !== undefined && mapping[key]) {
      const style = mapping[key][val];
      if (style) scores[style]++;
    }
  });
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return STYLES.find((s) => s.id === best) || STYLES[0];
}

export default function DatingPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<string, number>>>({});
  const [result, setResult] = useState<typeof STYLES[number] | null>(null);

  const current = QUESTIONS[currentIndex];

  function handleSelect(option: string) {
    const idx = QUESTIONS[currentIndex].options.indexOf(option);
    const newAnswers = { ...answers, [current.id]: idx };
    setAnswers(newAnswers);
    if (currentIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 150);
    } else {
      markQuizCompleted('dating');
      setResult(computeStyle(newAnswers));
    }
  }

  if (result) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <Heart size={48} strokeWidth={1.5} className="text-yoou-rose mx-auto mb-4" />
          <h1 className="text-3xl font-extrabold text-nuit mb-2">{result.label}</h1>
          <p className="text-nuit/60 font-medium max-w-lg mx-auto">{result.description}</p>
        </motion.div>
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
          <h2 className="font-bold text-nuit mb-4">Conseils pour toi</h2>
          <ul className="flex flex-col gap-3">
            {result.conseils.map((c) => (
              <li key={c} className="flex items-start gap-3">
                <Heart size={16} strokeWidth={1.5} className="text-yoou-rose mt-0.5 shrink-0" />
                <span className="text-nuit/80 font-medium">{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center">
          <Badge label={result.label} color={result.color} />
        </div>
        <button onClick={() => { setResult(null); setCurrentIndex(0); setAnswers({}); }} className="mt-6 w-full text-center text-sm text-nuit/50 hover:text-nuit font-semibold">Recommencer</button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Heart size={28} strokeWidth={1.5} className="text-yoou-rose" />
        <h1 className="text-2xl font-bold text-nuit">Mes besoins relationnels</h1>
      </div>
      <AnimatePresence mode="wait">
        <QuizStep
          key={currentIndex}
          question={current.question}
          options={[...current.options]}
          selected={answers[current.id] !== undefined ? current.options[answers[current.id]!] : null}
          onSelect={handleSelect}
          step={currentIndex + 1}
          total={QUESTIONS.length}
        />
      </AnimatePresence>
      <div className="mt-4">
        <button onClick={() => currentIndex > 0 && setCurrentIndex(currentIndex - 1)} disabled={currentIndex === 0} className="text-sm font-semibold px-4 py-2 rounded-full text-nuit/50 hover:text-nuit hover:bg-nuit/5 disabled:opacity-30 transition-all">Précédent</button>
      </div>
    </div>
  );
}
