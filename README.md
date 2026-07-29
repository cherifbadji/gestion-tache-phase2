# Task Manager Pro

Task Manager Pro est une application web professionnelle de gestion de tâches développée avec la pile MERN (MongoDB, Express, React, Node.js). L'interface utilisateur moderne et réactive est fortement inspirée de Notion et Todoist, offrant une expérience fluide de planification et de suivi des tâches.

## Fonctionnalités clés

- **Authentification Sécurisée** : Inscription, connexion, déconnexion avec gestion de session JWT et cookies sécurisés HTTP-only.
- **Sécurité Avancée** : Protection contre les attaques de force brute (Rate Limiting), en-têtes sécurisés (Helmet), validation des données d'entrée (Express Validator) et hashage des mots de passe (Bcrypt).
- **Gestion Complète des Tâches (CRUD)** : Création, modification, archivage rapide et suppression de tâches.
- **Filtrage & Recherche Avancée** : Recherche de tâches en temps réel par titre, et filtrage combiné par priorité, statut et catégorie.
- **Tri & Organisation** : Organisation par date d'échéance (échéances proches en premier), date de création ou ordre alphabétique.
- **Double Vue (Liste & Kanban)** : Basculez en un clic d'une vue en liste traditionnelle vers un tableau Kanban moderne divisé par statut (*À faire*, *En cours*, *Terminée*).
- **Tableau de Bord Analytique** : Statistiques consolidées et graphiques interactifs (Recharts) représentant la répartition par priorité et catégorie.
- **Pagination Intégrée** : Navigation performante pour gérer de grands volumes de tâches.

## Stack Technique

### Backend
- **Node.js** & **Express.js** (Serveur REST API)
- **MongoDB Atlas** & **Mongoose** (Base de données NoSQL)
- **JWT (JSON Web Tokens)** & **Bcryptjs** (Authentification et sécurité des mots de passe)
- **Helmet**, **CORS**, **Express Rate Limit**, **Cookie Parser** & **Morgan** (Protection & Diag)
- **Express Validator** (Schémas de validation des requêtes)

### Frontend
- **React 19** & **Vite** (Framework applicatif ultra-rapide)
- **React Router v6** (Gestion globale du routage)
- **Tailwind CSS v4** (Mise en page moderne CSS-first)
- **React Hook Form** (Formulaires réactifs et légers)
- **Axios** (Client HTTP avec intercepteurs automatiques de token)
- **Recharts** (Graphiques interactifs de statistiques)
- **React Icons** & **React Hot Toast** (Visuels & notifications)

---

## Architecture du Projet

Le projet est divisé en deux sections distinctes pour assurer une séparation claire des responsabilités (SOC) :

### Backend
- `/config` : Paramètres de base de données.
- `/controllers` : Logique applicative.
- `/middleware` : Gestionnaires d'authentification, de permissions et d'erreurs centralisés.
- `/models` : Schémas de base de données Mongoose.
- `/routes` : Endpoints d'API REST expédiés.
- `/validators` : Schémas de validation des entrées.

### Frontend
- `/src/components` : Composants UI réutilisables (TaskCard, Loaders, Modals, etc.).
- `/src/context` : Gestionnaire d'état de session global (AuthContext).
- `/src/layouts` : Mises en page réutilisables (pages publiques vs. tableau de bord privé).
- `/src/pages` : Pages principales de l'application (Dashboard, Tasks, Profile, 404).
- `/src/services` : Connecteurs API (Axios configuré).

---

## Installation et Lancement

### Étape 1 : Cloner ou extraire le projet
Assurez-vous de vous situer à la racine du projet (`/gestion de tache`).

### Étape 2 : Configurer le Backend

1. Naviguez dans le dossier backend :
   ```bash
   cd backend
   ```
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Créez votre fichier `.env` en copiant le fichier `.env.example` :
   ```bash
   copy .env.example .env
   ```
4. Ouvrez le fichier `.env` nouvellement créé et configurez :
   - Votre URL MongoDB Atlas (`MONGO_URI`).
   - Une clé secrète JWT complexe (`JWT_SECRET`).
   - L'URL de votre client frontend (`CLIENT_URL` = `http://localhost:5173`).

### Étape 3 : Configurer le Frontend

1. Naviguez dans le dossier frontend :
   ```bash
   cd ../frontend
   ```
2. Installez les dépendances :
   ```bash
   npm install
   ```

### Étape 4 : Lancement en mode Développement

Pour démarrer l'application, ouvrez deux terminaux distincts :

- **Terminal 1 (Backend)** :
  ```bash
  cd backend
  ```
  Démarrez le serveur (avec rechargement automatique Nodemon) :
  ```bash
  npm run dev
  ```
  Le serveur s'initialise par défaut sur le port `5000`.

- **Terminal 2 (Frontend)** :
  ```bash
  cd frontend
  ```
  Démarrez le serveur de développement Vite :
  ```bash
  npm run dev
  ```
  Le client s'initialise par défaut sur le port `5173`. Ouvrez ensuite [http://localhost:5173](http://localhost:5173) sur votre navigateur.

---

## Déploiement

### Frontend (Vercel)
Créez un fichier de configuration `vercel.json` ou importez simplement le projet sur Vercel en configurant le dossier racine comme `frontend`. Redirigez toutes les requêtes vers `index.html`.

### Backend (Render)
Déployez le service backend Node en connectant votre dépôt git à Render. Spécifiez les variables d'environnement appropriées (`MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`) dans le tableau de bord de Render.
