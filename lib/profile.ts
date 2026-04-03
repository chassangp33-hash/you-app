import { OnboardingAnswers } from './storage';

export interface Profile {
  titre: string;
  valeurs: string[];
  softSkills: string[];
  paragraphe: string;
  archetype: string;
  pointsForts: string[];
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
  'En faisant': "Apprentissage par l'action",
  'En lisant': "Capacité d'auto-formation",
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

const q1Archetype: Record<string, string> = {
  'Créatif': 'Le Créateur',
  'Analytique': "L'Analytique",
  'Relationnel': 'Le Connecteur',
  'Organisé': "L'Organisateur",
};

const q1PointsForts: Record<string, string[]> = {
  'Créatif': ["Tu penses hors des sentiers battus", "Tu apportes des idées fraîches", "Tu t'adaptes avec imagination"],
  'Analytique': ["Tu résous des problèmes complexes", "Tu prends des décisions éclairées", "Tu analyses avant d'agir"],
  'Relationnel': ["Tu fédères les équipes", "Tu communiques avec clarté", "Tu crées du lien facilement"],
  'Organisé': ["Tu structures les projets", "Tu tiens les délais", "Tu anticipes les obstacles"],
};

const q1q6PointsForts: Record<string, Record<string, string[]>> = {
  'Créatif': {
    'Leadership': ["Tu inspires avec tes idées", "Tu entraines les autres dans ta vision", "Tu crées et tu fédères"],
    'Empathie': ["Tu crées avec bienveillance", "Tu places l'humain au cœur de tes projets", "Tu es sensible et inventif·ve"],
    'Rigueur': ["Tu allies créativité et précision", "Tu livres des projets aboutis", "Tu es fiable et original·e"],
    'Créativité': ["Tu repousses les limites du possible", "Tu es une source d'inspiration", "Tu innoves en permanence"],
  },
  'Analytique': {
    'Leadership': ["Tu diriges avec des données solides", "Tu convaincre avec des faits", "Tu structures la vision"],
    'Empathie': ["Tu comprends les besoins profonds", "Tu analyses avec bienveillance", "Tu résous avec tact"],
    'Rigueur': ["Tu es méthodique et fiable", "Tu vas au fond des choses", "Tu ne laisses rien au hasard"],
    'Créativité': ["Tu innoves avec méthode", "Tu trouves des solutions originales", "Tu combines créativité et logique"],
  },
  'Relationnel': {
    'Leadership': ["Tu mobilises les équipes", "Tu fédères autour d'un objectif commun", "Tu inspires confiance"],
    'Empathie': ["Tu crées des relations profondes", "Tu écoutes vraiment", "Tu mets les gens à l'aise"],
    'Rigueur': ["Tu tiens tes engagements relationnels", "Tu es fiable et bienveillant·e", "Tu construis des liens durables"],
    'Créativité': ["Tu trouves des façons originales de connecter", "Tu communiques avec imagination", "Tu crées des ponts inattendus"],
  },
  'Organisé': {
    'Leadership': ["Tu structures et tu diriges", "Tu guides l'équipe avec clarté", "Tu transformes le chaos en plan"],
    'Empathie': ["Tu prends soin des gens tout en planifiant", "Tu anticipes les besoins de l'équipe", "Tu crées un environnement rassurant"],
    'Rigueur': ["Tu es le·la pilier de toute équipe", "Tu livres toujours à temps", "Tu es exemplaire dans ton travail"],
    'Créativité': ["Tu organises avec ingéniosité", "Tu trouves des systèmes innovants", "Tu rends l'efficacité créative"],
  },
};

const q8MotivationLabel: Record<string, string> = {
  'Les défis': 'les défis à relever',
  "L'utilité": "l'utilité de ce que tu fais",
  'La reconnaissance': 'la reconnaissance de ton travail',
  'La routine': 'la stabilité et la routine',
};

const q3ApprentissageLabel: Record<string, string> = {
  'En faisant': 'en pratiquant directement',
  'En lisant': 'en te documentant',
  'En échangeant': 'en échangeant avec les autres',
  "En observant": "en observant avant d'agir",
};

const q4EnvironnementLabel: Record<string, string> = {
  'Grande entreprise': 'les grandes structures',
  'Startup': 'les environnements agiles et innovants',
  'Indépendant': 'les projets en autonomie',
  'Associatif': 'les structures à impact social',
};

export function generateProfile(answers: OnboardingAnswers): Profile {
  const q1 = answers.q1 || 'Créatif';
  const q2 = answers.q2 || 'Impact';
  const q3 = answers.q3 || 'En faisant';
  const q4 = answers.q4 || 'Startup';
  const q5 = answers.q5 || "J'adore";
  const q6 = answers.q6 || 'Empathie';
  const q7 = answers.q7 || 'Créer';
  const q8 = answers.q8 || "L'utilité";

  const q6Label = q6Labels[q6] || q6;
  const titre = `Profil ${q1Labels[q1] || q1} & ${q6Label}`;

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

  const archetype = q1Archetype[q1] || 'Le Créateur';

  const pointsForts =
    q1q6PointsForts[q1]?.[q6] ||
    q1PointsForts[q1] ||
    ["Tu es unique et plein·e de ressources", "Tu as de la valeur à apporter", "Tu avances avec authenticité"];

  const motivation = q8MotivationLabel[q8] || q8;
  const apprentissage = q3ApprentissageLabel[q3] || q3;
  const environnement = q4EnvironnementLabel[q4] || q4;

  const paragraphe = `Tu es quelqu'un de ${q1.toLowerCase()}, tu apprends ${apprentissage} et tu es motivé·e par ${motivation}. Tes proches reconnaissent en toi une grande ${q6.toLowerCase()}, ce qui fait de toi un atout précieux dans ${environnement}. Tu avances avec authenticité et tu as tout ce qu'il faut pour construire un parcours qui te ressemble.`;

  return {
    titre,
    valeurs,
    softSkills,
    paragraphe,
    archetype,
    pointsForts,
  };
}
