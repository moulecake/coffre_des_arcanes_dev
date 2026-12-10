// ============================================================
// REGISTRE DE LA TOUR (Défis, phase 3b, 2026-12-02) — engager le mage d'un autre joueur dans la Fosse. Conception : CONCEPTION_QUETES.md §34.
//  • Fiche publique : mages/{uid} (ptu_mages en PTU), écrite par SON propriétaire seulement : nom, école, rang, panoplie Fosse (ids d'objets),
//    trait choisi, Puissance, semaine d'inscription, dernière visite, compteurs (Meneur / Allié / engagé cette semaine), notes ★.
//    Les stats de combat ne sont JAMAIS lues telles quelles : l'engageur les recalcule à partir des ids d'objets (moteur.js).
//  • Engagement : mages/{uid}/eng/{engageur_jour} = { par, jour, ts, niv } créé par l'ENGAGEUR (1 fois par jour et par mage), puis { note: 1-5 }
//    ajoutée une seule fois après le combat. Le propriétaire relit ses engagements récents à sa visite : compteurs, notes, paiement
//    (1 fragment par jour engagé, puis quelques PO plafonnées).
//  • Inscription OBLIGATOIRE chaque semaine pour entrer dans la Fosse (= partager son mage). DÉMOTIVÉ : plus de 24 h sans visite (sauf le jour
//    d'inscription) → −15 % en PvE quand il est engagé ; une visite retire le statut.
// Logique pure en tête (testable en Node) ; accès Firebase dans la 2e moitié (fonctions exposées sur window par index.html).
// ============================================================
(function (root) {
  'use strict';
  const H = 3600e3, J = 24 * H;
  const DEMOTIVE_MS = 24 * H, DEMOTIVE = 0.85, ECART_NOTES = 0.25, NOTES_POUR_EFFACER = 3, PO_ENGAGEMENT = 15, PO_JOUR_MAX = 60;
  const jourCle = t => { const d = new Date(t); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
  const signature = (eq, besace) => Object.keys(eq || {}).sort().map(k => k + ':' + eq[k]).concat((besace || []).slice().sort()).join(',');

  // ---- statut d'une fiche ----
  const inscrit = (fp, sem) => !!fp && fp.sem === sem;
  const demotive = (fp, now) => !!fp && !!fp.vu && now - fp.vu > DEMOTIVE_MS && jourCle(fp.ins || 0) !== jourCle(now);
  const moyenne = n => n && n.n ? n.s / n.n : null;
  const ecart = fp => !!fp && fp.pNotes > 0 && Math.abs((fp.p || 0) - fp.pNotes) / fp.pNotes > ECART_NOTES;   // ⚠ équipement très changé depuis les notes

  // ---- tri du Registre : favoris, puis motivés, puis Puissance proche du conseil du niveau ----
  function trier(liste, favoris, conseil, now) {
    const fav = new Set(favoris || []);
    return liste.slice().sort((a, b) => (fav.has(b.uid) - fav.has(a.uid)) || (demotive(a, now) - demotive(b, now)) || (Math.abs((a.p || 0) - conseil) - Math.abs((b.p || 0) - conseil)));
  }
  // ---- fiche de combat d'un mage engagé (recalculée ici) : Démotivé = −15 % ----
  function ficheDe(f, demot) {
    if (!demot) return f; const g = Object.assign({}, f, { traits: new Set(f.traits) });
    g.atq = Math.round(f.atq * DEMOTIVE); g.def = 10 + Math.round((f.def - 10) * DEMOTIVE); g.pvMax = g.pv = 15 + Math.round((f.pvMax - 15) * DEMOTIVE); g.demotive = true; return g;
  }
  // ---- traits proposés à l'inscription : ceux de l'équipement (2-3 maximum, les plus « utiles » d'abord) ----
  const PRIORITE = ['lumiere', 'feu', 'foudre', 'force_brute', 'vision', 'detection', 'acide', 'froid', 'radiant'];
  const traitsProposes = f => [...f.traits].sort((a, b) => ((PRIORITE.indexOf(a) + 99) % 99) - ((PRIORITE.indexOf(b) + 99) % 99)).slice(0, 3);

  // ---- agrégation chez le PROPRIÉTAIRE : ses engagements récents → compteurs, notes, paiement ----
  // R = D.defis.reg = { vus: { engId: 1 }, payes: { jour: { fr, po } } } ; engs = [{ id, par, jour, note }] ; fp = sa fiche publique (modifiée)
  function agreger(R, engs, fp, now) {
    const sem = fp.sem, gains = { fr: 0, po: 0 }; R.vus = R.vus || {}; R.payes = R.payes || {}; R.notes = R.notes || {};
    engs.forEach(e => {
      if (!R.vus[e.id]) { R.vus[e.id] = 1; fp.allie = (fp.allie || 0) + 1; if (e.sem === sem) fp.semN = (fp.semN || 0) + 1;
        if (e.ecart) return;   // engagement en « écart » (meneur trop fort pour le niveau) : compté, mais jamais payé ni noté
        const P = R.payes[e.jour] = R.payes[e.jour] || { fr: 0, po: 0 };
        if (!P.fr) { P.fr = 1; gains.fr++; } else { const po = Math.min(PO_ENGAGEMENT, PO_JOUR_MAX - P.po); if (po > 0) { P.po += po; gains.po += po; } } }
      if (!e.ecart && e.note >= 1 && e.note <= 5 && !R.notes[e.id]) { R.notes[e.id] = 1;
        fp.notes = { s: ((fp.notes && fp.notes.s) || 0) + e.note, n: ((fp.notes && fp.notes.n) || 0) + 1 };
        fp.notesEq = { s: ((fp.notesEq && fp.notesEq.s) || 0) + e.note, n: ((fp.notesEq && fp.notesEq.n) || 0) + 1 };
        if (ecart(fp)) { fp.nDepuis = (fp.nDepuis || 0) + 1; if (fp.nDepuis >= NOTES_POUR_EFFACER) { fp.pNotes = fp.p; fp.nDepuis = 0; } } else if (!fp.pNotes) fp.pNotes = fp.p; }
    });
    // ménage : on oublie les engagements de plus de 30 jours
    const lim = jourCle(now - 30 * J); Object.keys(R.payes).forEach(j => { if (j < lim) delete R.payes[j]; });
    return gains;
  }
  // mise à jour de la fiche publique avec l'équipement du moment (la note de l'équipement repart de zéro s'il a changé)
  function majFiche(fp, m, now) {
    const sig = signature(m.eq, m.besace);
    if (fp.sig && fp.sig !== sig) { fp.notesEq = { s: 0, n: 0 }; }
    Object.assign(fp, { nom: m.nom, ecole: m.ecole || null, rang: m.rang || 1, eq: m.eq, besace: m.besace, p: m.p, vu: now, sig, v: 1 });
    if (m.app) fp.app = m.app;   // apparences publiées (bannière, titre, dé) : Livret et combats
    if (fp.semN && fp.semSem !== fp.sem) { fp.semN = 0; } fp.semSem = fp.sem;
    if (!fp.pNotes && fp.notes && fp.notes.n) fp.pNotes = m.p;
    return fp;
  }
  // texte à partager (brut ou Discord coloré ANSI : le caractère d'échappement est le vrai \u001b)
  function partage(fp, objets, discord) {
    const E = '\u001b[', c = (code, t) => discord ? E + code + 'm' + t + E + '0m' : t, note = moyenne(fp.notes);
    const L = [c('1;33', '✦ ' + fp.nom) + ' — ' + (fp.ecoleNom || 'sans école') + ' · Rang ' + (fp.rang || 1) + ' · Puissance ' + c('1;36', String(fp.p || 0)), c('2;37', '─────────────────────────────')];
    const RAR = { C: '0;37', PC: '0;32', R: '0;36', TR: '0;35', L: '0;33', A: '0;31' };
    Object.keys(fp.eq || {}).forEach(k => { const o = objets[fp.eq[k]]; if (o) L.push(c('0;34', '• ' + (fp.slots && fp.slots[k] || k) + ' :') + ' ' + o.nom + ' ' + c(RAR[o.rarete] || '0;37', '[' + o.rarete + ']')); });
    (fp.besace || []).forEach(id => { const o = objets[id]; if (o) L.push(c('0;34', '• Besace :') + ' ' + o.nom + ' ' + c(RAR[o.rarete] || '0;37', '[' + o.rarete + ']')); });
    L.push(c('2;37', '─────────────────────────────'));
    L.push(c('0;32', 'Trait :') + ' ' + (fp.trait || '—') + (note ? ' · ' + c('0;33', '★ ' + note.toFixed(1).replace('.', ',')) + ' (' + fp.notes.n + ' note' + (fp.notes.n > 1 ? 's' : '') + ')' : ''));
    L.push(c('2;37', 'Le Coffre des Arcanes — Livret d’Académie'));
    return discord ? '```ansi\n' + L.join('\n') + '\n```' : L.join('\n');
  }

  // ============ accès Firebase (navigateur seulement) ============
  const col = () => root.CHANNEL.col('mages');
  const refMage = uid => root.doc(root.db, col(), uid);
  async function lireFiche(uid) { const s = await root.getDoc(refMage(uid)); return s.exists() ? Object.assign({ uid }, s.data()) : null; }
  async function ecrireFiche(uid, fp) { const o = Object.assign({}, fp); delete o.uid; await root.setDoc(refMage(uid), o, { merge: true }); }
  async function liste(sem) {   // mages inscrits cette semaine (au plus 60)
    const q = root.query(root.collection(root.db, col()), root.where('sem', '==', sem), root.limit(60)), r = await root.getDocs(q);
    return r.docs.map(d => Object.assign({ uid: d.id }, d.data()));
  }
  async function engager(uid, par, jour, niv, sem, ecart) { await root.setDoc(root.doc(root.db, col(), uid, 'eng', par + '_' + jour), { par, jour, ts: Date.now(), niv, sem, ecart: !!ecart }); }
  async function noter(uid, par, jour, note) { await root.setDoc(root.doc(root.db, col(), uid, 'eng', par + '_' + jour), { note }, { merge: true }); }
  async function mesEngagements(uid, depuis) {
    const q = root.query(root.collection(root.db, col(), uid, 'eng'), root.where('jour', '>=', depuis), root.limit(200)), r = await root.getDocs(q);
    return r.docs.map(d => Object.assign({ id: d.id }, d.data()));
  }

  root.DjRegistre = { DEMOTIVE, PO_ENGAGEMENT, PO_JOUR_MAX, jourCle, signature, inscrit, demotive, moyenne, ecart, trier, ficheDe, traitsProposes, agreger, majFiche, partage,
    lireFiche, ecrireFiche, liste, engager, noter, mesEngagements };
  if (typeof module !== 'undefined') module.exports = root.DjRegistre;
})(typeof window !== 'undefined' ? window : globalThis);
