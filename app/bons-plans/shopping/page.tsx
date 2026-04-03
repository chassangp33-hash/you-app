import { ShoppingBag, ExternalLink } from 'lucide-react';

const RESSOURCES = [
  { nom: 'Vinted', desc: 'Mode seconde main — achat et vente entre particuliers', url: 'https://www.vinted.fr', badge: 'Seconde main' },
  { nom: 'The Bradery', desc: 'Ventes privées grandes marques avec -70%', url: 'https://www.thebradery.com', badge: '-70%' },
  { nom: 'Coupert', desc: 'Extension navigateur qui trouve les codes promo automatiquement', url: 'https://www.coupert.com', badge: 'Automatique' },
  { nom: 'Bon-Coin', desc: 'Meubles, électronique, vêtements d\'occasion', url: 'https://www.leboncoin.fr', badge: 'Occasion' },
  { nom: 'Backmarket', desc: 'Téléphones et électronique reconditionnés garantis', url: 'https://www.backmarket.fr', badge: 'Reconditionné' },
  { nom: 'Student Beans', desc: 'Réductions étudiantes vérifiées chez des centaines de marques', url: 'https://www.studentbeans.com/fr', badge: 'Étudiant·e' },
  { nom: 'Dealabs', desc: 'Communauté de bons plans et codes promo vérifiés', url: 'https://www.dealabs.com', badge: 'Communauté' },
];

export default function ShoppingPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <ShoppingBag size={28} strokeWidth={1.5} className="text-mandarine" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Shopping</h1>
          <p className="text-sm text-nuit/50">Achète malin, économise plus</p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4">
        {RESSOURCES.map((r) => (
          <a key={r.nom} href={r.url} target="_blank" rel="noopener noreferrer" className="bg-white rounded-2xl shadow-sm p-5 flex items-start gap-4 hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 bg-mandarine/10 rounded-xl flex items-center justify-center text-mandarine font-extrabold text-lg shrink-0">{r.nom.charAt(0)}</div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-bold text-nuit">{r.nom}</h3>
                  <p className="text-sm text-nuit/60 font-medium mt-0.5">{r.desc}</p>
                </div>
                <div className="flex flex-col items-end gap-1 shrink-0">
                  <span className="bg-mandarine/10 text-mandarine text-xs font-bold px-2 py-0.5 rounded-full">{r.badge}</span>
                  <ExternalLink size={14} strokeWidth={1.5} className="text-nuit/20 group-hover:text-mandarine" />
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
