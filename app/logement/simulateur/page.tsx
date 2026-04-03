'use client';

import { useState } from 'react';
import { Calculator, ExternalLink, Info } from 'lucide-react';

export default function SimulateurPage() {
  const [revenus, setRevenus] = useState('');
  const [loyer, setLoyer] = useState('');
  const [ville, setVille] = useState('grande-ville');
  const [situation, setSituation] = useState('etudiant');
  const [result, setResult] = useState<number | null>(null);

  function calculate() {
    const rev = parseFloat(revenus) || 0;
    const loy = parseFloat(loyer) || 0;
    if (loy <= 0) return;

    // Estimation approximative APL côté client (simplifiée)
    // Base : si revenus < 11000€/an → taux max, sinon dégressif
    const revAnnuel = rev * 12;
    const loyerCible = ville === 'grande-ville' ? Math.min(loy, 600) : Math.min(loy, 450);

    let apl = 0;
    if (situation === 'etudiant') {
      if (revAnnuel < 8000) {
        apl = loyerCible * 0.6;
      } else if (revAnnuel < 14000) {
        apl = loyerCible * 0.35;
      } else if (revAnnuel < 20000) {
        apl = loyerCible * 0.15;
      }
    } else {
      if (revAnnuel < 12000) {
        apl = loyerCible * 0.55;
      } else if (revAnnuel < 18000) {
        apl = loyerCible * 0.3;
      } else if (revAnnuel < 25000) {
        apl = loyerCible * 0.1;
      }
    }

    setResult(Math.round(apl));
  }

  return (
    <div className="max-w-xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Calculator size={28} strokeWidth={1.5} className="text-soleil" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Simulateur APL</h1>
          <p className="text-sm text-nuit/50">Estimation approximative de tes aides au logement</p>
        </div>
      </div>

      <div className="bg-amber-50 border-2 border-soleil/30 rounded-2xl p-4 mb-6 flex items-start gap-3">
        <Info size={18} strokeWidth={1.5} className="text-soleil shrink-0 mt-0.5" />
        <p className="text-sm text-nuit/70 font-medium">Cette estimation est indicative. Pour un calcul officiel, utilise le simulateur de la CAF.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <div className="flex flex-col gap-4">
          <div>
            <label className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-1.5 block">Situation</label>
            <select value={situation} onChange={(e) => setSituation(e.target.value)} className="w-full border-2 border-nuit/10 rounded-xl px-3 py-3 text-nuit font-semibold text-sm focus:outline-none focus:border-soleil bg-white">
              <option value="etudiant">Étudiant·e</option>
              <option value="actif">Jeune actif·ve (CDI/CDD/Stage)</option>
              <option value="alternant">Alternant·e</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-1.5 block">Type de ville</label>
            <select value={ville} onChange={(e) => setVille(e.target.value)} className="w-full border-2 border-nuit/10 rounded-xl px-3 py-3 text-nuit font-semibold text-sm focus:outline-none focus:border-soleil bg-white">
              <option value="grande-ville">Grande ville (Paris, Lyon, Marseille...)</option>
              <option value="moyenne-ville">Ville moyenne</option>
              <option value="petite-ville">Petite ville / Zone rurale</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-1.5 block">Revenus mensuels nets (€)</label>
            <input type="number" value={revenus} onChange={(e) => setRevenus(e.target.value)} className="w-full border-2 border-nuit/10 rounded-xl px-3 py-3 text-nuit font-semibold text-sm focus:outline-none focus:border-soleil" placeholder="Ex: 800" min="0" />
          </div>
          <div>
            <label className="text-xs font-bold text-nuit/40 uppercase tracking-wide mb-1.5 block">Loyer mensuel (charges comprises, €)</label>
            <input type="number" value={loyer} onChange={(e) => setLoyer(e.target.value)} className="w-full border-2 border-nuit/10 rounded-xl px-3 py-3 text-nuit font-semibold text-sm focus:outline-none focus:border-soleil" placeholder="Ex: 600" min="0" />
          </div>
          <button onClick={calculate} className="bg-gradient-to-r from-yoou-rose to-mandarine text-white font-bold rounded-full px-6 py-3 hover:shadow-md transition-all">
            Estimer mes APL
          </button>
        </div>
      </div>

      {result !== null && (
        <div className="bg-white rounded-2xl shadow-sm p-6 mb-6 text-center">
          <p className="text-sm font-semibold text-nuit/50 mb-2">Estimation d&apos;APL mensuelle</p>
          <p className="text-5xl font-extrabold text-coral mb-2">{result} €</p>
          <p className="text-sm text-nuit/40 font-medium">par mois</p>
          {result === 0 && (
            <p className="text-sm text-nuit/50 mt-3 font-medium">Tes revenus sont au-dessus du plafond pour percevoir des APL.</p>
          )}
        </div>
      )}

      <a href="https://www.caf.fr/aides-et-services/s-informer-sur-les-aides/logement/l-aide-personnalisee-au-logement-apl" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-white rounded-2xl shadow-sm p-4 text-nuit font-bold text-sm hover:shadow-md transition-shadow">
        Simulateur officiel CAF
        <ExternalLink size={16} strokeWidth={1.5} className="text-coral" />
      </a>
    </div>
  );
}
