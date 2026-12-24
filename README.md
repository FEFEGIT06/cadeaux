# Cadeaux vidéo NFC : le guide

Le principe : la puce derrière la photo contient une adresse web. Le téléphone qui la touche ouvre une jolie page avec un titre, un message et un gros bouton « Toucher pour lancer ». La vidéo démarre avec le son.

Le dossier contient 3 choses :

- `index.html` : la page (on n'y touche pas).
- `cadeaux.js` : la liste des cadeaux (titre, message, signature, thème, vidéo). **C'est le seul fichier à modifier.**
- `videos/` : les vidéos. Pour l'instant une vidéo d'exemple.

## 1. Tourner les vidéos

- **Durée : 30 secondes à 1 minute.** 1 min 30 au maximum. Plus court, c'est plus fort, et ça se charge vite au moment du scan.
- **Format : vertical ou horizontal, comme tu veux.** La page détecte toute seule le format. Pour une vidéo horizontale, elle invite à tourner le téléphone, et la vidéo passe en plein écran (sur Android elle bascule toute seule en paysage, sur iPhone le lecteur pivote quand on tourne le téléphone).
- **Réglage du téléphone : 1080p, 30 images/s.** Pas de 4K ni de 60 i/s, ça fait des fichiers trop lourds.
- **Poids visé : moins de 50 Mo par vidéo** (la limite dure est 100 Mo). Une minute en 1080p fait environ 30 à 60 Mo, une vidéo de 1 min 30 dépasse souvent les 50 Mo : compresse-la. Si c'est trop lourd, passe la vidéo dans HandBrake (gratuit, préréglage « Fast 1080p30 ») ou exporte-la depuis CapCut en 1080p.
- **Type de fichier : .mp4.** Sur iPhone, choisis « Le plus compatible » dans Réglages > Appareil photo > Formats, ou exporte en MP4 depuis CapCut.
- Nomme les fichiers simplement, sans accents ni espaces : `marie.mp4`, `collegue.mp4`.

## 2. Héberger gratuitement avec GitHub Pages

Ça donne une adresse du type `https://fefegit06.github.io/cadeaux/`, gratuite, sans nom de domaine et sans date de fin.

1. Va sur github.com (tu as déjà un compte), clique sur **New repository**.
2. Nom : `cadeaux`. Coche **Public** (obligatoire pour GitHub Pages gratuit), puis **Create repository**.
3. Clique sur **uploading an existing file** et glisse **le contenu** du dossier : `index.html`, `cadeaux.js` et le dossier `videos` avec tes vidéos. Clique sur **Commit changes**.
4. Va dans **Settings > Pages**. Sous « Branch », choisis `main` et `/ (root)`, puis **Save**.
5. Une ou deux minutes plus tard, l'adresse `https://fefegit06.github.io/cadeaux/` fonctionne.

> Le dépôt étant public, quelqu'un qui connaît l'adresse peut voir la vidéo. Personne ne tombera dessus par hasard, mais évite d'y mettre quelque chose de très intime.

Je peux aussi créer ce dépôt pour toi : demande-le simplement.

## 3. Personnaliser chaque cadeau

Ouvre `cadeaux.js` (sur GitHub : clique sur le fichier, puis sur le crayon). Pour chaque cadeau :

```js
marie: {
  titre: "Pour Marie",
  message: "Un petit souvenir rien que pour toi. Monte le son !",
  signature: "Joyeux Noël",
  video: "videos/marie.mp4",
  theme: "noel",      // noel, nuit, doux, sobre, apocalypse, aventure, mission ou heros
  format: "horizontal", // facultatif, la page le devine seule
  neige: true         // false pour enlever la neige (cendres en apocalypse)
  tele: true          // facultatif, ajoute un bouton pour envoyer la vidéo sur la télé (AirPlay)
},
```

Garde bien les guillemets et la virgule à la fin de chaque ligne. Pour ajouter un 3e cadeau, copie un bloc entier et change le nom devant les deux-points (par exemple `maman:`).

**Verrouiller un cadeau par un mot secret :** la ligne `code` contient l'empreinte du mot, pas le mot lui-même. Pour en changer, demande à Claude. C'est un verrou de jeu : quelqu'un qui fouille le dépôt public peut quand même trouver la vidéo.

## 4. Les adresses à écrire sur les puces

Une adresse par cadeau, avec le nom du cadeau après le `#` :

- Marie, les 5 indices : `https://fefegit06.github.io/cadeaux/#marie-1` à `#marie-5`
- Marie, la photo à code : `https://fefegit06.github.io/cadeaux/#marie`
- Collègue : `https://fefegit06.github.io/cadeaux/#collegue`
- Dylan : `https://fefegit06.github.io/cadeaux/#dylan`
- Les héros (à regarder sur la télé) : `https://fefegit06.github.io/cadeaux/#heros`

**Teste l'adresse dans le navigateur de ton téléphone avant d'écrire la puce.**

## 5. Écrire la puce avec NFC Tools (gratuit, iPhone et Android)

1. Ouvre **NFC Tools**, onglet **Écrire**.
2. **Ajouter un enregistrement** > **URL / URI**.
3. Choisis `https://` dans la liste et colle le reste de l'adresse (`fefegit06.github.io/cadeaux/#marie`). Valide.
4. Appuie sur **Écrire** et pose la puce contre le haut du téléphone (iPhone) ou le dos (Android).
5. Vérifie : approche la puce, une notification propose d'ouvrir le lien.

Facultatif : une fois que tout marche, **Autres > Verrouiller le tag** empêche quiconque de réécrire la puce. C'est définitif, ne le fais qu'à la fin.

Place : l'adresse fait environ 45 caractères, une NTAG213 (144 octets) suffit largement.

## 6. Changer la vidéo plus tard (sans toucher à la puce)

Sur GitHub, ouvre le dossier `videos`, **Add file > Upload files**, et envoie la nouvelle vidéo **avec exactement le même nom** (`marie.mp4`). Elle remplace l'ancienne. Compte une à deux minutes, puis rescanne. Si l'ancienne s'affiche encore, recharge la page.

Pour changer le titre ou le message, modifie juste `cadeaux.js`.

## Bon à savoir

- Le son ne démarre jamais tout seul sur un téléphone, c'est pour ça qu'il y a le bouton : c'est le toucher qui autorise le son.
- iPhone : la puce se lit écran allumé et déverrouillé, en approchant le haut du téléphone. Android : NFC activé dans les réglages.
- Colle la puce au dos de la photo, pas sur une partie métallique du cadre (le métal bloque le NFC).
- **Garder la vidéo :** la page a un bouton « Enregistrer la vidéo dans mes photos ». Sur iPhone, il ouvre le menu Partager, où il suffit de choisir « Enregistrer la vidéo » pour qu'elle arrive dans la pellicule. Sur Android, la vidéo se télécharge ou se partage. Pour enlever ce bouton sur un cadeau, ajoute `telechargement: false` dans `cadeaux.js`.
