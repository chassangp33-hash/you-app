'use client';

import { useState } from 'react';
import { DollarSign, ChevronRight } from 'lucide-react';

const fourchettes = [
  { secteur: 'Numérique / Tech', stage: '600–900€', alternance: '900–1 400€', emploi: '32–45k€/an' },
  { secteur: 'Marketing / Communication', stage: '500–800€', alternance: '800–1 200€', emploi: '28–40k€/an' },
  { secteur: 'Finance / Comptabilité', stage: '600–900€', alternance: '900–1 400€', emploi: '32–48k€/an' },
  { secteur: 'RH / Management', stage: '500–750€', alternance: '800–1 200€', emploi: '28–38k€/an' },
  { secteur: 'Commerce / Vente', stage: '500–800€', alternance: '800–1 200€', emploi: '28–42k€/an' },
  { secteur: 'Santé / Social', stage: '400–650€', alternance: '700–1 000€', emploi: '25–35k€/an' },
  { secteur: 'Créatif / Design', stage: '500–800€', alternance: '800–1 200€', emploi: '28–40k€/an' },
];

const script = [
  { step: 'Attends le bon moment', detail: 'Ne parle pas salaire avant qu\'on te le propose. C\'est toujours l\'employeur qui doit aborder le sujet en premier.' },
  { step: 'Donne une fourchette, pas un chiffre fixe', detail: 'Ex : "Je me situe entre 32 000€ et 36 000€, selon les avantages inclus." La fourchette basse = ton minimum, la haute = ton objectif.' },
  { step: 'Justifie par de la valeur', detail: 'Ex : "Au vu de mon expérience en X et ma compétence en Y, je pense pouvoir contribuer rapidement sur Z."' },
  { step: 'Garde le silence', detail: 'Après avoir donné ta fourchette, ne parle plus. Le silence pousse l\'autre à répondre — pas toi.' },
  { step: 'Négocie les avantages aussi', detail: 'Télétravail, RTT, formation, équipement, prime — tout se négocie, pas que le salaire brut.' },
];

const erreurs = [
  'Donner un chiffre trop bas par peur de décevoir',
  'S\'excuser d\'avoir des prétentions',
  'Accepter la première offre sans négocier',
  'Mentionner ses besoins personnels (loyer, etc.) comme justification',
  'Négocier avant d\'avoir une offre ferme',
];

export default function NegociationPage() {
  const [type, setType] = useState<'stage' | 'alternance' | 'emploi'>('emploi');

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <DollarSign size={28} strokeWidth={1.5} className="text-coral" />
        <h1 className="text-2xl font-bold text-nuit">Négocier son salaire</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Sache ce que tu vaux, demande-le sans hésiter</p>

      <div className="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <h2 className="font-bold text-nuit mb-4">Fourchettes par secteur</h2>
        <div className="flex gap-2 mb-4">
          {(['stage', 'alternance', 'emploi'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors capitalize ${type === t ? 'bg-coral text-white' : 'bg-creme text-nuit/60 hover:bg-coral/10'}`}
            >
              {t === 'emploi' ? 'Emploi CDI/CDD' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {fourchettes.map((f) => (
            <div key={f.secteur} className="flex items-center justify-between py-2 border-b border-nuit/5 last:border-0">
              <span className="text-sm text-nuit/80">{f.secteur}</span>
              <span className="text-sm font-semibold text-coral">{f[type]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <h2 className="font-bold text-nuit mb-4">Script de négociation — étape par étape</h2>
        <div className="space-y-4">
          {script.map((s, i) => (
            <div key={i} className="flex gap-3">
              <span className="w-6 h-6 rounded-full bg-coral text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                {i + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-nuit">{s.step}</p>
                <p className="text-sm text-nuit/60 mt-0.5">{s.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="font-bold text-nuit mb-4">Erreurs à éviter</h2>
        <ul className="space-y-2">
          {erreurs.map((e, i) => (
            <li key={i} className="flex items-start gap-2">
              <ChevronRight size={16} strokeWidth={1.5} className="text-coral mt-0.5 flex-shrink-0" />
              <span className="text-sm text-nuit/70">{e}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
