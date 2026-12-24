// ============================================================
//  LA MISSION : tous les textes à changer sont ici.
//  "mot" est le morceau du message gagné à chaque niveau.
//  "ordre" remet ces morceaux dans le bon sens à la fin.
// ============================================================
window.MISSION = {
  titre: "Mission secrète",
  intro: "Le Grand Silence a volé la musique de Noël et enfermé trois héros. Prends ton saxo : toi seul peux les libérer.",
  bouton: "J'accepte !",
  continuer: "Reprendre la mission",

  niveaux: [
    { nom: "Les toits du village", heros: "chef", mot: "du coq",
      libre: "Le chef est libre !", pouvoir: "Il te cuisine un repas de champion : tu as un cœur de plus." },
    { nom: "La nuit du stade", heros: "coq", mot: "Approche",
      libre: "Le rugbyman est libre !", pouvoir: "Il te prête sa force : ton saxo traverse plusieurs ennemis d'un coup." },
    { nom: "Le quartier électro", heros: "dj", mot: "le téléphone",
      libre: "La DJ est libre !", pouvoir: "Elle branche ton saxo sur sa sono : tu envoies trois ondes à la fois." },
    { nom: "Le Grand Silence", heros: "saxo", mot: "rouge",
      libre: "La musique est revenue !", pouvoir: "Le Grand Silence a lâché le dernier morceau du message." }
  ],

  ordre: ["coq", "dj", "chef", "saxo"],

  finale: {
    titre: "Décode le message",
    regle: "Les morceaux sont mélangés. Touche-les dans le bon ordre."
  },

  fin: {
    titre: "Message décodé",
    aide: "Le coq rouge est sur la photo des quatre héros. Garde le téléphone allumé et déverrouillé, pose le haut de son dos contre le coq et attends trois secondes. Quand un message s'affiche en haut de l'écran, touche-le. Rien ne se passe ? Essaie avec le milieu du dos du téléphone."
  }
};
