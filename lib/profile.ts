import { OnboardingAnswers } from './storage';

export interface Profile {
  titre: string;
  valeurs: string[];
  softSkills: string[];
  paragraphe: string;
  prochaineEtape: string;
}

const q1Labels: Record<string, string> = {
  'Créatif': 'Créativité',
  'Analytique': 'Pensée analytique',
  'Relationnel': 'Intelligence relationnelle',
  'Organisé': 'Organisation',
};

const q6Labels: Record<string, string> = {
  'Empathie': 'Empathique',
  'Créativité': 'Créatif·ve',
  'Rigueur': 'Rigoureux·se',
  'Leadership': 'Leader',
};

const q1SoftSkill: Record<string, string> = {
  'Créatif': 'Pensée créative',
  'Analytique': 'Esprit analytique',
  'Relationnel': 'Communication',
  'Organisé': 'Organisation',
};

const q3SoftSkill: Record<string, string> = {
  'En faisant': 'Apprentissage par l\'action',
  'En lisant': 'Capacité d\'auto-formation',
  'En échangeant': 'Écoute active',
  'En observant': 'Observation fine',
};

const q7SoftSkill: Record<string, string> = {
  'Créer': 'Expression créative',
  'Analyser': 'Curiosité intellectuelle',
  'Socialiser': 'Intelligence sociale',
  'Organiser': 'Sens de la planification',
};

const q1DerivedValeur: Record<string, string> = {
  'Créatif': 'Innovation',
  'Analytique': 'Rigueur',
  'Relationnel': 'Bienveillance',
  'Organisé': 'Fiabilité',
};

const q5DerivedValeur: Record<string, string> = {
  "J'adore": 'Collaboration',
  'Ça dépend': 'Flexibilité',
  'Je préfère seul': 'Autonomie',
};

const q8DerivedValeur: Record<string, string> = {
  'Les défis': 'Dépassement de soi',
  "L'utilité": 'Utilité sociale',
  'La reconnaissance': 'Excellence',
  'La routine': 'Stabilité',
};

const q8MotivationLabel: Record<string, string> = {
  'Les défis': 'les défis à relever',
  "L'utilité": 'l\'utilité de ce que tu fais',
  'La reconnaissance': 'la reconnaissance de ton travail',
  'La routine': 'la stabilité et la routine',
};

const q3ApprentissageLabel: Record<string, string> = {
  'En faisant': 'en pratiquant directement',
  'En lisant': 'en te documentant',
  'En échangeant': 'en échangeant avec les autres',
  'En observant': 'en observant avant d\'agir',
};

const q4EnvironnementLabel: Record<string, string> = {
  'Grande entreprise': 'les grandes structures',
  'Startup': 'les environnements agiles et innovants',
  'Indépendant': 'les projets en autonomie',
  'Associatif': 'les structures à impact social',
};

const q10EtapeLabel: Record<string, string> = {
  'Stage': 'Commence par créer ton CV avec nos outils pour décrocher ton premier stage.',
  'Alternance': 'Prépare un CV percutant et explore les offres d\'alternance adaptées à ton profil.',
  'Emploi': 'Un CV soigné est la clé — crée le tien maintenant pour booster tes candidatures.',
  'Je ne sais pas encore': 'Prends le temps d\'explorer : crée ton CV pour être prêt·e quand l\'occasion se présente.',
};

export function generateProfile(answers: OnboardingAnswers): Profile {
  const q1 = answers.q1 || 'Créatif';
  const q2 = answers.q2 || 'Impact';
  const q6 = answers.q6 || 'Empathie';
  const q3 = answers.q3 || 'En faisant';
  const q7 = answers.q7 || 'Créer';
  const q4 = answers.q4 || 'Startup';
  const q5 = answers.q5 || "J'adore";
  const q8 = answers.q8 || "L'utilité";
  const q10 = answers.q10 || 'Je ne sais pas encore';

  const q6Label = q6Labels[q6] || q6;

  const titre = `Profil ${q1} & ${q6Label}`;

  const valeurs: string[] = [
    q2,
    q1DerivedValeur[q1] || q1Labels[q1] || q1,
    q5DerivedValeur[q5] || 'Collaboration',
    q8DerivedValeur[q8] || 'Dépassement de soi',
  ];

  const softSkills: string[] = [
    q6,
    q1SoftSkill[q1] || q1,
    q3SoftSkill[q3] || q3,
    q7SoftSkill[q7] || q7,
  ];

  const motivation = q8MotivationLabel[q8] || q8;
  const apprentissage = q3ApprentissageLabel[q3] || q3;
  const environnement = q4EnvironnementLabel[q4] || q4;

  const paragraphe = `Tu es quelqu'un de ${q1.toLowerCase()}, tu apprends ${apprentissage} et tu es motivé·e par ${motivation}. Tes proches reconnaissent en toi une grande ${q6.toLowerCase()}, ce qui fait de toi un atout précieux dans ${environnement}. Tu avances avec authenticité et tu as tout ce qu'il faut pour construire un parcours qui te ressemble.`;

  const prochaineEtape = q10EtapeLabel[q10] || q10EtapeLabel['Je ne sais pas encore'];

  return {
    titre,
    valeurs,
    softSkills,
    paragraphe,
    prochaineEtape,
  };
}
