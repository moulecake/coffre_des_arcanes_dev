// ============================================================
// LA FOSSE (Défis, phase 3a, 2026-12-01) — moteur du boss du jour en ÉQUIPE DE 3. Logique pure (aucun DOM) : testable en Node
// (scripts/tests/test-defis.js) et simulable (scripts/simulations/fosse.js). Conception : CONCEPTION_QUETES.md §34.
//  • 4 niveaux (Novice → Archimage) : prix d'entrée (l'Égide : les objets ne partent pas en recharge), Puissance minimale, plafond du
//    Voile égalisateur (un allié plus fort est ramené au plafond), récompenses.
//  • Boss du jour : tiré par la date parmi les boss débloqués jusqu'au chapitre (gardien du Quotidien, boss de l'Île, boss propre à la Fosse).
//  • 3 phases (66 % / 33 %), mécanique du jour par phase ; le boss ANNONCE son prochain coup un tour à l'avance.
//  • Actions du joueur : attaquer · protéger un allié · objet (soin de la besace) · trait d'un allié (1 fois par allié et par combat).
//  • Les alliés agissent seuls (une attaque par tour). Kikimeter : dégâts, protections, traits par membre.
// Dépend de QuetesMoteur (moteur.js) et QuetesBestiaire (bestiaire.js).
// ============================================================
(function (root) {
  'use strict';
  const M = root.QuetesMoteur, B = root.QuetesBestiaire;
  // ★ réglages (simulation : node scripts/simulations/fosse.js)
  const NIVEAUX = [
    { k: 'novice', nom: 'Novice', prix: 50, pmin: 0, conseil: 15, plafond: 25, fr: 1, pv: 1, def: 0, atq: 0, dd: 11 },
    { k: 'adepte', nom: 'Adepte', prix: 150, pmin: 20, conseil: 28, plafond: 35, fr: 2, pv: 1.5, def: 1, atq: 1, dd: 12 },
    { k: 'maitre', nom: 'Maître', prix: 400, pmin: 30, conseil: 38, plafond: 45, fr: 3, pv: 2.1, def: 2, atq: 2, dd: 13 },
    { k: 'archimage', nom: 'Archimage', prix: 1000, pmin: 40, conseil: 48, plafond: 99, fr: 3, pv: 2.4, def: 3, atq: 3, dd: 14 }
  ];
  const GAIN_PO = 1.6, RATTRAPAGE = 2, TOURS_MAX = 30, CHANCE_TROPHEE_MAITRE = 0.25;
  // Boss propres à la Fosse (un par chapitre, textes originaux © MCC)
  const S = (pv, def, atq, de) => ({ pv, def, atq, de });
  const BOSS_FOSSE = {
    1: { id: 'pecheur-sans-visage', sem: 1, nom: 'Le Pêcheur Sans Visage', famille: 'esprit', stats: S(15, 13, 4, '1d8'), faiblesses: ['lumiere', 'feu'], resistances: ['eau'],
      description: 'Une silhouette en ciré trempé, debout sur une barque qui ne flotte sur rien. Sous la capuche, il n’y a qu’une brume. Son filet ne remonte pas des poissons.' },
    2: { id: 'marchande-voeux', sem: 2, nom: 'La Marchande de Vœux', famille: 'humanoïde', stats: S(16, 13, 4, '1d8'), faiblesses: ['detection', 'lumiere'], resistances: ['charme'],
      description: 'Elle vend des vœux en flacons, au marché, à la nuit tombée. Ceux qui ne paient pas restent à son étal, sous forme de bibelots.' },
    3: { id: 'gardien-lanterne-noire', sem: 3, nom: 'Le Gardien de la Lanterne Noire', famille: 'construct', stats: S(18, 14, 4, '1d10'), faiblesses: ['foudre', 'force_brute'], resistances: ['feu'],
      description: 'Un automate de cuivre noirci qui veille sur une lanterne dont la flamme est d’ombre. Il ne laisse personne monter au sommet du phare.' },
    4: { id: 'grue-de-fer', sem: 4, nom: 'La Grue de Fer', famille: 'construct', stats: S(20, 14, 5, '1d10'), faiblesses: ['foudre', 'acide'], resistances: ['force_brute'],
      description: 'La grande grue des Docks Secs a arraché ses chaînes. Elle pivote toute seule, et son crochet cherche quelque chose — ou quelqu’un.' }
  };
  const ILE_BOSS = { 1: 'pretre-jaguar', 2: 'mere-lianes', 3: 'esprit-volcan', 4: 'oracle-sans-bouche' };
  const GARDIEN = { 1: 'gorge-brume', 2: 'peseur-bronze', 3: 'gardien-feu', 4: 'calfat-noye' };
  // mécaniques (une par phase 2 et 3, tirée par la date)
  const MECA = {
    rage:      { nom: 'Rage', txt: 'La créature enrage : ses coups portent plus fort (ATQ +2).' },
    carapace:  { nom: 'Carapace', txt: 'Sa peau durcit comme de la pierre (DEF +2).' },
    drain:     { nom: 'Drain', txt: 'Chaque blessure qu’elle inflige la soigne de moitié.' },
    brume:     { nom: 'Brume', txt: 'Une brume épaisse tombe : toutes les attaques ont le désavantage, sauf pour qui voit dans le noir ou porte la lumière.' },
    frenesie:  { nom: 'Frénésie', txt: 'Elle frappe deux fois par tour.' },
    regen:     { nom: 'Régénération', txt: 'Ses plaies se referment : +2 PV à chaque tour.' }
  };
  const graine = t => { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return () => { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0; return ((h ^= h >>> 16) >>> 0) / 4294967296; }; };

  // ---- Puissance (UNE seule formule, affichée et utilisée par le Voile) ----
  const puissance = f => Math.max(0, Math.round(f.atq * 2 + (f.def - 10) * 2 + f.jds * 1.5 + (f.pvMax - 15) * 0.5 + f.traits.size * 0.3));
  // Voile égalisateur : un mage plus puissant que le plafond est ramené au plafond (ATQ, DEF, JdS, PV réduits en proportion ; traits gardés)
  function voile(f, plafond) {
    const p = puissance(f); if (p <= plafond) return f;
    const k = plafond / p, g = Object.assign({}, f, { traits: new Set(f.traits) });
    g.atq = Math.round(f.atq * k); g.def = 10 + Math.round((f.def - 10) * k); g.jds = Math.round(f.jds * k); g.pvMax = g.pv = 15 + Math.round((f.pvMax - 15) * k); g.voile = true; return g;
  }
  // PNJ « étudiant soudoyé » : puissance fixe, SOUS le plafond (toujours moins rentable qu'un vrai mage), prix en PO
  const PNJ_NOMS = ['Ilda, étudiante en Évocation', 'Corwen, apprenti illusionniste', 'Maëlis, étudiante en Abjuration', 'Taddeo, apprenti nécromancien', 'Sefa, étudiante en Divination', 'Ourell, apprenti transmutateur'];
  const PNJ_TRAITS = ['lumiere', 'feu', 'vision', 'foudre', 'force_brute', 'detection'];
  const prixPnj = n => [20, 50, 120, 300][n];
  function pnj(n, i) {
    const N = NIVEAUX[n], cible = Math.round(Math.min(N.plafond, N.conseil + 6) * 0.72), t = PNJ_TRAITS[i % PNJ_TRAITS.length];
    const atq = Math.round(cible * 0.14), def = 10 + Math.round(cible * 0.12), pv = 15 + Math.round(cible * 0.3);
    return { nom: PNJ_NOMS[i % PNJ_NOMS.length], pnj: true, trait: t, f: { atq, def, jds: Math.round(cible * 0.08), pv, pvMax: pv, de: cible > 30 ? '1d10' : '1d8', traits: new Set([t]), soins: [], rang: 1, ecole: null } };
  }

  // ---- boss du jour ----
  function pool(chapitre) { const ids = []; for (let c = 1; c <= Math.min(4, chapitre || 1); c++) ids.push(GARDIEN[c], ILE_BOSS[c], BOSS_FOSSE[c].id); return ids; }
  const creature = id => B.parId[id] || Object.values(BOSS_FOSSE).find(b => b.id === id);
  function duJour(jour, chapitre) {
    const r = graine('fosse-' + jour), P = pool(chapitre), id = P[Math.floor(r() * P.length)], ks = Object.keys(MECA);
    const m2 = ks[Math.floor(r() * ks.length)]; let m3 = ks[Math.floor(r() * ks.length)]; if (m3 === m2) m3 = ks[(ks.indexOf(m2) + 1) % ks.length];
    return { id, meca: [null, m2, m3] };
  }
  function bossDe(id, n, meca) {
    const c = creature(id), N = NIVEAUX[n], st = c.stats, pv = Math.round((st.pv * 2.5 + 20) * N.pv);
    return { id, nom: c.nom, famille: c.famille, description: c.description, pv, pvMax: pv, def: st.def + N.def, atq: st.atq + N.atq, de: n >= 3 ? M.plusUnDe(st.de) : st.de,
      faiblesse: c.faiblesses || [], resistances: c.resistances || [], phase: 1, meca: meca || [null, 'rage', 'frenesie'], dd: N.dd };
  }

  // ---- combat ----
  // membres : [ joueur, allié 1, allié 2 ] ; chacun { nom, f (fiche, Voile déjà appliqué aux alliés), trait, joueur?, pnj? }
  function Combat(boss, membres, rng) {
    this.rng = rng || Math.random; this.boss = boss; this.tour = 0; this.fin = null; this.log = []; this.desav = {};
    this.eq = membres.map((m, i) => Object.assign({ i, pv: m.f.pvMax, pvMax: m.f.pvMax, ko: false, traitUtilise: false, kiki: { deg: 0, prot: 0, traits: 0, soin: 0 } }, m));
    this.soinsUtilises = new Set(); this.annonce = this.choisir(); this.dire('Le combat commence. ' + this.texteAnnonce());
  }
  const P = Combat.prototype;
  P.dire = function (t) { this.log.push(t); };
  P.vivants = function () { return this.eq.filter(m => !m.ko); };
  P.choisir = function () {   // prochain coup du boss (annoncé un tour à l'avance)
    const v = this.vivants(), r = this.rng(), cible = v[Math.floor(this.rng() * v.length)];
    const type = r < 0.45 ? 'frappe' : r < 0.65 ? 'charge' : r < 0.85 ? 'balayage' : 'souffle';
    return { type, cible: cible ? cible.i : 0 };
  };
  P.texteAnnonce = function () {
    const a = this.annonce, b = this.boss.nom, c = this.eq[a.cible] ? this.eq[a.cible].nom : '';
    return { frappe: b + ' se tourne vers ' + c + '.', charge: b + ' fixe ' + c + ' et se ramasse pour une charge terrible (dégâts doublés) !', balayage: b + ' prend de l’élan pour balayer toute l’équipe.', souffle: b + ' inspire profondément…' }[a.type];
  };
  P.brume = function (m) { return this.mecaActive('brume') && !m.f.traits.has('vision') && !m.f.traits.has('lumiere'); };
  P.mecaActive = function (k) { const b = this.boss; return (b.phase >= 2 && b.meca[1] === k) || (b.phase >= 3 && b.meca[2] === k); };
  P.frapper = function (m, opt) {   // une attaque d'un membre sur le boss ; opt = { av, bonusDe }
    const b = this.boss; if (b.pv <= 0 || m.ko) return 0; opt = opt || {};
    const faible = b.faiblesse.some(t => m.f.traits.has(t)), av = faible || !!opt.av, ds = !!this.desav[m.i] || this.brume(m); this.desav[m.i] = false;
    const def = b.def + (this.mecaActive('carapace') ? 2 : 0), r = M.d20(this.rng, av, ds), touche = r.d === 20 || (r.d !== 1 && r.d + m.f.atq >= def);
    let deg = 0;
    if (touche) { let de = faible ? M.plusUnDe(m.f.de) : m.f.de; for (let k = 0; k < (opt.bonusDe || 0); k++) de = M.plusUnDe(de);
      deg = M.lancer(de, this.rng); if (r.d === 20) deg *= 2; if (!faible && b.resistances.some(t => m.f.traits.has(t))) deg = Math.max(1, Math.floor(deg / 2));
      b.pv = Math.max(0, b.pv - deg); m.kiki.deg += deg; }
    this.dire(m.nom + (touche ? ' touche ' + b.nom + ' : −' + deg + ' PV' + (r.d === 20 ? ' (critique !)' : '') : ' rate ' + b.nom) + ' (d20 ' + r.d + (r.mode ? ', ' + r.mode : '') + ').');
    return deg;
  };
  P.phases = function () {
    const b = this.boss, p = b.pv / b.pvMax, n = p <= 1 / 3 ? 3 : p <= 2 / 3 ? 2 : 1;
    while (b.phase < n && b.pv > 0) { b.phase++; const k = b.meca[b.phase - 1]; this.dire('— Phase ' + b.phase + ' — ' + (k ? MECA[k].txt : '')); }
  };
  P.subir = function (m, deg, protecteur) {   // un membre (ou son protecteur) encaisse
    const cible = protecteur || m; cible.pv = Math.max(0, cible.pv - deg);
    if (this.mecaActive('drain')) this.boss.pv = Math.min(this.boss.pvMax, this.boss.pv + Math.floor(deg / 2));
    if (cible.pv === 0) { cible.ko = true; this.dire(cible.nom + ' est hors de combat.'); }
  };
  P.coupBoss = function (protege) {
    const b = this.boss, a = this.annonce, atq = b.atq + (this.mecaActive('rage') ? 2 : 0), moi = this.eq[0];
    const viser = (m, bonusAtq, mult) => {
      if (m.ko) return; const prot = protege === m.i && !moi.ko ? moi : null, def = prot ? prot.f.def + 2 : m.f.def, d = 1 + Math.floor(this.rng() * 20);
      if (d === 20 || (d !== 1 && d + atq + bonusAtq >= def)) { const deg = Math.round((d === 20 ? Math.round(M.deMoyen(b.de) * 2 - 1) : M.lancer(b.de, this.rng)) * mult);
        if (prot) { prot.kiki.prot += deg; this.dire('Vous vous interposez devant ' + m.nom + ' : −' + deg + ' PV pour vous.'); } else this.dire(b.nom + ' touche ' + m.nom + ' : −' + deg + ' PV.');
        this.subir(m, deg, prot); }
      else this.dire(b.nom + ' manque ' + (prot ? 'votre bouclier' : m.nom) + '.');
    };
    if (a.type === 'souffle') this.vivants().forEach(m => { const r = M.test(m.f, { jet: 'jds', dd: b.dd }, this.rng); if (!r.ok) this.desav[m.i] = true; this.dire(m.nom + ' — JdS ' + r.total + ' contre ' + b.dd + (r.ok ? ' : tient bon.' : ' : désavantage au prochain coup.')); });
    else if (a.type === 'balayage') this.vivants().forEach(m => viser(m, -2, 1));
    else viser(this.eq[a.cible].ko ? (this.vivants()[0] || this.eq[0]) : this.eq[a.cible], 0, a.type === 'charge' ? 2 : 1);
  };
  // action du joueur : { type: 'attaquer' | 'proteger' | 'objet' | 'trait', cible } ; renvoie false si impossible
  P.agir = function (act) {
    if (this.fin) return false; const moi = this.eq[0], b = this.boss; act = act || { type: 'attaquer' };
    if (act.type === 'trait') { const al = this.eq[act.cible]; if (!al || al.i === 0 || al.ko || al.traitUtilise) return false; }
    if (act.type === 'objet' && !this.soinDispo()) return false;
    if (act.type === 'proteger' && (!this.eq[act.cible] || act.cible === 0 || this.eq[act.cible].ko)) return false;
    this.tour++; this.dire('— Tour ' + this.tour + ' —');
    let protege = null;
    if (act.type === 'attaquer') this.frapper(moi);
    else if (act.type === 'proteger') { protege = act.cible; this.dire('Vous vous placez devant ' + this.eq[protege].nom + '.'); }
    else if (act.type === 'objet') { const o = this.soinDispo(); this.soinsUtilises.add(o.id); const m = this.vivants().sort((x, y) => x.pv / x.pvMax - y.pv / y.pvMax)[0], v = M.lancer((root.QuetesDonjon && root.QuetesDonjon.SOIN_RAR[o.rarete]) || '2d6+2', this.rng);
      m.pv = Math.min(m.pvMax, m.pv + v); moi.kiki.soin += v; this.dire('Vous utilisez ' + o.nom + ' : ' + m.nom + ' récupère ' + v + ' PV.'); }
    else if (act.type === 'trait') { const al = this.eq[act.cible]; al.traitUtilise = true; al.kiki.traits++; const f = b.faiblesse.includes(al.trait);
      this.dire(al.nom + ' déchaîne son trait « ' + String(al.trait).replace(/_/g, ' ') + ' »' + (f ? ' : c’est le point faible de ' + b.nom + ' !' : ' !')); this.frapper(al, { av: true, bonusDe: f ? 2 : 1 }); this.frapper(moi, { av: true }); }
    this.eq.slice(1).forEach(al => { if (!(act.type === 'trait' && al.i === act.cible)) this.frapper(al); });   // les alliés frappent seuls
    this.phases();
    if (b.pv <= 0) { this.fin = 'victoire'; this.dire(b.nom + ' s’effondre au fond de la Fosse !'); return true; }
    const n = this.mecaActive('frenesie') ? 2 : 1;
    for (let k = 0; k < n && !this.fin; k++) { this.coupBoss(protege); if (moi.ko) { this.fin = 'defaite'; this.dire('Vous tombez : l’équipe vous ramène à la surface.'); } if (k + 1 < n) this.annonce = this.choisir(); }
    if (!this.fin && this.mecaActive('regen') && b.pv > 0) { b.pv = Math.min(b.pvMax, b.pv + 2); this.dire(b.nom + ' régénère (+2 PV).'); }
    if (!this.fin && this.tour >= TOURS_MAX) { this.fin = 'defaite'; this.dire('Épuisée, l’équipe doit remonter.'); }
    if (!this.fin) { this.annonce = this.choisir(); this.dire(this.texteAnnonce()); }
    return true;
  };
  P.soinDispo = function () { return (this.eq[0].f.soins || []).find(o => !this.soinsUtilises.has(o.id)) || null; };
  // IA (simulation et alliés) : protège contre une charge annoncée, soigne si bas, utilise un trait au point faible, sinon attaque
  P.actionAuto = function () {
    const a = this.annonce, moi = this.eq[0];
    if (a.type === 'charge' && a.cible !== 0 && !this.eq[a.cible].ko && moi.pv > moi.pvMax * 0.5) return { type: 'proteger', cible: a.cible };
    if (this.soinDispo() && this.vivants().some(m => m.pv < m.pvMax * 0.4)) return { type: 'objet' };
    const t = this.eq.find(m => m.i > 0 && !m.ko && !m.traitUtilise && (this.boss.faiblesse.includes(m.trait) || this.boss.pv < this.boss.pvMax * 0.5)); if (t) return { type: 'trait', cible: t.i };
    return { type: 'attaquer' };
  };

  // ---- entrée, récompenses (état : D.defis.fosse = { j, essais, gagne, ratt } ; D.defis.trophees = { bossId: niveau max } ) ----
  function journee(X, jour) { const F = X.fosse = X.fosse && X.fosse.j === jour ? X.fosse : { j: jour, essais: 0, gagne: false, ratt: false, niv: -1 }; return F; }
  // peut-on entrer ? renvoie { ok, prix, raison, rattrapage }
  function entree(X, jour, n, p) {
    const F = journee(X, jour), N = NIVEAUX[n];
    if (p < N.pmin) return { ok: false, raison: 'Puissance ' + p + ' : il faut au moins ' + N.pmin + ' pour le niveau ' + N.nom + '.' };
    if (F.essais === 0) return { ok: true, prix: N.prix };
    if (F.essais === 1 && !F.gagne && !F.ratt) return { ok: true, prix: N.prix * RATTRAPAGE, rattrapage: true };
    return { ok: false, raison: F.gagne ? 'Le boss du jour est vaincu : revenez demain.' : 'Plus d’entrée aujourd’hui : revenez demain.' };
  }
  function entrer(X, jour, n, rattrapage) { const F = journee(X, jour); F.essais++; if (rattrapage) F.ratt = true; F.niv = n; }
  function recompense(X, jour, n, bossId, semaine, rng) {
    const F = journee(X, jour), N = NIVEAUX[n]; F.gagne = true;
    const T = X.trophees = X.trophees || {}, TS = X.tropheeSem = X.tropheeSem || {};
    let trophee = false;
    if (n === 3 && TS.archi !== semaine) { trophee = true; TS.archi = semaine; } else if (n === 2 && (rng || Math.random)() < CHANCE_TROPHEE_MAITRE) trophee = true;
    if (trophee && (T[bossId] == null || T[bossId] < n)) T[bossId] = n; else if (trophee && T[bossId] >= n) trophee = 'deja';
    return { po: Math.round(N.prix * GAIN_PO), fr: N.fr, trophee };
  }

  root.DjFosse = { NIVEAUX, BOSS_FOSSE, MECA, GAIN_PO, RATTRAPAGE, puissance, voile, pnj, prixPnj, pool, creature, duJour, bossDe, Combat, journee, entree, entrer, recompense };
  if (typeof module !== 'undefined') module.exports = root.DjFosse;
})(typeof window !== 'undefined' ? window : globalThis);
