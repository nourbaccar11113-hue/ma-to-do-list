# Ma To-Do List

## Description du projet
**Ma To-Do List** est une application web simple qui permet d'organiser ses tâches quotidiennes. Elle offre une interface claire et adaptée aux écrans d'ordinateur comme aux appareils mobiles.

Le projet est réalisé avec trois technologies :
- **HTML** : structure et contenu de la page.
- **CSS** : mise en forme, couleurs et adaptation aux différentes tailles d'écran.
- **JavaScript** : interactions et fonctionnalités de l'application.

## Fonctionnalités

1. **Ajouter une tâche** : saisir un nom, une date et une heure. Le nom de la tâche doit contenir au moins trois caractères.
2. **Afficher les tâches** : consulter la liste des tâches avec leurs dates et heures.
3. **Terminer une tâche** : cocher une tâche pour indiquer qu'elle est terminée.
4. **Supprimer une tâche** : retirer une tâche après confirmation.
5. **Filtrer les tâches** : afficher toutes les tâches, celles à faire ou celles qui sont terminées.
6. **Calendrier interactif** : naviguer entre les mois et sélectionner une date pour afficher les tâches correspondantes. Il est également possible de revenir à l'affichage de toutes les dates.
7. **Statistiques** : voir le nombre total de tâches, le nombre de tâches à faire et le nombre de tâches terminées.
8. **Horloge et date** : afficher l'heure en temps réel ainsi que la date du jour.
9. **Minuteur Pomodoro** : utiliser des sessions de travail de 25 minutes et des pauses de 5 minutes, avec les commandes démarrer, pause et réinitialiser.
10. **Sauvegarde locale** : les tâches sont enregistrées dans le `localStorage` du navigateur afin de les retrouver lors d'une prochaine visite sur le même navigateur.

## Structure des fichiers

- `index.html` : structure de la page et liaison des fichiers CSS et JavaScript.
- `style.css` : styles visuels et règles responsive.
- `script.js` : gestion des tâches, calendrier, horloge, statistiques et minuteur.
- `README.md` : description du projet et instructions d'utilisation.

## Comment lancer le projet

1. Télécharger et extraire le fichier ZIP.
2. Ouvrir le dossier extrait.
3. Ouvrir le fichier `index.html` dans un navigateur web (Chrome, Edge, Firefox, etc.).

Aucune installation, aucun serveur et aucune connexion Internet ne sont nécessaires pour utiliser l'application après extraction.

## Remarque sur les données
Les tâches sont sauvegardées dans le stockage local du navigateur (`localStorage`). Elles restent disponibles dans le même navigateur et sur le même appareil. Elles ne sont pas synchronisées entre plusieurs appareils et peuvent être perdues si les données du site sont effacées dans le navigateur.
