// ============================================================
//  LA MISSION : tous les textes à changer sont ici.
//  Le jeu (dossier mission) débloque l'énigme (dossier enigme).
//  "code" est la ligne de lettres gagnée à chaque niveau.
//  Attention : le message à décoder dépend de ces lettres.
// ============================================================
window.MISSION = {
  titre: "Mission secrète",
  intro: "Le Grand Silence a volé la musique de Noël et enfermé trois héros. Prends ton saxo : toi seul peux les libérer.",
  bouton: "J'accepte !",
  continuer: "Reprendre la mission",

  niveaux: [
    { nom: "Les toits du village", heros: "chef", code: "EK★WDBT",
      libre: "Le chef est libre !", pouvoir: "Il te cuisine un repas de champion : tu as un cœur de plus." },
    { nom: "La nuit du stade", heros: "coq", code: "RAZLUMS",
      libre: "Le rugbyman est libre !", pouvoir: "Il te prête sa force : ton saxo traverse plusieurs ennemis d'un coup." },
    { nom: "Le quartier électro", heros: "dj", code: "HFOQV★X",
      libre: "La DJ est libre !", pouvoir: "Elle branche ton saxo sur sa sono : tu envoies trois ondes à la fois." },
    { nom: "Le Grand Silence", heros: "saxo", code: "CNJPYGI",
      libre: "La musique est revenue !", pouvoir: "Le Grand Silence est vaincu. Il cachait la dernière ligne du code secret." }
  ],

  enigme: {
    titre: "Le message codé",
    intro: "Tu as les quatre lignes du code. Prends la photo des quatre héros et décode leur message.",
    bouton: "Décoder",
    regle: "Quel héros porte ce symbole sur la photo ? Sur sa ligne, touche la lettre au bon numéro.",
    aide: "Regarde bien la ligne soulignée."
  },

  fin: {
    titre: "Message décodé",
    aide: "Le coq rouge est sur la photo des quatre héros. Garde le téléphone allumé et déverrouillé, pose le haut de son dos contre le coq et attends trois secondes. Quand un message s'affiche en haut de l'écran, touche-le. Rien ne se passe ? Essaie avec le milieu du dos du téléphone."
  }
};
