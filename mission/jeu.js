const M = window.MISSION, IDS = ['chef', 'coq', 'saxo', 'dj'];
const $ = id => document.getElementById(id);
const ENCRE = '#0a0f2a';
const MOTS = Object.fromEntries(M.niveaux.map(n => [n.heros, n.mot]));

// ---------- Avancement gardé si la page se recharge ----------
const CLE = 'mission-aventure';
let etape = 0; // 0 à 2 : niveaux, 3 : boss, 4 : message à décoder
try { etape = Math.min(4, +localStorage.getItem(CLE) || 0); } catch (e) {}
const garder = () => { try { localStorage.setItem(CLE, etape); } catch (e) {} };

// ---------- Son ----------
let ac = null, sortie = null;
function reveillerSon() {
  try {
    if (navigator.audioSession) navigator.audioSession.type = 'playback'; // iPhone : son même en mode silencieux
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      sortie = ac.createDynamicsCompressor(); sortie.connect(ac.destination);
    }
    if (ac.state !== 'running') ac.resume().catch(() => {});
  } catch (e) { ac = null; }
}
document.addEventListener('pointerup', reveillerSon);
document.addEventListener('click', reveillerSon);

function note(freq, duree = .2, { type = 'square', vol = .15, dans = 0, vers = 0, filtre = 0, vibrato = 0 } = {}) {
  if (!ac || ac.state !== 'running') return;
  const t = ac.currentTime + Math.max(0, dans), o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (vers) o.frequency.exponentialRampToValueAtTime(vers, t + duree);
  g.gain.setValueAtTime(.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + .015);
  g.gain.setValueAtTime(vol, t + duree * .6);
  g.gain.exponentialRampToValueAtTime(.0001, t + duree);
  let fin = g;
  if (filtre) { fin = ac.createBiquadFilter(); fin.type = 'lowpass'; fin.frequency.value = filtre; fin.Q.value = 3; g.connect(fin); }
  if (vibrato) { const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = 5.5; lg.gain.value = vibrato; l.connect(lg).connect(o.frequency); l.start(t); l.stop(t + duree); }
  o.connect(g); fin.connect(sortie); o.start(t); o.stop(t + duree + .02);
}
const saxo = (f, d = .42, dans = 0) => { note(f, d, { type: 'sawtooth', vol: .2, filtre: 1500, vibrato: 4, dans }); note(f / 2, d, { type: 'square', vol: .04, filtre: 900, dans }); };
const bien = () => { note(660, .09); note(990, .16, { dans: .08 }); };
const rate = () => note(180, .28, { type: 'sawtooth', vers: 70, vol: .14 });
const fanfare = () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => note(f, i === 5 ? .55 : .15, { dans: i * .13 }));
const vibrer = ms => { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) {} };

// ---------- Écrans ----------
const montrer = id => document.querySelectorAll('.ecran').forEach(e => e.classList.toggle('on', e.id === id));
function cri(texte) { const c = $('cri'); c.textContent = texte; c.classList.remove('pan'); void c.offsetWidth; c.classList.add('pan'); }
function accueil() {
  $('titre').textContent = M.titre; $('intro').textContent = M.intro;
  $('accepter').textContent = etape ? M.continuer : M.bouton;
  montrer('toit');
}
const continuer = () => { if (etape >= 4) finale(); else lancer(etape); };
$('accepter').addEventListener('click', () => { bien(); continuer(); });
$('suite').addEventListener('click', () => { bien(); continuer(); });
function carte(n) {
  const N = M.niveaux[n];
  $('carte').dataset.h = N.heros; $('libre').textContent = N.libre; $('pouvoir').textContent = N.pouvoir; $('mot').textContent = N.mot;
  $('suite').textContent = n === 3 ? 'Décoder le message' : n === 2 ? 'Affronter le Grand Silence' : 'Niveau suivant';
  montrer('carte'); fanfare();
}
addEventListener('contextmenu', e => e.preventDefault());
// Safari : pas de zoom ni de défilement pendant le jeu
['touchmove', 'gesturestart'].forEach(n => document.addEventListener(n, e => { if (!e.target.closest('#fin') && e.cancelable) e.preventDefault(); }, { passive: false }));

// ---------- Niveaux ----------
// Un toit = [trou avant, largeur, hauteur (négatif = plus haut), contenu]
// n : 4 notes   a : arc de notes   b : caisse   B : cheminée   r : robot   d : drone
// t : robot tireur   F : point de reprise   m : toit qui monte et descend   C : cage (fin)
// h : coup de main du début (h1 sauter, h2 saxo, h3 double saut)
const NIVEAUX = [
  { v: 200, toits: [
    [0, 980, 0, 'n330 h1@575 b640 a640 n800'], [85, 420, 0, 'n150'], [95, 640, -25, 'a200 b200 n420'],
    [80, 720, 0, 'h2@330 r480 n600'], [100, 520, 25, 'a250 r380'], [165, 560, 0, 'F h3@-190 n120 b330 a330'],
    [90, 640, -35, 'r300 n380 r540'], [105, 460, -60, 'n100 b300 a300'], [90, 620, -10, 'd330 n420'],
    [160, 540, 10, 'a-80 b260 r430'], [95, 760, 0, 'n120 C560']] },
  { v: 222, toits: [
    [0, 620, 0, 'n300 r480'], [110, 520, -30, 'b200 a200 r400'], [100, 420, -70, 'n100 d300'], [170, 560, -20, 'a-85 B300 a300'],
    [100, 700, 10, 'F r260 r340 n450 b590'], [120, 300, -30, 'n80'], [110, 300, -75, 'n80'], [120, 640, -20, 'd260 b420 a420'],
    [185, 620, 0, 'a-90 r250 B430 a430'], [100, 620, -20, 'F t420 n200'], [130, 420, -50, 'b210 a210'], [120, 700, 0, 'r250 d400 r560'],
    [180, 400, -20, 'a-90 n150'], [100, 780, 0, 'n120 C580']] },
  { v: 242, toits: [
    [0, 640, 0, 'n250 r430 d560'], [120, 380, -20, 'm n100'], [120, 380, -40, 'm b210 a210'], [130, 700, 0, 't450 n200 r600'],
    [190, 560, -20, 'F a-95 B280 a280 r470'], [115, 260, -50, 'm n70'], [120, 260, -30, 'm n70'], [125, 260, -60, 'm n70'],
    [130, 760, 0, 'd250 d400 t620 n450'], [195, 600, 10, 'F a-95 b200 B400 a400'], [120, 680, -30, 'r200 r280 r360 n450 d560'],
    [120, 340, -60, 'm b190 a190'], [190, 640, -10, 'a-95 t420 B300'], [120, 800, 0, 'n120 r330 C600']] },
  { v: 225, boss: true, toits: [[0, 1400, 0, 'n300 n450']] }
];
const DECORS = [
  { ciel: ['#0f3e78', '#2c6fae', '#ffb35c', '#ffe08a'], loin: '#b8465a', pres: '#6d2748', mur: '#8d3f3a', mur2: '#6f2d33', fen: '#ffd86b', rayons: 1 },
  { ciel: ['#050b2c', '#0f2160', '#1c4a9c', '#4d8fd6'], loin: '#1a3478', pres: '#0d1d4e', mur: '#2c4a8f', mur2: '#20376f', fen: '#ffe9a3', stade: 1 },
  { ciel: ['#12052e', '#34106b', '#8a1f94', '#ff5c9d'], loin: '#4c1784', pres: '#250a52', mur: '#43257f', mur2: '#321861', fen: '#2ff0e0', neon: 1 },
  { ciel: ['#0b0716', '#2b0d2f', '#7a1530', '#e8482f'], loin: '#3a1030', pres: '#1b0820', mur: '#3b2440', mur2: '#2a1830', fen: '#ff6a4a', rayons: 1 }
];

