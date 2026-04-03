import { Tag, Utensils, ShoppingBag, Music, Sparkles } from 'lucide-react';
import PilierCard from '@/components/ui/PilierCard';

const cards = [
  { title: 'Restauration', description: 'Bons plans restos, tickets resto et réductions étudiantes', icon: <Utensils size={24} strokeWidth={1.5} />, href: '/bons-plans/restauration', color: 'mandarine' },
  { title: 'Shopping', description: 'Codes promo, ventes privées et bons plans mode', icon: <ShoppingBag size={24} strokeWidth={1.5} />, href: '/bons-plans/shopping', color: 'mandarine' },
  { title: 'Culture & Loisirs', description: 'Ciné, musées, concerts et sorties à prix réduit', icon: <Music size={24} strokeWidth={1.5} />, href: '/bons-plans/culture', color: 'mandarine' },
  { title: 'Deals perso', description: 'Offres personnalisées selon ton profil', icon: <Sparkles size={24} strokeWidth={1.5} />, href: '/bons-plans/deals-perso', color: 'mandarine' },
];

export default function BonsPlansPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <Tag size={28} strokeWidth={1.5} className="text-mandarine" />
        <h1 className="text-2xl font-bold text-nuit">Bons plans</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Économise sur tout ce qui compte</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card) => <PilierCard key={card.href} {...card} />)}
      </div>
    </div>
  );
}
