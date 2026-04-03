import { FileCheck, Receipt, Shield, BookOpen } from 'lucide-react';
import PilierCard from '@/components/ui/PilierCard';

const cards = [
  { title: 'Fiche de paie', description: 'Brut, net, cotisations — tout comprendre', icon: <Receipt size={24} strokeWidth={1.5} />, href: '/kit-adulte/admin/fiche-paie', color: 'coral' },
  { title: 'Déclaration d\'impôts', description: 'Checklist et liens officiels impots.gouv.fr', icon: <FileCheck size={24} strokeWidth={1.5} />, href: '/kit-adulte/admin/impots', color: 'coral' },
  { title: 'Demande CAF / APL', description: 'Étapes pour obtenir tes aides au logement', icon: <Shield size={24} strokeWidth={1.5} />, href: '/kit-adulte/admin/caf', color: 'coral' },
  { title: 'Sécurité sociale', description: 'FAQ sur tes droits et remboursements', icon: <BookOpen size={24} strokeWidth={1.5} />, href: '/kit-adulte/admin/secu', color: 'coral' },
];

export default function AdminPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-2">
        <FileCheck size={28} strokeWidth={1.5} className="text-coral" />
        <h1 className="text-2xl font-bold text-nuit">Admin & Vie pratique</h1>
      </div>
      <p className="text-nuit/50 mb-8 ml-11">Les démarches administratives expliquées simplement</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {cards.map((card) => <PilierCard key={card.href} {...card} />)}
      </div>
    </div>
  );
}
