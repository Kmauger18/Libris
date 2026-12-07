# Libris

Réseau social pour lire, écrire et annoter ensemble : romans, BD, poésie, lettres et nouvelles.
Cette version est un **prototype statique** (HTML, CSS, JavaScript, sans serveur ni compte).

## Contenu du projet

```
index.html        page unique de l'application
css/style.css     styles (identité « papier & vermillon »)
js/app.js         données d'exemple, pages et interactions
favicon.svg       icône du site
.nojekyll         indique à GitHub Pages de servir les fichiers tels quels
```

## Tester en local

Ouvre `index.html` dans un navigateur, ou lance un petit serveur :

```
python3 -m http.server 8000
```

puis va sur http://localhost:8000.

## Publier sur GitHub Pages

1. Crée un dépôt sur GitHub (par exemple `libris`).
2. Envoie-y **le contenu** du dossier (pas le fichier zip lui-même) : GitHub ne décompresse pas les zip.
   Sur la page du dépôt : *Add file* > *Upload files*, puis glisse `index.html`, `css`, `js`, `favicon.svg` et `.nojekyll`.
   Avec Git en ligne de commande :
   ```
   git init && git add . && git commit -m "Libris"
   git branch -M main
   git remote add origin https://github.com/TON-COMPTE/libris.git
   git push -u origin main
   ```
3. Dans le dépôt : *Settings* > *Pages* > *Build and deployment* > Source : **Deploy from a branch**, branche **main**, dossier **/ (root)**.
4. Après une minute environ, le site est disponible sur `https://TON-COMPTE.github.io/libris/`.

## Modifier le contenu

Tout se trouve au début de `js/app.js` :

- `BOOKS` : les ouvrages (titre, auteur, genre, format, synopsis).
- `TXT` : les textes lisibles (les passages annotables sont écrits `['1','texte']`).
- `PL` et `SCN` : les planches et scènes de BD.
- `CLUBS`, `POSTS`, `ACT` : cercles de lecture, fil d'actualité, activité.
- `CV` : la couverture dessinée de chaque ouvrage.

## À savoir

- Les titres, noms, textes et chiffres sont des **exemples inventés**.
- Les actions (notes, likes, listes, extraits publiés) sont sauvegardées **uniquement dans le navigateur** de chaque visiteur (`localStorage`).
- Les polices (Newsreader, Plus Jakarta Sans) sont chargées depuis Google Fonts : une connexion est nécessaire.
- Pour une vraie application (comptes, données partagées entre lecteurs), il faudra ajouter un serveur et une base de données.
