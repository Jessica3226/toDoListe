# toDoListe
# toDoListe — v1

Petit projet "to-do list" pour apprendre et partager une interface simple.

**Fonctionnalités v1**
- Ajouter une tâche
- Voir la liste des tâches
- Supprimer une tâche
- Marquer une tâche comme achevée (toggle)

## Exécution

1. Ouvrez le dossier du projet.
2. Ouvrez `src/index.html` dans votre navigateur (double-clic ou glisser-déposer).
3. Optionnel : si vous préférez un serveur local (recommandé pour certains navigateurs), lancez un serveur HTTP simple depuis le dossier racine :

```bash
# Python 3
python -m http.server 5500

# ouvrez http://localhost:5500/src/index.html
```

## Détaillé — comment utiliser

- Pour ajouter : tapez la tâche dans le champ en haut puis appuyez sur Entrée ou cliquez sur « Ajouter ». La tâche apparaitra dans la liste.
- Pour supprimer : cliquez sur l'icône corbeille à droite d'une tâche.
- Pour marquer comme achevée : cliquez sur la case à gauche de la tâche (ou le texte). Le style change (barré) pour indiquer l'état.

Les tâches sont sauvegardées localement dans `localStorage` du navigateur pour garder la liste entre les rafraîchissements.

## Comment ça marche (explication technique)

- Les tâches sont stockées sous forme d'un tableau d'objets : `{ id, text, done }`.
- Le code principal est dans [src/index.js](src/index.js#L1-L200) qui expose 3 responsabilités :
	- gestion du stockage (lecture/écriture `localStorage`),
	- rendu dynamique de la liste dans le DOM,
	- gestion des événements (ajout, suppression, toggle).
- L'interface se trouve dans [src/index.html](src/index.html#L1-L200) et le style dans [src/style.css](src/style.css#L1-L200).

## Fichiers importants
- [src/index.html](src/index.html#L1-L200) — structure HTML
- [src/style.css](src/style.css#L1-L200) — styles
- [src/index.js](src/index.js#L1-L200) — logique JavaScript

## Notes pour le développement

- Pour l'instant il n'y a pas d'authentification ni de synchronisation distante — tout est local.
- v2 suggestions : édition inline d'une tâche, filtres (toutes/en cours/terminées), priorité, sauvegarde distante.

## Contribuer

Proposez des modifications via des commits ou merge requests. Pour tester rapidement, ouvrez `src/index.html` ou lancez un serveur local comme indiqué plus haut.

---
Merci ! Si vous voulez que j'ajoute la persistance côté serveur ou des filtres, dites-moi quelle fonctionnalité vous préférez pour la v2.
