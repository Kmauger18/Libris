# Libris

Réseau social pour lire, écrire et annoter ensemble : romans, BD, poésie, lettres et nouvelles.
Application web statique (HTML, CSS, JavaScript) qui fonctionne en mode local ou connectée à Firebase.

## Identité

Libris a sa propre direction artistique, « papier, encre et marge » : papier crème, encre noire, vermillon des corrections ;
Newsreader (titres et lecture), Instrument Sans (interface) et IBM Plex Mono (métadonnées) ; navigation en intercalaires
de classeur ; publications en fiches ; profil en ex-libris avec une étagère de dos de livres ; rayons par genre ; carte de
lecteur pour la connexion ; thèmes « papier » et « nuit d’encre ».

## Fonctionnement

- **Carte de lecteur** : inscription (nom ou nom de plume, @nom d’utilisateur, e-mail, mot de passe) et connexion.
- **Onglets** : Le fil, Chercher, Rayons, Bibliothèque, Cercles, Courrier, et le bouton Écrire. Sur mobile, onglets en bas.
- **Écrire** : un texte (une ligne vide sépare deux paragraphes), une BD (une image par case) ou un extrait, avec un mot de l’auteur (#mots-clés, @plumes). Couverture générée (couleur + motif). Ajout de chapitres ou de planches.
- **Fiches** : coup de cœur (double-clic aussi), commentaires, garder, lien à copier.
- **Lecture** : chaque paragraphe et chaque case s’annote dans la marge, avec réponses et badge « Auteur·e ».
- **Bibliothèques personnelles** : ajout d’un livre par ISBN, par titre ou en scannant son code-barres (Google Books et Open Library remplissent titre, auteur·e, éditeur, année, pages et couverture). Chacun crée ses bibliothèques (œuvres de Libris ou livres papier), publiques ou privées, avec un statut en cours / lu / à lire et un mot pour chaque livre. Les bibliothèques publiques apparaissent sur l’ex-libris.
- **Messages** : discussions privées en temps réel, partage d’une publication en message, « Vu », suppression d’une discussion de sa liste.
- **Paramètres** (par sections) : profil, notifications par type ou tout suspendre, compte privé avec demandes d’abonnement, plumes bloquées, qui peut vous écrire, thème et taille de lecture, mot de passe, déconnexion, suppression du compte.
- **Social** : lecteurs et plumes suivies, cercles de lecture, courrier (coups de cœur, commentaires, notes, réponses, nouveaux lecteurs).

## Firebase

Libris fonctionne de deux façons :

- **Mode local** (par défaut) : tout est enregistré dans le navigateur, pratique pour tester.
- **Mode Firebase** : comptes avec Firebase Authentication et données partagées en temps réel avec Cloud Firestore.
  Les images (cases de BD, photos de profil) sont réduites en JPEG et stockées dans Firestore : pas besoin de Storage,
  le plan gratuit **Spark** suffit.

Pour l’activer :

1. Créer un projet sur https://console.firebase.google.com (par exemple « libris »).
2. *Authentication* > *Méthode de connexion* : activer **Adresse e-mail/Mot de passe**.
   *Authentication* > *Paramètres* > *Domaines autorisés* : ajouter `kmauger18.github.io`.
3. *Firestore Database* > *Créer une base de données* (mode production, région `europe-west`), puis onglet *Règles* :
   coller le contenu de `firestore.rules` et **Publier**.
4. *Paramètres du projet* > *Vos applications* > *Web* : copier l’objet `firebaseConfig` dans `js/firebase-config.js`
   à la place de `null`.

En mode Firebase, on se connecte avec son adresse e-mail. Les adresses ne sont jamais stockées dans Firestore.
Ce prototype charge les collections en entier : il convient à quelques centaines de membres ; au-delà, il faudra paginer.

## Fichiers

```
index.html            page unique
css/style.css         identité visuelle
js/app.js             application (vues, données, synchronisation Firebase)
js/firebase-config.js configuration Firebase (null = mode local)
firestore.rules       règles de sécurité à publier dans la console Firebase
favicon.svg           icône
```
