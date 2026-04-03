'use client';

import { useState, useEffect } from 'react';
import { Mic, CheckCircle, ChevronRight } from 'lucide-react';
import { getOnboarding } from '@/lib/storage';
import { generateProfile } from '@/lib/profile';

const questionsFrequentes = [
  {
    q: 'Parle-moi de toi.',
    conseil: 'Structure en 3 parties : qui tu es, ton parcours, pourquoi tu es là. Max 2 minutes.',
  },
  {
    q: 'Quelles sont tes qualités ?',
    conseil: 'Cite 3 qualités avec un exemple concret pour chacune. Évite "sérieux" et "ponctuel".',
  },
  {
    q: 'Quels sont tes défauts ?',
    conseil: 'Cite un vrai défaut en cours d\'amélioration. Ex : "J\'avais du mal à déléguer, je travaille dessus."',
  },
  {
    q: 'Pourquoi tu veux ce poste ?',
    conseil: 'Montre que tu connais l\'entreprise. Relie tes valeurs au projet.',
  },
  {
    q: 'Où tu te vois dans 5 ans ?',
    conseil: 'Sois ambitieux mais réaliste. Montre que tu veux évoluer dans ce secteur.',
  },
  {
    q: 'As-tu des questions ?',
    conseil: 'Toujours oui ! Exemples : "Quelles sont les possibilités d\'évolution ?", "Comment se passe l\'intégration ?"',
  },
];

const checklistAvant = [
  'Rechercher l\'entreprise (site, LinkedIn, actualités)',
  'Préparer 3 exemples de réalisations passées',
  'Imprimer ou avoir son CV sur téléphone',
  'Choisir et essayer sa tenue la veille',
  'Prévoir d\'arriver 10 min en avance',
  'Désactiver les notifications de son téléphone',
];

export default function EntretienPage() {
  const [softSkills, setSoftSkills] = useState<string[]>([]);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [openQ, setOpenQ] = useState<number | null>(null);

  useEffect(() => {
    const answers = getOnboarding();
    if (answers) {
      const profile = generateProfile(answers);
      setSoftSkills(profile.softSkills);
    }
  }, []);

  const toggle = (key: string) =>
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <Mic size={28} strokeWidth={1.5} className="text-coral" />
        <h1 className="text-2xl font-bold text-nuit">Réussir son entretien</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Prépare-toi selon ton profil Yoou</p>

      {softSkills.length > 0 && (
        <div className="bg-yoou-rose/10 rounded-2xl p-5 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <ChevronRight size={18} strokeWidth={1.5} className="text-yoou-rose" />
            <span className="font-bold text-nuit text-sm">Tes atouts à mettre en avant</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {softSkills.map((skill) => (
              <span key={skill} className="bg-yoou-rose/20 text-yoou-rose text-xs font-semibold px-3 py-1 rounded-full">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <h2 className="font-bold text-nuit mb-4">Checklist J-1</h2>
        <ul className="space-y-3">
          {checklistAvant.map((item, i) => (
            <li key={i} className="flex items-start gap-3 cursor-pointer" onClick={() => toggle(`avant-${i}`)}>
              <CheckCircle
                size={20}
                strokeWidth={1.5}
                className={checkedItems[`avant-${i}`] ? 'text-coral mt-0.5 flex-shrink-0' : 'text-nuit/20 mt-0.5 flex-shrink-0'}
              />
              <span className={`text-sm ${checkedItems[`avant-${i}`] ? 'line-through text-nuit/40' : 'text-nuit/80'}`}>
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="font-bold text-nuit mb-4">Questions fréquentes — Clique pour les conseils</h2>
        <div className="space-y-3">
          {questionsFrequentes.map((item, i) => (
            <div key={i} className="border border-nuit/10 rounded-xl overflow-hidden">
              <button
                className="w-full text-left px-4 py-3 flex items-center justify-between hover:bg-creme transition-colors"
                onClick={() => setOpenQ(openQ === i ? null : i)}
              >
                <span className="text-sm font-medium text-nuit">{item.q}</span>
                <ChevronRight
                  size={16}
                  strokeWidth={1.5}
                  className={`text-nuit/40 transition-transform ${openQ === i ? 'rotate-90' : ''}`}
                />
              </button>
              {openQ === i && (
                <div className="px-4 py-3 bg-coral/5 border-t border-nuit/10">
                  <p className="text-sm text-nuit/70">{item.conseil}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
