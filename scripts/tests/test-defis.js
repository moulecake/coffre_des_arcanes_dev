'use strict';
// Tests des Défis (L'Antre) : donjons/defis.js (logique pure) + intégration à donjons/data.js (fusion, corps).
// Usage : node scripts/tests/test-defis.js   — code de sortie 1 au moindre écart.
const path = require('path'), fs = require('fs'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const DF = require(path.join(ROOT, 'donjons/defis.js'));
global.DjDefis = DF;                                   // data.js le lit sur root (chargé avant, comme dans la page)
const DJ = require(path.join(ROOT, 'donjons/data.js'));
const ctxO = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data/objets.js'), 'utf8') + ';this.OBJETS=OBJETS', ctxO);
const OBJ = ctxO.OBJETS;
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('✗ ' + m); } };
const H = 3600e3, J = 24 * H, LUN = new Date(2026, 11, 7, 0, 0, 0).getTime();   // lundi 7 décembre 2026, 00:00 local
const S1 = { saison: 1, chapitre: 1 }, S3 = { saison: 1, chapitre: 3 };

// --- semaine
ok(DF.semaineCle(LUN + 3 * J + 5 * H) === '2026-12-07' && DF.jourDeSemaine(LUN + 6 * J + 23 * H) === 7 && DF.jourDeSemaine(LUN + 2 * H) === 1, 'semaine : clé du lundi, jours 1-7');

// --- courbe de destin (S01 sem. 1-2) : tombe le 6e jour quel que soit le volume, jamais avant, la barre ne recule jamais
[0, 500, 6000, 1e6].forEach(tot => {
  let prec = 0, monotone = true; for (let h = 0; h < 7 * 24; h++) { const e = DF.etat({ degats: tot }, 0, LUN + h * H, S1); if (e.pct + 1e-9 < prec) monotone = false; prec = e.pct; }
  const j5 = DF.etat({ degats: tot }, 0, LUN + 5 * J - 1, S1), j6 = DF.etat({ degats: tot }, 0, LUN + 5 * J + 14 * H, S1);
  ok(monotone && !j5.tombe && j5.pct <= 0.97 && j6.tombe && j6.destin, 'destin ' + tot + ' : monotone, pas avant le jour 6, tombé le jour 6');
});
{ const a = DF.etat({ degats: 0 }, 0, LUN + 3 * J, S1), b = DF.etat({ degats: 20000 }, 0, LUN + 3 * J, S1); ok(b.pct > a.pct && b.pct - a.pct < 0.25, 'destin : les vrais dégâts accélèrent un peu la barre'); }
ok(DF.etat({ degats: 0 }, 0, LUN + 5 * J + 8 * H - 1, S1).tombe === false && DF.etat({ degats: 1e9 }, 0, LUN + 5 * J + 8 * H + 60e3, S1).tombe, 'destin : chute entre 8 h et 14 h le 6e jour');
// --- semaine 3+ : PV = 0,8 × semaine précédente, seuil minimum, vacille
{ const e = DF.etat({ degats: 7999 }, 10000, LUN + 2 * J, S3); ok(!e.destin && !e.tombe && DF.etat({ degats: 8000 }, 10000, LUN + 2 * J, S3).tombe, 'sem. 3 : PV = 0,8 × précédente'); }
ok(!DF.etat({ degats: 2999 }, 0, LUN + 6 * J, S3).tombe && DF.etat({ degats: 3000 }, 0, LUN + 6 * J, S3).tombe, 'sem. 3 : seuil minimum (personne ne joue = pas de chute)');
ok(DF.etat({ degats: 1000 }, 10000, LUN + 5 * J + H, S3).vacille && !DF.etat({ degats: 1000 }, 10000, LUN + 4 * J, S3).vacille && DF.etat({ degats: 4000, vac: 4000 }, 10000, LUN + 5 * J + H, S3).tombe, 'sem. 3 : vacille dès le jour 6 (vac compte double)');
ok(DF.etat(null, 0, LUN, S1).fleau.nom === 'La Veuve des Amarres' && DF.etat(null, 0, LUN, { saison: 1, chapitre: 4 }).fleau.id === 'leviathan-ossements', 'un Fléau par chapitre');

