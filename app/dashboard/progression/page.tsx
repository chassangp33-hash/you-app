'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, User, Users, Briefcase, Home, Tag, BookOpen } from 'lucide-react';
import { getGamification } from '@/lib/storage';
import ProgressBar from '@/components/ui/ProgressBar';

const PILIERS = [
  { id: 'moi', label: 'Moi', color: 'yoou-rose', icon: <User size={20} strokeWidth={1.5} />, sections: ['moi', 'moi/personnalite', 'moi/valeurs', 'moi/soft-skills', 'moi/carte'] },
  { id: 'relations', label: 'Relations', color: 'mandarine', icon: <Users size={20} strokeWidth={1.5} />, sections: ['relations', 'relations/style-social', 'relations/dating', 'relations/love-languages', 'relations/conflits'] },
  { id: 'avenir', label: 'Mon avenir', color: 'coral', icon: <Briefcase size={20} strokeWidth={1.5} />, sections: ['avenir', 'avenir/quiz-metiers', 'avenir/cv', 'avenir/lettre-motiv', 'avenir/agregateur'] },
  { id: 'logement', label: 'Logement', color: 'soleil', icon: <Home size={20} strokeWidth={1.5} />, sections: ['logement', 'logement/annonces', 'logement/simulateur', 'logement/coloc', 'logement/guide'] },
  { id: 'bons-plans', label: 'Bons plans', color: 'mandarine', icon: <Tag size={20} strokeWidth={1.5} />, sections: ['bons-plans', 'bons-plans/restauration', 'bons-plans/shopping', 'bons-plans/culture', 'bons-plans/deals-perso'] },
  { id: 'kit-adulte', label: 'Kit adulte', color: 'coral', icon: <BookOpen size={20} strokeWidth={1.5} />, sections: ['kit-adulte', 'kit-adulte/admin/fiche-paie', 'kit-adulte/admin/impots', 'kit-adulte/cours-pro/entretien', 'kit-adulte/cours-pro/negociation'] },
];

export default function ProgressionPage() {
  const [sectionsVisited, setSectionsVisited] = useState<string[]>([]);

  useEffect(() => {
    const data = getGamification();
    setSectionsVisited(data.sectionsVisited);
  }, []);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-8">
        <TrendingUp size={28} strokeWidth={1.5} className="text-coral" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Ma progression</h1>
          <p className="text-sm text-nuit/50">Sections explorées par pilier</p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {PILIERS.map(({ id, label, color, icon, sections }) => {
          const visited = sections.filter((s) => sectionsVisited.includes(s)).length;
          const progress = Math.round((visited / sections.length) * 100);
          return (
            <div key={id} className="bg-white rounded-2xl shadow-sm p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl bg-${color}/10 text-${color} flex items-center justify-center`}>
                  {icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-nuit">{label}</span>
                    <span className="text-sm font-semibold text-nuit/50">{visited}/{sections.length} sections</span>
                  </div>
                </div>
              </div>
              <ProgressBar value={progress} color={color} showPercent />
            </div>
          );
        })}
      </div>
    </div>
  );
}
