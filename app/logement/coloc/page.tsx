'use client';

import { useEffect, useState } from 'react';
import { Users, CheckCircle, X } from 'lucide-react';
import { getOnboarding } from '@/lib/storage';
import Badge from '@/components/ui/Badge';

const CRITERES = [
  { id: 'organisation', label: 'Très organisé·e', desc: 'Espace commun propre, planning de ménage' },
  { id: 'calme', label: 'Calme', desc: 'Besoin de silence pour se concentrer' },
  { id: 'social', label: 'Social·e', desc: 'Aime les soirées et les moments communs' },
  { id: 'independant', label: 'Indépendant·e', desc: 'Respecte la vie privée de chacun·e' },
  { id: 'ecolo', label: 'Éco-responsable', desc: 'Tri des déchets, économies d\'énergie' },
  { id: 'nonsmoker', label: 'Non-fumeur·se', desc: 'Pas de tabac dans le logement' },
  { id: 'animaux', label: 'Ok avec les animaux', desc: 'Accepte les animaux de compagnie' },
  { id: 'musique', label: 'Musicien·ne / artiste', desc: 'Crée du son ou des créations à la maison' },
];

export default function ColocPage() {
  const [profil, setProfil] = useState<{ style: string; valeur: string } | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [incompatibles, setIncompatibles] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const answers = getOnboarding();
    if (answers) {
      const style = answers.q1 === 'Organisé' ? 'organisé·e' : answers.q1 === 'Créatif' ? 'créatif·ve' : answers.q1 === 'Analytique' ? 'analytique' : 'relationnel·le';
      const valeur = answers.q5 === "J'adore" ? 'coloc sociale' : answers.q5 === 'Je préfère seul' ? 'coloc indépendante' : 'coloc équilibrée';
      setProfil({ style, valeur });

      // Auto-suggest based on profile
      const suggested: string[] = [];
      if (answers.q1 === 'Organisé') suggested.push('organisation');
      if (answers.q5 === 'Je préfère seul') suggested.push('independant');
      if (answers.q5 === "J'adore") suggested.push('social');
      setSelected(suggested);
    }
    setMounted(true);
  }, []);

  function toggle(id: string, type: 'selected' | 'incompatible') {
    if (type === 'selected') {
      setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
      setIncompatibles(prev => prev.filter(x => x !== id));
    } else {
      setIncompatibles(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
      setSelected(prev => prev.filter(x => x !== id));
    }
  }

  if (!mounted) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Users size={28} strokeWidth={1.5} className="text-soleil" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Profil colocataire</h1>
          <p className="text-sm text-nuit/50">Tes critères de compatibilité</p>
        </div>
      </div>

      {profil && (
        <div className="bg-white rounded-2xl shadow-sm p-5 mb-6">
          <h2 className="font-bold text-nuit mb-3">Ton profil colocataire</h2>
          <p className="text-sm text-nuit/70 font-medium mb-3">
            D&apos;après ton profil, tu es quelqu&apos;un de <strong>{profil.style}</strong> qui recherche plutôt une <strong>{profil.valeur}</strong>.
          </p>
          <div className="flex gap-2 flex-wrap">
            {selected.map((id) => {
              const c = CRITERES.find(x => x.id === id);
              return c ? <Badge key={id} label={c.label} color="soleil" icon={<CheckCircle size={12} strokeWidth={1.5} />} /> : null;
            })}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm p-5 mb-4">
        <h2 className="font-bold text-nuit mb-1">Ce que tu cherches chez un·e coloc</h2>
        <p className="text-xs text-nuit/40 font-medium mb-4">Sélectionne ce qui est important pour toi</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CRITERES.map((c) => {
            const isSelected = selected.includes(c.id);
            const isIncompat = incompatibles.includes(c.id);
            return (
              <div key={c.id} className={`rounded-xl border-2 p-3 transition-all ${isSelected ? 'border-soleil bg-soleil/10' : isIncompat ? 'border-coral/40 bg-coral/5' : 'border-nuit/10'}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="font-bold text-nuit text-sm">{c.label}</p>
                    <p className="text-xs text-nuit/50 font-medium mt-0.5">{c.desc}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <button onClick={() => toggle(c.id, 'selected')} className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${isSelected ? 'bg-soleil text-white' : 'bg-nuit/5 text-nuit/40 hover:bg-soleil/20'}`}>
                      <CheckCircle size={14} strokeWidth={1.5} />
                    </button>
                    <button onClick={() => toggle(c.id, 'incompatible')} className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all ${isIncompat ? 'bg-coral text-white' : 'bg-nuit/5 text-nuit/40 hover:bg-coral/20'}`}>
                      <X size={14} strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {incompatibles.length > 0 && (
        <div className="bg-coral/5 rounded-2xl p-4">
          <p className="text-sm font-bold text-coral mb-2">Points d&apos;incompatibilité à discuter</p>
          <div className="flex flex-wrap gap-2">
            {incompatibles.map((id) => {
              const c = CRITERES.find(x => x.id === id);
              return c ? <Badge key={id} label={c.label} color="coral" icon={<X size={12} strokeWidth={1.5} />} /> : null;
            })}
          </div>
        </div>
      )}
    </div>
  );
}