// --- dégâts du joueur : plafond par jour, envoi par paquets, confirmé seulement après écriture
let X = DF.vide(); ok(DF.noterDegats(X, LUN + H, 700) === 700 && DF.noterDegats(X, LUN + 2 * H, 700) === 300 && DF.noterDegats(X, LUN + J + H, 280) === 280, 'plafond de 1000 par jour');
ok(DF.aEnvoyer(X, LUN + J + 2 * H) === 1200, 'envoi borné à 1200'); DF.confirmer(X, LUN + J + 2 * H, 1200);
ok(DF.aEnvoyer(X, LUN + J + 2 * H) === 80 && DF.sem(X, LUN).env === 1200, 'reste en attente après confirmation');

// --- conditions et récompenses
X = DF.vide(); for (let d = 0; d < 5; d++) { DF.noterJour(X, LUN + d * J + H, 'quotidien'); DF.noterDegats(X, LUN + d * J + H, 40); }
let c = DF.conditions(X, LUN + 5 * J + 15 * H, S1);
ok(c.exige === 5 && c.legendaire && c.cles === 2 && c.po === 50, 'S01 sem. 1 : 5/7 suffit (relique + 2 clés), PO au prorata');
ok(DF.conditions(X, LUN + 5 * J + 15 * H, S3).exige === 7 && !DF.conditions(X, LUN + 5 * J + 15 * H, S3).legendaire, 'sem. 3 : 7/7 exigé');
ok(DF.conditions(X, LUN, Object.assign({ fosseOuverte: true }, S1)).legendaire === false, 'relique : jours de Fosse quand elle est ouverte');
{ const Y = DF.vide(); DF.noterDegats(Y, LUN, 1); ok(DF.conditions(Y, LUN, S1).po === 10, 'PO minimum 10'); const Z = DF.vide(); for (let d = 0; d < 7; d++) DF.noterDegats(Z, LUN + d * J, 1000); ok(DF.conditions(Z, LUN + 6 * J, S1).po === 1000, 'PO maximum 1000'); }
const r = DF.reclamer(X, LUN + 5 * J + 15 * H, S1, OBJ, () => 0.5);
ok(r && r.cles === 2 && r.fr === 13 && r.po === 50 && r.objet && /^obj-\d{4}$/.test(r.objet.id) && X.butin.length === 1, 'réclamer : relique + 2 clés (10 fr) + 3 fr + PO');
ok(DF.reclamer(X, LUN + 6 * J, S1, OBJ) === null && X.butin.length === 1, 'réclamer : une seule fois par semaine');
ok(OBJ.find(o => o.id === r.objet.id).rarete === 'L', 'la relique est légendaire');
{ const Y = DF.vide(); DF.noterDegats(Y, LUN, 10); for (let d = 0; d < 5; d++) DF.noterJour(Y, LUN + d * J, 'quotidien'); ok(/c$/.test(DF.reclamer(Y, LUN + 6 * J, S1, OBJ, () => 0.01).objet.id), 'relique chromatique (3,5 %)'); }
// Légendaires : 4 différents par saison, 8 différents sur le cycle de 2 saisons, puis remis en jeu
{ const ids = [1, 2].flatMap(sa => [1, 2, 3, 4].map(ch => DF.legendaire(OBJ, sa, ch))); ok(new Set(ids).size === 8, 'cycle de 2 saisons : 8 reliques distinctes');
  ok(DF.legendaire(OBJ, 1, 1) === DF.legendaire(OBJ, 1, 1), 'tirage reproductible'); }