let L = 420, H = 720, E = 1, J = null, image = 0, fond = null, chutes = 0;
const toile = $('toile'), ctx = toile.getContext('2d');
function taille() {
  const w = innerWidth, h = $('zone').clientHeight || innerHeight, d = Math.min(devicePixelRatio || 1, 2);
  E = Math.min(h / 720, w / 420); L = w / E; H = h / E;
  toile.width = w * d; toile.height = h * d; ctx.setTransform(E * d, 0, 0, E * d, 0, 0);
  if (J) peindreFond();
}
addEventListener('resize', () => { if ($('jeu').classList.contains('on')) taille(); });
const SOL = () => H * .68;
const X0 = 92;

function lire(def, i, x) {
  const [trou, w, y, txt] = def, r = { x: x + trou, w, y0: y, y, i, mobile: false };
  for (const mot of txt.split(' ')) {
    const t = mot[0], a = parseFloat(mot.slice(1)), X = r.x + a;
    if (t === 'm') r.mobile = true;
    else if (t === 'F') { r.reprise = true; J.objets.push({ t: 'F', x: r.x + 45, r }); }
    else if (t === 'h') J.aides.push({ k: +mot[1], x: r.x + parseFloat(mot.split('@')[1]) });
    else if (t === 'n') for (let k = 0; k < 4; k++) J.objets.push({ t: 'n', x: X + k * 34, h: 34, r });
    else if (t === 'a') for (let k = -2; k <= 2; k++) J.objets.push({ t: 'n', x: X + k * 34, h: 128 - k * k * 14, r });
    else if (t === 'b' || t === 'B') J.objets.push({ t, x: X, w: t === 'b' ? 38 : 36, h: t === 'b' ? 36 : 68, r });
    else if (t === 'r' || t === 't') J.objets.push({ t, x: X, h: 0, vie: t === 't' ? 2 : 1, r, tir: 1 });
    else if (t === 'd') J.objets.push({ t, x: X, h: 70, vie: 1, r, ph: a });
    else if (t === 'C') J.objets.push({ t, x: X, vie: 3, r });
  }
  J.toits.push(r); return r.x + r.w;
}

function lancer(n) {
  cancelAnimationFrame(image); chutes = 0;
  const D = NIVEAUX[n];
  J = { n, D, toits: [], objets: [], aides: [], ondes: [], balles: [], bouts: [], t: 0, notes: 0, fini: 0, gele: null, pause: false, melodie: 0,
    coeurs: 3 + (n > 0), max: 3 + (n > 0), retour: 0, secousse: 0 };
  let x = -200; D.toits.forEach((d, i) => { x = lire(i ? d : [0, d[1] + 200, d[2], d[3].replace(/(\d+)/g, m => m)], i, x); });
  if (D.boss) J.boss = { vie: 36, max: 36, h: 300, x: L + 150, tir: 2.5, t: 0, touche: 0, phase: 1, mort: 0 };
  J.p = { x: 40, y: 0, vy: 0, sauts: 2, sol: true, inv: 0, tir: 0, course: 0, presse: 0, coyote: 0, joue: 0 };
  J.cam = J.p.x - X0; J.toit = J.toits[0];
  $('arret').hidden = true; $('bulle').textContent = ''; $('passer').hidden = true;
  montrer('jeu'); taille(); cri(M.niveaux[n].nom);
  musique.depart(n);
  let avant = performance.now();
  const boucle = t => {
    if (!J) return;
    let dt = Math.max(0, Math.min((t - avant) / 1000, .05)); avant = t;
    if (!J.pause) { for (let k = dt > .025 ? 2 : 1, i = 0; i < k && J; i++) maj(dt / k); musique.pas(); }
    if (J) { dessiner(); image = requestAnimationFrame(boucle); }
  };
  image = requestAnimationFrame(boucle);
}

// ---------- Commandes : moitié droite = saut, moitié gauche = saxo ----------
function sauter() {
  if (!J || J.pause || J.fini) return;
  if (J.gele) { if (J.gele.k === 2) return; degeler(); }
  J.p.presse = .13;
}
function souffler() {
  if (!J || J.pause || J.fini) return;
  if (J.gele) { if (J.gele.k !== 2) return; degeler(); }
  const p = J.p; if (p.tir > 0) return;
  p.tir = .27; p.joue = .3;
  const trois = J.n >= 3 ? [-1, 0, 1] : [0];
  trois.forEach(k => J.ondes.push({ x: p.x + 38, y: p.y - 34, vy: k * 95, vx: J.D.v + 430, vie: J.n >= 2 ? 3 : 1, age: 0, vus: new Set() }));
  const f = [392, 440, 523.25, 587.33, 659.25][Math.random() * 5 | 0];
  note(f, .17, { type: 'sawtooth', vol: .15, filtre: 1700, vibrato: 5 });
}
function degeler() { J.gele = null; $('bulle').textContent = ''; $('bsaut').classList.remove('appel'); $('bsaxo').classList.remove('appel'); }
$('zone').addEventListener('pointerdown', e => {
  e.preventDefault(); reveillerSon();
  const droite = e.clientX > innerWidth / 2, b = $(droite ? 'bsaut' : 'bsaxo');
  b.classList.add('bas'); setTimeout(() => b.classList.remove('bas'), 110);
  droite ? sauter() : souffler();
});
addEventListener('keydown', e => { if (e.repeat || !$('jeu').classList.contains('on')) return; if (e.code === 'Space' || e.code === 'ArrowUp') { e.preventDefault(); sauter(); } if (e.code === 'KeyX' || e.code === 'ArrowRight') souffler(); });
function mettrePause(oui) { if (!J || J.fini) return; J.pause = oui; $('arret').hidden = !oui; $('passer').hidden = chutes < 3; if (!oui) musique.recaler(); }
$('pause').addEventListener('click', () => mettrePause(true));
$('reprendre').addEventListener('click', () => mettrePause(false));
$('passer').addEventListener('click', () => { mettrePause(false); victoire(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) mettrePause(true); });

