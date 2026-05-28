# 🚀 Projet Angular - Guide d'Installation et de Lancement

Ce guide rapide t'explique comment installer toutes les dépendances `npm` et lancer ce projet Angular en mode développement.

## 📋 Prérequis Système

Avant de commencer, assure-toi d'avoir installé les outils suivants sur ta machine :

* **Node.js** : Version 18.x ou 20.x (Recommandé) -> [Télécharger Node.js](https://nodejs.org/)
* **Gestionnaire de paquets** : `npm` (Installé automatiquement avec Node.js)
* **Angular CLI** : Si tu ne l'as pas encore, installe-le globalement avec cette commande :
  ```bash
  npm install -g @angular/cli

# Procédure Étape par Étape
1. Ouvrir le terminal
Ouvre ton projet dans VS Code et ouvre le terminal intégré (Raccourci : Ctrl + \`` ou Cmd + `sur Mac). Assure-toi d'être bien à la racine du projet (là où se trouve le fichierpackage.json`).

2. Installer toutes les dépendances (npm install)
Pour installer tous les paquets et bibliothèques requis par le projet, exécute la commande suivante :
Bash
npm install
(Tu peux aussi utiliser le raccourci plus rapide : npm i)

💡 Note : Si tu rencontres des erreurs de conflit de versions (erreurs de type peer dependencies), utilise plutôt cette commande pour forcer l'installation :

Bash
npm install --legacy-peer-deps
3. Lancer le projet (ng serve)
Une fois l'installation terminée avec succès, démarre le serveur local Angular en tapant :

Bash
ng serve
Astuce : Pour lancer le serveur et ouvrir automatiquement l'application dans ton navigateur par défaut, utilise :

Bash
ng serve -o
4. Accéder à l'application
Une fois que le terminal affiche que la compilation est réussie (Compiled successfully), ouvre ton navigateur et rends-toi à l'adresse suivante :
👉 http://localhost:4200

L'application se mettra à jour (rechargement automatique) à chaque fois que tu modifieras et sauvegarderas ton code dans VS Code.

# Probleme 
Lorsqu'un produit est en commande il ne peut pas être supprimer . 

# Fonctionnalités de l’application
1. * **Utilisateurs**

Authentification
Inscription utilisateur (Register)
Connexion utilisateur (Login)
Page d’accueil : Liste des produits , Recherche de produits
Filtres par catégorie
Détail d’un produit
Espace utilisateur 
Passage de commandes

2. * **Adminitrateurs**
Gestion du profil utilisateur (Admin ou user) 
Historique des commandes
Tableau de bord avec statistiques (voir les commande en rupture de stock)
Gestion des produits (CRUD complet)
Gestion des utilisateurs 
Liste des utilisateurs
Visualisation des commandes
Import massif des produits au format JSON