// --- illusionniste : pas pendant le destin, 300 puis 900 PO, 2 au plus
{ const Y = DF.vide(); DF.noterDegats(Y, LUN, 10); let po = 2000; const payer = p => { if (po < p) return false; po -= p; return true; };
  ok(DF.illusion(Y, LUN + J, S1, payer) === 0, 'illusion : jamais pendant la tolérance de lancement');
  ok(DF.illusion(Y, LUN + J, S3, payer) === 300 && DF.illusion(Y, LUN + J, S3, payer) === 900 && DF.illusion(Y, LUN + J, S3, payer) === 0 && po === 800 && DF.sem(Y, LUN).ill === 2, 'illusion : 300 puis 900, 2 jours max'); }

// --- fusion (deux appareils) + intégration DjData
{ const B = DF.vide(); DF.noterDegats(B, LUN, 100); DF.noterJour(B, LUN, 'quotidien');
  const L = JSON.parse(JSON.stringify(B)), C = JSON.parse(JSON.stringify(B));
  DF.noterDegats(L, LUN + 2 * H, 50); DF.noterJour(L, LUN + J, 'quotidien'); DF.noterDegats(C, LUN + 3 * H, 30); DF.noterJour(C, LUN + 2 * J, 'quotidien');
  C.butin.push({ k: 'antre-x', id: 'obj-0001' }); L.butin.push({ k: 'antre-x', id: 'obj-0001' });
  const M = DF.fusion(L, C, B), s = M.antre['2026-12-07'];
  ok(s.deg === 180 && s.q.length === 3 && M.butin.length === 1, 'fusion à 3 voies : dégâts additifs, jours unis, butin sans doublon'); }
{ const A = DJ.vide(LUN), C = DJ.vide(LUN); DF.noterDegats(A.defis, LUN, 70); A.ts = LUN + 5; C.defis.butin.push({ k: 'antre-y', id: 'obj-0002c' });
  const M = DJ.fusion(A, C, null); ok(M.defis.antre['2026-12-07'].deg === 70 && M.defis.butin.length === 1, 'DjData.fusion fusionne aussi les Défis');
  const corps = DJ.corps(M, LUN); ok(corps.butin.length === 1 && DJ.lire(corps).defis.butin[0].id === 'obj-0002c', 'corps : butin exposé au Coffre');
  ok(DJ.norm({}).defis && Array.isArray(DJ.norm({ defis: 5 }).defis.butin), 'norm : defis toujours présent'); }
{ const Y = DF.vide(); ['2026-11-16', '2026-11-23', '2026-11-30', '2026-12-07'].forEach(k => { Y.antre[k] = { deg: 1 }; }); ok(Object.keys(DF.norm(Y).antre).length === 3, 'norm : 3 semaines gardées'); }