// ---------- Règles du monde ----------
function eclats(x, y, c, n = 9) { for (let k = 0; k < n; k++) { const a = Math.random() * 6.3, v = 60 + Math.random() * 190; J.bouts.push({ x, y, vx: Math.cos(a) * v + J.D.v * .5, vy: Math.sin(a) * v - 80, c, t: .7, r: 3 + Math.random() * 5 }); } }
function blesser() {
  const p = J.p; if (p.inv > 0 || J.fini) return;
  J.coeurs--; p.inv = 1.7; J.secousse = .3; rate(); vibrer(140);
  if (J.coeurs <= 0) tomber(true);
}
function tomber(ko) {
  if (J.fini) return;
  chutes++; const p = J.p;
  if (!ko) { J.coeurs--; rate(); vibrer(140); }
  if (J.coeurs <= 0) { // plus de cœur : dernier drapeau, cœurs remplis (un de plus pour aider après plusieurs essais)
    J.coeurs = J.max + (chutes > 5 ? 2 : 0); cri('On repart !');
    let r = J.toits[0]; for (const t of J.toits) if (t.reprise && t.x <= J.toit.x) r = t;
    if (J.boss) { const b = J.boss; b.vie = Math.ceil(b.vie / 12) * 12; b.tir = 2.5; r = J.toit; }
    J.toit = r;
  }
  const r = J.toit;
  if (!J.boss) { p.x = r.x + 30; J.objets.forEach(o => { if (o.t !== 'n' && o.t !== 'C' && o.x0 !== undefined && o.x0 > r.x) { o.mort = false; o.x = o.x0; o.vie = o.t === 't' ? 2 : 1; } }); }
  p.y = r.y - 90; p.vy = 0; p.sauts = 2; p.inv = 2.2; J.balles = []; J.ondes = []; J.retour = .5;
}
function victoire() {
  if (!J || J.fini) return;
  J.fini = .001; J.balles = []; degeler(); cri(J.boss ? 'KABOUM !' : 'Libre !'); vibrer([60, 40, 160]);
}
function maj(dt) {
  const p = J.p, D = J.D, B = J.boss;
  if (J.fini) {
    J.fini += dt; J.t += dt; p.course += dt; bouger(dt);
    p.vy += 1900 * dt; p.y = Math.min(J.toit.y, p.y + p.vy * dt); if (p.y >= J.toit.y) p.vy = -330; // il saute de joie
    if (B) { B.mort += dt; if (Math.random() < dt * 9) eclats(B.x + (Math.random() - .5) * 90, J.toit.y - B.h + (Math.random() - .5) * 90, ['#ffd21f', '#ff6a2a', '#fff'][Math.random() * 3 | 0], 7); }
    if (J.fini > (B ? 3 : 2.1)) { const n = J.n; J = null; musique.stop(); etape = Math.max(etape, n + 1); garder(); carte(n); }
    return;
  }
  for (const a of J.aides) if (!a.vu && p.x >= a.x) {
    a.vu = true;
    if (a.k === 3 && p.sauts < 2) continue;
    J.gele = a; const b = a.k === 2 ? 'bsaxo' : 'bsaut'; $(b).classList.add('appel');
    $('bulle').textContent = a.k === 1 ? 'Touche à droite pour sauter !' : a.k === 2 ? 'Un robot ! Touche à gauche pour jouer du saxo.' : 'Grand trou : saute, puis saute encore en l\'air !';
  }
  J.secousse = Math.max(0, J.secousse - dt);
  if (J.gele) return;
  J.t += dt; p.inv = Math.max(0, p.inv - dt); p.tir -= dt; p.joue -= dt; p.presse -= dt; p.coyote -= dt; J.retour = Math.max(0, J.retour - dt);

  J.toits.forEach(r => { if (r.mobile) r.y = r.y0 + Math.sin(J.t * 1.6 + r.i) * 26; });
  if (B) { const d = J.toits[J.toits.length - 1]; if (d.x + d.w < p.x + 900) lire([0, 900, 0, 'n200 n600'], J.toits.length, d.x + d.w); if (J.toits.length > 4) J.toits.shift(); }

  // le héros
  const cage = J.objets.find(o => o.t === 'C'), arret = cage && !cage.mort && p.x > cage.x - 150;
  if (p.presse > 0 && (p.sol || p.coyote > 0 || p.sauts > 0)) {
    const premier = p.sol || p.coyote > 0; p.vy = premier ? -690 : -620; p.sauts = premier ? 1 : 0; p.sol = false; p.coyote = 0; p.presse = 0;
    note(premier ? 300 : 420, .13, { type: 'triangle', vers: premier ? 620 : 900, vol: .2 }); if (!premier) eclats(p.x, p.y, '#fff', 5);
  }
  const ay = p.y; p.vy += 1900 * dt; p.y += p.vy * dt;
  if (!arret && !J.retour) p.x += D.v * dt; if (!arret) p.course += dt;
  let sous = null;
  for (const r of J.toits) if (p.x + 11 > r.x && p.x - 11 < r.x + r.w) { sous = r;
    if (p.y >= r.y && ay <= r.y + 28 && p.vy >= -60) { p.y = r.y; p.vy = 0; if (!p.sol) eclats(p.x, p.y, '#ffffff', 3); p.sol = true; p.sauts = 2; J.toit = r; break; }
    if (p.y > r.y + 28 && p.x < r.x + 20) p.x = r.x - 11.5; // le nez contre le mur
  }
  if (p.sol && !(sous && Math.abs(p.y - sous.y) < 2)) { p.sol = false; p.coyote = .09; if (p.sauts === 2) p.sauts = 1; }
  if (p.y > 260) { tomber(false); return; }
  bouger(dt);

  // rencontres
  for (const o of J.objets) {
    if (o.mort) continue; const dx = o.x - p.x; if (dx > L + 60) continue;
    const y = o.r.y;
    if (o.t === 'n') { if (Math.abs(dx) < 27 && Math.abs(p.y - 30 - (y - o.h)) < 44) { o.mort = true; J.notes++; petiteNote(); eclats(o.x, y - o.h, '#ffd21f', 4); } continue; }
    if (o.t === 'F') { if (!o.vu && dx < 0) { o.vu = true; bien(); } continue; }
    if (o.x0 === undefined) o.x0 = o.x;
    if (o.t === 'b' || o.t === 'B') { if (Math.abs(dx) < o.w / 2 + 7 && p.y > y - o.h + 7 && p.y < y + 30) blesser(); continue; }
    if (o.t === 'C') continue;
    const haut = o.t === 'd' ? 34 : o.t === 't' ? 56 : 46, bas = y - o.h;
    if (Math.abs(dx) < 27 && p.y > bas - haut && p.y - 52 < bas) {
      if (p.vy > 60 && p.y < bas - haut * .35) { detruire(o); p.vy = -520; p.sauts = 1; } else blesser();
    }
  }
  if (!J) return;
  for (const b of J.balles) if (!b.mort && Math.abs(b.x - p.x) < 21 && b.y > p.y - 58 && b.y < p.y + 6) { b.mort = true; blesser(); }
  J.cam += (p.x - X0 - J.cam) * Math.min(1, dt * (Math.abs(p.x - X0 - J.cam) > 60 ? 9 : 30));
}
function detruire(o) { o.mort = true; eclats(o.x, o.r.y - o.h - 22, '#8fa0d8', 11); note(140, .18, { type: 'square', vers: 50, vol: .16 }); vibrer(25); }

