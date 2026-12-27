# KHYTG Party

Jeux de soirée du groupe KHYTG : Khytg'olo, Undercover, Pictionary, et un blind test (dossier `blindtest/`) avec extraits lancés automatiquement, équipes mouvantes et scores communs.

Deux sources de musique :

- **Mes fichiers** : le site lit vos fichiers audio (MP3, M4A…) choisis sur l'appareil. La réponse est déduite du nom du fichier (`names.js`).
- **Spotify** (compte Premium) : le site pilote Spotify, dans le navigateur ou sur un appareil où Spotify est ouvert.

## Spotify : réglage à faire une fois

1. Ouvrir https://developer.spotify.com/dashboard et créer une app.
2. Dans « Redirect URIs », coller l'adresse exacte du site (elle est affichée sur l'écran de connexion).
3. Cocher « Web API » et « Web Playback SDK ».
4. Coller le Client ID dans le site, ou dans `config.js`.

Aucun serveur, aucune donnée envoyée ailleurs que chez Spotify.