// ================= LA FOSSE =================
global.window = global; ['moteur.js', 'bestiaire.js', 'contenu-s01.js', 'donjon.js', 'fosse.js'].forEach(f => require(path.join(ROOT, 'donjons', f)));
const FO = global.DjFosse, MO = global.QuetesMoteur;
{ const f = { atq: 8, def: 20, jds: 6, pvMax: 40, pv: 40, traits: new Set(['feu', 'lumiere']), de: '2d8' }, p = FO.puissance(f), g = FO.voile(f, 25);
  ok(p > 25 && FO.puissance(g) <= 26 && g.traits.has('feu') && FO.voile(f, 99) === f, 'Voile : ramené au plafond, traits gardés, rien sous le plafond'); }
{ const n = FO.pnj(1, 0); ok(FO.puissance(Object.assign({}, n.f)) < FO.NIVEAUX[1].plafond && n.trait, 'PNJ : sous le plafond, avec un trait'); }
{ const X = DF.vide(), j = '2026-12-08';
  ok(!FO.entree(X, j, 1, 99).ok && FO.entree(X, j, 1, 99).verrou, 'Adepte verrouillé tant que le Novice n’est pas vaincu');
  ok(FO.entree(X, j, 0, 1).ok && FO.entree(X, j, 0, 1).avert, 'Novice ouvert à tous, avertissement si la Puissance est trop basse');
  X.fosseMax = 3;
  let e = FO.entree(X, j, 1, 30); ok(e.ok && e.prix === 150 && e.rang === 0 && !e.entrainement, 'entrée : prix du niveau'); FO.entrer(X, j, 1);
  e = FO.entree(X, j, 3, 45); ok(e.ok && e.rang === 1, '2e entrée, autre niveau : compte dans les 3'); FO.entrer(X, j, 3); FO.entrer(X, j, 0);
  e = FO.entree(X, j, 2, 40); ok(e.ok && e.entrainement && e.prix === 0, 'après 3 entrées (tous niveaux) : entraînement gratuit'); FO.entrer(X, j, 2, true); ok(FO.journee(X, j).essais === 3, 'l’entraînement ne consomme rien');
  const g1 = FO.gainPO(2, 240, 0), g2 = FO.gainPO(2, 240, 1), g3 = FO.gainPO(2, 240, 2);
  ok(g1[0] > 640 && g2[1] < 640 && g3[1] < g2[1] && FO.gainFr(2, 0) === 3 && FO.gainFr(2, 1) === 1 && FO.gainFr(2, 2) === 0, 'gains dégressifs : avec des étudiants, seule la 1re entrée est rentable');
  const Y = DF.vide();
  ok(FO.entree(Y, '2026-12-09', 0, 30).ok, 'nouveau jour : nouvelle entrée'); }
{ const X = DF.vide(), r1 = FO.recompense(X, 'j', 3, 'gorge-brume', 'S1'), r2 = FO.recompense(X, 'j2', 3, 'gorge-brume', 'S1');
  ok(r1.trophee === true && X.trophees['gorge-brume'] === 3 && r2.trophee === false && r1.po >= 1300 && r1.po <= 1550 && r1.fr === 3, 'Archimage : trophée à la 1re victoire de la semaine, PO = entrée × 1,25 + aléa'); }
{ ok(FO.pool(1).length === 3 && FO.pool(4).length === 12 && FO.pool(1).every(id => FO.creature(id)), 'boss du jour : 3 au chapitre 1, 12 au chapitre 4');
  const a = FO.duJour('2026-12-08', 1), b = FO.duJour('2026-12-08', 1); ok(a.id === b.id && a.meca[1] !== a.meca[2], 'boss du jour reproductible, 2 mécaniques différentes'); }
{ let fins = 0, sain = true; for (let k = 0; k < 200; k++) { const boss = FO.bossDe('pecheur-sans-visage', k % 4, [null, 'brume', 'frenesie']), me = { atq: 5, def: 16, jds: 3, pv: 25, pvMax: 25, de: '1d10', traits: new Set(['lumiere']), soins: [] };
    const c = new FO.Combat(boss, [{ nom: 'Moi', f: me, joueur: true }, FO.pnj(k % 4, 0), FO.pnj(k % 4, 1)]); let ev = c.demarrer(), n = 0;
    while (!c.fin && n++ < 200) { if (!c.attente) { sain = false; break; } ev = c.jouer(c.auto()); if (!ev) { sain = false; break; } }
    if (c.fin) fins++; if (c.fin === 'victoire' && c.boss.pv !== 0) sain = false; if (c.eq.some(m => m.pv < 0 || m.pv > m.pvMax) || c.boss.pv < 0) sain = false; }
  ok(fins === 200 && sain, 'combats tour par tour : toujours terminés, PV cohérents, toujours la main au joueur entre deux tours'); }
{ const me = () => ({ atq: 3, def: 14, jds: 2, pv: 20, pvMax: 20, de: '1d8', traits: new Set(), soins: [] });
  const c = new FO.Combat(FO.bossDe('gorge-brume', 0), [{ nom: 'Moi', f: me(), joueur: true }, FO.pnj(0, 0), FO.pnj(0, 1)], () => 0.3); c.demarrer();
  ok(c.jouer({ type: 'proteger', cible: 0 }) === null && c.jouer({ type: 'soigner', cible: 0 }) === null, 'actions impossibles refusées (se protéger soi-même, soin sans objet)');
  ok(c.ordonner({ type: 'attaquer', qui: 'tous' }) && c.ordonner({ type: 'attaquer', qui: 'tous' }) === null, 'un seul ordre par tour');
  const ev = c.jouer({ type: 'special' }); ok(ev && ev.some(e => e.t === 'att' && e.src === 0 && e.special) && !c.eq[0].spe === !ev.some(e => e.t === 'd6' && e.src === 0 && e.ok), 'attaque spéciale : utilisée puis à recharger (6 au d6)');
  ok(ev.some(e => e.t === 'obeit' || e.t === 'refus'), 'l’ordre est suivi ou refusé (« préfère jouer sa stratégie »)');
  ok(c.ordre.length === 4 && c.ordre.includes('B'), 'initiative : 3 membres + le boss'); }
{ const B = DF.vide(), L = JSON.parse(JSON.stringify(B)), C = JSON.parse(JSON.stringify(B)); FO.entrer(L, 'j', 1); FO.entrer(C, 'j', 1); C.fosse.gagne = true; L.trophees.x = 2; C.trophees.x = 1;
  const M = DF.fusion(L, C, B); ok(M.fosse.essais === 1 && M.fosse.gagne && M.trophees.x === 2, 'fusion Fosse : essais max, victoire OU, trophée max'); }