function bouger(dt) { // tout ce qui bouge sauf le héros
  const p = J.p, B = J.boss;
  for (const o of J.objets) {
    if (o.mort || o.x - p.x > L + 40) continue;
    if (o.t === 'r' && !J.fini) { if (o.x > o.r.x + 26) o.x -= 42 * dt; }
    if (o.t === 'd') { o.h = 72 + 34 * Math.sin(J.t * 2.3 + o.ph); if (!J.fini) o.x -= 34 * dt; }
    if (o.t === 't' && !J.fini && o.x - p.x < L - 80 && o.x > p.x + 60) { o.tir -= dt; if (o.tir <= 0) { o.tir = 2; J.balles.push({ x: o.x - 24, y: o.r.y - 28, vx: -110 }); note(210, .12, { vers: 110, vol: .08 }); } }
  }
  for (const w of J.ondes) {
    w.age += dt; w.x += w.vx * dt; w.y += w.vy * dt; if (w.age > .75 || w.x > p.x + L) w.mort = true;
    const R = 20 + w.age * 26;
    for (const o of J.objets) if (!w.mort && !o.mort && 'rtdC'.includes(o.t) && !w.vus.has(o) && Math.abs(o.x - w.x) < R + (o.t === 'C' ? 22 : 12) && (o.t === 'C' || Math.abs(o.r.y - o.h - 22 - w.y) < R + 12)) {
      w.vus.add(o); o.vie--; o.choc = .15; if (--w.vie <= 0) w.mort = true;
      if (o.vie <= 0) { if (o.t === 'C') { o.mort = true; eclats(o.x, o.r.y - 40, '#ffd21f', 24); victoire(); } else detruire(o); } else note(700, .06, { vol: .1 });
    }
    for (const b of J.balles) if (!w.mort && !b.mort && Math.abs(b.x - w.x) < R + 9 && Math.abs(b.y - w.y) < R + 9) { if (b.dure) { w.mort = true; continue; } b.mort = true; eclats(b.x, b.y, '#b06bff', 6); if (--w.vie <= 0) w.mort = true; }
    if (B && !J.fini && !w.mort && !w.boss && Math.abs(B.x - w.x) < 52 && Math.abs(J.toit.y - B.h - w.y) < 62) {
      w.boss = w.mort = true;
      if (B.arme && !(B.touche > 0)) { B.vie--; B.touche = .3; note(520, .08, { vol: .13 }); eclats(B.x - 40, w.y, '#ffd21f', 5);
        const ph = B.vie > 24 ? 1 : B.vie > 12 ? 2 : 3; if (ph !== B.phase && B.vie > 0) { B.phase = ph; cri(ph === 2 ? 'Boules rouges : saute !' : 'Encore un effort !'); B.tir = 1.8; if (J.coeurs < J.max) J.coeurs++; }
        if (B.vie <= 0) victoire(); }
    }
  }
  J.ondes = J.ondes.filter(w => !w.mort);
  J.balles.forEach(b => { b.x += b.vx * dt; if (b.x < p.x - 160) b.mort = true; }); J.balles = J.balles.filter(b => !b.mort);
  J.bouts.forEach(b => { b.t -= dt; b.vy += 700 * dt; b.x += b.vx * dt; b.y += b.vy * dt; }); J.bouts = J.bouts.filter(b => b.t > 0);
  J.objets.forEach(o => { if (o.choc > 0) o.choc -= dt; });
  if (B) {
    B.t += dt; B.touche = Math.max(0, B.touche - dt);
    const cible = J.fini ? 60 : 84 + 50 * Math.sin(B.t * (1 + B.phase * .22));
    B.h += (cible - B.h) * Math.min(1, dt * 3); B.arme = B.t > 2.2;
    B.x = p.x - X0 + L - 78 + Math.max(0, 1 - B.t / 2) * 240;
    if (!J.fini && B.arme) { B.tir -= dt;
      if (B.tir <= 0) { // boules de silence : en bas on saute, en haut on reste au sol, ou on souffle dessus
        const v = J.D.v, sol = J.toit.y, vx = v - 200 - B.phase * 32, tir = (h, d = 0) => J.balles.push({ x: B.x - 40 + d, y: sol - h, vx, dure: B.phase > 1 && Math.random() < .6 });
        const haut = Math.random() < .35; tir(haut ? 100 : 24); if (B.phase === 3) tir(haut ? 100 : 24, 46);
        B.gueule = .3; B.tir = [0, 2.1, 1.75, 1.55][B.phase]; note(170, .22, { type: 'sawtooth', vers: 60, vol: .13 });
      } B.gueule = Math.max(0, (B.gueule || 0) - dt); }
  }
}

// Les notes ramassées jouent « Vive le vent »
const AIR = [659, 659, 659, 659, 659, 659, 659, 784, 523, 587, 659, 698, 698, 698, 698, 698, 659, 659, 659, 659, 587, 587, 659, 587, 784];
function petiteNote() { const f = AIR[J.melodie++ % AIR.length]; note(f, .2, { type: 'triangle', vol: .3 }); note(f * 2, .12, { type: 'sine', vol: .1 }); }

