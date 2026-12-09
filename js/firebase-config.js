/*
  Connexion de Libris à Firebase.

  1. Console Firebase (https://console.firebase.google.com) > Ajouter un projet (ex. « libris »).
     Le plan gratuit Spark suffit : Libris n'utilise ni Storage ni Functions.
  2. Authentication > Méthode de connexion > activer « Adresse e-mail/Mot de passe ».
     Authentication > Paramètres > Domaines autorisés > ajouter kmauger18.github.io
  3. Firestore Database > Créer une base de données (mode production, région europe-west).
     Onglet Règles : coller le contenu du fichier firestore.rules puis Publier.
  4. Paramètres du projet > Vos applications > Web (</>) > enregistrer l'appli,
     puis copier l'objet firebaseConfig ci-dessous à la place de null.

  Tant que la valeur est null, Libris fonctionne en mode local
  (comptes et publications enregistrés dans le navigateur).
*/
window.LIBRIS_FIREBASE = {
  apiKey: "AIzaSyAwW8cVJilweOia_yVz1Gg4nOITczzVz50",
  authDomain: "libris-495c3.firebaseapp.com",
  projectId: "libris-495c3",
  storageBucket: "libris-495c3.firebasestorage.app",
  messagingSenderId: "908806430773",
  appId: "1:908806430773:web:6253a5ba0b6651c479d17c"
};

/* Exemple :
window.LIBRIS_FIREBASE = {
  apiKey: "AIza...",
  authDomain: "libris-xxxx.firebaseapp.com",
  projectId: "libris-xxxx",
  storageBucket: "libris-xxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
*/
