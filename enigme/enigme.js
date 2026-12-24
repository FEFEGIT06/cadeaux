// Énigme débloquée par le jeu. Les textes et les lignes du code sont dans ../mission/mission.js
const CLE = 'mission-aventure-3';
let etape = 0; try { etape = +localStorage.getItem(CLE) || 0; } catch (e) {}
if (etape < 4 && location.hash !== '#decode') location.replace('../mission/'); // il faut d'abord finir le jeu

const T = MISSION.enigme;
const MESSAGE = ['APPROCHE LE', 'TELEPHONE DU', 'COQ ROUGE'];
const NOMS = MISSION.noms;
const LIGNES = Object.fromEntries(Object.keys(NOMS).map(h => [h, [NOMS[h], MISSION.niveaux.find(n => n.heros === h).code]]));

const $ = id => document.getElementById(id);
const montrer = id => document.querySelectorAll('.ecran').forEach(e => e.classList.toggle('on', e.id === id));
const CODE = {};
for (const h in LIGNES) [...LIGNES[h][1]].forEach((l, i) => { if (l !== '★') CODE[l] = [h, i + 1]; });

let ac = null;
function note(f, d = .16, dans = 0, type = 'triangle') {
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume();
    const t = ac.currentTime + dans, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(.22, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d);
  } catch (e) {}
}

$('titre').textContent = T.titre; $('intro').textContent = T.intro; $('go').textContent = T.bouton;
$('fintitre').textContent = MISSION.fin.titre; $('aide').textContent = MISSION.fin.aide;
$('msg').innerHTML = MESSAGE.map(l => `<div class="ligne">${l.split(' ').map(m => `<div class="m">${[...m].map(c => `<div class="l" data-l="${c}" data-h="${CODE[c][0]}"><i class="ico"></i><span>${CODE[c][1]}</span><b></b></div>`).join('')}</div>`).join('')}</div>`).join('');
$('table').innerHTML = '<i></i>' + [1, 2, 3, 4, 5, 6, 7].map(n => `<i>${n}</i>`).join('') + Object.keys(LIGNES).map(h => `<em data-r="${h}">${LIGNES[h][0]}</em>` + [...LIGNES[h][1]].map(l => `<button data-l="${l}">${l}</button>`).join('')).join('');
const cases = [...document.querySelectorAll('.l')];
let trouvees, cible, erreurs, notes;

function reveler(l) { trouvees.add(l); cases.filter(c => c.dataset.l === l).forEach(c => { c.classList.add('vu'); c.lastChild.textContent = l; }); }
function suivante() {
  erreurs = 0; const exemple = !trouvees.size; $('info').textContent = exemple ? T.exemple : T.regle; $('code').classList.toggle('exemple', exemple); document.querySelectorAll('em').forEach(e => e.classList.remove('aide'));
  cases.forEach(c => c.classList.remove('ici'));
  const c = cases.find(c => !trouvees.has(c.dataset.l)); cible = c && c.dataset.l;
  if (!c) { $('cherche').style.visibility = 'hidden'; setTimeout(fin, 900); return; }
  c.classList.add('ici'); $('cherche').dataset.h = c.dataset.h; $('cherche').lastElementChild.textContent = 'numéro ' + CODE[cible][1];
}
function commencer() {
  trouvees = new Set(); notes = 0; cases.forEach(c => { c.classList.remove('vu'); c.lastChild.textContent = ''; });
  $('cherche').style.visibility = ''; suivante(); montrer('code'); note(660);
}
$('go').addEventListener('click', commencer);
$('table').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !cible) return;
  b.classList.remove('oui', 'non'); void b.offsetWidth;
  if (b.dataset.l !== cible) {
    b.classList.add('non'); setTimeout(() => b.classList.remove('non'), 400); note(150, .25, 0, 'sawtooth');
    if (++erreurs >= 3) { document.querySelector(`em[data-r=${CODE[cible][0]}]`).classList.add('aide'); $('info').textContent = T.aide; }
    return;
  }
  b.classList.add('oui'); setTimeout(() => b.classList.remove('oui'), 350);
  note([523, 587, 659, 784, 880][notes % 5] * (notes >= 5 ? 1.5 : 1), .25); notes++; reveler(cible); suivante();
});
function fin() {
  $('phrase').innerHTML = ''; ['Approche', 'le téléphone', 'du coq', 'rouge'].forEach((m, i) => { const b = document.createElement('b'); b.textContent = m; b.style.animationDelay = .3 + i * .5 + 's'; $('phrase').append(b); note(110, .3, .3 + i * .5); });
  [523, 659, 784, 1047, 784, 1047].forEach((f, i) => note(f, .3, 2.3 + i * .13, 'square'));
  $('aide').hidden = true; $('indice').hidden = false; $('fin').classList.remove('aidee'); montrer('fin');
}
$('indice').addEventListener('click', () => { $('aide').hidden = false; $('indice').hidden = true; $('fin').classList.add('aidee'); });
$('rejouer').addEventListener('click', () => { try { localStorage.setItem(CLE, 0); } catch (e) {} location.href = '../mission/'; });