// ---------- Musique ----------
const musique = {
  on: false,
  depart(n) { this.on = true; this.n = n; this.k = 0; this.t0 = performance.now() / 1000 + .15; this.T = [.27, .25, .23, .205][n]; },
  recaler() { this.t0 = performance.now() / 1000 + .1 - this.k * this.T; },
  stop() { this.on = false; },
  pas() {
    if (!this.on || (J && J.fini)) return; const t = performance.now() / 1000;
    if (t - this.t0 - this.k * this.T > .5) this.recaler();
    while (this.t0 + this.k * this.T < t + .12) {
      const q = this.t0 + this.k * this.T - t, k = this.k++, m = k % 8, n = this.n;
      const B = [[131, 131, 175, 196], [110, 87.3, 131, 98], [110, 110, 146.8, 164.8], [82.4, 82.4, 98, 77.8]][n][(k >> 3) % 4];
      if (m % 4 === 0) note(150, .12, { type: 'sine', vers: 45, vol: .5, dans: q });
      if (m % 4 === 2) note(2400, .04, { type: 'square', vol: .022, dans: q });
      note(6500, .02, { type: 'square', vol: .01, dans: q });
      if (m !== 4 && m !== 7) note(B, this.T * .8, { type: 'sawtooth', vol: .09, filtre: 520, dans: q });
      if ([0, 3, 6].includes(m) && (k >> 5) % 2) note(B * [4, 5, 6][m / 3] * (n === 3 || n === 1 ? (m === 3 ? .955 : 1) : 1), this.T * .9, { type: 'square', vol: .022, filtre: 1600, dans: q });
    }
  }
};
// ---------- Dessins ----------
function forme(couleur, trace, trait = 4, bord = ENCRE, c = ctx) {
  c.beginPath(); trace(c); c.lineJoin = c.lineCap = 'round';
  if (trait) { c.lineWidth = trait; c.strokeStyle = bord; c.stroke(); }
  if (couleur) { c.fillStyle = couleur; c.fill(); }
}
const rond = (x, y, r) => c => c.arc(x, y, r, 0, 7);
const boite = (x, y, w, h, r = 0) => c => c.roundRect(x, y, w, h, r);
const poly = (...p) => c => { for (let i = 0; i < p.length; i += 2) i ? c.lineTo(p[i], p[i + 1]) : c.moveTo(p[i], p[i + 1]); c.closePath(); };
function tube(couleur, w, trace) { ctx.lineCap = ctx.lineJoin = 'round'; for (const [c, l] of [[ENCRE, w + 5], [couleur, w]]) { ctx.beginPath(); trace(ctx); ctx.lineWidth = l; ctx.strokeStyle = c; ctx.stroke(); } }

