import { Utensils, ExternalLink } from 'lucide-react';

const BONS_PLANS = [
  { nom: 'Lunchr / Swile', desc: 'Titres-restaurant numériques acceptés dans des milliers de restaurants', url: 'https://www.swile.co', badge: 'Via employeur' },
  { nom: 'Too Good To Go', desc: 'Commande des paniers anti-gaspi à prix réduit (2-6€)', url: 'https://www.toogoodtogo.com', badge: '-70% minimum' },
  { nom: 'Crous', desc: 'Restaurants universitaires à 3,30€ pour étudiants et 1€ pour boursiers', url: 'https://www.etudiant.gouv.fr/fr/restaurant-1-pour-les-etudiants-boursiers-2049', badge: '1€ pour boursiers' },
  { nom: 'Uber Eats / Deliveroo', desc: 'Codes promo et réductions régulières pour nouveaux inscrits', url: 'https://www.ubereats.com', badge: 'Promo régulières' },
  { nom: 'Resto Flash', desc: 'Réservations de dernière minute dans les restaurants avec -40 à -60%', url: 'https://www.restoflash.com', badge: '-60%' },
  { nom: 'Chefs en Résidence', desc: 'Repas à domicile préparés par des chefs, prix accessibles', url: 'https://www.chefsresidence.fr', badge: 'Original' },
];

const ASTUCES = [
  'La carte Crous (demi-tarif) est accessible même hors résidence U si tu es étudiant·e',
  'Too Good To Go permet de manger pour 4-6€ avec des paniers de qualité',
  'Pense aux marchés locaux pour faire de bons repas maison à petit prix',
  'Les tickets restaurant peuvent être utilisés le week-end dans certains établissements',
  'L\'application Coupert détecte automatiquement les codes promo sur les sites de livraison',
];

export default function RestaurationPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Utensils size={28} strokeWidth={1.5} className="text-mandarine" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Restauration</h1>
          <p className="text-sm text-nuit/50">Manger bien sans se ruiner</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 mb-8">
        {BONS_PLANS.map((bp) => (
          <a key={bp.nom} href={bp.url} target="_blank" rel="noopener noreferrer" className="bg-white rounded-2xl shadow-sm p-5 flex items-start gap-4 hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 bg-mandarine/10 rounded-xl flex items-center justify-center text-mandarine font-extrabold text-lg shrink-0">
              {bp.nom.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-nuit">{bp.nom}</h3>
                  <p className="text-sm text-nuit/60 font-medium mt-0.5">{bp.desc}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="bg-mandarine/10 text-mandarine text-xs font-bold px-2 py-0.5 rounded-full">{bp.badge}</span>
                  <ExternalLink size={14} strokeWidth={1.5} className="text-nuit/20 group-hover:text-mandarine" />
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <h2 className="font-bold text-nuit mb-4">Astuces de pro</h2>
        <ul className="flex flex-col gap-3">
          {ASTUCES.map((a) => (
            <li key={a} className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-mandarine mt-2 shrink-0" />
              <span className="text-sm text-nuit/70 font-medium">{a}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
