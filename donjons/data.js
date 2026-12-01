// ============================================================
// DONJONS — COUCHE DE DONNÉES (D1, 2026-12-01). Logique pure : aucun DOM, aucun Firebase (testable en Node : scripts/tests/test-donjons-data.js).
// Même modèle que le Clicker : la page Donjons écrit SON champ « donjons » dans players/{uid} (jamais « state », réservé à syncState du Coffre) :
//   players/{uid}.donjons = { json: JSON.stringify(D), earned: fragments gagnés au total, rev, ts }
// Le Coffre récupère les fragments par un PONT idempotent : earned − state.donjonsClaimed (comme clickerEarned / clickerClaimed).
//
// Règles de fusion (deux appareils, ou cloud modifié entre lecture et écriture) — un gain n'est JAMAIS perdu :
//  • CROISSANTS (max / union) : fr.earned, record, best (Bestiaire : max par créature et par champ), tutoFait, st (statistiques), cdRed.
//  • RECHARGES PAR EXEMPLAIRE : cd[id] = [fins en ms] (une par copie épuisée). Un joueur qui possède un objet en N exemplaires peut en équiper
//    plusieurs, et utiliser les copies encore chargées quand une autre se recharge. Fusion : copie par copie, les fins les plus TARDIVES.
//  • JOURNÉE : essais du jour = max, quotidien fait = OU (même jour local) ; un jour plus récent remplace l'ancien.
//  • FUSION À 3 VOIES quand on connaît B = dernier état synchronisé par CET appareil : compteurs additifs = C + (L − B) (bourse PO/TP/fioles/appeaux,
//    fragments gagnés, rencontres et victoires du Bestiaire) → les gains ET les dépenses des deux appareils s'additionnent (comme le Coffre).
//    Sans B (premier chargement) : max pour les gains, la version la plus récente pour la bourse.
//  • MODIFIABLES (équipement, besace, sets, verrous, appeau armé, couleur du dé) : la version la plus RÉCENTE (ts) gagne.
// Calendrier : SAISON_DEBUT (à fixer au lancement) → chapitre (1 semaine) et jour ; avant cette date, chapitre 1 jour 1.
// ============================================================
(function (root) {
  'use strict';
  const V = 1;
  const SAISON = { n: 1, debut: null, chapitres: 4 };   // ★ debut = 'AAAA-MM-JJ' (lundi de lancement de la Saison 1), à fixer au lancement
  const PRIX = { fragment: 150, tp: 50, fiole: 15, appeau: 150 };
  const REPAR = { C: 4, PC: 6, R: 10, TR: 18, L: 30, A: 50 };   // PO par objet pour accélérer la recharge (÷2 ; ÷3 = ×1,8)
  const RECHARGE_MS = 24 * 3600e3, ESSAIS_ENTRAINEMENT = 3, SETS_MAX = 8;

  const jourCle = t => { const d = new Date(t); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };   // date LOCALE AAAA-MM-JJ
  function vide(now) {
    return { v: V, ts: now || 0, rev: 0, eq: {}, besace: [], sets: [], lk: {}, po: 0, tp: 0, fioles: 0, appeaux: 0, appeauArme: null, deCouleur: 'neutre',
      best: {}, cd: {}, cdRed: {}, record: 0, jour: { d: '', essais: 0, quotidien: false }, fr: { earned: 0 }, tutoFait: false, st: {} };
  }
  // remet d'aplomb un état lu (ancien format, champ manquant, JSON abîmé) sans jamais perdre de progression
  function norm(D) {
    const b = vide(0); if (!D || typeof D !== 'object') return b;
    Object.keys(b).forEach(k => { if (D[k] == null || typeof D[k] !== typeof b[k] || Array.isArray(b[k]) !== Array.isArray(D[k])) D[k] = b[k]; });
    if (!(D.fr.earned >= 0)) D.fr.earned = 0;
    ['po', 'tp', 'fioles', 'appeaux', 'record'].forEach(k => { D[k] = Math.max(0, Math.floor(+D[k] || 0)); });
    if (D.sets.length > SETS_MAX) D.sets = D.sets.slice(0, SETS_MAX);
    if (D.besace.length > 3) D.besace = D.besace.slice(0, 3);
    Object.keys(D.cd).forEach(id => { const v = D.cd[id]; D.cd[id] = (Array.isArray(v) ? v : [v]).filter(t => typeof t === 'number' && t > 0).sort((a, b) => b - a); if (!D.cd[id].length) delete D.cd[id]; });
    return D;
  }
  const maxObj = (a, b) => { const o = Object.assign({}, a || {}); Object.entries(b || {}).forEach(([k, v]) => { o[k] = typeof v === 'number' ? Math.max(o[k] || 0, v) : (o[k] != null ? o[k] : v); }); return o; };
  function fusionBest(a, b) {
    const o = {}; new Set([...Object.keys(a || {}), ...Object.keys(b || {})]).forEach(k => {
      const x = (a || {})[k] || {}, y = (b || {})[k] || {}; o[k] = { r: Math.max(x.r || 0, y.r || 0), v: Math.max(x.v || 0, y.v || 0), a: Math.max(x.a || 0, y.a || 0) };
    }); return o;
  }
  function fusionSt(a, b) {   // statistiques : { c: {clé: n}, d: {jour: {clé: n}} } → max par clé
    a = a || {}; b = b || {}; const d = {};
    new Set([...Object.keys(a.d || {}), ...Object.keys(b.d || {})]).forEach(j => { d[j] = maxObj((a.d || {})[j], (b.d || {})[j]); });
    return { c: maxObj(a.c, b.c), d };
  }
  // fusion de deux états : L (local) et C (cloud). Résultat : rev = max + 1 côté appelant, ts = max.
  function fusion(L, C, B) {
    L = norm(L); C = norm(C); B = B ? norm(B) : null;
    const R = L.ts >= C.ts ? L : C, M = JSON.parse(JSON.stringify(R));   // base = le plus récent (champs modifiables)
    const delta = (l, c, b) => Math.max(0, c + (l - b));
    if (B) {
      M.fr = { earned: Math.max(C.fr.earned, delta(L.fr.earned, C.fr.earned, B.fr.earned)) };
      ['po', 'tp', 'fioles', 'appeaux'].forEach(k => { M[k] = delta(L[k], C[k], B[k]); });
      M.best = fusionBest(L.best, C.best);
      Object.keys(M.best).forEach(id => { const l = L.best[id] || {}, c = C.best[id] || {}, b = B.best[id] || {};
        M.best[id].r = Math.max(M.best[id].r, delta(l.r || 0, c.r || 0, b.r || 0)); M.best[id].v = Math.max(M.best[id].v, delta(l.v || 0, c.v || 0, b.v || 0)); });
    } else { M.fr = { earned: Math.max(L.fr.earned, C.fr.earned) }; M.best = fusionBest(L.best, C.best); }
    M.record = Math.max(L.record, C.record);
    M.tutoFait = L.tutoFait || C.tutoFait;
    M.st = fusionSt(L.st, C.st);
    M.cd = {}; new Set([...Object.keys(L.cd), ...Object.keys(C.cd)]).forEach(id => { const a = L.cd[id] || [], b = C.cd[id] || [], n = Math.max(a.length, b.length);
      M.cd[id] = Array.from({ length: n }, (_, i) => Math.max(a[i] || 0, b[i] || 0)).filter(Boolean); });   // listes triées (fin la plus tardive d'abord) : copie par copie
    M.cdRed = maxObj(L.cdRed, C.cdRed);
    const jl = L.jour, jc = C.jour;
    M.jour = jl.d === jc.d ? { d: jl.d, essais: Math.max(jl.essais, jc.essais), quotidien: jl.quotidien || jc.quotidien } : (jl.d > jc.d ? Object.assign({}, jl) : Object.assign({}, jc));
    M.ts = Math.max(L.ts, C.ts); M.rev = Math.max(L.rev, C.rev);
    return M;
  }
  // ---- journée, calendrier, recharges ----
  function journee(D, now) { const d = jourCle(now); if (D.jour.d !== d) D.jour = { d, essais: 0, quotidien: false }; return D.jour; }
  function calendrier(now) {
    if (!SAISON.debut) return { saison: SAISON.n, chapitre: 1, jour: 1, avant: true };
    const j = Math.floor((new Date(jourCle(now)) - new Date(SAISON.debut)) / 864e5);
    if (j < 0) return { saison: SAISON.n, chapitre: 1, jour: 1, avant: true };
    const c = Math.floor(j / 7) + 1;
    return { saison: SAISON.n, chapitre: Math.min(SAISON.chapitres, c), jour: c > SAISON.chapitres ? 7 : j % 7 + 1, fini: c > SAISON.chapitres };
  }
  const fins = (D, id, now) => (D.cd[id] || []).filter(t => t > now);
  const enRecharge = (D, id, now) => fins(D, id, now).length;                                         // copies épuisées en ce moment
  const resteMs = (D, id, now) => Math.max(0, ...fins(D, id, now).map(t => t - now));               // la plus longue attente
  const prochaineMs = (D, id, now) => { const f = fins(D, id, now); return f.length ? Math.min(...f) - now : 0; };   // la 1re copie qui revient
  // ids : une entrée PAR copie utilisée (le même id deux fois = deux exemplaires épuisés)
  function mettreEnRecharge(D, ids, now) { ids.forEach(id => { D.cd[id] = fins(D, id, now).concat(now + RECHARGE_MS).sort((a, b) => b - a); delete D.cdRed[id]; }); }
  // accélérer : UNE fois par objet ; « tout l'équipement » = seulement les objets pas encore accélérés (les autres gardent leur décompte)
  function accelerer(D, objets, div, now) {
    const vus = new Set(), liste = objets.filter(o => !vus.has(o.id) && vus.add(o.id) && enRecharge(D, o.id, now) > 0 && !D.cdRed[o.id]);
    const cout = Math.round(liste.reduce((x, o) => x + (REPAR[o.rarete] || 10) * enRecharge(D, o.id, now), 0) * (div === 3 ? 1.8 : 1));   // prix par exemplaire épuisé
    if (!liste.length || D.po < cout) return { ok: false, cout };
    D.po -= cout; liste.forEach(o => { D.cd[o.id] = fins(D, o.id, now).map(t => now + Math.ceil((t - now) / div)); D.cdRed[o.id] = div; });
    return { ok: true, cout, n: liste.length };
  }
  // ---- gains (les seuls chemins qui créent de la valeur) ----
  function gagnerFragments(D, n) { n = Math.max(0, Math.floor(n || 0)); D.fr.earned += n; stat(D, 'fr', n); return n; }
  function gagnerPO(D, n) { n = Math.max(0, Math.floor(n || 0)); D.po += n; stat(D, 'po', n); return n; }
  function acheter(D, k) {   // comptoir : PO → fragment / TP / fiole / appeau
    const p = PRIX[k]; if (!p || D.po < p) return false; D.po -= p;
    if (k === 'fragment') { D.fr.earned += 1; stat(D, 'frAchat'); } else if (k === 'tp') D.tp++; else if (k === 'fiole') D.fioles++; else D.appeaux++;
    stat(D, 'achat.' + k); return true;
  }
  // ---- Bestiaire ----
  function rencontre(D, cid, albinos) { const x = D.best[cid] = D.best[cid] || { r: 0, v: 0, a: 0 }; x.r++; if (albinos) x.a = 1; }
  function victoire(D, cid) { const x = D.best[cid] = D.best[cid] || { r: 0, v: 0, a: 0 }; x.v++; }
  // ---- statistiques (lues par STATS-COFFRE) ----
  function stat(D, k, v, now) { const n = v == null ? 1 : v; D.st.c = D.st.c || {}; D.st.d = D.st.d || {}; D.st.c[k] = (D.st.c[k] || 0) + n;
    const j = jourCle(now || Date.now()); const top = k.split('.')[0]; (D.st.d[j] = D.st.d[j] || {})[top] = (D.st.d[j][top] || 0) + n;
    const ks = Object.keys(D.st.d).sort(); while (ks.length > 60) delete D.st.d[ks.shift()]; }
  // ---- enregistrement : corps du champ « donjons » ----
  const corps = (D, now) => { D.ts = now; D.rev = (D.rev || 0) + 1; return { json: JSON.stringify(D), earned: D.fr.earned, rev: D.rev, ts: now }; };
  const lire = champ => { if (!champ || !champ.json) return null; try { return norm(JSON.parse(champ.json)); } catch (e) { return null; } };

  const api = { V, SAISON, PRIX, REPAR, RECHARGE_MS, ESSAIS_ENTRAINEMENT, SETS_MAX, jourCle, vide, norm, fusion, journee, calendrier, resteMs, prochaineMs, enRecharge, mettreEnRecharge, accelerer,
    gagnerFragments, gagnerPO, acheter, rencontre, victoire, stat, corps, lire };
  root.DjData = api;
  if (typeof module !== 'undefined') module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
