# Mettre l'appli du téléphone en ligne

L'appli doit être servie en https pour s'installer sur l'écran d'accueil et marcher sans réseau. On la met sur GitHub Pages, comme l'ancienne, mais dans un dépôt neuf : l'ancienne appli continue de marcher jusqu'au 31 décembre.

## Une seule fois, sur l'ordinateur

1. Sur github.com, connecté en `mandiayediallo-del` : bouton « New », nom du dépôt `foyer-diallo-2027`, visibilité « Public », puis « Create repository ».
2. Dans le dépôt vide, lien « uploading an existing file ». Glisse les six fichiers de ce dossier `01_Telephone` : `index.html`, `manifest.webmanifest`, `sw.js`, `icone-180.png`, `icone-192.png`, `icone-512.png`. Ne glisse ni `src`, ni ce fichier. Puis « Commit changes ».
3. Onglet « Settings », puis « Pages ». Source : « Deploy from a branch ». Branche : `main`, dossier `/ (root)`. « Save ».
4. Attends une à deux minutes. L'adresse de l'appli sera : https://mandiayediallo-del.github.io/foyer-diallo-2027/

L'adresse du script est écrite dans la page : sans le code d'accès, elle ne donne rien. Aucun code n'est dans ces fichiers.

## Sur chaque téléphone

1. Ouvre l'adresse ci-dessus dans Chrome (Android) ou Safari (iPhone).
2. Tape le code d'accès, une seule fois. Choisis Mandiaye ou Julie.
3. Ajoute l'appli à l'écran d'accueil : menu ⋮ puis « Ajouter à l'écran d'accueil » (Android), ou bouton Partager puis « Sur l'écran d'accueil » (iPhone).

## Quand l'appli change

Recharge le nouveau `index.html` dans le même dépôt (« Add file », « Upload files »). Les téléphones prennent la nouvelle version à l'ouverture suivante.
