'use strict';
// Tests de la couche de données des Donjons (D1) : donjons/data.js (logique pure) + donjons/cloud.js (avec un faux Firebase en mémoire).
// Usage : node scripts/tests/test-donjons-data.js   — code de sortie 1 au moindre écart.
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const DJ = require(path.join(ROOT, 'donjons/data.js'));
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('✗ ' + m); } };
const T0 = Date.UTC(2026, 11, 7, 12);   // lundi 7 décembre 2026, midi

// --- normalisation : jamais d'exception, jamais de valeur négative
ok(DJ.norm(null).fr.earned === 0 && DJ.norm({ po: -5, fr: 'x', best: 3 }).po === 0, 'norm : état abîmé remis d’aplomb');
ok(DJ.lire({ json: '{pas du json' }) === null && DJ.lire(null) === null, 'lire : JSON abîmé → null');
const r0 = DJ.lire(DJ.corps(Object.assign(DJ.vide(T0), { po: 7 }), T0)); ok(r0.po === 7 && r0.rev === 1, 'corps → lire : aller-retour');

// --- fusion sans base : gains au max, bourse = plus récent
let A = DJ.vide(T0), C = DJ.vide(T0);
A.fr.earned = 5; A.po = 10; A.ts = T0 + 1; C.fr.earned = 8; C.po = 3; C.ts = T0;
let M = DJ.fusion(A, C); ok(M.fr.earned === 8 && M.po === 10, 'sans base : fragments max, bourse du plus récent');

// --- fusion à 3 voies : gains ET dépenses des deux appareils s'additionnent
const Bz = DJ.vide(T0); Bz.po = 100; Bz.fr.earned = 4; Bz.best.crabe = { r: 2, v: 1, a: 0 };
A = JSON.parse(JSON.stringify(Bz)); C = JSON.parse(JSON.stringify(Bz));
A.po += 30; A.fr.earned += 4; A.best.crabe.v += 2; A.ts = T0 + 5;       // appareil A : +30 PO, +4 fragments, 2 victoires
C.po -= 50; C.fr.earned += 1; C.best.crabe.r += 1; C.best.crabe.a = 1; C.ts = T0 + 9;   // appareil B (déjà au cloud) : −50 PO (achat), +1 fragment, 1 rencontre albinos
M = DJ.fusion(A, C, Bz);
ok(M.po === 80, '3 voies : bourse 100 + 30 − 50 = 80 (' + M.po + ')');
ok(M.fr.earned === 9, '3 voies : fragments 4 + 4 + 1 = 9 (' + M.fr.earned + ')');
ok(M.best.crabe.v === 3 && M.best.crabe.r === 3 && M.best.crabe.a === 1, '3 voies : Bestiaire additionné, albinos gardé');

// --- recharges : la plus tardive gagne ; journée ; calendrier
A = DJ.vide(T0); C = DJ.vide(T0); A.cd['obj-0001'] = T0 + 5e3; C.cd['obj-0001'] = T0 + 9e3; C.cd['obj-0002'] = T0 + 1;
M = DJ.fusion(A, C); ok(M.cd['obj-0001'][0] === T0 + 9e3 && M.cd['obj-0002'][0] === T0 + 1, 'recharges : fin la plus tardive, union (ancien format nombre accepté)');
// exemplaires : 2 copies du même objet
{ const X = DJ.vide(T0); DJ.mettreEnRecharge(X, ['r', 'r'], T0); ok(DJ.enRecharge(X, 'r', T0) === 2, '2 exemplaires épuisés');
  const Y = DJ.vide(T0); DJ.mettreEnRecharge(Y, ['r'], T0 + 3600e3);
  const Z = DJ.fusion(X, Y); ok(Z.cd.r.length === 2 && Z.cd.r[0] === T0 + 3600e3 + DJ.RECHARGE_MS, 'fusion copie par copie');
  X.po = 100; const a = DJ.accelerer(X, [{ id: 'r', rarete: 'R' }], 2, T0); ok(a.ok && a.cout === 20 && DJ.resteMs(X, 'r', T0) === 12 * 3600e3, 'accélérer : prix par exemplaire, les 2 copies ÷2');
  ok(DJ.enRecharge(X, 'r', T0 + 13 * 3600e3) === 0 && DJ.prochaineMs(X, 'r', T0) === 12 * 3600e3, 'copies revenues après la recharge'); }
