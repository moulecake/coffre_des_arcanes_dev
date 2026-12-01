// Génère le bloc `quete` { slot, ecole, traits } de chaque objet de data/objets.js (projet QUÊTES, CONCEPTION_QUETES.md §1.3).
//   node scripts/objets/gen-quete.js            → écrit les blocs + rapport des cas à relire
//   node scripts/objets/gen-quete.js --rapport  → rapport seul, n'écrit rien
// Règles automatiques (type, forme, effets, éléments, quelques tags sûrs), puis corrections à la main dans quete-manuel.js (prioritaires).
// Les textes des objets ne sont JAMAIS modifiés. École : null par défaut (décision utilisateur) ; seul quete-manuel.js en attribue.
const { lire, ecrire } = require('./ser.js');
const MANUEL = require('./quete-manuel.js');
const { src, OBJETS, META } = lire();
const seul = process.argv.includes('--rapport');

// ---------- Emplacement ----------
const SLOT_FORME = {
  bouclier: 'main_g', arc: 'deux_mains', armure: 'armure', anneau: 'anneau', amulette: 'amulette', collier: 'amulette', croc: 'amulette',
  cape: 'cape', ceinture: 'ceinture', fleche: 'besace'
};
const MAIN_TYPES = ['arme', 'baguette', 'baton', 'sceptre'];
function slotDe(o) {
  if (SLOT_FORME[o.forme]) return SLOT_FORME[o.forme];
  if (o.type === 'anneau') return 'anneau';
  if (o.type === 'armure') return 'armure';
  if (MAIN_TYPES.includes(o.type)) return 'main';
  return 'besace';
}

