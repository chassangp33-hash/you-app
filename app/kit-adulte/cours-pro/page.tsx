import { Mic, Phone, DollarSign, Network } from 'lucide-react';
import PilierCard from '@/components/ui/PilierCard';

const cards = [
  { title: 'Passer des appels pro', description: 'Script type pour appels professionnels', icon: <Phone size={24} strokeWidth={1.5} />, href: '/kit-adulte/cours-pro/appels', color: 'coral' },
  { title: 'Réussir son entretien', description: 'Préparation depuis ton profil Yoou', icon: <Mic size={24} strokeWidth={1.5} />, href: '/kit-adulte/cours-pro/entretien', color: 'coral' },
  { title: 'Négocier son salaire', description: 'Fourchettes + script de négociation', icon: <DollarSign size={24} strokeWidth={1.5} />, href: '/kit-adulte/cours-pro/negociation', color: 'coral' },
  { title: 'Développer son réseau', description: 'Templates LinkedIn et stratégie réseau', icon: <Network size={24} strokeWidth={1.5} />, href: '/kit-adulte/cours-pro/reseautage', color: 'coral' },
];

export default function CourosProPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <Mic size={28} strokeWidth={1.5} className="text-coral" />
        <h1 className="text-2xl font-bold text-nuit">Cours pro</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Les compétences pro qu&apos;on n&apos;enseigne pas à l&apos;école</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card) => <PilierCard key={card.href} {...card} />)}
      </div>
    </div>
  );
}
