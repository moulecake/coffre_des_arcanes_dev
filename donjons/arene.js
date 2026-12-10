// ============================================================
// L'ARÈNE — Joutes de l'Académie (Défis, phase 3 du PvP, 2026-12-10). CONCEPTION_QUETES.md §35. Logique pure (aucun DOM) :
// testable en Node (scripts/tests/test-defis.js) et simulable (scripts/simulations/arene.js).
//  • Duel ASYNCHRONE 1 contre 1 : on affronte la fiche de défense FIGÉE d'un autre joueur, jouée par l'IA (style choisi par le défenseur).
//  • 3 manches (2 gagnantes) ; PV remis à neuf à chaque manche ; 1 potion par duel des deux côtés (celle du défenseur est offerte).
//  • Actions : attaquer · garde (DEF +2 jusqu'à son prochain tour) · attaque spéciale (avantage + 1 dé, se recharge sur un 6 au d6) · potion.
//  • OBSERVER L'ADVERSAIRE (1 tour sur 2) : son prochain coup est décidé à l'avance ; le joueur doit toucher la bonne parade au bon moment.
//  • Tranches de Puissance d'Arène (sans toucher aux stats), cote Elo bornée ±32, le défenseur ne perd jamais rien.
//  • Insignes (monnaie de l'Arène) : gains échelonnés par tranche, plafond par semaine. Aucune clé, aucun fragment.
// Dépend de QuetesMoteur (moteur.js) et, s'il est chargé, de QuetesEtats (etats.js).
// ============================================================
(function (root) {
  'use strict';
  const M = root.QuetesMoteur, ET = () => root.QuetesEtats;
  // ★ réglages (simulation : node scripts/simulations/arene.js)
  const TRANCHES = [
    { min: 0, nom: 'Écuyers', entree: { po: 10, ins: 1 }, gain: { v: 8, d: 2, def: 1 }, plafond: 120 },
    { min: 20, nom: 'Bretteurs', entree: { po: 20, ins: 1 }, gain: { v: 9, d: 2, def: 1 }, plafond: 135 },
    { min: 30, nom: 'Duellistes', entree: { po: 35, ins: 2 }, gain: { v: 11, d: 3, def: 2 }, plafond: 150 },
    { min: 40, nom: 'Champions', entree: { po: 50, ins: 2 }, gain: { v: 12, d: 3, def: 2 }, plafond: 165 },
    { min: 50, nom: 'Maîtres d’armes', entree: { po: 75, ins: 3 }, gain: { v: 14, d: 4, def: 2 }, plafond: 180 }
  ];
  const LIGUES = [{ min: 0, nom: 'Bronze', c: '#cd7f32' }, { min: 1100, nom: 'Argent', c: '#cbd5e1' }, { min: 1250, nom: 'Or', c: '#e8b04a' }, { min: 1400, nom: 'Arcane', c: '#c4b5fd' }];
  const COTE0 = 1000, K = 32, DUELS_JOUR = 5, REVANCHE_MS = 3600e3, ESPION = 5, MARGE_DEF = 0.9, PV_MULT = 0.85, TOURS_MAX = 60;
  const POTION = '2d6+3', POTION_DEF = '2d6+3';
  const PERTE_TOUR = 0.15, PERTE_MAX = 0.6, GARDE = 3, AV_PARFAIT = false, LU_ATQ = 1;
  // IA : 3 styles (choisis par le DÉFENSEUR)
  const STYLES = {
    fougueux: { nom: 'Fougueux', txt: 'attaque sans relâche, lance son attaque spéciale dès qu’elle est prête', garde: 0.08, spe: 0.9, potion: 0.3 },
    prudent: { nom: 'Prudent', txt: 'se met souvent en garde et boit sa potion tôt', garde: 0.12, spe: 0.75, potion: 0.55 },
    retors: { nom: 'Retors', txt: 'garde son attaque spéciale pour le bon moment et se protège quand vous êtes dangereux', garde: 0.08, spe: 0.5, potion: 0.4 }
  };
  const ERREUR = 0.08;
  const HESITE = ['L’adversaire hésite une seconde…', 'L’adversaire regarde la foule au mauvais moment.', 'Un pied qui glisse dans le sable : l’adversaire improvise.', 'L’adversaire change d’avis au dernier instant.', 'Le pilotage de l’Académie a un temps de retard.'];
  // Observer : coup adverse → pictogramme et parade
  const COUPS = {
    attaquer: { picto: 'epee', nom: 'Épée', parade: 'bouclier', pnom: 'Bouclier', prep: 'il s’apprêtait à frapper à l’épée', va: 'il va frapper à l’épée', lit: 'il va frapper à l’épée. Votre bouclier est prêt à le recevoir' },
    special: { picto: 'rune', nom: 'Rune', parade: 'dissipation', pnom: 'Dissipation', prep: 'il traçait une rune d’attaque', va: 'il trace une rune d’attaque', lit: 'il trace une rune d’attaque. Vous tenez prête une dissipation pour l’éteindre' },
    garde: { picto: 'egide', nom: 'Égide', parade: 'brise', pnom: 'Brise-garde', prep: 'il allait se mettre en garde', va: 'il va lever sa garde', lit: 'il va lever sa garde. Votre brise-garde l’attend' },
    potion: { picto: 'fiole', nom: 'Fiole', parade: 'entaille', pnom: 'Entaille', prep: 'il allait boire son élixir', va: 'il va boire son élixir', lit: 'sa main glisse vers son élixir. Votre lame est prête à briser la fiole' }
  };
  const INDICE = { attaquer: 'Il raffermit sa prise sur son arme.', special: 'Des runes s’allument au bout de ses doigts.', garde: 'Il resserre sa garde.', potion: 'Sa main glisse vers sa ceinture.' };

  const tranche = p => { let t = 0; TRANCHES.forEach((x, i) => { if (p >= x.min) t = i; }); return t; };
  const ligue = c => { let l = 0; LIGUES.forEach((x, i) => { if (c >= x.min) l = i; }); return l; };
  // Puissance d'Arène = Puissance + apport des gravures (phase 4 : 1 par rang)
  const puissanceArene = (p, grav) => p + Object.values(grav || {}).reduce((s, r) => s + (+r || 0), 0);
  // RÉS / PÉN des gravures (phase 4) ; réduction des dégâts = RÉS adverse − PÉN, bornée 0-30 %
  const RES_SLOTS = ['armure', 'cape', 'ceinture', 'amulette', 'main_g'], PEN_SLOTS = ['main', 'anneau1', 'anneau2'];
  const statsGrav = grav => { const g = grav || {}; return { res: RES_SLOTS.reduce((s, k) => s + (+g[k] || 0) * 2, 0), pen: PEN_SLOTS.reduce((s, k) => s + (+g[k] || 0) * 2, 0) }; };
  const reduction = (res, pen) => Math.max(0, Math.min(30, res - pen)) / 100;

  // ---- cote (Elo) : l'attaquant gagne ou perd ; le défenseur ne perd JAMAIS (il gagne un peu s'il tient) ----
  function cote(cA, cD, gagne) {
    const e = 1 / (1 + Math.pow(10, (cD - cA) / 400));
    const dA = Math.max(-K, Math.min(K, Math.round(K * ((gagne ? 1 : 0) - e))));
    const dD = gagne ? 0 : Math.max(0, Math.min(K, Math.round(K * e / 2)));
    return { dA: gagne ? Math.max(1, dA) : Math.min(-1, dA), dD };
  }

  // ---- état du joueur : D.arene ----
  const vide = () => ({ cote: COTE0, pic: 0, style: null, j: { d: '', n: 0, battus: {}, rev: {} }, sem: { s: '', ins: 0 }, def: null, vus: {}, st: { v: 0, d: 0, dv: 0, dd: 0 }, espions: {} });
  function norm(A) {
    const b = vide(); if (!A || typeof A !== 'object') return b;
    Object.keys(b).forEach(k => { if (b[k] === null) { if (A[k] === undefined) A[k] = null; return; } if (A[k] == null || typeof A[k] !== typeof b[k]) A[k] = b[k]; });
    if (A.style && !STYLES[A.style]) A.style = null; if (A.def && typeof A.def !== 'object') A.def = null;
    A.cote = Math.max(0, Math.round(+A.cote || 0));
    if (typeof A.j.n !== 'number') A.j.n = 0; A.j.battus = A.j.battus || {}; A.j.rev = A.j.rev || {};
    A.sem.ins = Math.max(0, +A.sem.ins || 0);
    return A;
  }
  // fusion 3 voies (L local, C cloud, B base de la dernière synchro) : cote = delta ; jour = compte ; semaine = max ; duels vus = union
  function fusion(L, C, B) {
    L = norm(L); C = norm(C); B = B ? norm(B) : null; const base = JSON.parse(JSON.stringify(C));
    const M2 = base; M2.cote = B ? Math.max(0, C.cote + (L.cote - B.cote)) : Math.max(L.cote, C.cote);
    M2.pic = Math.max(L.pic, C.pic); M2.style = L.style || C.style;
    const jl = L.j, jc = C.j, jb = B && B.j.d === jl.d ? B.j : null;
    M2.j = jl.d === jc.d ? { d: jl.d, n: jb ? Math.max(0, jc.n + (jl.n - jb.n)) : Math.max(jl.n, jc.n), battus: Object.assign({}, jc.battus, jl.battus), rev: maxObj(jc.rev, jl.rev) } : (jl.d > jc.d ? jl : jc);
    M2.sem = L.sem.s === C.sem.s ? { s: L.sem.s, ins: Math.max(L.sem.ins, C.sem.ins) } : (L.sem.s > C.sem.s ? L.sem : C.sem);
    M2.vus = Object.assign({}, C.vus, L.vus); M2.espions = Object.assign({}, C.espions, L.espions);
    M2.st = maxObj(C.st, L.st);
    M2.def = (L.def && C.def) ? (L.def.ts || 0) >= (C.def.ts || 0) ? L.def : C.def : (L.def || C.def);
    return M2;
  }
  const maxObj = (a, b) => { const o = Object.assign({}, a || {}); Object.entries(b || {}).forEach(([k, v]) => { o[k] = typeof v === 'number' ? Math.max(o[k] || 0, v) : v; }); return o; };
  function journee(A, jour) { if (A.j.d !== jour) A.j = { d: jour, n: 0, battus: {}, rev: {} }; return A.j; }
  function semaine(A, s) { if (A.sem.s !== s) A.sem = { s, ins: 0 }; return A.sem; }

  // ---- entrée : 5 duels par jour, payés en PO ou en Insignes (prix de la tranche du joueur) ----
  function entree(A, jour, t, po, ins) {
    const J = journee(A, jour), e = TRANCHES[t].entree;
    if (J.n >= DUELS_JOUR) return { ok: false, raison: 'Vos ' + DUELS_JOUR + ' duels du jour sont joués. Revenez demain.' };
    return { ok: true, reste: DUELS_JOUR - J.n, po: e.po, ins: e.ins, payePO: po >= e.po, payeIns: ins >= e.ins };
  }
  // un adversaire : battu aujourd'hui (descend dans la liste), revanche après une défaite (1 h)
  function dispo(A, uid, jour, now) {
    const J = journee(A, jour), r = J.rev[uid] || 0;
    if (r && now - r < REVANCHE_MS) return { ok: false, attente: REVANCHE_MS - (now - r), raison: 'revanche dans ' + Math.ceil((REVANCHE_MS - (now - r)) / 60000) + ' min' };
    return { ok: true, battu: !!J.battus[uid] };
  }
  // tri des adversaires : même tranche, cote proche, ceux battus aujourd'hui en bas
  function trier(liste, A, moi, jour, now) {
    return liste.slice().sort((x, y) => {
      const bx = dispo(A, x.uid, jour, now), by = dispo(A, y.uid, jour, now);
      const kx = (bx.ok ? 0 : 2) + (bx.battu ? 1 : 0), ky = (by.ok ? 0 : 2) + (by.battu ? 1 : 0);
      if (kx !== ky) return kx - ky;
      const tx = Math.abs(tranche(x.p || 0) - moi.t), ty = Math.abs(tranche(y.p || 0) - moi.t); if (tx !== ty) return tx - ty;
      return Math.abs((x.cote || COTE0) - moi.cote) - Math.abs((y.cote || COTE0) - moi.cote);
    });
  }
  // fiche de défense : la meilleure Puissance d'Arène atteinte est gardée ; si l'équipement actuel tombe à plus de 10 % sous ce sommet,
  // l'ancien reste inscrit (avertissement dans Mage). cur = { p, eq, besace, grav }
  function majDefense(A, cur, now) {
    A.pic = Math.max(A.pic || 0, cur.p);
    const garde = A.def && cur.p < A.pic * MARGE_DEF;
    if (!garde) A.def = { p: cur.p, eq: cur.eq, besace: cur.besace, grav: cur.grav || {}, ts: now };
    return { garde: !!garde, def: A.def };
  }
  // gains d'Insignes (plafond par semaine) ; type 'v' victoire, 'd' défaite, 'def' défense réussie
  function insignes(A, s, t, type) {
    const S = semaine(A, s), g = TRANCHES[t].gain[type], n = Math.max(0, Math.min(g, TRANCHES[t].plafond - S.ins));
    S.ins += n; return n;
  }

  // =====================================================================
  // LE DUEL — j : { nom, f, style?, grav?, app?, joueur? } (0 = vous, 1 = adversaire piloté par l'IA)
  // =====================================================================
  function Duel(moi, adv, opt, rng) {
    opt = opt || {}; this.rng = rng || Math.random; this.t = opt.tranche || 0; this.evts = []; this.log = []; this.fin = null;
    const mk = (j, i) => { const g = statsGrav(j.grav), pv = Math.round(j.f.pvMax * PV_MULT);
      return Object.assign({ i, pv, pvMax: pv, spe: true, potion: 1, garde: false, etats: {}, res: g.res, pen: g.pen, manches: 0, kiki: { deg: 0, coups: 0, touches: 0, gardes: 0 } }, j); };
    this.j = [mk(moi, 0), mk(adv, 1)]; this.j[1].style = STYLES[this.j[1].style] ? this.j[1].style : 'fougueux';
    this.manche = 0; this.tour = 0; this.tourJ = 0; this.attente = false; this.plan = null; this.lecture = null; this.echecs = 0;
    this.obs = { parfait: 0, bon: 0, rate: 0, retard: 0, perdus: 0 }; this.potions = [0, 0];
  }
  const P = Duel.prototype;
  const nom = j => j.joueur ? 'Vous' : j.nom.split(',')[0];
  // PHOTO de l'état jointe à chaque évènement : l'écran montre les PV de la bulle en cours (le moteur, lui, a déjà joué la suite)
  P.vue = function () { return { m: this.manche, j: this.j.map(j => ({ pv: j.pv, pvMax: j.pvMax, manches: j.manches, spe: j.spe, potion: j.potion, garde: j.garde, etats: JSON.parse(JSON.stringify(j.etats || {})) })) }; };
  P.emit = function (ev) { ev.vue = this.vue(); this.evts.push(ev); if (ev.txt) this.log.push(ev.txt); return ev; };
  P.adv = function (j) { return this.j[1 - j.i]; };
  P.nouvelleManche = function () {
    this.manche++; this.j.forEach(j => { j.pv = j.pvMax; j.spe = true; j.garde = false; j.etats = {}; });
    const jet = j => { const d = 1 + Math.floor(this.rng() * 20), bonus = Math.floor((j.f.jds || 0) / 2); return { k: j.i, d, bonus, total: d + bonus }; };
    const js = this.j.map(jet); this.ordre = js.slice().sort((a, b) => b.total - a.total || b.d - a.d || (this.manche % 2 ? a.k - b.k : b.k - a.k)).map(x => x.k); this.pos = -1;
    this.emit({ t: 'phase', n: this.manche, manche: true, score: this.j.map(j => j.manches), txt: 'Manche ' + this.manche + ' — ' + this.j[0].manches + ' à ' + this.j[1].manches + '.' });
    this.emit({ t: 'init', jets: js, manche: this.manche, txt: 'Initiative : ' + this.ordre.map(k => nom(this.j[k])).join(', puis ') + '.' });
  };
  // ---- l'IA décide (honnêtement : le plan est tiré avant qu'on l'observe) ----
  P.decider = function (j) {
    const S = STYLES[j.style] || STYLES.fougueux, a = this.adv(j), r = this.rng();
    if (r < ERREUR) { const ks = ['attaquer', 'garde', 'special', 'potion'].filter(k => this.possible(j, k)); return { type: ks[Math.floor(this.rng() * ks.length)], erreur: true }; }
    if (j.potion > 0 && j.pv < j.pvMax * 0.4 && this.rng() < S.potion + 0.3) return { type: 'potion' };
    if (j.spe && this.rng() < (j.style === 'retors' ? (a.pv < a.pvMax * 0.6 || a.garde ? 0.95 : 0.5) : S.spe)) return { type: 'special' };
    if (this.rng() < S.garde + (j.style === 'retors' && a.spe ? 0.12 : 0)) return { type: 'garde' };
    return { type: 'attaquer' };
  };
  P.possible = function (j, k) { return k === 'special' ? j.spe : k === 'potion' ? j.potion > 0 && j.pv < j.pvMax : k === 'attaquer' || k === 'garde'; };
  // ---- un coup ----
  P.frapper = function (j, special) {
    const a = this.adv(j), lu = this.lecture && j.joueur && this.lecture.av ? true : false;
    if (j.joueur && this.lecture) this.lecture.av = false;
    const etourdi = !!(ET() && ET().desav(j)), av = special, ds = etourdi, bonus = lu ? LU_ATQ : 0;
    const def = a.f.def + (a.garde ? GARDE : 0), r = M.d20(this.rng, av, ds), touche = r.d === 20 || (r.d !== 1 && r.d + j.f.atq + bonus >= def);
    const mod = (av && ds ? ' (avantage et désavantage s’annulent)' : av ? ' (avantage : attaque spéciale)' : ds ? ' (désavantage : étourdi)' : '') + (lu ? ' (+' + LU_ATQ + ' : vous avez lu son jeu)' : '');
    let deg = 0;
    if (touche) { const de = special ? M.plusUnDe(j.f.de) : j.f.de; deg = M.lancer(de, this.rng); if (r.d === 20) deg *= 2;
      if (ET()) deg = ET().reduire(j, deg); const red = reduction(a.res, j.pen); if (red) deg = Math.max(1, Math.round(deg * (1 - red)));
      a.pv = Math.max(0, a.pv - deg); j.kiki.deg += deg; j.kiki.touches++; }
    j.kiki.coups++;
    this.emit({ t: 'att', src: j.i, cib: a.i, des: r.des, d: r.d, mode: r.mode, atq: j.f.atq + bonus, total: r.d + j.f.atq + bonus, def, touche, deg, crit: r.d === 20, special,
      txt: (j.joueur ? 'Vous ' + (special ? 'lancez votre attaque spéciale' : 'frappez') : nom(j) + (special ? ' lance son attaque spéciale' : ' frappe')) + mod + (touche ? ' : −' + deg + ' PV' + (r.d === 20 ? ' (critique !)' : '') : (a.garde ? ' : la garde tient.' : ' : raté.')) });
    const et = touche && a.pv > 0 && ET() ? ET().infliger(a, j.f.etatsSrc, this.rng) : null;
    if (et) this.emit({ t: 'etat', src: j.i, cib: a.i, k: et.k, txt: ET().txtInflige(a.joueur ? 'Vous' : nom(a), et.k).replace('Vous saigne', 'Vous saignez').replace('Vous brûle', 'Vous brûlez').replace('Vous est', 'Vous êtes') });
    this.verifier();
  };
  P.boire = function (j, coupe) {
    const v0 = M.lancer(j.joueur ? POTION : POTION_DEF, this.rng); j.potion--; this.potions[j.i]++;
    let v = coupe ? 0 : (ET() ? ET().soin(j, v0) : v0); v = Math.min(v, j.pvMax - j.pv); j.pv += v;
    this.emit({ t: 'soin', src: j.i, cib: j.i, v, txt: coupe ? (j.joueur ? 'Vous portez la fiole à vos lèvres… ' : nom(j) + ' porte sa fiole à ses lèvres… ') + 'Entaille ! Le flacon vole en éclats.' : (j.joueur ? 'Vous buvez votre élixir' : nom(j) + ' boit son élixir') + ' : +' + v + ' PV.' });
  };
  P.executer = function (j, k) {
    const a = this.adv(j), contre = !j.joueur && this.lecture && this.lecture.res === 'parfait' && this.lecture.coup === k ? true : false;
    if (k === 'garde') { if (contre) { this.emit({ t: 'garde', src: j.i, txt: nom(j) + ' lève sa garde… Brise-garde ! Elle vole en éclats.' }); return; }
      j.garde = true; j.kiki.gardes++; this.emit({ t: 'garde', src: j.i, txt: (j.joueur ? 'Vous vous mettez' : nom(j) + ' se met') + ' en garde (DEF +' + GARDE + ').' }); return; }
    if (k === 'potion') { this.boire(j, contre); return; }
    if (contre) { j.kiki.coups++; if (k === 'special') j.spe = false;
      this.emit({ t: 'att', src: j.i, cib: a.i, touche: false, deg: 0, d: 0, contre: true, txt: k === 'special' ? nom(j) + ' lance son attaque spéciale… Dissipation ! Les runes s’éteignent.' : nom(j) + ' frappe… Bouclier ! Vous parez le coup.' }); return; }
    if (k === 'special') { j.spe = false; this.frapper(j, true); } else this.frapper(j, false);
  };
  P.verifier = function () {
    const ko = this.j.find(j => j.pv <= 0); if (!ko || this.finManche) return;
    const g = this.adv(ko); g.manches++; this.finManche = true;
    this.emit({ t: 'ko', cib: ko.i, txt: (ko.joueur ? 'Vous mettez' : nom(ko) + ' met') + ' un genou à terre : manche ' + this.manche + ' pour ' + (g.joueur ? 'vous' : nom(g)) + ' !' });
    if (g.manches >= 2) { this.fin = g.joueur ? 'victoire' : 'defaite'; this.emit({ t: 'fin', res: this.fin, score: this.j.map(j => j.manches), txt: this.fin === 'victoire' ? 'La foule se lève : victoire ' + g.manches + ' à ' + ko.manches + ' !' : 'Défaite ' + ko.manches + ' à ' + g.manches + '. La foule salue les deux mages.' }); }
  };
  // début du tour : la garde tombe, les états blessent, l'attaque spéciale peut se recharger
  P.debutTour = function (j) {
    j.garde = false; this.emit({ t: 'tour', qui: j.i, txt: '' });
    if (ET()) ET().debut(j, this.rng).forEach(x => { if (j.pv <= 0) return; j.pv = Math.max(0, j.pv - x.deg); this.emit({ t: 'etat', cib: j.i, k: x.k, deg: x.deg, txt: ET().txtTick(j.joueur ? 'Vous' : nom(j), x.k, x.deg) }); this.verifier(); });
    if (this.finManche || this.fin) return;
    if (!j.spe) { const d = 1 + Math.floor(this.rng() * 6), ok = d === 6; if (ok) j.spe = true;
      this.emit({ t: 'd6', src: j.i, d, ok, txt: (j.joueur ? 'Vous lancez' : nom(j) + ' lance') + ' le d6 de recharge : ' + d + (ok ? ' — attaque spéciale rechargée !' : ' — pas encore.') }); }
  };
  P.finTour = function (j) { if (ET()) ET().fin(j); };
  P.tourIA = function (j) {
    this.debutTour(j); if (this.finManche || this.fin) return;
    let act = this.plan && this.possible(j, this.plan.type) ? this.plan : this.decider(j); this.plan = null;
    if (act.erreur) this.emit({ t: 'hesite', src: j.i, txt: HESITE[Math.floor(this.rng() * HESITE.length)] });
    this.executer(j, act.type); this.lecture = this.lecture && this.lecture.av ? { av: true } : null; this.finTour(j);
  };
  // tour du joueur : faut-il OBSERVER (1 tour sur 2) ? → le coup suivant de l'adversaire est décidé maintenant
  P.observable = function () { return this.attente && !this.lu && this.tourJ % 2 === 0; };
  P.preparerObservation = function () { const a = this.j[1]; this.plan = this.decider(a); if (!this.possible(a, this.plan.type)) this.plan = { type: 'attaquer' }; return { coup: this.plan.type, picto: COUPS[this.plan.type].picto, indice: this.t === 0 ? INDICE[this.plan.type] : null }; };
  // résultat du mini-jeu : 'parfait' (bonne parade dans la zone dorée), 'bon' (bonne parade hors zone), 'rate' (mauvaise), 'retard' (temps écoulé)
  P.observer = function (res) {
    if (!this.attente || this.lu) return null; this.lu = true; this.obs[res]++; const coup = this.plan ? this.plan.type : 'attaquer', C = COUPS[coup];
    if (res === 'parfait') { this.lecture = { res, coup, av: AV_PARFAIT }; this.emit({ t: 'obs', res, coup, txt: 'Vous lisez son jeu : ' + C.lit + '. Son prochain coup sera contré.' }); }
    else if (res === 'bon') { this.lecture = { res, coup, av: true }; this.emit({ t: 'obs', res, coup, txt: 'Bien vu, ' + C.va + ', mais votre parade arrive trop tôt ou trop tard. Vous gardez l’ascendant : +' + LU_ATQ + ' à votre prochaine attaque.' }); }
    else { this.echecs++; const risque = Math.min(PERTE_MAX, PERTE_TOUR * (this.echecs - 1)), perdu = risque > 0 && this.rng() < risque;
      this.emit({ t: 'obs', res, coup, risque, perdu, txt: (res === 'retard' ? 'Vous avez trop hésité.' : 'Mauvaise lecture : ' + C.prep + '.') + (perdu ? ' Déséquilibré, vous perdez votre tour !' : risque ? ' (risque de perdre son tour : ' + Math.round(risque * 100) + ' %)' : '') });
      if (perdu) { this.obs.perdus++; this.attente = false; this.tourJ++; this.finTour(this.j[0]); return this.avancer(); } }
    return this.evts.splice(0);
  };
  P.avancer = function () {
    let garde = 0;
    while (!this.fin && garde++ < 80) {
      if (this.finManche || !this.manche) { this.finManche = false; this.nouvelleManche(); }
      this.pos++; if (this.pos >= this.ordre.length) { this.pos = 0; this.tour++; if (this.tour > TOURS_MAX) { this.fin = 'defaite'; this.emit({ t: 'fin', res: 'defaite', txt: 'Le juge arrête le duel : temps écoulé.' }); break; } this.emit({ t: 'round', n: this.tour }); }
      const j = this.j[this.ordre[this.pos]];
      if (!j.joueur) { this.tourIA(j); continue; }
      this.debutTour(j); if (this.finManche || this.fin) continue;
      this.attente = true; this.lu = false;
      if (this.t === 0 && this.tourJ % 2 === 0) { /* l'indice est donné par preparerObservation (UI) */ }
      this.emit({ t: 'a-vous', txt: '' }); break;
    }
    return this.evts.splice(0);
  };
  P.demarrer = function () { return this.avancer(); };
  // action du joueur : 'attaquer' | 'garde' | 'special' | 'potion'
  P.jouer = function (k) {
    const moi = this.j[0]; if (this.fin || !this.attente || !this.possible(moi, k)) return null;
    this.attente = false; this.tourJ++; this.executer(moi, k); this.finTour(moi); if (this.fin) return this.evts.splice(0); return this.avancer();
  };
  // bilan pour l'historique et les statistiques
  P.bilan = function () { return { manches: this.j.map(j => j.manches), tours: this.tour, obs: Object.assign({}, this.obs), potions: this.potions.slice(), deg: this.j.map(j => j.kiki.deg) }; };

  // ---- défenses (chez le DÉFENSEUR, à sa visite) : duels reçus pas encore comptés → cote, Insignes, statistiques ----
  // duels = [{ id, gagne (l'attaquant a gagné ?), dD }] ; t = tranche du défenseur ; s = clé de semaine
  function agregerDefenses(A, duels, s, t) {
    const g = { ins: 0, cote: 0, tenues: 0, tombees: 0 };
    duels.forEach(d => { if (A.vus[d.id]) return; A.vus[d.id] = 1;
      if (d.gagne) { A.st.dd++; g.tombees++; }
      else { A.st.dv++; g.tenues++; const n = insignes(A, s, t, 'def'); g.ins += n; const c = Math.max(0, Math.min(K, +d.dD || 0)); A.cote += c; g.cote += c; } });
    return g;
  }
  // identifiant du duel : une seule VICTOIRE classée par jour et par adversaire (les règles Firestore refusent la 2e)
  const idDuel = (att, def, jour, gagne, ts) => att + '_' + def + '_' + jour + '_' + (gagne ? 'v' : String(ts));

  // ============ accès Firebase (navigateur seulement) ============
  const colJ = () => root.CHANNEL.col('joutes'), colD = () => root.CHANNEL.col('duels');
  async function lireJoute(uid) { const x = await root.getDoc(root.doc(root.db, colJ(), uid)); return x.exists() ? Object.assign({ uid }, x.data()) : null; }
  async function ecrireJoute(uid, o) { const c = Object.assign({}, o); delete c.uid; await root.setDoc(root.doc(root.db, colJ(), uid), c, { merge: true }); }
  async function listeJoutes(saison, t) {
    const w = [root.where('saison', '==', saison)].concat(t == null ? [] : [root.where('t', '==', t)]);
    const r = await root.getDocs(root.query(root.collection(root.db, colJ()), ...w, root.limit(t == null ? 80 : 40)));
    return r.docs.map(d => Object.assign({ uid: d.id }, d.data()));
  }
  async function ecrireDuel(id, d) { await root.setDoc(root.doc(root.db, colD(), id), d); }
  async function duelsRecus(uid, saison) { const r = await root.getDocs(root.query(root.collection(root.db, colD()), root.where('def', '==', uid), root.where('saison', '==', saison), root.limit(300))); return r.docs.map(d => Object.assign({ id: d.id }, d.data())); }
  async function mesDuels(uid, saison) { const r = await root.getDocs(root.query(root.collection(root.db, colD()), root.where('att', '==', uid), root.where('saison', '==', saison), root.limit(300))); return r.docs.map(d => Object.assign({ id: d.id }, d.data())); }

  const API = { TRANCHES, LIGUES, COTE0, K, DUELS_JOUR, REVANCHE_MS, ESPION, MARGE_DEF, STYLES, COUPS, INDICE, HESITE, PV_MULT,
    tranche, ligue, puissanceArene, statsGrav, reduction, cote, vide, norm, fusion, journee, semaine, entree, dispo, trier, majDefense, insignes, agregerDefenses, idDuel, Duel,
    lireJoute, ecrireJoute, listeJoutes, ecrireDuel, duelsRecus, mesDuels };
  root.DjArene = API;
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
