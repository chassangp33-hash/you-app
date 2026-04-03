'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Handshake, CheckCircle } from 'lucide-react';
import QuizStep from '@/components/ui/QuizStep';
import Badge from '@/components/ui/Badge';
import { markQuizCompleted } from '@/lib/gamification';

const QUESTIONS = [
  { id: 'q1', question: 'Ce qui te touche le plus de la part d\'un·e proche ?', options: ['Qu\'il/elle me dise qu\'il/elle m\'apprécie', 'Qu\'on passe du temps ensemble sans téléphone', 'Qu\'il/elle m\'aide concrètement', 'Un petit cadeau qui montre qu\'il/elle a pensé à moi', 'Un câlin ou une tape dans le dos'] },
  { id: 'q2', question: 'Quand tu veux montrer de l\'affection, tu...', options: ['Complimentes ou exprimes ta gratitude', 'Proposes de passer du temps ensemble', 'Rends service ou anticipes les besoins', 'Offres un petit quelque chose', 'Fais une accolade ou un geste physique'] },
  { id: 'q3', question: 'Tu te sens peu aimé·e quand...', options: ['On ne te dit pas qu\'on t\'apprécie', 'On annule des plans avec toi', 'On ne t\'aide pas quand tu en as besoin', 'On oublie des occasions importantes', 'On ne te touche pas affectueusement'] },
  { id: 'q4', question: 'Le meilleur moment avec un·e proche, c\'est...', options: ['Une conversation profonde où on se dit tout', 'Une activité partagée, juste nous deux', 'Quand il/elle m\'aide à déménager ou réparer quelque chose', 'Recevoir un cadeau surprise bien choisi', 'Un long câlin ou une promenade bras dessus bras dessous'] },
  { id: 'q5', question: 'Ce que tu attends le plus après une dure journée ?', options: ['Qu\'on te dise que tu as assuré', 'Que quelqu\'un reste avec toi', 'Qu\'on s\'occupe de toi concrètement', 'Un petit geste attentionné', 'Du contact physique réconfortant'] },
  { id: 'q6', question: 'Ce qui te manquerait le plus dans une relation ?', options: ['Les mots doux et les encouragements', 'Les moments partagés de qualité', 'L\'entraide au quotidien', 'Les gestes et cadeaux d\'attention', 'La proximité physique et les gestes affectueux'] },
  { id: 'q7', question: 'Quand un·e ami·e est dans la peine, tu...', options: ['Lui dis des mots qui réconfortent', 'Passes du temps avec lui/elle', 'Fais quelque chose de concret pour aider', 'Lui amènes quelque chose de gentil', 'Le/la serre dans tes bras'] },
  { id: 'q8', question: 'Tu seras le plus touché·e si quelqu\'un te...', options: ['Écrit un message sincère', 'Te propose une sortie rien que pour vous deux', 'Prend en charge quelque chose que tu devais faire', 'T\'offre un truc qui montre qu\'il/elle pense à toi', 'Te masse les épaules quand tu es stressé·e'] },
  { id: 'q9', question: 'Pour toi, l\'amour c\'est avant tout...', options: ['Se le dire avec des mots', 'Se le montrer par le temps passé ensemble', 'Se l\'exprimer par les actes du quotidien', 'Se l\'exprimer par les attentions', 'Se sentir physiquement proche'] },
  { id: 'q10', question: 'Ce qui compte le plus dans une amitié profonde ?', options: ['La communication et la transparence', 'Les souvenirs partagés', 'La solidarité et l\'aide mutuelle', 'Les petits gestes de l\'amitié', 'La chaleur humaine et le contact'] },
];