// fusion à 3 voies de la journée et de la Fosse : une remise à zéro faite dans le cloud tient ; un vrai jeu local s'ajoute
{ const B = DJ.vide(LUN), j = DJ.jourCle(LUN); B.jour = { d: j, essais: 3, quotidien: true }; B.defis.fosse = { j, essais: 1, gagne: true, ratt: false, niv: 0 };
  const L = JSON.parse(JSON.stringify(B)), C = JSON.parse(JSON.stringify(B)); C.jour = { d: j, essais: 0, quotidien: false }; C.defis.fosse = { j, essais: 0, gagne: false, ratt: false, niv: -1 }; C.ts = LUN + 9;
  let M = DJ.fusion(L, C, B); ok(M.jour.essais === 0 && !M.jour.quotidien && M.defis.fosse.essais === 0 && !M.defis.fosse.gagne, 'remise à zéro du cloud conservée (appareil resté inchangé)');
  L.jour.essais = 4; M = DJ.fusion(L, C, B); ok(M.jour.essais === 1, 'un essai joué localement s’ajoute au cloud');
  M = DJ.fusion(L, C, null); ok(M.jour.essais === 4 && M.jour.quotidien, 'sans base : max / OU (jamais de jeu perdu)'); }

// ================= REGISTRE DE LA TOUR =================
const RG = require(path.join(ROOT, 'donjons/registre.js'));
{ const now = LUN + 2 * J + 10 * H, fp = { vu: now - 25 * H, ins: LUN };
  ok(RG.demotive(fp, now) && !RG.demotive({ vu: now - 2 * H, ins: LUN }, now) && !RG.demotive({ vu: now - 30 * H, ins: now - 1 * H }, now), 'Démotivé : > 24 h sans visite, jamais le jour de l’inscription');
  const f = { atq: 10, def: 20, pv: 35, pvMax: 35, traits: new Set(['feu']) }, g = RG.ficheDe(f, true); ok(g.atq === 9 && g.def === 19 && g.pvMax === 32 && RG.ficheDe(f, false) === f, 'Démotivé : −15 % (ATQ, DEF au-dessus de 10, PV au-dessus de 15)'); }
{ const R = {}, fp = { sem: 'S', p: 30, allie: 0, notes: { s: 0, n: 0 } }, now = LUN;
  const engs = [{ id: 'a_j1', jour: 'j1', sem: 'S' }, { id: 'b_j1', jour: 'j1', sem: 'S', note: 5 }, { id: 'c_j1', jour: 'j1', sem: 'S', note: 3 }, { id: 'd_j2', jour: 'j2', sem: 'S' }];
  const g = RG.agreger(R, engs, fp, now); ok(g.fr === 2 && g.po === 30 && fp.allie === 4 && fp.semN === 4 && fp.notes.n === 2 && fp.notes.s === 8, 'prêteur : 1 fragment par jour engagé, puis 15 PO par engagement');
  const g2 = RG.agreger(R, engs, fp, now); ok(g2.fr === 0 && g2.po === 0 && fp.allie === 4 && fp.notes.n === 2, 'prêteur : relire les mêmes engagements ne paie rien deux fois');
  const many = Array.from({ length: 8 }, (_, k) => ({ id: 'x' + k + '_j3', jour: 'j3', sem: 'S' })); const g3 = RG.agreger(R, many, fp, now); ok(g3.fr === 1 && g3.po === 60, 'prêteur : PO plafonnées à 60 par jour'); }
{ const fp = { p: 40, pNotes: 30, nDepuis: 0, notes: { s: 0, n: 0 }, notesEq: { s: 0, n: 0 }, sem: 'S' }; ok(RG.ecart(fp), '⚠ quand la Puissance a changé de plus de 25 %');
  const R = {}; RG.agreger(R, [1, 2, 3].map(k => ({ id: 'n' + k, jour: 'j', note: 4 })), fp, LUN); ok(!RG.ecart(fp) && fp.pNotes === 40, '⚠ effacé après 3 nouvelles notes'); }
{ const fp = { nom: 'Eliéta', ecoleNom: 'Divination', rang: 5, p: 42, eq: { main: 'obj-0001' }, besace: [], trait: 'lumiere', notes: { s: 9, n: 2 }, slots: { main: 'Main droite' } }, objs = { 'obj-0001': { nom: 'Soufflet', rarete: 'R' } };
  const d = RG.partage(fp, objs, true), t = RG.partage(fp, objs, false); ok(d.startsWith('```ansi') && d.includes('[') && !t.includes('') && t.includes('★ 4,5') && t.includes('Main droite'), 'partage : Discord (ANSI) et texte brut'); }
