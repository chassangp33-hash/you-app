'use client';

import { useState } from 'react';
import { FileCheck, CheckCircle, ExternalLink } from 'lucide-react';

const CHECKLIST = [
  { id: 'c1', label: 'Vérifier la date limite de déclaration (généralement mai/juin)' },
  { id: 'c2', label: 'Rassembler mes avis de revenus (fiches de paie, attestations)' },
  { id: 'c3', label: 'Récupérer mon numéro fiscal (sur l\'avis d\'imposition des parents ou par courrier)' },
  { id: 'c4', label: 'Créer mon espace particulier sur impots.gouv.fr' },
  { id: 'c5', label: 'Remplir la déclaration de revenus en ligne' },
  { id: 'c6', label: 'Vérifier et corriger les informations préremplies' },
  { id: 'c7', label: 'Ajouter les revenus non salariaux si besoin (auto-entrepreneuriat...)' },
  { id: 'c8', label: 'Indiquer mes charges déductibles (dons, frais réels...)' },
  { id: 'c9', label: 'Valider et soumettre la déclaration' },
  { id: 'c10', label: 'Conserver l\'accusé de réception' },
];

const INFOS = [
  { q: 'Dois-je déclarer si je suis encore chez mes parents ?', r: 'Si tu es rattaché·e au foyer fiscal de tes parents, c\'est eux qui déclarent tes revenus. À partir du moment où tu te déclares indépendant·e, tu dois faire ta propre déclaration.' },
  { q: 'Je suis étudiant·e et je travaille, que dois-je déclarer ?', r: 'Les revenus d\'un job étudiant sont exonérés jusqu\'à 3 SMIC mensuels par an (environ 4 900€ en 2024). Au-delà, tu dois les déclarer.' },
  { q: 'Mon taux de prélèvement à la source est-il juste ?', r: 'Tu peux le modifier à tout moment sur ton espace impots.gouv.fr si ta situation a changé (changement de salaire, chômage, etc.).' },
];

const LIENS = [
  { label: 'impots.gouv.fr — Déclarer en ligne', url: 'https://www.impots.gouv.fr/portail/particulier/declarer-et-payer-en-ligne' },
  { label: 'Simulateur d\'impôt sur le revenu', url: 'https://www.impots.gouv.fr/portail/simulateur-impot-revenu' },
  { label: 'Créer mon espace particulier', url: 'https://cfspfsc.impots.gouv.fr/gaia/scl/index' },
  { label: 'Notice explicative déclaration des revenus', url: 'https://www.impots.gouv.fr/portail/particulier/declarer-en-ligne' },
];

export default function ImpotsPage() {
  const [checked, setChecked] = useState<string[]>([]);

  function toggle(id: string) {
    setChecked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <FileCheck size={28} strokeWidth={1.5} className="text-coral" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Déclaration d&apos;impôts</h1>
          <p className="text-sm text-nuit/50">Checklist et ressources officielles</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="font-bold text-nuit mb-4">Checklist déclaration</h2>
        <div className="flex flex-col gap-2">
          {CHECKLIST.map((item) => {
            const done = checked.includes(item.id);
            return (
              <button key={item.id} onClick={() => toggle(item.id)} className={`flex items-center gap-3 text-left p-3 rounded-xl transition-all ${done ? 'bg-coral/5' : 'hover:bg-nuit/5'}`}>
                <CheckCircle size={20} strokeWidth={1.5} className={`shrink-0 ${done ? 'text-coral' : 'text-nuit/20'}`} />
                <span className={`text-sm font-medium ${done ? 'line-through text-nuit/40' : 'text-nuit/80'}`}>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="font-bold text-nuit mb-4">Questions fréquentes</h2>
        <div className="flex flex-col gap-4">
          {INFOS.map((f) => (
            <div key={f.q}>
              <p className="font-bold text-nuit text-sm mb-1">{f.q}</p>
              <p className="text-sm text-nuit/70 font-medium">{f.r}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="font-bold text-nuit mb-4">Liens officiels</h2>
        <div className="flex flex-col gap-3">
          {LIENS.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm font-semibold text-coral hover:text-mandarine transition-colors">
              <ExternalLink size={14} strokeWidth={1.5} />
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
