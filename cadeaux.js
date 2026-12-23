// ============================================================
//  LISTE DES CADEAUX : c'est le SEUL fichier à modifier.
//  Chaque cadeau a un identifiant (marie, collegue...) qui se
//  retrouve à la fin de l'adresse écrite sur la puce :
//      https://.../#marie
//  Pour changer la vidéo plus tard : remplace le fichier dans
//  le dossier "videos" en gardant le même nom. La puce ne
//  change jamais.
//
//  Thèmes disponibles : "noel", "nuit", "doux", "sobre", "apocalypse", "aventure"
//  Format : la page devine seule si la vidéo est verticale ou
//  horizontale. Tu peux le forcer avec format: "horizontal".
//  telechargement: false enlève le bouton « Enregistrer la vidéo ».
//  invite et fin (facultatifs) : textes sous le bouton et après la vidéo.
//  code : cadeau verrouillé par un mot secret (voir le guide).
//  neige: true fait tomber de la neige (des cendres en apocalypse).
// ============================================================

window.CADEAUX = {

  // --- La chasse au trésor de Marie : 5 indices, puis la photo à code ---

  "marie-1": {
    titre: "Les Sables",
    message: "Le désert cache un premier coffre.",
    signature: "Indice 1 sur 5",
    invite: "Touche le sceau · monte le son",
    fin: "Retiens bien ta lettre, puis cherche la photo suivante.",
    video: "videos/marie-1.mp4",
    theme: "aventure",
    neige: true
  },

  "marie-2": {
    titre: "La Cité Engloutie",
    message: "Sous la mer, quelque chose t'attend.",
    signature: "Indice 2 sur 5",
    invite: "Touche le sceau · monte le son",
    fin: "Retiens bien ta lettre, puis cherche la photo suivante.",
    video: "videos/marie-2.mp4",
    theme: "aventure",
    neige: true
  },

  "marie-3": {
    titre: "Le Village",
    message: "Quand la nuit tombe, suis les pattes dorées.",
    signature: "Indice 3 sur 5",
    invite: "Touche le sceau · monte le son",
    fin: "Retiens bien ta lettre, puis cherche la photo suivante.",
    video: "videos/marie-3.mp4",
    theme: "aventure",
    neige: true
  },

  "marie-4": {
    titre: "Le Temps Suspendu",
    message: "Et si le temps s'arrêtait, juste pour nous ?",
    signature: "Indice 4 sur 5",
    invite: "Touche le sceau · monte le son",
    fin: "Retiens bien ta lettre, puis cherche la photo suivante.",
    video: "videos/marie-4.mp4",
    theme: "aventure",
    neige: true
  },

  "marie-5": {
    titre: "L'Île Interdite",
    message: "Une île, une tempête, et un guide à quatre pattes.",
    signature: "Indice 5 sur 5",
    invite: "Touche le sceau · monte le son",
    fin: "Retiens bien ta lettre, puis cherche la photo suivante.",
    video: "videos/marie-5.mp4",
    theme: "aventure",
    neige: true
  },

  marie: {
    titre: "Le dernier coffre",
    message: "Cinq coffres, cinq lettres. Trouve le mot qui ouvre le dernier.",
    titreOuvert: "Il est ouvert !",
    messageOuvert: "Bravo. Ce qu'il contient est pour toi.",
    signature: "Joyeux Noël",
    invite: "Touche le sceau · monte le son",
    code: "ae0820d7ca972163644122646d3caa1aa8c96e5f22194c12b78e0cefee5395bb",
    lettres: 5,
    video: "videos/marie.mp4",
    theme: "aventure",
    neige: true
  },

  collegue: {
    titre: "The Last Quest",
    message: "Le monde est en ruine. Une seule mission t'attend.",
    signature: "Joyeux Noël, de la part de Secret Santa",
    video: "videos/collegue.mp4",
    format: "horizontal",
    theme: "apocalypse",
    neige: true
  }

};

// Cadeau affiché si l'adresse n'a pas de #nom
window.CADEAU_PAR_DEFAUT = "marie";
