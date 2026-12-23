# Le grand quiz de Noël de Scranton

Un quiz de Noël sur *The Office* (US) : 9 saisons, 8 questions par saison, du niveau Kevin (facile) au niveau Dwight (difficile).

- Tapez la réponse : 3 Schrute Bucks. Les fautes de frappe légères sont tolérées.
- Vous séchez ou vous vous trompez : 4 propositions, 1 Schrute Buck.
- En fin de saison, le Belsnickel vous juge « Admirable » ou « Vilain », et vous remet un Dundie.
- On choisit sa saison en prenant une rame de papier sur les étagères de l’entrepôt.
- 10 easter eggs cachés (la liste des indices est en bas de page).

Une seule page, sans installation : ouvrez `index.html` dans un navigateur.

## Déroulé d'une partie (20 à 25 minutes)

1. Générique d'ouverture (bouton pour le passer). Un fichier `generique.mp3` placé à côté de la page sert de musique, s'il existe.
2. Entrepôt : bon de commande avec la difficulté (Kevin, Jim ou Dwight).
3. 18 questions, deux par saison, et 6 mini-jeux glissés entre les saisons : basket dans l'entrepôt, Yankee Swap, logo DVD, bureau emballé, exercice d'évacuation, duel de vente contre une IA.
4. Objectif de Schrute Bucks : chaque question rapporte jusqu'à 3, chaque mini-jeu jusqu'à 9.
5. Fin : Michael rend sa décision, puis le joueur insère lui-même la cassette dans le magnétoscope de la salle de réunion et la télé grésille, s'éteint, puis la vidéo de recrutement se lance en plein écran. Pendant la partie, chaque mini-jeu rend un morceau de la cassette (6 morceaux) (3 étapes : entretien préliminaire, tests pratiques, entretien final).

Aussi : une salle de pause pour rejouer chaque mini-jeu (dont Flonkerton et Pretzel Day), et une rame par saison pour jouer les 8 questions d'une saison.

## Fichiers

- `index.html` : la page.
- `css/style.css` : le style.
- `js/questions.js` : les 72 questions.
- `js/minijeux.js` : les 7 mini-jeux.
- `js/generique.js` : les plans du générique (musique : `generique.mp3` à côté de la page, ou « Charger la musique du générique » dans le mode admin).
- `js/app.js` : générique, menu, quiz, fin.
- Mode admin : bouton « Admin » en bas à droite (pour l'animateur de la soirée).
- `js/persos.js` : les six personnages du générique, dessinés et articulés, avec les gestes de chaque plan.
- `tools/build-pc.py` : assemble tout en un seul fichier HTML pour PC, vidéo comprise : `python3 tools/build-pc.py quiz.html michael-scott.mp4`.

La vidéo de fin est `michael-scott.mp4`, à côté de `index.html` (compressée pour le web, 41 s). Le bouton « Régie » en bas de l'entrepôt permet d'en charger une autre.