A.jour = { d: '2026-12-07', essais: 2, quotidien: false }; C.jour = { d: '2026-12-07', essais: 1, quotidien: true };
M = DJ.fusion(A, C); ok(M.jour.essais === 2 && M.jour.quotidien, 'même jour : essais max, quotidien OU');
C.jour = { d: '2026-12-08', essais: 0, quotidien: false }; M = DJ.fusion(A, C); ok(M.jour.d === '2026-12-08' && M.jour.essais === 0, 'jour plus récent : remplace');
const J = DJ.vide(T0); J.jour = { d: '2026-12-06', essais: 3, quotidien: true }; DJ.journee(J, T0); ok(J.jour.essais === 0 && !J.jour.quotidien, 'nouvelle journée : compteurs remis à zéro');
ok(DJ.calendrier(T0).avant, 'calendrier : saison pas encore datée → chapitre 1 jour 1');
DJ.SAISON.debut = '2026-12-07';
ok(DJ.calendrier(T0).chapitre === 1 && DJ.calendrier(T0).jour === 1, 'calendrier : jour de lancement');
ok(DJ.calendrier(T0 + 9 * 864e5).chapitre === 2 && DJ.calendrier(T0 + 9 * 864e5).jour === 3, 'calendrier : J+9 → chapitre 2 jour 3');
ok(DJ.calendrier(T0 + 40 * 864e5).fini, 'calendrier : après 4 chapitres → saison finie');
DJ.SAISON.debut = null;

// --- accélération : une fois par objet, le reste garde son décompte
const R = DJ.vide(T0); R.po = 1000; const o1 = { id: 'a', rarete: 'R' }, o2 = { id: 'b', rarete: 'C' };
DJ.mettreEnRecharge(R, ['a', 'b'], T0);
let x = DJ.accelerer(R, [o1], 3, T0); ok(x.ok && R.cdRed.a === 3 && DJ.resteMs(R, 'a', T0) === 8 * 3600e3, 'objet seul ÷3 : 8 h');
x = DJ.accelerer(R, [o1, o2], 2, T0); ok(x.ok && x.n === 1 && DJ.resteMs(R, 'a', T0) === 8 * 3600e3 && DJ.resteMs(R, 'b', T0) === 12 * 3600e3, 'tout ÷2 : seul l’objet non accéléré change');
ok(!DJ.accelerer(R, [o1, o2], 2, T0).ok, 'plus rien à accélérer');
DJ.mettreEnRecharge(R, ['a'], T0); ok(!R.cdRed.a, 'nouvelle recharge : l’accélération redevient possible');

// --- 3 et 4 exemplaires utilisés sur l'Île Maudite (1 copie épuisée par sortie, 24 h chacune) ; règle de la page : utilisable si ≥ 1 copie chargée
for (const N of [3, 4]) {
  const X = DJ.vide(T0), H = 3600e3, libres = t => N - DJ.enRecharge(X, 'm', t);
  for (let i = 0; i < N; i++) { const t = T0 + i * H; ok(libres(t) >= 1, N + ' exemplaires : sortie ' + (i + 1) + ' possible'); DJ.mettreEnRecharge(X, ['m'], t); }
  const tFin = T0 + (N - 1) * H;
  ok(libres(tFin) === 0, N + ' exemplaires : tout épuisé après ' + N + ' sorties');
  ok(DJ.prochaineMs(X, 'm', tFin) === DJ.RECHARGE_MS - (N - 1) * H, N + ' exemplaires : la 1re copie revient 24 h après la 1re sortie');
  ok(libres(T0 + DJ.RECHARGE_MS) === 1 && libres(T0 + DJ.RECHARGE_MS + (N - 1) * H) === N, N + ' exemplaires : les copies reviennent une à une');
  // l'enregistrement garde chaque fin (relu tel quel depuis le cloud)
  const relu = DJ.lire(DJ.corps(JSON.parse(JSON.stringify(X)), tFin)); ok(relu.cd.m.length === N && relu.cd.m.every((t, i) => t === X.cd.m[i]), N + ' exemplaires : fins relues à l’identique');
}
// --- recyclage entre deux visites : l'inventaire fait foi, on garde les recharges les plus TARDIVES
{ const X = DJ.vide(T0); ['m', 'm', 'm'].forEach((id, i) => DJ.mettreEnRecharge(X, [id], T0 + i * 3600e3)); const n = 2; X.cd.m = X.cd.m.slice(0, n);
  ok(X.cd.m.length === 2 && X.cd.m[0] === T0 + 2 * 3600e3 + DJ.RECHARGE_MS, 'recyclage : 2 copies gardées, les fins les plus tardives'); }