function personnage({ allure = 0, sol = true, t = 0, joue = false, cape = '#e3202f', veste = '#1b2f7a', pantalon = '#141c47', cheveux = '#3a2118', masque = '#1746b8', role = 'saxo' }) {
  const s = Math.sin(allure), k = Math.cos(allure);
  // cape
  forme(cape, c => { c.moveTo(-3, -40); c.quadraticCurveTo(-24, -42 + s * 3, -44, -30 + Math.sin(t * 9) * 6 + (sol ? 0 : -9)); c.quadraticCurveTo(-34, -22, -40, -10 + Math.sin(t * 9 + 1) * 6 + (sol ? 0 : -12)); c.quadraticCurveTo(-20, -8, -6, -16); c.closePath(); }, 5);
  // jambes
  const jambe = a => tube(pantalon, 7, c => { c.moveTo(0, -17); if (sol) { c.lineTo(a * 7 + 3, -9); c.lineTo(a * 13, -2 - Math.max(0, -a) * 5); } else { c.lineTo(8 * a + 4, -11); c.lineTo(a * 12 - 4, -5); } });
  jambe(sol ? -s : -.9); jambe(sol ? s : .9);
  // corps
  forme(veste, boite(-10, -40, 20, 25, 6), 5);
  if (role === 'saxo') { forme('#ffd21f', c => { c.rect(-9, -28, 18, 2.500); c.rect(-9, -22, 18, 2.500); }, 0); forme('#ffd21f', boite(-13, -41, 10, 6, 3), 3); }
  if (role === 'coq') { forme('#fff', c => c.rect(-9, -30, 18, 3), 0); forme('#e3202f', c => c.rect(-9, -26, 18, 3), 0); }
  if (role === 'chef') forme('#fff', boite(-6, -34, 13, 18, 2), 0);
  if (role === 'dj') forme('#2ff0e0', c => { [4, 9, 13, 7, 4].forEach((h, i) => c.rect(-7 + i * 3.200, -28 - h / 2, 2, h)); }, 0);
  // tête
  forme('#ffd0a6', rond(2, -52, 13.5), 5);
  forme(cheveux, c => { c.moveTo(-12, -49); c.bezierCurveTo(-18, -72, 8, -76, 17, -58); c.quadraticCurveTo(6, -60, 2, -56); c.quadraticCurveTo(-6, -58, -7, -47); c.closePath(); }, 3);
  if (role === 'dj') forme(cheveux, c => { c.moveTo(-8, -60); c.quadraticCurveTo(-22, -44, -15, -28); c.quadraticCurveTo(-6, -30, -6, -48); c.closePath(); }, 3);
  forme(masque, boite(-1, -56, 17, 8, 4), 0); forme('#fff', c => { c.ellipse(5, -52, 2.800, 3, 0, 0, 7); c.ellipse(12, -52, 2.500, 3, 0, 0, 7); }, 0); forme(ENCRE, c => { c.arc(6, -52, 1.400, 0, 7); c.arc(12.600, -52, 1.400, 0, 7); }, 0);
  if (role === 'chef') { forme('#fff', c => { c.arc(-7, -73, 7, 0, 7); c.arc(9, -73, 7, 0, 7); c.arc(1, -78, 9, 0, 7); }, 4); forme('#fff', boite(-9, -73, 20, 9, 2), 3); forme('#fff', boite(-8, -76, 18, 8), 0); }
  if (role === 'dj') { tube('#19c3e6', 4, c => c.arc(1, -54, 15, 3.400, 5.900)); forme('#19c3e6', rond(-6, -51, 6), 4); }
  if (role === 'saxo') { // saxophone
    ctx.save(); ctx.translate(12, -42); ctx.rotate(joue ? -.5 : .12 + k * .04);
    tube('#ffc21a', 5, c => { c.moveTo(1, -2); c.quadraticCurveTo(9, -6, 11, 2); c.lineTo(13, 18); c.quadraticCurveTo(16, 29, 25, 23); c.lineTo(28, 14); });
    forme('#ffe27a', poly(22, 13, 36, 12, 31, 20, 25, 21), 4); forme('#fff3c4', rond(12, 8, 1.8), 0); forme('#fff3c4', rond(13, 14, 1.8), 0);
    ctx.restore(); tube(veste, 5, c => { c.moveTo(0, -34); c.lineTo(12, -30); c.lineTo(20, joue ? -36 : -27); }); forme('#ffd0a6', rond(21, joue ? -37 : -27, 3.5), 3);
  } else tube(veste, 5, c => { c.moveTo(4, -34); c.lineTo(15, -42); c.lineTo(17, -58 - Math.abs(s) * 4); });
}
function robot(o) {
  const c1 = o.choc > 0 ? '#fff' : o.t === 't' ? '#7a4bd1' : '#7c89bd', b = Math.sin(J.t * 12 + o.x) * 2;
  if (o.t === 'd') {
    const h = Math.cos(J.t * 50) * 20; forme('#cfd8ff', c => c.ellipse(0, -36, Math.abs(h) + 5, 3, 0, 0, 7), 3);
    forme(c1, boite(-19, -31, 38, 25, 11), 5); forme('#e3202f', rond(-6, -18, 7), 4); forme('#fff', rond(-8, -20, 2), 0); tube('#59618a', 3, c => { c.moveTo(-9, -5); c.lineTo(-13, 1); c.moveTo(9, -5); c.lineTo(13, 1); }); return;
  }
  const h = o.t === 't' ? 12 : 0;
  tube('#59618a', 5, c => { c.moveTo(-8, -10); c.lineTo(-9 + b, -2); c.moveTo(8, -10); c.lineTo(9 - b, -2); });
  forme(c1, boite(-18, -44 - h, 36, 36 + h, 7), 5);
  forme(ENCRE, boite(-14, -39 - h, 26, 12, 4), 0); forme('#ff4d4d', c => { c.arc(-8, -33 - h, 3.400, 0, 7); c.arc(3, -33 - h, 3.400, 0, 7); }, 0);
  if (h) { forme('#59618a', boite(-32, -35, 18, 13, 4), 4); forme('#b06bff', rond(-30, -28.5, 4), 0); }
  else { ctx.lineWidth = 3; ctx.strokeStyle = ENCRE; ctx.beginPath(); ctx.moveTo(-10, -17); ctx.lineTo(8, -17); for (let i = 0; i < 4; i++) { ctx.moveTo(-8 + i * 5, -20); ctx.lineTo(-8 + i * 5, -14); } ctx.stroke(); }
  tube('#59618a', 2, c => { c.moveTo(0, -46 - h); c.lineTo(3, -54 - h); }); forme('#ff4d4d', rond(3, -56 - h, 3.5), 3);
}
function dessinBoss(B) {
  const colere = B.phase, heureux = J.fini, c1 = B.touche > .2 ? '#fff' : heureux ? '#5a6cc0' : ['', '#2b2350', '#4a1f58', '#741c3c'][colere];
  ctx.save(); if (heureux) ctx.rotate(Math.sin(B.mort * 14) * .08);
  const f = Math.sin(B.t * 3) * 8;
  [-1, 1].forEach(s => forme(c1, boite(s * 66 - 15, 6 + f * s, 30, 30, 9), 5));
  forme(c1, boite(-52, -58, 104, 112, 18), 7);
  forme('#e3202f', poly(-52, -50, -66, -84, -30, -60), 5); forme('#e3202f', poly(52, -50, 66, -84, 30, -60), 5);
  // haut-parleur et bouche à fermeture éclair
  if (heureux) { forme('#ffd21f', c => { c.arc(-20, -22, 11, 3.300, 6.100); }, 6); forme('#ffd21f', c => { c.arc(20, -22, 11, 3.300, 6.100); }, 6); forme('#2a0a1a', c => { c.moveTo(-32, 8); c.quadraticCurveTo(0, 58, 32, 8); c.closePath(); }, 5); }
  else {
    forme('#ffd21f', poly(-38, -36, -8, -22, -12, -8, -34, -10), 5); forme('#ffd21f', poly(38, -36, 8, -22, 12, -8, 34, -10), 5);
    forme('#e3202f', c => { c.arc(-21, -17, 5, 0, 7); c.arc(19, -17, 5, 0, 7); }, 0);
    const g = B.gueule > 0 ? 13 : 3; forme('#120818', boite(-36, 20 - g / 2, 72, 9 + g, 5), 5);
    ctx.strokeStyle = '#cfd8ff'; ctx.lineWidth = 3; ctx.beginPath(); for (let i = 0; i < 9; i++) { const x = -31 + i * 7.6, u = i % 2 ? 1 : -1; ctx.moveTo(x, 24 - g / 2 + (u > 0 ? g + 3 : 0)); ctx.lineTo(x, 24 + (u > 0 ? g / 2 - 3 : 0)); } ctx.stroke();
    forme('#cfd8ff', boite(36, 17, 9, 15, 3), 3);
  }
  ctx.restore();
}

// fond fixe peint une fois : ciel, soleil ou lune, trame de points
function peindreFond() {
  const D = DECORS[J.n]; fond = document.createElement('canvas'); fond.width = toile.width; fond.height = toile.height;
  const c = fond.getContext('2d'), k = toile.width / L; c.scale(k, k); const g = c.createLinearGradient(0, 0, 0, SOL() + 40);
  D.ciel.forEach((x, i) => g.addColorStop(i / 3, x)); c.fillStyle = g; c.fillRect(0, 0, L, H);
  const sx = L * .62, sy = SOL() - 30;
  if (D.rayons) { c.save(); c.translate(sx, sy); for (let i = 0; i < 18; i++) { c.rotate(Math.PI / 9); c.fillStyle = 'rgba(255,240,170,.13)'; c.beginPath(); c.moveTo(0, 0); c.lineTo(H, -42); c.lineTo(H, 42); c.fill(); } c.restore(); }
  c.fillStyle = 'rgba(10,15,42,.13)'; for (let y = 0; y < H * .5; y += 9) for (let x = (y / 9 % 2) * 4.5; x < L; x += 9) { c.beginPath(); c.arc(x, y, 2.6 * (1 - y / (H * .5)), 0, 7); c.fill(); }
  if (J.n === 1 || J.n === 2) { forme('#fff6cf', rond(L * .76, H * .2, 34), 0, ENCRE, c); c.fillStyle = 'rgba(220,200,140,.5)'; [[.73, .19, 7], [.79, .215, 5], [.765, .175, 4]].forEach(([x, y, r]) => { c.beginPath(); c.arc(L * x, H * y, r, 0, 7); c.fill(); }); }
  if (D.stade) [.1, .5].forEach(x => { c.fillStyle = 'rgba(255,255,230,.1)'; c.beginPath(); c.moveTo(L * x, H * .33); c.lineTo(L * x - 110, 0); c.lineTo(L * x + 130, 0); c.fill(); c.fillStyle = ENCRE; c.fillRect(L * x - 3, H * .33, 6, H * .4); c.fillRect(L * x - 28, H * .3, 56, 30); c.fillStyle = '#fffde0'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(L * x - 20 + i % 4 * 13.4, H * .3 + 8 + (i >> 2) * 14, 5, 0, 7); c.fill(); } });
}
const hasard = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const FLOCONS = Array.from({ length: 34 }, (_, i) => [hasard(i), hasard(i + 50), 1.4 + hasard(i + 99) * 2.4]);

