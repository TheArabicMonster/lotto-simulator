# 🎰 Lotto Simulator

Simulateur de gain au loto créé avec TypeScript, React et les agents Claude (Agency).

## 🎯 Agents Utilisés

Ce projet a été développé en s'appuyant sur les agents Claude installés dans `~/.claude/agents/` :

- **Frontend Developer** (`engineering-engineering-frontend-developer`)
  - Architecture React/TypeScript
  - Performance et accessibilité
  - Hooks personnalisés

- **UI Designer** (`design-design-ui-designer`)
  - Interface visuelle
  - Animations et transitions
  - Design responsive

- **Game Designer** (`game-development-game-designer`)
  - Logique de tirage
  - Système de gains
  - Feedback utilisateur

## 🚀 Démarrage

```bash
# Installation des dépendances
npm install

# Lancement en mode développement
npm run dev

# Build de production
npm run build
```

## 🎮 Fonctionnalités

- ✅ Grille de numéros 1-49 interactive
- ✅ Numéro chance 1-10
- ✅ Choix rapide aléatoire
- ✅ Animation de tirage avec Framer Motion
- ✅ Calcul des gains réaliste (Jackpot 1M€)
- ✅ Statistiques de jeu (dépenses, gains, balance)
- ✅ Design responsive avec Tailwind CSS
- ✅ TypeScript strict pour la sécurité du code

## 📁 Structure

```
src/
├── components/
│   ├── NumberGrid.tsx     # Grille de numéros interactive
│   ├── ResultDisplay.tsx  # Affichage des résultats
│   └── Stats.tsx          # Statistiques de jeu
├── hooks/
│   └── useLottoGame.ts    # Logique du jeu
├── types/
│   └── lotto.ts           # Types TypeScript
├── utils/
│   └── lottoLogic.ts      # Logique de tirage et gains
├── App.tsx                # Composant principal
└── main.tsx               # Point d'entrée
```

## 🎨 Technologies

- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool rapide
- **Tailwind CSS** - Styling utilitaire
- **Framer Motion** - Animations fluides
- **Lucide React** - Icônes

## 📝 License

MIT - Projet à but de divertissement.

⚠️ **Avertissement** : Ceci est un simulateur. Les gains sont fictifs.
