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

## Contenu

Le réseau **démarre vide** : il n'y a aucune donnée d'exemple. Ce sont les utilisateurs qui le remplissent.

- À la première visite, chacun choisit son nom (modifiable ensuite dans *Profil*).
- *Publier* : un texte (roman, nouvelle, poésie, lettres) ou une BD. Une ligne vide sépare deux paragraphes ; pour une BD, on ajoute une image par case. La couverture est générée à partir du titre, de l'auteur, d'une couleur et d'un motif.
- Sur la fiche d'une œuvre, son auteur peut ajouter un chapitre ou une planche, ou la supprimer.
- En lecture, chaque paragraphe et chaque case peut être annoté ; on peut répondre aux notes et partager un passage dans le fil.
- *Cercles* : créer un cercle de lecture autour d'une œuvre, avec un rendez-vous et une question de la semaine.

## À savoir

- Tout est sauvegardé **uniquement dans le navigateur** de chaque visiteur (`localStorage`, environ 5 Mo). Deux visiteurs ne voient donc pas les publications l'un de l'autre : pour un vrai réseau partagé, il faudra ajouter des comptes et une base de données (par exemple Firebase).
- Les images de BD sont réduites (900 px de large au plus, en JPEG) pour tenir dans ce stockage.
- Les polices (Newsreader, Plus Jakarta Sans) sont chargées depuis Google Fonts : une connexion est nécessaire.
