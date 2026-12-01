// Contrôle du catalogue data/objets.js (chantier Objets MCC). Lecture seule.
//   node scripts/objets/check-objets.js            → contrôle les objets déjà écrits (pendant les lots)
//   node scripts/objets/check-objets.js --complet  → exige les 464 objets (avant la bascule)
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const ctx = {}; vm.runInNewContext(rd('data/objets.js') + ';this.OBJETS=OBJETS;this.OBJETS_META=OBJETS_META;', ctx);
const { OBJETS, OBJETS_META: M } = ctx;
const loots = new Function(rd('data.js') + ';return loots;')();
const prive = p => { try { return JSON.parse(rd('data/_prive/' + p)); } catch (e) { return null; } };
const corr = prive('correspondance.json'), lexA = prive('lexique-ancien.json') || {};
const complet = process.argv.includes('--complet');
const err = [], warn = [], E = (o, m) => err.push((o && o.id || '?') + ' : ' + m);

// Anciens noms propres : mots à majuscule hors 1er mot des anciens noms + clés du lexique privé + liste manuelle
const COMMUNS = new Set(['Âmes', 'Royaume', 'Nature', 'Main', 'Chapitres', 'Pilon', 'Canari', 'Féerie']);   // majuscules d'anciens noms qui ne sont PAS des noms propres
const MANUEL = ['Mordenkainen', 'Bigby', 'Tenser', 'Otiluke', 'Leomund', 'Drawmij', 'Nolzur', 'Quaal', 'Heward', 'Murlynd', 'Otto', 'Strahd', 'Barovie', 'Vecna', 'Kas', 'Tiamat', 'Bahamut', 'Waterdeep', 'Eauprofonde', 'Baba Yaga', 'Keoghtom', 'Daern', 'Kwalish', 'Zarovich', 'Eva', 'Luba', 'Gisombre', 'Grisombre'];
const anciensPropres = new Set(MANUEL.concat(Object.keys(lexA).filter(k => k !== '_doc')));
loots.forEach(l => l.split('|')[0].split(/[\s'’-]+/).slice(1).forEach(w => { if (/^[A-ZÀ-Ý][a-zà-ÿ]{2,}$/.test(w) && !COMMUNS.has(w)) anciensPropres.add(w); }));
const anciensNoms = new Set(loots.map(l => l.split('|')[0].toLowerCase()));
const reMot = w => new RegExp('(^|[^a-zà-ÿ])' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '($|[^a-zà-ÿ])', 'i');
const propresRe = [...anciensPropres].map(w => [w, reMot(w)]);

const ids = new Set(), noms = new Set(), corrIds = new Set(corr ? Object.values(corr.objets).map(o => o.id) : []);
const RAR = ['C', 'PC', 'R', 'TR', 'L', 'A'], parR = {}; RAR.forEach(r => parR[r] = 0);
OBJETS.forEach(o => {
  if (!/^obj-\d{4}$/.test(o.id)) E(o, 'id invalide'); if (ids.has(o.id)) E(o, 'id en double'); ids.add(o.id);
  if (!o.nom) E(o, 'nom manquant'); const n = (o.nom || '').toLowerCase();
  if (noms.has(n)) E(o, 'nom en double : ' + o.nom); noms.add(n);
  if (anciensNoms.has(n)) E(o, 'nom identique à un ancien objet : ' + o.nom);
  if (!RAR.includes(o.rarete)) E(o, 'rareté invalide'); else parR[o.rarete]++;
  if (!M.TYPES.includes(o.type)) E(o, 'type invalide : ' + o.type);
  if (!M.USAGES.includes(o.usage)) E(o, 'usage invalide : ' + o.usage);
  if (o.usage === 'charges' && !(o.charges && o.charges.max > 0)) E(o, 'usage charges sans charges.max');
  if (!(o.harmonisation === true || o.harmonisation === false || typeof o.harmonisation === 'string')) E(o, 'harmonisation invalide');
  if (!o.forme) E(o, 'forme manquante');
  if (!o.resume || o.resume.length > 160) E(o, 'résumé manquant ou trop long (160 max)');
  if (!o.description || o.description.length < 80) E(o, 'description manquante ou trop courte');
  if (!Array.isArray(o.effets) || !o.effets.length) E(o, 'effets vides');
  (o.effets || []).forEach(f => { if (!M.EFFETS_K.includes(f.k)) E(o, 'effet inconnu : ' + f.k); });
  (o.elements || []).forEach(x => { if (!M.ELEMENTS.includes(x)) E(o, 'élément inconnu : ' + x); });
  if (!Array.isArray(o.tags)) E(o, 'tags manquants');
  if (!M.droits[o.droits]) E(o, 'droits manquants');
  const txt = [o.nom, o.resume, o.description, JSON.stringify(o.effets)].join(' ');
  propresRe.forEach(([w, re]) => { if (re.test(txt)) E(o, 'ancien nom propre restant : ' + w); });
  if (!fs.existsSync(path.join(ROOT, 'data/svg', o.id + '.svg'))) E(o, 'SVG manquant');
  if (M.SLOTS) {                                                   // schéma 2 (QUÊTES) : bloc quete généré par gen-quete.js
    const q = o.quete;
    if (!q) E(o, 'bloc quete manquant (lancer scripts/objets/gen-quete.js)');
    else {
      if (!M.SLOTS.includes(q.slot)) E(o, 'quete.slot invalide : ' + q.slot);
      if (q.ecole !== null && !M.ECOLES.includes(q.ecole)) E(o, 'quete.ecole invalide : ' + q.ecole);
      if (!Array.isArray(q.traits) || q.traits.length > 4 || q.traits.some(t => !M.TRAITS.includes(t))) E(o, 'quete.traits invalides : ' + q.traits);
    }
  }
  const ancien = +o.id.slice(4) <= loots.length;   // obj-0001..0464 = anciens objets ; au-delà = nouveaux (variantes +N, etc.), sans correspondance
  if (corr && ancien && !corrIds.has(o.id)) E(o, 'absent de la correspondance');
  if (!ancien && corrIds.has(o.id)) E(o, 'objet nouveau présent dans la correspondance');
  if (corr) { const src = Object.values(corr.objets).find(c => c.id === o.id); if (src && src.rarete !== o.rarete) E(o, 'rareté différente de l\'original (' + src.rarete + ')'); }
});
if (!corr) warn.push('data/_prive/correspondance.json introuvable (contrôle de correspondance sauté)');
if (complet) { const manquants = loots.map((l, i) => 'obj-' + String(i + 1).padStart(4, '0')).filter(id => !ids.has(id)); if (manquants.length) err.push('anciens objets manquants : ' + manquants.length); }
const nouveaux = OBJETS.filter(o => +o.id.slice(4) > loots.length).length;

console.log('Objets : ' + OBJETS.length + ' (' + loots.length + ' anciens recréés + ' + nouveaux + ' nouveaux)  ·  ' + RAR.map(r => r + ' ' + parR[r]).join('  '));
console.log('Anciens noms propres surveillés : ' + anciensPropres.size);
warn.forEach(w => console.log('⚠ ' + w));
if (err.length) { err.forEach(e => console.log('✗ ' + e)); console.log(err.length + ' erreur(s)'); process.exit(1); }
console.log('✓ OK');
