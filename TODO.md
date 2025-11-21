# 🧩 Test technique – Dashboard React / Next.js / TypeScript

## 🎯 Objectif

À partir d’une API (`/api/tasks` et `/api/metrics`), créer une page **Dashboard** affichant à la fois :

1. **4 métriques principales** (indicateurs clés)
2. **Un tableau de tâches** interactif permettant de cocher/décocher une tâche terminée

L’objectif est d’évaluer la **structure du code**, la **qualité du typage TypeScript**, et la **lisibilité** du rendu.

---

## 📡 Données disponibles

Deux endpoints sont disponibles dans le projet :

### **1. `/api/metrics`**

Retourne un objet de la forme MetricsDataType :

```ts
type MetricType = {
  title: string
  description: string
  progress?: number // (optionnel, en pourcentage)
  amount?: number
  unit?: string
}

type MetricsDataType = {
  users: MetricType
  time_logged: MetricType
  revenue: MetricType
  invoiced: MetricType
}
```

### **2. `/api/tasks`**

Retourne un tableau d’objets :

```ts
type TasksType = {
  id: number
  date: string
  title: string
  description: string
  done: boolean
  assigned_to?: string
}[]
```

Un endpoint PATCH `/api/tasks/:id` est disponible pour mettre à jour une tâche (changement du champ done).

## 🧱 À implémenter

### **1. Section "Métriques"**

Affiche **4 cartes** alignées horizontalement en haut de la page, contenant pour chaque métrique :

- Le **titre**
- La **description**
- Le **montant** (formaté avec séparateur de milliers)
- Une **barre de progression** (si progress est défini)

💡 Bonus : les cartes peuvent s’adapter en grille responsive (ex. 4 colonnes sur desktop, 2 sur tablette, 1 sur mobile).

### **1. Section "Tâches"**

Sous les métriques, afficher un tableau contenant les données de `/api/tasks` avec :

- Colonne contenant une **checkbox** permettant de marquer la tâche comme terminée
- Colonne **Titre**
- Colonne **Description**
- Colonne **Date**
- Colonne **Assigné à**

Lorsqu’on coche ou décoche une tâche :

- Appeler la fonction **handleTaskDone** pour mettre à jour la tâche

## 🧰 Contraintes techniques

- Framework : Next.js + React
- Typage : TypeScript obligatoire
- UI : Libre (MUI, Tailwind, Chakra, ou custom)
- Gestion d’état : Libre (useState, useReducer, ou Redux si souhaité)
- Code : doit être organisé et lisible (pas tout dans un seul composant)
- Bonus : gestion d’un état de chargement ou d’erreur
