// ============================================================
//  LISTE DES CADEAUX : c'est le SEUL fichier à modifier.
//  Chaque cadeau a un identifiant (marie, collegue...) qui se
//  retrouve à la fin de l'adresse écrite sur la puce :
//      https://.../#marie
//  Pour changer la vidéo plus tard : remplace le fichier dans
//  le dossier "videos" en gardant le même nom. La puce ne
//  change jamais.
//
//  Thèmes disponibles : "noel", "nuit", "doux", "sobre", "apocalypse"
//  Format : la page devine seule si la vidéo est verticale ou
//  horizontale. Tu peux le forcer avec format: "horizontal".
//  telechargement: false enlève le bouton « Enregistrer la vidéo ».
//  neige: true fait tomber de la neige (des cendres en apocalypse).
// ============================================================

window.CADEAUX = {

  marie: {
    titre: "Pour Marie",
    message: "Un petit souvenir rien que pour toi. Monte le son !",
    signature: "Joyeux Noël",
    video: "videos/exemple.mp4",   // plus tard : "videos/marie.mp4"
    theme: "noel",
    neige: true
  },

  collegue: {
    titre: "The Last Quest",
    message: "Le monde est en ruine. Une seule mission t'attend.",
    signature: "Joyeux Noël, de la part de Secret Santa",
    video: "videos/exemple-horizontal.mp4",   // plus tard : "videos/collegue.mp4"
    format: "horizontal",
    theme: "apocalypse",
    neige: true
  }

};

// Cadeau affiché si l'adresse n'a pas de #nom
window.CADEAU_PAR_DEFAUT = "marie";
