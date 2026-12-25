# Carte Santé

Comprendre le système. Trouver son chemin.

Une carte de métro interactive du réseau de santé québécois : 6 lignes, 36 stations, des correspondances, des parcours illustratifs et des repères. La santé physique et la santé mentale y ont la même place : chaque station a un volet « Le corps » et un volet « L'esprit ».

Outil éducatif. Il ne pose pas de diagnostic et ne remplace pas un professionnel. En cas d'urgence, composez le 911.

## Ouvrir

Ouvrir `index.html` dans un navigateur. Aucun serveur, aucune installation, aucune dépendance.

## Organisation

| Fichier | Rôle |
| --- | --- |
| `index.html` | Structure de la page |
| `style.css` | Identité visuelle |
| `carte.js` | Dessin de la carte, zoom, sélection |
| `app.js` | Pages, parcours, repères, recherche, glossaire, favoris |
| `donnees/` | Tout le contenu, séparé du code |
| `outils/verifier.mjs` | Contrôle du contenu avant publication |

Dans `donnees/`, tout ce qui suit le signe `=` est du JSON valide.

## Mettre à jour une station

1. Ouvrir le fichier de sa ligne, par exemple `donnees/stations-2.js`.
2. Relire les pages officielles listées dans `sources` (adresses dans `donnees/sources.js`).
3. Corriger le texte, puis changer `lastReviewed`.
4. Lancer `node outils/verifier.mjs`. Ajouter `--liens` pour tester aussi les adresses.

La fréquence de révision dépend de `contentType` :

| Type | Contenu | Révision |
| --- | --- | --- |
| `concept` | Notions stables | Chaque année |
| `organisation` | Structures, règles, montants | Tous les trois mois |
| `orientation` | Où consulter, sécurité | Chaque mois |

Une station en retard affiche « à relire » sur sa page, et le vérificateur la signale.

## À surveiller

- L'avenir de Santé Québec (annonce de novembre 2026) : stations Ministère et Santé Québec, schéma « Qui fait quoi ? ».
- Le nouveau mode de rémunération des médecins de famille : station Rémunération.
- Les tarifs de l'assurance médicaments, le 1er juillet de chaque année : station RAMQ.
- Les nouveaux services des pharmaciens (9 décembre 2026) : station Pharmaciens.

Les favoris restent dans le navigateur. Rien n'est envoyé ailleurs. Polices Overpass et Inter, licence SIL OFL (dossier `polices/`).
