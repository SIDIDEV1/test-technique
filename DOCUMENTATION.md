# Documentation Technique - Dashboard Next.js

- [Installation](#installation)
- [Lancement](#lancement)
- [Architecture du projet](#architecture-du-projet)
- [Ce qui a été réalisé](#ce-qui-a-été-réalisé)

---

## Installation

### Prérequis

- Node.js 18+
- npm, yarn, pnpm ou bun

### Étapes

```bash
# Cloner le projet
git clone https://github.com/SIDIDEV1/test-technique.git
cd test-technique

# Installer les dépendances
npm install
```

---

## Lancement

### Serveur de développement

```bash
npm run dev
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

### Build de production

```bash
npm run build
npm start
```

---

## Architecture du projet

```
src/
├── components/ui/          # Composants shadcn/ui réutilisables ou custom
├── containers/             # Conteneurs métier organisés par domaine
├── hooks/                 # Hooks personnalisés (logique métier)
├── services/              # Appels API
├── constants/             # Routes API et autres constantes
├── lib/                   # Utilitaires (cn, formatters)
├── types/                 # Types TypeScript
└── pages/                 # Pages Next.js + API routes
```

### Principes d'organisation

- **Separation of Concerns** : La logique métier est isolée dans les hooks
- **Conteneurs par domaine** : Chaque fonctionnalité (dashboard, metrics, tasks) a son propre dossier
- **Composants UI réutilisables** : shadcn/ui pour une base solide et accessible
- **API Routes Next.js** : Backend simple avec fichiers JSON pour la persistance

---

## Ce qui a été réalisé

### Fonctionnalités

1. **Dashboard principal**
    - Affichage de 4 métriques clés (users, time logged, revenue, invoiced)
    - Tableau des tâches avec possibilité de marquer comme terminées
    - Skeleton loader pendant le chargement initial
    - Gestion des erreurs avec toasts

2. **Métriques**
    - Cartes individuelles avec titre, description, montant
    - Barre de progression pour certaines métriques
    - Format des nombres adapté (séparateur de milliers)

3. **Tâches**
    - Tableau avec 5 colonnes (statut, titre, description, date, assigné à)
    - Checkbox pour marquer une tâche comme terminée
    - Style visuel différent pour les tâches terminées (grisé + line-through)
    - Badge "Terminée" sur les tâches complétées
    - Mise à jour en temps réel avec feedback toast

4. **UX/UI**
    - Design responsive (mobile, tablette, desktop)
    - Skeleton loader qui ressemble au contenu réel
    - Toasts de confirmation/erreur
    - Animations et transitions fluides

### API Routes données

- `GET /api/metrics` : Récupère les métriques
- `GET /api/tasks` : Récupère la liste des tâches
- `PATCH /api/tasks/[id]` : Met à jour une tâche

---

## Choix techniques

### Pourquoi ces choix ?

J'ai opté pour la simplicité et l'organisation. D'autres approches étaient possibles :

- **State management** : TanStack Query pour le cache et la synchronisation, Redux Saga pour les side effects complexes,
  ou simplement continuer avec useState/useReducer
- **UI** : Créer les composants from scratch avec Tailwind CSS uniquement, ou réutiliser des composants d'autres projets

Tout dépend des besoins du projet et de ce qu'on propose. Ici, j'ai privilégié une base solide, maintenable et
facilement extensible.

---

## Évolutions possibles

Si le projet devait évoluer, voici quelques pistes :

1. **State management avancé**
    - TanStack Query pour le cache et la synchronisation serveur
    - Zustand ou Redux pour un état global complexe

2. **Fonctionnalités supplémentaires**
    - Filtrage et recherche de tâches
    - Tri personnalisable des colonnes
    - Export des données (CSV, PDF)
    - Pagination pour beaucoup de tâches

3. **Qualité et tests**
    - Tests unitaires (Jest + React Testing Library)
    - Tests e2e (Playwright)
    - Storybook pour documenter les composants

4. **Performance**
    - Optimistic updates pour les actions utilisateur
    - Virtual scrolling pour de grandes listes
    - Code splitting avancé

5. **Backend**
    - Migration vers une vraie base de données
    - Authentification et autorisation
    - WebSockets pour le temps réel

---

## Ressources

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)