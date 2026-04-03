'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle, CheckCircle } from 'lucide-react';
import QuizStep from '@/components/ui/QuizStep';
import Badge from '@/components/ui/Badge';
import { markQuizCompleted } from '@/lib/gamification';

const QUESTIONS = [
  { id: 'q1', question: 'Quand tu exprimes un désaccord, tu...', options: ['Dis clairement ce que tu penses', 'Cherches à comprendre l\'autre d\'abord', 'Analyses la situation avant de répondre', 'Évites le conflit si possible'] },
  { id: 'q2', question: 'Dans une réunion, tu...', options: ['Prends la parole spontanément', 'Attends qu\'on te donne la parole', 'Prépares tes arguments à l\'avance', 'Écoutes et résumes les échanges'] },
  { id: 'q3', question: 'Quand quelqu\'un te demande un service difficile, tu...', options: ['Dis non sans te justifier', 'Acceptes même si c\'est gênant', 'Expliques pourquoi tu ne peux pas', 'Proposes une alternative'] },
  { id: 'q4', question: 'Face à une critique, tu...', options: ['La reçois et tu défends ton point de vue', 'L\'acceptes pour maintenir l\'harmonie', 'Analyses si elle est justifiée', 'Tu te remets en question profondément'] },
  { id: 'q5', question: 'Pour convaincre quelqu\'un, tu...', options: ['Utilises des arguments directs et forts', 'Cherches ce qui le motive', 'Appuies sur des faits et données', 'Prends le temps de construire la confiance'] },
  { id: 'q6', question: 'Ton style en réunion de crise ?', options: ['Tu cadres et tu décides', 'Tu soutiens le groupe', 'Tu analyses les options', 'Tu préfères écouter avant de parler'] },
  { id: 'q7', question: 'Quand un collègue t\'énerve, tu...', options: ['Tu lui dis directement', 'Tu passes l\'éponge', 'Tu cherches à comprendre pourquoi', 'Tu en parles à quelqu\'un d\'autre d\'abord'] },
  { id: 'q8', question: 'Ton rapport aux compliments ?', options: ['Tu les reçois avec confiance', 'Tu minimises ou tu gênes', 'Tu cherches à savoir si c\'est sincère', 'Ça te touche beaucoup'] },
];

const PROFILS = [
  {
    id: 'assertif',
    label: 'Assertif·ve',
    description: 'Tu t\'exprimes avec clarté et confiance, tu poses tes limites naturellement et tu sais ce que tu veux.',
    conseils: ['Continue à écouter autant que tu parles', 'Laisse de l\'espace aux plus discrets', 'Ton assurance est un atout — utilise-la pour fédérer'],
    color: 'coral' as const,
  },
  {
    id: 'accommodant',
    label: 'Accommodant·e',
    description: 'Tu es bienveillant·e et tu te soucies de l\'harmonie du groupe. Tu peux parfois t\'oublier pour les autres.',
    conseils: ['Entraîne-toi à dire non sans te justifier', 'Tes besoins comptent autant que ceux des autres', 'La bienveillance est une force — ne la sacrifie pas pour complaire'],
    color: 'mandarine' as const,
  },
  {
    id: 'analytique',
    label: 'Analytique',
    description: 'Tu observes, tu écoutes, tu réfléchis avant de parler. Tu es précis·e, structuré·e et crédible.',
    conseils: ['Partage plus spontanément tes idées — elles ont de la valeur', 'Ne laisse pas l\'analyse bloquer l\'action', 'Ta rigueur est précieuse dans les situations complexes'],
    color: 'nuit' as const,
  },
];

function computeProfil(answers: Partial<Record<string, number>>): typeof PROFILS[number] {
  const scores = { assertif: 0, accommodant: 0, analytique: 0 };
  const mapping: Record<number, keyof typeof scores> = { 0: 'assertif', 1: 'accommodant', 2: 'analytique', 3: 'analytique' };
  Object.values(answers).forEach((val) => {
    if (val !== undefined) scores[mapping[val] || 'assertif']++;
  });
  const best = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return PROFILS.find((p) => p.id === best) || PROFILS[0];
}

export default function StyleSocialPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<string, number>>>({});
  const [result, setResult] = useState<typeof PROFILS[number] | null>(null);

  const current = QUESTIONS[currentIndex];

  function handleSelect(option: string) {
    const idx = QUESTIONS[currentIndex].options.indexOf(option);
    const newAnswers = { ...answers, [current.id]: idx };
    setAnswers(newAnswers);
    if (currentIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 150);
    } else {
      markQuizCompleted('style-social');
      setResult(computeProfil(newAnswers));
    }
  }

  if (result) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <MessageCircle size={48} strokeWidth={1.5} className="text-mandarine mx-auto mb-4" />
          <h1 className="text-3xl font-extrabold text-nuit mb-2">Tu es {result.label}</h1>
          <p className="text-nuit/60 font-medium max-w-lg mx-auto">{result.description}</p>
        </motion.div>
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-4">
          <h2 className="font-bold text-nuit mb-4">Conseils pour toi</h2>
          <ul className="flex flex-col gap-3">
            {result.conseils.map((c) => (
              <li key={c} className="flex items-start gap-3">
                <CheckCircle size={18} strokeWidth={1.5} className="text-mandarine mt-0.5 shrink-0" />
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
        <MessageCircle size={28} strokeWidth={1.5} className="text-mandarine" />
        <h1 className="text-2xl font-bold text-nuit">Mon style social</h1>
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
