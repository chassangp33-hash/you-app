import { Receipt } from 'lucide-react';

const ELEMENTS = [
  { label: 'Salaire Brut', color: 'bg-coral/10 text-coral', desc: 'C\'est le montant total avant toutes les déductions. C\'est ce qui est négocié à l\'embauche.' },
  { label: 'Cotisations salariales', color: 'bg-mandarine/10 text-mandarine', desc: 'Prélevées sur ton brut : retraite, maladie, chômage, mutuelle. Représentent environ 22-25% du brut.' },
  { label: 'Salaire Net imposable', color: 'bg-soleil/10 text-nuit', desc: 'Brut - cotisations salariales. C\'est la base de calcul pour l\'impôt sur le revenu.' },
  { label: 'Prélèvement à la source', color: 'bg-yoou-rose/10 text-yoou-rose', desc: 'Impôt sur le revenu prélevé directement chaque mois, selon le taux personnalisé de l\'administration fiscale.' },
  { label: 'Salaire Net à payer', color: 'bg-nuit/10 text-nuit', desc: 'Ce qui arrive sur ton compte bancaire. C\'est le brut moins toutes les cotisations et impôts.' },
];

const FORMULE = [
  { op: 'Salaire Brut', val: '2 500 €' },
  { op: '- Cotisations salariales (~23%)', val: '- 575 €' },
  { op: '= Net imposable', val: '1 925 €' },
  { op: '- Prélèvement à la source (~8%)', val: '- 154 €' },
  { op: '= Net à payer', val: '1 771 €' },
];

const FAQ = [
  { q: 'Pourquoi mon net est si différent de mon brut ?', r: 'Les cotisations patronales (que ton employeur paye pour toi) s\'ajoutent au brut pour constituer le coût total du travail. Les cotisations salariales sont déduites de ton brut.' },
  { q: 'Qu\'est-ce que le SMIC net ?', r: 'En 2024, le SMIC brut est d\'environ 1 767€/mois, soit environ 1 398€ net. Il est revalorisé chaque année en fonction de l\'inflation.' },
  { q: 'Comment réduire mon imposition ?', r: 'Épargne sur un PEL ou PER, fais des dons à des associations, ou demande à ton employeur des tickets restaurant — ils sont exonérés d\'impôts jusqu\'à un certain plafond.' },
];

export default function FichePaiePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Receipt size={28} strokeWidth={1.5} className="text-coral" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Ma fiche de paie</h1>
          <p className="text-sm text-nuit/50">Comprendre brut, net et cotisations</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="font-bold text-nuit mb-4">Les composantes</h2>
        <div className="flex flex-col gap-3">
          {ELEMENTS.map((el) => (
            <div key={el.label} className={`rounded-xl p-4 ${el.color.split(' ')[0]}`}>
              <p className={`font-bold text-sm mb-1 ${el.color.split(' ')[1]}`}>{el.label}</p>
              <p className="text-sm text-nuit/70 font-medium">{el.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
        <h2 className="font-bold text-nuit mb-4">Exemple concret</h2>
        <div className="flex flex-col gap-2">
          {FORMULE.map((line, i) => (
            <div key={i} className={`flex items-center justify-between py-2 ${i === FORMULE.length - 1 ? 'border-t-2 border-coral/20 mt-2' : ''}`}>
              <span className={`text-sm font-medium ${i === FORMULE.length - 1 ? 'font-bold text-nuit' : 'text-nuit/70'}`}>{line.op}</span>
              <span className={`font-bold text-sm ${i === FORMULE.length - 1 ? 'text-coral' : 'text-nuit'}`}>{line.val}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="font-bold text-nuit mb-4">Questions fréquentes</h2>
        <div className="flex flex-col gap-4">
          {FAQ.map((f) => (
            <div key={f.q}>
              <p className="font-bold text-nuit text-sm mb-1">{f.q}</p>
              <p className="text-sm text-nuit/70 font-medium">{f.r}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