const LANGAGES = [
  { id: 0, label: 'Paroles valorisantes', description: 'Tu as besoin de mots doux, d\'encouragements et d\'expressions verbales d\'amour pour te sentir aimé·e.', color: 'yoou-rose' as const },
  { id: 1, label: 'Temps de qualité', description: 'Tu as besoin d\'attention exclusive et de moments partagés pour te sentir vraiment connecté·e.', color: 'coral' as const },
  { id: 2, label: 'Services rendus', description: 'Les actes concrets et l\'entraide sont la manière dont tu donnes et reçois de l\'amour.', color: 'mandarine' as const },
  { id: 3, label: 'Cadeaux', description: 'Pour toi, les gestes d\'attention et les cadeaux thoughtful sont des symboles puissants d\'amour.', color: 'soleil' as const },
  { id: 4, label: 'Toucher physique', description: 'La proximité physique et le contact affectueux sont essentiels pour que tu te sentes aimé·e.', color: 'nuit' as const },
];

function computeLanguages(answers: Partial<Record<string, number>>): [typeof LANGAGES[number], typeof LANGAGES[number]] {
  const scores = [0, 0, 0, 0, 0];
  Object.values(answers).forEach((val) => {
    if (val !== undefined && val >= 0 && val < 5) scores[val]++;
  });
  const sorted = scores
    .map((s, i) => ({ score: s, lang: LANGAGES[i] }))
    .sort((a, b) => b.score - a.score);
  return [sorted[0].lang, sorted[1].lang];
}

export default function LoveLanguagesPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<Record<string, number>>>({});
  const [result, setResult] = useState<[typeof LANGAGES[number], typeof LANGAGES[number]] | null>(null);

  const current = QUESTIONS[currentIndex];

  function handleSelect(option: string) {
    const idx = QUESTIONS[currentIndex].options.indexOf(option);
    const newAnswers = { ...answers, [current.id]: idx };
    setAnswers(newAnswers);
    if (currentIndex < QUESTIONS.length - 1) {
      setTimeout(() => setCurrentIndex(currentIndex + 1), 150);
    } else {
      markQuizCompleted('love-languages');
      setResult(computeLanguages(newAnswers));
    }
  }

  if (result) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
          <Handshake size={48} strokeWidth={1.5} className="text-mandarine mx-auto mb-4" />
          <h1 className="text-3xl font-extrabold text-nuit mb-2">Tes 2 langages de l&apos;amour</h1>
          <p className="text-nuit/60 font-medium">Basé sur la méthode de Gary Chapman</p>
        </motion.div>
        <div className="flex flex-col gap-4 mb-6">
          {result.map((lang, i) => (
            <motion.div
              key={lang.id}
              initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 }}
              className="bg-white rounded-2xl shadow-sm p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-sm font-bold text-nuit/40">#{i + 1}</span>
                <Badge label={lang.label} color={lang.color} />
              </div>
              <p className="text-nuit/70 font-medium">{lang.description}</p>
            </motion.div>
          ))}
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="font-bold text-nuit mb-3">Comment utiliser ces infos ?</h2>
          <ul className="flex flex-col gap-3">
            <li className="flex items-start gap-3">
              <CheckCircle size={16} strokeWidth={1.5} className="text-mandarine mt-0.5 shrink-0" />
              <span className="text-nuit/80 font-medium text-sm">Partage tes langages avec tes proches pour améliorer votre communication</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle size={16} strokeWidth={1.5} className="text-mandarine mt-0.5 shrink-0" />
              <span className="text-nuit/80 font-medium text-sm">Demande à tes proches quels sont leurs langages — ce n&apos;est pas forcément le même</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle size={16} strokeWidth={1.5} className="text-mandarine mt-0.5 shrink-0" />
              <span className="text-nuit/80 font-medium text-sm">Les 5 langages sont tous valides — il n&apos;y a pas de mauvaise réponse</span>
            </li>
          </ul>
        </div>
        <button onClick={() => { setResult(null); setCurrentIndex(0); setAnswers({}); }} className="mt-6 w-full text-center text-sm text-nuit/50 hover:text-nuit font-semibold">Recommencer</button>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <Handshake size={28} strokeWidth={1.5} className="text-mandarine" />
        <h1 className="text-2xl font-bold text-nuit">Mes langages de l&apos;amour</h1>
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
