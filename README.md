# TimeTravel Agency — Webapp Interactive

Webapp pour une agence de voyage temporel fictive. Landing page avec galerie de destinations et chatbot IA.

## Stack technique

- **Next.js 15** (App Router) + TypeScript
- **Tailwind CSS** — thème sombre, accents dorés
- **Mistral AI** — chatbot via API (modèle `mistral-small-latest`)

## Fonctionnalités

- Page d’accueil avec hero et CTA
- Galerie de 3 destinations : Crétacé, Japon Féodal, Ère Viking
- Chatbot IA en bas à droite (conseils, tarifs, FAQ)
- Design responsive

## IA utilisées

- **Chatbot** : Mistral Small via API ([console.mistral.ai](https://console.mistral.ai))
- **Code** : Cursor

## Installation

```bash
pnpm install
cp .env.example .env.local   # puis renseigner MISTRAL_API_KEY
pnpm dev
```

Ouvrir [http://localhost:3000](http://localhost:3000).

## Déploiement

Déploiement possible sur Vercel (connexion GitHub puis import du repo). Penser à configurer la variable d’environnement `MISTRAL_API_KEY` dans les paramètres du projet.

## Crédits

- Images destinations : fournies dans le cadre du projet
- API : [Mistral AI](https://mistral.ai)
- Projet pédagogique — M1/M2 Digital & IA