// --- COMMANDES DE L'ACADÉMIE
{ const ctx = { uid: 'u1', ecole: 'div', cast: 40, familles: ['bête', 'esprit'] };
  const X = DJ.vide(T0), Y = DJ.vide(T0); DJ.commandes(X, T0, ctx); DJ.commandes(Y, T0, ctx);
  ok(X.cmd.liste.length === 3 && JSON.stringify(X.cmd.liste) === JSON.stringify(Y.cmd.liste), 'commandes : 3 par jour, même liste sur deux appareils');
  ok(X.cmd.liste.filter(c => c.type === 'sorts').length <= 1 && X.cmd.hebdo && X.cmd.hebdo.fr === 3, 'au plus 1 commande Grimoire ; commande de la semaine en fragments');
  let diff = 0; for (let d = 0; d < 30; d++) { const Z = DJ.vide(T0); DJ.commandes(Z, T0 + d * 864e5, ctx); if (Z.cmd.liste.map(c => c.type).join() !== X.cmd.liste.map(c => c.type).join()) diff++; } ok(diff > 15, 'commandes : renouvelées d’un jour à l’autre (' + diff + '/30)');
  const sans = DJ.vide(T0); DJ.commandes(sans, T0, { uid: 'u2', ecole: null, cast: null, familles: [] }); ok(!sans.cmd.liste.some(c => ['ecole', 'sorts', 'famille'].includes(c.type)), 'sans école ni Grimoire : aucune commande impossible');
  // avancement, réclamation unique, relance unique
  const Q = DJ.vide(T0); Q.cmd = { j: DJ.jourCle(T0), relance: 0, s: DJ.semaineCle(T0), liste: [{ id: 'a', type: 'vaincre', n: 3, po: 50, prog: 0, rendu: false }, { id: 'b', type: 'famille', x: 'bête', n: 2, po: 60, prog: 0, rendu: false }, { id: 'c', type: 'sorts', n: 5, po: 40, base: 40, prog: 0, rendu: false }], hebdo: { id: 'S', type: 'etage', n: 3, fr: 3, prog: 0, rendu: false } };
  DJ.cmdEvent(Q, 'vaincre', 1); DJ.cmdEvent(Q, 'famille', 1, { famille: 'esprit' }); DJ.cmdEvent(Q, 'famille', 1, { famille: 'bête' });
  ok(Q.cmd.liste[0].prog === 1 && Q.cmd.liste[1].prog === 1, 'avancement : la famille doit correspondre');
  ok(!DJ.cmdRendre(Q, 0), 'pas de récompense avant la fin');
  DJ.cmdEvent(Q, 'vaincre', 5); ok(Q.cmd.liste[0].prog === 3, 'avancement plafonné');
  const po0 = Q.po; ok(DJ.cmdRendre(Q, 0) && Q.po === po0 + 50 && !DJ.cmdRendre(Q, 0), 'récompense rendue une seule fois');
  DJ.commandes(Q, T0, { uid: 'u1', cast: 43 }); ok(Q.cmd.liste[2].prog === 3, 'sorts du Grimoire : avancement = sorts lancés depuis la commande');
  DJ.cmdEvent(Q, 'etage', 2); DJ.cmdEvent(Q, 'etage', 1); ok(Q.cmd.hebdo.prog === 2, 'semaine « étages en une sortie » : meilleure valeur, pas de cumul');
  DJ.cmdEvent(Q, 'etage', 3); const fr0 = Q.fr.earned; ok(DJ.cmdRendre(Q, 'hebdo') && Q.fr.earned === fr0 + 3, 'commande de la semaine : 3 fragments');
  ok(DJ.cmdRelancer(Q, 1, ctx, T0) && Q.cmd.relance === 1 && !DJ.cmdRelancer(Q, 2, ctx, T0), 'une seule relance gratuite par jour');
  ok(!DJ.cmdRelancer(Object.assign(DJ.vide(T0), { cmd: Q.cmd }), 0, ctx, T0), 'pas de relance d’une commande rendue');
  // fusion : deux appareils le même jour
  const A2 = JSON.parse(JSON.stringify(Q)), B2 = JSON.parse(JSON.stringify(Q)); A2.cmd.liste[2].prog = 4; B2.cmd.liste[2].prog = 2; B2.cmd.liste[0].rendu = true;
  const F = DJ.fusionCmd(A2.cmd, B2.cmd); ok(F.liste[2].prog === 4 && F.liste[0].rendu && F.relance === 1, 'fusion des commandes : avancement max, récompense rendue gardée');
  const N = DJ.vide(T0); DJ.commandes(N, T0 + 864e5, ctx); ok(DJ.fusionCmd(Q.cmd, N.cmd).j === N.cmd.j, 'fusion : le jour le plus récent l’emporte'); }