// ---------- Traits (vocabulaire fermé, 4 max, par ordre de priorité) ----------
const K = o => new Set(o.effets.map(e => e.k));
const T = o => (o.resume + ' ' + o.effets.map(e => (e.v || '')).join(' ')).toLowerCase();   // texte court : résumé + valeurs d'effets (pas la description)
const tag = (o, ...t) => t.some(x => o.tags.includes(x));
const el = (o, ...e) => e.some(x => o.elements.includes(x));
const REGLES = [
  ['deverrouillage', o => o.forme === 'cle' || /serrure|déverrouill|crochet(er|age)|ouvre (toute|les|une) (porte|serrure)/.test(T(o))],
  ['vol', o => tag(o, 'vol') || /(^|[^a-zà-ÿ])(vol|voler|volez|volant|lévit\w*|planer|planez)([^a-zà-ÿé]|$)/.test(T(o))],
  ['nage', o => /\bnag(e|er|ez)\b|respir\w* sous l'eau|sous l'eau/.test(T(o))],
  ['escalade', o => /escalad|grimp|pattes d'araignée|marcher sur les murs|aux parois/.test(T(o))],
  ['vision_nuit', o => o.effets.some(e => e.k === 'vision' && /dans le noir|dans l'obscurité|nocturne|ténèbres magiques/.test((e.v || '').toLowerCase()))],
  ['soin', o => K(o).has('soin')],
  ['anti_magie', o => tag(o, 'anti-magie') || /dissip|contresort|anti-magie|annule (un|la|toute) magie/.test(T(o))],
  ['detection', o => K(o).has('detection') || tag(o, 'divination')],
  ['discretion', o => K(o).has('invisibilite') || tag(o, 'discretion', 'infiltration') || /discrétion|silencieu/.test(T(o))],
  ['communication', o => K(o).has('communication')],
  ['controle', o => K(o).has('controle')],
  ['force_brute', o => /force (portée|de géant)|force \+\d|\+\d force\b|enfonc\w* (une )?porte|briser|brise net|fracass|traverse la pierre/.test(T(o)) || o.effets.some(e => e.k === 'bonus_carac' && /force/i.test(e.v || ''))],
  ['vitesse', o => tag(o, 'vitesse') || /vitesse \+|\+\s?\d+ m de vitesse|vitesse doublée|hâte|courir|\+\s?\d+ m de déplacement/.test(T(o))],
  ['lumiere', o => el(o, 'radiant') || tag(o, 'lumiere') || /lumière|lueur|éclaire|clarté|lumineu/.test(T(o))],
  ['feu', o => el(o, 'feu')],
  ['froid', o => el(o, 'froid')],
  ['foudre', o => el(o, 'foudre', 'tonnerre')],
  ['eau', o => el(o, 'eau')],
  ['ombre', o => el(o, 'ombre')],
  ['protection', o => K(o).has('protection') || K(o).has('resistance') || K(o).has('immunite')]
];
const TRAITS = META.TRAITS;
REGLES.forEach(([t]) => { if (!TRAITS.includes(t)) throw new Error('trait hors vocabulaire : ' + t); });
// ordre d'affichage final = ordre du vocabulaire ; sélection = priorité des REGLES (les plus utiles en donjon d'abord)
function traitsDe(o) { const all = REGLES.filter(([, f]) => f(o)).map(([t]) => t); return { all, garde: all.slice(0, 4).sort((a, b) => TRAITS.indexOf(a) - TRAITS.indexOf(b)) }; }

// ---------- Génération ----------
const rap = { tronques: [], sansTrait: [], besaceProteges: [], manuels: 0 };
const PORTABLES = ['bottes', 'gants', 'casque', 'couronne', 'chapeau', 'masque', 'lunettes', 'lunette', 'bracelet', 'tatouage'];
const nouv = OBJETS.map(o => {
  const tr = traitsDe(o);
  let q = { slot: slotDe(o), ecole: null, traits: tr.garde };
  const m = MANUEL[o.id];
  if (m) { q = Object.assign(q, m); rap.manuels++; }
  if (tr.all.length > 4 && !(m && m.traits)) rap.tronques.push(o.id + ' ' + o.nom + ' : ' + tr.all.join(',') + ' → ' + q.traits.join(','));
  if (!q.traits.length) rap.sansTrait.push(o.id + ' ' + o.rarete + ' ' + o.forme + ' | ' + o.nom);
  if (q.slot === 'besace' && PORTABLES.includes(o.forme)) rap.besaceProteges.push(o.forme);
  // contrôles
  if (!META.SLOTS.includes(q.slot)) throw new Error(o.id + ' slot invalide ' + q.slot);
  if (q.ecole !== null && !META.ECOLES.includes(q.ecole)) throw new Error(o.id + ' école invalide ' + q.ecole);
  if (q.traits.length > 4 || q.traits.some(t => !TRAITS.includes(t))) throw new Error(o.id + ' traits invalides ' + q.traits);
  return Object.assign({}, o, { quete: q });
});

const cnt = f => { const c = {}; nouv.forEach(o => [].concat(f(o)).forEach(v => c[v] = (c[v] || 0) + 1)); return Object.entries(c).sort((a, b) => b[1] - a[1]).map(e => e.join(' ')).join(' · '); };
console.log('Emplacements : ' + cnt(o => o.quete.slot));
console.log('Traits : ' + cnt(o => o.quete.traits));
console.log('Nb de traits par objet : ' + cnt(o => String(o.quete.traits.length)));
console.log('Écoles attribuées : ' + nouv.filter(o => o.quete.ecole).length + ' · corrections manuelles : ' + rap.manuels);
console.log('Portés sans emplacement (→ besace) : ' + rap.besaceProteges.length + ' (' + [...new Set(rap.besaceProteges)].join(', ') + ')');
console.log('\nPlus de 4 traits (tronqués, à relire) : ' + rap.tronques.length); rap.tronques.forEach(l => console.log('  ' + l));
console.log('\nSans aucun trait : ' + rap.sansTrait.length); rap.sansTrait.forEach(l => console.log('  ' + l));
if (!seul) console.log('\ndata/objets.js : ' + ecrire(src, nouv) + ' objets avec bloc quete');
