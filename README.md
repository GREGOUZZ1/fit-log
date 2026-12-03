# Fit Log

Carnet de musculation en français, conçu pour une utilisation sur téléphone ou ordinateur dans une salle comme Basic-Fit. Le catalogue contient 101 exercices et chaque fiche situe les muscles ciblés sur des silhouettes de face et de dos. Les fiches sur machine et à la poulie indiquent le nom de l’appareil et affichent une photo externe, avec un lien vers sa source. La légende distingue les photos prises en club des modèles Matrix Fitness présentés à titre de repère. Le matériel varie selon le club.

## Démarrage

Décompresse le projet et ouvre `index.html` dans un navigateur. Tu peux aussi servir le dossier avec `python -m http.server 8000` et ouvrir `http://localhost:8000`. L’application est statique et peut être hébergée sur GitHub Pages depuis la racine du dépôt.

1. Dans **Mes séances**, crée ta propre séance et donne-lui un nom.
2. Ajoute les exercices directement depuis le sélecteur. Saisis le poids en kg pour chaque série ; les répétitions sont facultatives. Tu peux ajouter autant de séries que nécessaire.
3. Coche une série si tu souhaites lancer son chrono de récupération. La saisie d'une charge suffit pour l'enregistrer. L'estimation des calories est facultative.
4. Enregistre la séance. Retrouve tes charges et réutilise la sélection d'une séance passée dans l'historique.
5. Dans **Progression**, sélectionne un exercice pour consulter la charge maximale par semaine ou par jour. Les semaines commencent le lundi.

Les séances et brouillons des versions précédentes restent accessibles. Les données sont conservées dans le navigateur de l’appareil utilisé. Avec les tractions assistées, la charge affichée correspond à l’assistance. Pour les mouvements au poids du corps, indique 0 kg si tu ne portes aucune charge supplémentaire.

## Estimation des calories

L’estimation concerne la séance entière et utilise la formule `MET × 3,5 × poids en kg × durée en min ÷ 200`. Les facteurs de 3,5 (modérée) et 6 (soutenue) viennent du [2024 Adult Compendium of Physical Activities](https://pacompendium.com/adult-compendium/).

## Illustrations anatomiques

Les tracés des silhouettes sont adaptés du projet [MuscleMap](https://github.com/Jsplice/MuscleMap) sous [licence MIT](LICENSE-MuscleMap.txt). Fit Log ajoute les contours et les zones de surbrillance adaptées à son catalogue.

