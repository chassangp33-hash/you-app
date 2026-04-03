'use client';

import { useEffect, useState } from 'react';
import { Key, CheckCircle } from 'lucide-react';
import ProgressBar from '@/components/ui/ProgressBar';

const ETAPES = [
  {
    phase: 'Recherche',
    color: 'mandarine',
    tasks: [
      { id: 't1', label: 'Définir mon budget (loyer + charges + caution)' },
      { id: 't2', label: 'Choisir ma zone de recherche' },
      { id: 't3', label: 'Créer un dossier de location complet' },
      { id: 't4', label: 'S\'inscrire sur les plateformes d\'annonces' },
      { id: 't5', label: 'Contacter des garants si nécessaire' },
    ],
  },
  {
    phase: 'Visite',
    color: 'coral',
    tasks: [
      { id: 't6', label: 'Préparer mes questions pour la visite' },
      { id: 't7', label: 'Vérifier l\'état général du logement' },
      { id: 't8', label: 'Tester les installations (eau, électricité, chauffage)' },
      { id: 't9', label: 'Repérer les nuisances potentielles (bruit, voisinage)' },
      { id: 't10', label: 'Vérifier le DPE et les charges estimées' },
    ],
  },
  {
    phase: 'Signature',
    color: 'yoou-rose',
    tasks: [
      { id: 't11', label: 'Lire attentivement le bail avant de signer' },
      { id: 't12', label: 'Faire l\'état des lieux d\'entrée avec photos' },
      { id: 't13', label: 'Payer la caution et le 1er loyer' },
      { id: 't14', label: 'Souscrire une assurance habitation' },
      { id: 't15', label: 'Récupérer les clés et documents' },
    ],
  },
  {
    phase: 'Emménagement',
    color: 'soleil',
    tasks: [
      { id: 't16', label: 'Signaler mon changement d\'adresse (CAF, impôts, sécu...)' },
      { id: 't17', label: 'Ouvrir les compteurs (électricité, gaz, internet)' },
      { id: 't18', label: 'Demander les APL à la CAF' },
      { id: 't19', label: 'Faire l\'inventaire du mobilier avec le propriétaire' },
      { id: 't20', label: 'Faire connaissance avec les voisins' },
    ],
  },
];

const STORAGE_KEY = 'yoou_guide_logement';

function getChecked(): string[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
}

function saveChecked(ids: string[]) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
}

export default function GuidePage() {
  const [checked, setChecked] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setChecked(getChecked());
    setMounted(true);
  }, []);

  function toggle(id: string) {
    const updated = checked.includes(id) ? checked.filter(x => x !== id) : [...checked, id];
    setChecked(updated);
    saveChecked(updated);
  }

  if (!mounted) return null;

  const totalTasks = ETAPES.reduce((acc, e) => acc + e.tasks.length, 0);
  const totalChecked = checked.length;
  const globalProgress = Math.round((totalChecked / totalTasks) * 100);

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Key size={28} strokeWidth={1.5} className="text-soleil" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Guide emménagement</h1>
          <p className="text-sm text-nuit/50">Checklist complète de A à Z</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5 mb-6">
        <div className="flex items-center justify-between mb-3">
          <span className="font-bold text-nuit">Progression globale</span>
          <span className="font-bold text-coral">{totalChecked}/{totalTasks} tâches</span>
        </div>
        <ProgressBar value={globalProgress} color="coral" showPercent />
      </div>

      <div className="flex flex-col gap-5">
        {ETAPES.map((etape) => {
          const etapeChecked = etape.tasks.filter(t => checked.includes(t.id)).length;
          const etapeProgress = Math.round((etapeChecked / etape.tasks.length) * 100);
          return (
            <div key={etape.phase} className="bg-white rounded-2xl shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-bold text-nuit">{etape.phase}</h2>
                <span className="text-xs font-bold text-nuit/40">{etapeChecked}/{etape.tasks.length}</span>
              </div>
              <ProgressBar value={etapeProgress} color={etape.color} />
              <div className="mt-4 flex flex-col gap-2">
                {etape.tasks.map((task) => {
                  const done = checked.includes(task.id);
                  return (
                    <button
                      key={task.id}
                      onClick={() => toggle(task.id)}
                      className={`flex items-center gap-3 text-left p-3 rounded-xl transition-all ${done ? 'bg-soleil/10' : 'hover:bg-nuit/5'}`}
                    >
                      <CheckCircle
                        size={20}
                        strokeWidth={1.5}
                        className={`shrink-0 transition-colors ${done ? 'text-soleil' : 'text-nuit/20'}`}
                      />
                      <span className={`text-sm font-medium transition-colors ${done ? 'text-nuit/40 line-through' : 'text-nuit/80'}`}>
                        {task.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