function dessiner() {
  const D = DECORS[J.n], sol = SOL(), p = J.p, cam = J.cam, bat = 1 - (J.t / (musique.T * 4)) % 1;
  ctx.drawImage(fond, 0, 0, L, H); ctx.save();
  if (J.secousse) ctx.translate((Math.random() - .5) * 11, (Math.random() - .5) * 11);
  // immeubles au loin
  for (const [v, pas, bas, c, g] of [[.18, 62, 120, D.loin, 0], [.42, 88, 62, D.pres, 9]]) {
    const i0 = Math.floor(cam * v / pas) - 1;
    for (let i = i0; i < i0 + L / pas + 3; i++) {
      const h = bas + hasard(i + g) * 120 + (D.neon ? bat * 10 * hasard(i + 3) : 0), x = i * pas - cam * v; ctx.fillStyle = c; ctx.fillRect(x, sol - h + 60, pas - 4, H);
      if (hasard(i + 7) > .55) ctx.fillRect(x + 14, sol - h + 42, 12, 20);
      if (g) { ctx.fillStyle = D.fen; ctx.globalAlpha = .5; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (hasard(i * 9 + a * 3 + b) > .5) ctx.fillRect(x + 12 + a * 24, sol - h + 80 + b * 30, 10, 14); ctx.globalAlpha = 1; }
    }
  }
  ctx.translate(-cam, sol);
  // toits
  for (const r of J.toits) {
    if (r.x - cam > L + 20 || r.x + r.w < cam - 20) continue;
    const a = Math.max(r.x, cam - 30), z = Math.min(r.x + r.w, cam + L + 30);
    forme(D.mur, c => c.rect(r.x + 8, r.y + 10, r.w - 16, H), 5);
    ctx.fillStyle = D.mur2; for (let x = r.x + 34; x < r.x + r.w - 50; x += 72) if (x > cam - 50 && x < cam + L) for (let y = 0; y < 3; y++) { ctx.fillStyle = hasard(x + y * 5) > .45 ? D.fen : D.mur2; ctx.fillRect(x, r.y + 50 + y * 74, 26, 38); ctx.strokeStyle = ENCRE; ctx.lineWidth = 4; ctx.strokeRect(x, r.y + 50 + y * 74, 26, 38); }
    forme(D.neon ? '#2a1258' : '#4a4358', c => c.rect(r.x - 4, r.y + 3, r.w + 8, 20), 5);
    if (D.neon) { ctx.fillStyle = r.mobile ? '#ffd21f' : '#2ff0e0'; ctx.fillRect(r.x, r.y + 15, r.w, 4); }
    forme('#fff', c => { c.moveTo(r.x - 7, r.y + 9); c.lineTo(r.x - 5, r.y + 1); c.lineTo(r.x + r.w + 5, r.y + 1); c.lineTo(r.x + r.w + 7, r.y + 9); for (let x = Math.min(r.x + r.w, Math.floor(z / 30) * 30 + 30); x > Math.max(r.x, a - 30); x -= 30) c.quadraticCurveTo(x - 7, r.y + 9 + hasard(Math.floor(x / 30)) * 9, x - 15, r.y + 8); c.closePath(); }, 4);
  }
  // objets
  for (const o of J.objets) {
    if (o.mort && o.t !== 'C' || o.x < cam - 90 || o.x > cam + L + 90) continue;
    ctx.save(); ctx.translate(o.x, o.r.y - (o.h && !'bB'.includes(o.t) ? o.h : 0));
    if (o.t === 'n') { ctx.translate(0, Math.sin(J.t * 5 + o.x / 40) * 3); forme('#ffd21f', c => { c.ellipse(-4, 7, 7, 5.500, -.4, 0, 7); c.roundRect(.5, -13, 4, 20, 1); c.moveTo(4, -13); c.quadraticCurveTo(14, -9, 11, 0); c.quadraticCurveTo(10, -5, 3, -6); }, 5); }
    if (o.t === 'b') { forme('#b5743a', boite(-19, -36, 38, 36, 3), 5); forme('#e3202f', c => { c.rect(-4, -36, 8, 36); c.rect(-19, -22, 38, 7); }, 0); forme('#e3202f', c => { c.ellipse(-7, -40, 8, 5, .5, 0, 7); c.ellipse(7, -40, 8, 5, -.5, 0, 7); }, 4); }
    if (o.t === 'B') { forme('#a34232', boite(-15, -62, 30, 62), 5); forme('#6d2a26', boite(-19, -70, 38, 12, 2), 5); ctx.fillStyle = '#6d2a26'; [[-9, -48], [3, -36], [-10, -22], [2, -12]].forEach(([x, y]) => ctx.fillRect(x, y, 10, 5)); for (let i = 0; i < 3; i++) { const q = (J.t * .7 + i / 3) % 1; ctx.fillStyle = `rgba(255,255,255,${.55 * (1 - q)})`; ctx.beginPath(); ctx.arc(q * 16, -76 - q * 48, 6 + q * 11, 0, 7); ctx.fill(); } }
    if (o.t === 'F') { tube('#fff', 4, c => { c.moveTo(0, 0); c.lineTo(0, -66); }); forme(o.vu ? '#38c65b' : '#8a93b8', c => { c.moveTo(3, -66); c.lineTo(42 + Math.sin(J.t * 6) * 3, -54); c.lineTo(3, -40); c.closePath(); }, 5); }
    if ('rtd'.includes(o.t)) robot(o);
    if (o.t === 'C') {
      const h = M.niveaux[J.n].heros, T = { chef: { veste: '#8c2430', cape: '#ff8a1f', masque: '#8c2430', pantalon: '#e8dcc0' }, coq: { veste: '#16307e', cape: '#e3202f', masque: '#e3202f', cheveux: '#17120f' }, dj: { veste: '#17171f', cape: '#8a1f94', masque: '#19c3e6', cheveux: '#24130f' } }[h];
      ctx.save(); const e = h === 'coq' ? 1.5 : h === 'chef' ? 1.3 : 1.35; if (J.fini) ctx.translate(0, -Math.abs(Math.sin(J.fini * 8)) * 24); ctx.scale(-e, e); personnage({ ...T, role: h, t: J.t, allure: J.fini ? J.t * 12 : Math.sin(J.t * 3) * .3 }); ctx.restore();
      if (!o.mort) { ctx.translate(o.choc > 0 ? 4 : 0, 0); for (let i = -2; i <= 2; i++) tube('#aeb8e0', 4, c => { c.moveTo(i * 20, -124); c.lineTo(i * 20, 0); }); forme('#59618a', boite(-52, -136, 104, 14, 4), 5); forme('#59618a', boite(-52, -8, 104, 10, 3), 5); forme('#ffd21f', boite(-68, -62, 30, 26, 5), 5); tube('#cfd8ff', 4, c => c.arc(-53, -63, 9, 3.14, 6.28)); forme(ENCRE, rond(-53, -49, 4), 0); }
    }
    ctx.restore();
  }
  const B = J.boss; if (B) { ctx.save(); ctx.translate(B.x, J.toit.y - B.h); dessinBoss(B); ctx.restore(); }
  for (const b of J.balles) { if (b.dure) forme('#ff3b4e', c => { for (let i = 0; i < 16; i++) { const a = i * .3927 + J.t * 6, q = i % 2 ? 12 : 19; c.lineTo(b.x + Math.cos(a) * q, b.y + Math.sin(a) * q); } c.closePath(); }, 5); else forme('#2b1250', rond(b.x, b.y, 13), 6, '#b06bff'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(b.x - 5, b.y - 5); ctx.lineTo(b.x + 5, b.y + 5); ctx.moveTo(b.x + 5, b.y - 5); ctx.lineTo(b.x - 5, b.y + 5); ctx.stroke(); }
  for (const w of J.ondes) { ctx.globalAlpha = 1 - w.age / .85; for (let i = 0; i < 3; i++) for (const [c, l] of [[ENCRE, 9], [['#ffd21f', '#fff', '#ff8a1f'][i], 5]]) { ctx.strokeStyle = c; ctx.lineWidth = l; ctx.beginPath(); ctx.arc(w.x - 24 - i * 11, w.y, 20 + w.age * 26 - i * 4, -.8, .8); ctx.stroke(); } ctx.globalAlpha = 1; }
  // le héros
  if (!(p.inv > 0 && Math.floor(p.inv * 12) % 2)) { ctx.save(); ctx.translate(p.x, p.y); if (!p.sol && p.sauts === 0 && p.vy < 200) ctx.rotate(Math.max(-.3, p.vy / 2400)); ctx.scale(1.12, 1.12); const cg = J.objets.find(o => o.t === 'C'); personnage({ allure: J.gele || cg && !cg.mort && p.x > cg.x - 150 ? .5 : p.course * 15, sol: p.sol, t: J.t, joue: p.joue > 0 || J.fini > 0 }); ctx.restore(); }
  for (const b of J.bouts) { ctx.globalAlpha = Math.min(1, b.t * 2.5); forme(b.c, rond(b.x, b.y, b.r), 2.5); } ctx.globalAlpha = 1;
  ctx.restore();
  // neige
  ctx.fillStyle = 'rgba(255,255,255,.85)'; for (const [a, b, r] of FLOCONS) { const x = (((a * L - cam * .5 * r / 3 + Math.sin(J.t + a * 9) * 12) % L) + L) % L, y = (b * H + J.t * 26 * r) % H; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
  // cœurs, notes, vie du boss
  for (let i = 0; i < Math.max(J.max, J.coeurs); i++) forme(i < J.coeurs ? '#ff3b4e' : 'rgba(10,15,42,.5)', c => { const x = 28 + i * 31, y = 30; c.moveTo(x, y + 11); c.bezierCurveTo(x - 21, y - 4, x - 9, y - 18, x, y - 6); c.bezierCurveTo(x + 9, y - 18, x + 21, y - 4, x, y + 11); }, 5);
  ctx.font = '25px Bangers, Impact, sans-serif'; ctx.textAlign = 'right'; ctx.lineWidth = 6; ctx.strokeStyle = ENCRE; ctx.fillStyle = '#ffd21f'; ctx.strokeText('♪ ' + J.notes, L - 66, 40); ctx.fillText('♪ ' + J.notes, L - 66, 40);
  if (B && B.arme) { forme(ENCRE, boite(20, 62, L - 40, 20, 10), 4, '#fff'); if (B.vie > 0) forme('#e3202f', boite(23, 65, (L - 46) * B.vie / B.max, 14, 7), 0); }
  else if (!B) { const f = J.objets.find(o => o.t === 'C').x; forme(ENCRE, boite(20, 62, L - 40, 9, 5), 0); forme('#ffd21f', boite(20, 62, Math.max(9, (L - 40) * Math.min(1, p.x / (f - 150))), 9, 5), 0); }
}

// ---------- Épreuve finale : remettre le message dans l'ordre ----------
$('ftitre').textContent = M.finale.titre; $('fregle').textContent = M.finale.regle;
let place = 0, tFinale = 0;
function finale() {
  clearTimeout(tFinale); place = 0;
  $('cases').innerHTML = M.ordre.map(() => '<div class="case"></div>').join('');
  $('pieces').innerHTML = IDS.map(h => `<button class="piece" data-h="${h}"><i class="ico"></i><b></b></button>`).join('');
  document.querySelectorAll('.piece').forEach(p => { p.lastChild.textContent = MOTS[p.dataset.h]; });
  montrer('finale'); bien();
}
$('pieces').addEventListener('click', e => {
  const p = e.target.closest('.piece'); if (!p || p.disabled || place >= M.ordre.length) return;
  if (p.dataset.h !== M.ordre[place]) {
    rate(); vibrer(120); p.classList.remove('non'); void p.offsetWidth; p.classList.add('non'); return;
  }
  const c = $('cases').children[place]; c.textContent = MOTS[p.dataset.h]; c.classList.add('ok');
  p.disabled = true; note(440 + place * 130, .18, { type: 'triangle', vol: .3 }); vibrer(30);
  if (++place === M.ordre.length) tFinale = setTimeout(decode, 900);
});

// ---------- Message décodé ----------
$('fintitre').textContent = M.fin.titre; $('aide').textContent = M.fin.aide;
function decode() {
  $('phrase').innerHTML = '';
  M.ordre.forEach((h, i) => { const b = document.createElement('b'); b.textContent = MOTS[h]; b.style.animationDelay = .3 + i * .5 + 's'; $('phrase').append(b); note(120, .22, { type: 'triangle', vers: 45, vol: .6, dans: .3 + i * .5 }); });
  setTimeout(fanfare, 2400); vibrer([80, 420, 80, 420, 80, 420, 200]);
  $('aide').hidden = true; $('indice').hidden = false; $('fin').classList.remove('aidee');
  montrer('fin');
}
$('indice').addEventListener('click', () => { $('aide').hidden = false; $('indice').hidden = true; $('fin').classList.add('aidee'); });
$('rejouer').addEventListener('click', () => { etape = 0; garder(); accueil(); });

accueil();
