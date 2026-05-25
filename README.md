# TaskFlow — Gestionnaire de tâches

## Description du projet

TaskFlow est une application web développée avec React permettant la gestion de tâches d’équipe.

L’application fonctionne en mode Single Page Application (SPA) et permet :

- l’ajout de tâches
- la consultation de la liste des tâches
- la visualisation du détail d’une tâche
- la navigation sans rechargement de page
- la sauvegarde des données localement dans le navigateur

---

## Technologies utilisées

- React (JavaScript)
- Vite
- React Router DOM
- LocalStorage (stockage navigateur)

---

## Structure du projet

src/
│
├── components/   (composants réutilisables)
├── pages/        (pages principales de l’application)
├── hooks/        (hook personnalisé useLocalStorage)
├── styles/       (feuille de style globale)

---

## Installation du projet

### 1. Installer les dépendances

npm install

### 2. Lancer le projet en mode développement

npm run dev

---

## Fonctionnalités

### Gestion des tâches
- Création d’une tâche avec titre, description et statut
- Affichage des tâches sous forme de cartes
- Gestion des statuts : A faire, En cours, Terminé

### Interface utilisateur
- Interface responsive
- Mise en page structurée en composants
- Navigation fluide entre les pages

### Navigation
- Page principale : Dashboard (/)
- Page de détail : TaskDetail (/task/:id)
- Navigation sans rechargement (SPA)

### Persistance des données
- Stockage des tâches dans le localStorage
- Conservation des données après rechargement de la page

---

## Objectif pédagogique

Ce projet a été réalisé dans le cadre d’un travail pratique de développement front-end avec React.

Il vise à évaluer les compétences suivantes :

- création de composants React
- gestion de l’état avec useState
- gestion des effets avec useEffect
- mise en place du routage avec React Router
- manipulation du localStorage
- structuration d’une application SPA