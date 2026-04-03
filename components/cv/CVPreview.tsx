import { CVData } from '@/lib/storage';
import { MapPin, Mail, Globe, Star } from 'lucide-react';

interface CVPreviewProps {
  data: CVData;
  softSkills?: string[];
}

export default function CVPreview({ data, softSkills }: CVPreviewProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ fontFamily: 'Nunito, sans-serif' }}>
      {/* Header */}
      <div className="bg-gradient-to-r from-coral to-mandarine p-8 text-white">
        <h1 className="text-3xl font-extrabold mb-1">{data.prenom || 'Ton prénom'}</h1>
        <p className="text-lg font-semibold opacity-90 mb-3">{data.poste || 'Poste recherché'}</p>
        <div className="flex flex-wrap gap-4 text-sm opacity-80">
          {data.ville && (
            <span className="flex items-center gap-1">
              <MapPin size={14} strokeWidth={1.5} />
              {data.ville}
            </span>
          )}
          {data.email && (
            <span className="flex items-center gap-1">
              <Mail size={14} strokeWidth={1.5} />
              {data.email}
            </span>
          )}
          {data.linkedin && (
            <span className="flex items-center gap-1">
              <Globe size={14} strokeWidth={1.5} />
              {data.linkedin}
            </span>
          )}
        </div>
      </div>

      <div className="p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Colonne gauche */}
        <div className="md:col-span-2 flex flex-col gap-6">
          {data.accroche && (
            <section>
              <h2 className="text-coral font-bold text-sm uppercase tracking-wide mb-2">Profil</h2>
              <p className="text-nuit/80 font-medium text-sm leading-relaxed">{data.accroche}</p>
            </section>
          )}

          {data.experiences.length > 0 && (
            <section>
              <h2 className="text-coral font-bold text-sm uppercase tracking-wide mb-3">Expériences</h2>
              <div className="flex flex-col gap-4">
                {data.experiences.map((exp, i) => (
                  <div key={i} className="border-l-2 border-coral/20 pl-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div>
                        <p className="font-bold text-nuit text-sm">{exp.titre || 'Titre du poste'}</p>
                        <p className="text-coral font-semibold text-xs">{exp.entreprise}</p>
                      </div>
                      <span className="text-xs text-nuit/40 font-medium shrink-0">{exp.dates}</span>
                    </div>
                    {exp.description && (
                      <p className="text-nuit/70 text-xs font-medium leading-relaxed mt-1">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.formations.length > 0 && (
            <section>
              <h2 className="text-coral font-bold text-sm uppercase tracking-wide mb-3">Formations</h2>
              <div className="flex flex-col gap-3">
                {data.formations.map((f, i) => (
                  <div key={i} className="border-l-2 border-coral/20 pl-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-nuit text-sm">{f.diplome}</p>
                        <p className="text-nuit/60 text-xs font-medium">{f.ecole}</p>
                      </div>
                      <span className="text-xs text-nuit/40 font-medium">{f.annee}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Colonne droite */}
        <div className="flex flex-col gap-6">
          {data.competencesTech.length > 0 && (
            <section>
              <h2 className="text-coral font-bold text-sm uppercase tracking-wide mb-3">Compétences</h2>
              <div className="flex flex-col gap-1.5">
                {data.competencesTech.map((skill) => (
                  <span key={skill} className="bg-coral/5 text-coral text-xs font-semibold px-3 py-1.5 rounded-full">{skill}</span>
                ))}
              </div>
            </section>
          )}

          {softSkills && softSkills.length > 0 && (
            <section>
              <div className="flex items-center gap-1.5 mb-3">
                <Star size={12} strokeWidth={1.5} className="text-coral" />
                <h2 className="text-coral font-bold text-sm uppercase tracking-wide">Soft skills</h2>
              </div>
              <div className="flex flex-col gap-1.5">
                {softSkills.map((skill) => (
                  <span key={skill} className="bg-mandarine/5 text-mandarine text-xs font-semibold px-3 py-1.5 rounded-full">{skill}</span>
                ))}
              </div>
            </section>
          )}

          {data.langues && (
            <section>
              <h2 className="text-coral font-bold text-sm uppercase tracking-wide mb-2">Langues</h2>
              <p className="text-nuit/70 text-sm font-medium">{data.langues}</p>
            </section>
          )}

          {data.interets && (
            <section>
              <h2 className="text-coral font-bold text-sm uppercase tracking-wide mb-2">Centres d&apos;intérêt</h2>
              <p className="text-nuit/70 text-sm font-medium">{data.interets}</p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