ok(RG.trier([{ uid: 'a', p: 10, vu: LUN }, { uid: 'b', p: 40, vu: LUN }, { uid: 'c', p: 30, vu: LUN }], ['a'], 30, LUN).map(m => m.uid).join('') === 'acb', 'Registre : favoris d’abord, puis Puissance proche du conseil');

// déblocage, écart, recrutement, votes
{ const X = DF.vide(); FO.entrer(X, 'j', 0); FO.recompense(X, 'j', 0, 'gorge-brume', 'S'); ok(X.fosseMax === 0 && FO.entree(X, 'j2', 1, 30).ok && !FO.entree(X, 'j2', 2, 40).ok, 'vaincre le Novice débloque l’Adepte (et pas plus)');
  ok(FO.ecart(0, 34) && !FO.ecart(0, 33) && FO.ecart(2, 60) && !FO.ecart(3, 500), 'écart : au-delà du plafond × 1,3 (jamais en Archimage)');
  ok(!FO.recrutable(0, 46).ok && FO.recrutable(0, 25).ok && !FO.recrutable(3, 30).ok && FO.recrutable(3, 60).ok, 'recrutable : entre conseil − 10 et plafond × 1,3');
  const V = DF.vide(); let po = 0; for (let k = 0; k < 8; k++) po += FO.voter(V, 'j'); ok(po === 30 && FO.voter(V, 'j2') === 5, 'votes : 5 PO, 6 payés par jour');
  const L = DF.vide(), C = DF.vide(); L.fosseMax = 2; C.fosseMax = 1; ok(DF.fusion(L, C, null).fosseMax === 2, 'niveaux débloqués : jamais perdus à la fusion'); }
{ const R = {}, fp = { sem: 'S', notes: { s: 0, n: 0 } }, g = RG.agreger(R, [{ id: 'e1', jour: 'j', sem: 'S', ecart: true, note: 5 }], fp, LUN); ok(g.fr === 0 && fp.allie === 1 && fp.notes.n === 0, 'écart : compté pour le mage, jamais payé ni noté'); }

console.log(fails ? '✗ ' + fails + ' échec(s)' : '✓ Défis : tous les tests passent');
process.exit(fails ? 1 : 0);
