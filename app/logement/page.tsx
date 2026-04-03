import { Home, MapPin, Calculator, Users, Key } from 'lucide-react';
import PilierCard from '@/components/ui/PilierCard';

const cards = [
  { title: 'Trouver un logement', description: 'Annonces et plateformes pour ton logement', icon: <MapPin size={24} strokeWidth={1.5} />, href: '/logement/annonces', color: 'soleil' },
  { title: 'Simulateur APL', description: 'Estime tes aides au logement', icon: <Calculator size={24} strokeWidth={1.5} />, href: '/logement/simulateur', color: 'soleil' },
  { title: 'Colocation', description: 'Trouve le coloc idéal selon ton profil', icon: <Users size={24} strokeWidth={1.5} />, href: '/logement/coloc', color: 'soleil' },
  { title: 'Guide emménagement', description: 'Checklist complète de A à Z', icon: <Key size={24} strokeWidth={1.5} />, href: '/logement/guide', color: 'soleil' },
];

export default function LogementPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <Home size={28} strokeWidth={1.5} className="text-soleil" />
        <h1 className="text-2xl font-bold text-nuit">Logement</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Trouve et aménage ton chez-toi</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card) => <PilierCard key={card.href} {...card} />)}
      </div>
    </div>
  );
}