// --- achats et gains
const P = DJ.vide(T0); DJ.gagnerPO(P, 160); ok(DJ.acheter(P, 'fragment') && P.fr.earned === 1 && P.po === 10 && !DJ.acheter(P, 'tp'), 'comptoir : fragment acheté, pas assez pour un TP');

// --- cloud.js avec un faux Firebase : deux appareils, transaction rejouée, aucun double gain
const store = {};   // document players/{uid}
function appareil(nom) {
  const ls = {}, win = { CHANNEL: { lsk: k => 'ptu-' + k, col: c => 'ptu_' + c, ptu: true }, DjData: DJ, db: {}, auth: { currentUser: { uid: 'u1' } },
    localStorage: { getItem: k => ls[k] == null ? null : ls[k], setItem: (k, v) => { ls[k] = v; } } };
  let rejouer = 0;
  win.doc = (db, col, id) => ({ col, id });
  win.getDoc = async r => ({ exists: () => !!store.u1, data: () => JSON.parse(JSON.stringify(store.u1 || {})) });
  win.runTransaction = async (db, fn) => {
    const tx = { get: async () => ({ exists: () => !!store.u1, data: () => JSON.parse(JSON.stringify(store.u1 || {})) }), set: (r, v) => { tx._v = v; } };
    if (rejouer > 0) { rejouer--; await fn(tx); }       // 1er essai « perdu » (Firebase rejoue la transaction)
    tx._v = null; await fn(tx); store.u1 = Object.assign({}, store.u1, tx._v);
  };
  const ctx = vm.createContext(Object.assign({ console, setTimeout: () => 0, clearTimeout() {}, JSON, Math, Date }, { globalThis: null }));
  ctx.globalThis = ctx; Object.assign(ctx, win, { window: undefined, document: undefined });
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'donjons/cloud.js'), 'utf8').replace("typeof window !== 'undefined' ? window : globalThis", 'globalThis'), ctx);
  return { api: ctx.DjCloud, rejoue: n => { rejouer = n; }, nom };
}
(async () => {
  store.u1 = { state: { fragments: 0 } };   // compte PTU existant (créé par le Coffre)
  const a = appareil('A'), b = appareil('B');
  a.api.demarrer(); let ra = await a.api.charger({ uid: 'u1' }); ok(ra.ok, 'A : chargement');
  b.api.demarrer(); let rb = await b.api.charger({ uid: 'u1' }); ok(rb.ok, 'B : chargement');
  DJ.gagnerFragments(a.api.etat(), 4); DJ.gagnerPO(a.api.etat(), 40); a.api.modifie();
  DJ.gagnerFragments(b.api.etat(), 1); DJ.gagnerPO(b.api.etat(), 7); b.api.modifie();
  a.rejoue(1); await a.api.enregistrer(true);          // A écrit (transaction rejouée une fois)
  b.rejoue(2); await b.api.enregistrer(true);          // B écrit après A : doit fusionner, pas écraser (rejouée deux fois)
  const fin = DJ.lire(store.u1.donjons);
  ok(fin.fr.earned === 5 && store.u1.donjons.earned === 5, 'cloud : fragments A + B = 5, sans double comptage (' + fin.fr.earned + ')');
  ok(fin.po === 47, 'cloud : PO A + B = 47 (' + fin.po + ')');
  ok(store.u1.state && store.u1.state.fragments === 0, 'cloud : le champ « state » du Coffre n’est jamais touché');
  // compte PTU inexistant : rien n'est écrit
  const vide = {}; Object.keys(store).forEach(k => delete store[k]);
  const c = appareil('C'); c.api.demarrer(); const rc = await c.api.charger({ uid: 'u1' }); ok(!rc.ok && rc.raison === 'ptu' && !store.u1, 'PTU sans compte : aucune écriture');
  console.log(fails ? '\n✗ ' + fails + ' échec(s)' : '✅ Données Donjons : tous les tests passent'); process.exit(fails ? 1 : 0);
})();
