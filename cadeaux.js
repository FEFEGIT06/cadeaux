// ============================================================
//  LISTE DES CADEAUX : c'est le SEUL fichier à modifier.
//  Chaque cadeau a un identifiant (marie, collegue...) qui se
//  retrouve à la fin de l'adresse écrite sur la puce :
//      https://.../#marie
//  Pour changer la vidéo plus tard : remplace le fichier dans
//  le dossier "videos" en gardant le même nom. La puce ne
//  change jamais.
//
//  Thèmes disponibles : "noel", "nuit", "doux", "sobre", "apocalypse", "aventure", "mission", "heros"
//  Format : la page devine seule si la vidéo est verticale ou
//  horizontale. Tu peux le forcer avec format: "horizontal".
//  telechargement: false enlève le bouton « Enregistrer la vidéo ».
//  neige: true fait tomber de la neige (des cendres en apocalypse,
//  des braises en mission).
//  Facultatif : surtitre, consigne, invite (texte sous le bouton)
//  et fond (image de fond).
//  tele: true ajoute un bouton pour envoyer la vidéo sur la télé (AirPlay).
//  videoSecours : même vidéo en H.264, si "video" est en HEVC.
//  Facultatif aussi : fin (texte après la vidéo), code (mot secret, voir
//  le guide), etape (chasse au trésor à suivre dans l'ordre).
// ============================================================

window.CADEAUX = {

  // --- La chasse au trésor de Marie : 5 indices, puis la photo à code ---

  "marie-1": {
    titre: "Les Sables",
    message: "Le désert cache un premier coffre.",
    signature: "Indice 1 sur 5",
    invite: "Touche le sceau · monte le son",
    fin: "Retiens bien ta lettre et note-la sur ta carte, puis suis les pattes.",
    etape: 1,
    video: "videos/marie-1.mp4",
    theme: "aventure",
    neige: true
  },

  "marie-2": {
    titre: "La Cité Engloutie",
    message: "Sous la mer, quelque chose t'attend.",
    signature: "Indice 2 sur 5",
    invite: "Touche le sceau · monte le son",
    fin: "Retiens bien ta lettre et note-la sur ta carte, puis suis les pattes.",
    etape: 2,
    video: "videos/marie-2.mp4",
    theme: "aventure",
    neige: true
  },

  "marie-3": {
    titre: "Le Village",
    message: "Quand la nuit tombe, suis les pattes dorées.",
    signature: "Indice 3 sur 5",
    invite: "Touche le sceau · monte le son",
    fin: "Retiens bien ta lettre et note-la sur ta carte, puis suis les pattes.",
    etape: 3,
    video: "videos/marie-3.mp4",
    theme: "aventure",
    neige: true
  },

  "marie-4": {
    titre: "Le Temps Suspendu",
    message: "Et si le temps s'arrêtait, juste pour nous ?",
    signature: "Indice 4 sur 5",
    invite: "Touche le sceau · monte le son",
    fin: "Retiens bien ta lettre et note-la sur ta carte, puis suis les pattes.",
    etape: 4,
    video: "videos/marie-4.mp4",
    theme: "aventure",
    neige: true
  },

  "marie-5": {
    titre: "L'Île Interdite",
    message: "Une île, une tempête, et un guide à quatre pattes.",
    signature: "Indice 5 sur 5",
    invite: "Touche le sceau · monte le son",
    fin: "Retiens bien ta dernière lettre et note-la sur ta carte. Le grand coffre t'attend.",
    etape: 5,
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
  },

  dylan: {
    surtitre: "Ordre de mission",
    titre: "Call of Dylan",
    message: "Soldat, on a besoin de toi sur le terrain. Toi seul peux réussir.",
    consigne: "Tourne ton téléphone et monte le son",
    invite: "Lancer la mission",
    signature: "Joyeux Noël, soldat",
    video: "videos/dylan.mp4",
    fond: "images/dylan.jpg",
    format: "horizontal",
    theme: "mission",
    neige: true
  },

  heros: {
    titre: "Héros, en place !",
    message: "Cette aventure est trop grande pour un petit écran. Mets‑la d'abord sur la télé avec AirPlay.",
    invite: "Puis lance la vidéo",
    fin: "Joyeux Noël, les héros !",
    video: "videos/heros-h264.mp4",
    format: "horizontal",
    fond: "images/heros.jpg",
    theme: "heros",
    tele: true,
    neige: false
  }

};

// Cadeau affiché si l'adresse n'a pas de #nom
window.CADEAU_PAR_DEFAUT = "marie";
