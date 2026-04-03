import { Music, ExternalLink } from 'lucide-react';

const RESSOURCES = [
  { nom: 'UGC Illimité Étudiant', desc: 'Abonnement cinéma illimité avec tarif étudiant avantageux', url: 'https://www.ugc.fr/abonnement.html', badge: 'Ciné illimité' },
  { nom: 'Pathé Gaumont', desc: 'Séances étudiantes à tarif réduit tous les jours', url: 'https://www.pathe.fr/offres/abonnement', badge: 'Étudiant·e' },
  { nom: 'Pass Musées / Joconde', desc: 'Entrée gratuite dans les musées nationaux pour les moins de 26 ans', url: 'https://www.culture.gouv.fr/Thematiques/Musees', badge: 'Gratuit -26 ans' },
  { nom: 'La Villette', desc: 'Concerts, expositions et spectacles à prix accessibles', url: 'https://lavillette.com', badge: 'Accessible' },
  { nom: 'France Billet', desc: 'Préventes et offres last minute pour concerts et spectacles', url: 'https://www.francebillet.com', badge: 'Last minute' },
  { nom: 'Spotify / Deezer Étudiant', desc: 'Abonnement Premium à moitié prix avec une adresse étudiante', url: 'https://www.spotify.com/fr/student/', badge: '-50%' },
  { nom: 'Fnac Adhérent', desc: 'Remises sur la culture, livres, musique et billets de spectacles', url: 'https://www.fnac.com/adhesion', badge: 'Adhérent' },
];

export default function CulturePage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Music size={28} strokeWidth={1.5} className="text-mandarine" />
        <div>
          <h1 className="text-2xl font-bold text-nuit">Culture & Loisirs</h1>
          <p className="text-sm text-nuit/50">Profite de la culture à petit prix</p>
        </div>
      </div>
      <div className="bg-mandarine/10 rounded-2xl p-4 mb-6">
        <p className="text-sm font-bold text-nuit/70">
          En France, les moins de 26 ans ont accès à de nombreux avantages culturels. Garde toujours ta carte d&apos;identité ou ton attestation d&apos;inscription sur toi !
        </p>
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
