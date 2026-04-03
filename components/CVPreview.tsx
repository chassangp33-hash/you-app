'use client';

import { CVData } from '@/lib/storage';
import { Profile } from '@/lib/profile';

interface CVPreviewProps {
  data: CVData;
  profile: Profile | null;
}

export default function CVPreview({ data, profile }: CVPreviewProps) {
  return (
    <div
      id="cv-preview"
      className="bg-white shadow-lg rounded-2xl overflow-hidden print:shadow-none print:rounded-none"
      style={{ minHeight: '297mm', fontFamily: 'inherit' }}
    >
      <div className="p-8 md:p-10">
        {/* En-tête */}
        <div className="mb-6 pb-6 border-b-2 border-coral/20">
          <h1 className="text-3xl font-extrabold text-nuit">
            {data.prenom || 'Ton prénom'}
          </h1>
          {data.poste && (
            <p className="text-coral font-bold text-lg mt-1">{data.poste}</p>
          )}
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-nuit/60">
            {data.ville && <span>📍 {data.ville}</span>}
            {data.email && <span>✉️ {data.email}</span>}
            {data.linkedin && <span>🔗 {data.linkedin}</span>}
          </div>
        </div>

        {/* Soft skills depuis le profil */}
        {profile && profile.softSkills.length > 0 && (
          <div className="mb-6">
            <SectionTitle>Points forts</SectionTitle>
            <div className="flex flex-wrap gap-2 mt-2">
              {profile.softSkills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full bg-coral/10 text-coral text-xs font-bold border border-coral/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Accroche */}
        {data.accroche && (
          <div className="mb-6">
            <SectionTitle>Profil</SectionTitle>
            <p className="text-sm text-nuit/70 leading-relaxed mt-2">{data.accroche}</p>
          </div>
        )}

        {/* Expériences */}
        {data.experiences && data.experiences.length > 0 && data.experiences[0].titre && (
          <div className="mb-6">
            <SectionTitle>Expériences</SectionTitle>
            <div className="flex flex-col gap-4 mt-2">
              {data.experiences.map((exp, i) => (
                exp.titre ? (
                  <div key={i}>
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-bold text-nuit text-sm">{exp.titre}</p>
                        {exp.entreprise && (
                          <p className="text-coral text-sm font-semibold">{exp.entreprise}</p>
                        )}
                      </div>
                      {exp.dates && (
                        <span className="text-xs text-nuit/40 whitespace-nowrap ml-2">{exp.dates}</span>
                      )}
                    </div>
                    {exp.description && (
                      <p className="text-xs text-nuit/60 mt-1 leading-relaxed">{exp.description}</p>
                    )}
                  </div>
                ) : null
              ))}
            </div>
          </div>
        )}

        {/* Formations */}
        {data.formations && data.formations.length > 0 && data.formations[0].diplome && (
          <div className="mb-6">
            <SectionTitle>Formations</SectionTitle>
            <div className="flex flex-col gap-3 mt-2">
              {data.formations.map((form, i) => (
                form.diplome ? (
                  <div key={i} className="flex items-start justify-between">
                    <div>
                      <p className="font-bold text-nuit text-sm">{form.diplome}</p>
                      {form.ecole && (
                        <p className="text-sm text-nuit/60">{form.ecole}</p>
                      )}
                    </div>
                    {form.annee && (
                      <span className="text-xs text-nuit/40 whitespace-nowrap ml-2">{form.annee}</span>
                    )}
                  </div>
                ) : null
              ))}
            </div>
          </div>
        )}

        {/* Compétences tech */}
        {data.competencesTech && data.competencesTech.length > 0 && (
          <div className="mb-6">
            <SectionTitle>Compétences</SectionTitle>
            <div className="flex flex-wrap gap-2 mt-2">
              {data.competencesTech.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full bg-nuit/5 text-nuit text-xs font-semibold border border-nuit/10"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Langues + Intérêts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {data.langues && (
            <div>
              <SectionTitle>Langues</SectionTitle>
              <p className="text-sm text-nuit/70 mt-2 leading-relaxed">{data.langues}</p>
            </div>
          )}
          {data.interets && (
            <div>
              <SectionTitle>Centres d&apos;intérêt</SectionTitle>
              <p className="text-sm text-nuit/70 mt-2 leading-relaxed">{data.interets}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <h3 className="text-xs font-extrabold text-coral uppercase tracking-widest">{children}</h3>
      <div className="flex-1 h-px bg-coral/20" />
    </div>
  );
}
