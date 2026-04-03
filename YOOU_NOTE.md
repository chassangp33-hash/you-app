# Yoou — Note de projet

---

## Le problème

Trop de jeunes (18-27 ans) s'orientent selon leurs notes, leurs parents ou la pression sociale — pas selon **qui ils sont vraiment**.

Il n'existe pas d'outil simple, gratuit, accessible depuis un téléphone, qui permette à un jeune de :
- **se connaître** (valeurs, façon d'apprendre, forces)
- **visualiser son profil** de manière valorisante
- **construire un CV** cohérent avec ce qu'il est

Les outils existants sont soit trop corporate (Pôle Emploi), soit trop gamifiés sans fond (tests de personnalité TikTok), soit trop chers (coachs de carrière).

---

## La solution : Yoou

Une **web app progressive** — pensée mobile-first, sans compte, sans mot de passe, sans serveur — qui guide l'utilisateur en 3 étapes :

```
Onboarding → Profil → CV
```

### Module 1 — Onboarding `/onboarding`
10 questions à choix multiples, une par écran, avec une animation fluide entre chaque.  
Le résultat est stocké localement dans le navigateur.

### Module 2 — Mon profil `/profil`
Un dashboard personnel généré **automatiquement** depuis les réponses :  
titre de profil, valeurs clés, soft skills, paragraphe "Qui tu es", prochaine étape recommandée.

### Module 3 — Mon CV `/cv`
Un constructeur de CV guidé, avec prévisualisation en temps réel et export PDF en un clic.  
Le CV est pré-rempli avec les éléments du profil.

---

## Comment ça marche — explication technique

### La stack

| Brique | Rôle |
|--------|------|
| **Next.js 16** (App Router) | Framework React — gère les pages, le routing, le rendu |
| **Tailwind CSS v4** | Styles utilitaires — classes CSS directement dans le HTML |
| **Framer Motion** | Bibliothèque d'animations — transitions entre les questions |
| **localStorage** | Base de données du navigateur — stocke tout, sans serveur |
| **TypeScript** | JavaScript typé — évite les bugs, rend le code plus solide |

---

### Le flux de données, pas à pas

#### 1. L'utilisateur répond aux 10 questions

Chaque réponse est stockée dans un objet JavaScript :

```typescript
{
  q1: "Créatif",
  q2: "Liberté",
  q3: "En faisant",
  // ...
}
```

À la fin du questionnaire, cet objet est sérialisé en JSON et sauvegardé dans `localStorage` sous la clé `yoou_onboarding`.

> **localStorage**, c'est comme un petit tiroir dans le navigateur. Ça persiste entre les sessions (même si on ferme l'onglet), mais c'est privé — personne d'autre ne peut y accéder.

---

#### 2. Le profil est généré de manière déterministe

`lib/profile.ts` contient une fonction pure `generateProfile()` :

```
réponses → profil
```

"Pure" signifie : mêmes réponses = même profil, toujours. Pas de hasard, pas d'IA.

Exemple de logique :
- **Titre** : `q1` (type de personnalité) + `q6` (force reconnue) → `"Profil Créatif & Empathique"`
- **Valeurs** : combinaison de `q2` (valeur travail) + `q5` (rapport équipe) + `q8` (motivation)
- **Soft skills** : `q6` (force) + `q3` (façon d'apprendre) + `q7` (activité libre)
- **Paragraphe** : phrase assemblée avec des blocs de texte selon les réponses

C'est du **pattern matching** : on lit les réponses, on fait correspondre des labels et des phrases pré-écrites, on assemble.

---

#### 3. Le CV est construit et prévisualisé en temps réel

Le composant `CVBuilder` maintient l'état du CV dans React avec `useState` :

```typescript
const [cvData, setCvData] = useState<CVData>(initialData)
```

À chaque modification d'un champ, l'état est mis à jour → React re-render → la prévisualisation (`CVPreview`) se met à jour instantanément dans la colonne de droite.

En parallèle, un `useEffect` sauvegarde automatiquement dans `localStorage` :

```typescript
useEffect(() => {
  setCV(cvData)
}, [cvData])
```

L'export PDF utilise simplement `window.print()` — la fonction d'impression native du navigateur. Le CSS `@media print` masque les boutons et affiche uniquement le CV.

---

### L'architecture des composants

```
app/
├── layout.tsx          ← Server Component : structure HTML, police, header, nav
├── page.tsx            ← Client Component : hero page, détecte l'onboarding
├── onboarding/
│   └── page.tsx        ← Client Component : stepper animé, 10 questions
├── profil/
│   └── page.tsx        ← Client Component : lit localStorage, affiche le profil
└── cv/
    └── page.tsx        ← Client Component : formulaire + aperçu en temps réel

components/
├── Header.tsx          ← Logo + nav desktop
├── MobileNav.tsx       ← Barre de nav en bas sur mobile
└── CVPreview.tsx       ← Rendu A4 du CV, print-ready

lib/
├── storage.ts          ← Lecture/écriture localStorage (avec guards SSR)
└── profile.ts          ← Logique de génération du profil (fonction pure)
```

> **Server Component vs Client Component** : Next.js sépare ce qui s'exécute sur le serveur (rendu HTML statique, rapide) de ce qui s'exécute dans le navigateur (interactivité, état, localStorage). Un composant devient "Client" en ajoutant `'use client'` en première ligne.

---

### Pourquoi pas de backend ?

Le choix de **localStorage uniquement** est une décision de conception volontaire pour le MVP :

- ✅ Zéro coût d'infrastructure
- ✅ Zéro friction pour l'utilisateur (pas de compte, pas de RGPD à gérer)
- ✅ Données privées par nature (rien ne quitte le navigateur)
- ⚠️ Les données sont liées à un navigateur — pas de synchronisation multi-device

Pour une version future, les réponses pourraient être envoyées à une API et stockées en base de données (Supabase, PlanetScale…), en ajoutant simplement une couche d'authentification.

---

## Ce qui a été fait ensemble

| Étape | Action |
|-------|--------|
| Installation de Homebrew | Gestionnaire de paquets macOS |
| Installation de Node.js v25 | Runtime JavaScript |
| Création du projet | `npx create-next-app@latest` |
| Installation de Framer Motion | `npm install framer-motion` |
| Configuration Tailwind v4 | Couleurs Yoou dans `globals.css` |
| Écriture de 11 fichiers | Pages, composants, logique métier |
| Build de production | ✓ Compilé sans erreur, 5 routes statiques |

---

*Projet construit le 3 avril 2026 — Next.js 16.2.2 — Node.js v25.9.0*
