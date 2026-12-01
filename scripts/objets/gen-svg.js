// Générateur des SVG d'objets — DA « Trait Runique » (chantier Objets MCC).
//   node scripts/objets/gen-svg.js            → écrit data/svg/<id>.svg pour chaque objet de data/objets.js
//   node scripts/objets/gen-svg.js obj-0001   → un seul objet
// Règles DA : aplats sombres, traits FINS (1–1,5) translucides, UNE seule touche de dégradé (point focal), runes en <text>,
// aucun reflet brillant ni volume « bulle ». Le halo vient du CSS de la carte (drop-shadow). Animations coupées par prefers-reduced-motion.
// Les objets L et A sont dessinés à la main dans svg-main.js (même boîte à outils), les autres par silhouette (`forme`) + variations.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');

const RGB = { C: '148,163,184', PC: '74,222,128', R: '34,211,238', TR: '168,85,247', L: '249,115,22', A: '225,29,72' };
const RUNES = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛊᛏᛒᛖᛗᛚᛜᛞᛟ';
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; } return h; };
const hexRgb = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(','); };
const f = n => +n.toFixed(2);

// Boîte à outils commune (passée aussi aux dessins faits main)
function kit(o) {
  const k = 'o' + o.id.slice(4), h = hash(o.id), c = RGB[o.rarete] || RGB.C, d = o.visuel && o.visuel.teinte ? hexRgb(o.visuel.teinte) : c;
  const C = a => 'rgba(' + c + ',' + a + ')', D = a => 'rgba(' + d + ',' + a + ')';
  const rune = i => RUNES[(h >>> (i % 24)) % RUNES.length] || RUNES[i % RUNES.length];
  const runes = (n, s) => Array.from({ length: n }, (_, i) => rune(i * 3 + (s || 0))).join(' ');
  const hex = o.visuel && o.visuel.teinte || '#94a3b8';
  // le SEUL dégradé : point focal (gemme, liquide, serrure…)
  const grad = (dir) => '<linearGradient id="' + k + 'g" x1="0" y1="0" x2="' + (dir === 'h' ? 1 : 0.4) + '" y2="' + (dir === 'h' ? 0 : 1) + '"><stop stop-color="' + hex + '" stop-opacity=".95"/><stop offset="1" stop-color="rgb(' + c + ')" stop-opacity=".35"/></linearGradient>';
  // anneau-sceau d'arrière-plan : commun à tous les objets (cohérence du catalogue), runes aux 4 points cardinaux
  const sceau = () => '<g class="' + k + '-sc"><circle cx="60" cy="60" r="54" fill="none" stroke="' + C(.13) + '" stroke-width="1" stroke-dasharray="2 5"/>'
    + '<circle cx="60" cy="60" r="47" fill="none" stroke="' + C(.07) + '" stroke-width="1"/>'
    + [[60, 9], [111, 62], [60, 115], [9, 62]].map(([x, y], i) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="6.5" font-family="serif" fill="' + C(.32) + '">' + rune(i * 5 + 1) + '</text>').join('') + '</g>';
  const style = css => '<style>' + css
    + '.' + k + '-sc{transform-origin:60px 60px;animation:' + k + 'r 90s linear infinite}@keyframes ' + k + 'r{to{transform:rotate(360deg)}}'
    + '@media (prefers-reduced-motion:reduce){svg.' + k + ' *{animation:none!important}}'
    // v2.a3.39 PERF : version FIGÉE à la demande, sans second fichier — « obj-NNNN.svg#fige » (vignettes en <img>, listes) ;
    // seule la carte ouverte s'anime. (:target = la racine <svg id="fige"> visée par l'ancre de l'URL)
    + '#fige:target *{animation:none!important}</style>';
  const svg = (body, alt) => '<svg xmlns="http://www.w3.org/2000/svg" id="fige" viewBox="0 0 120 120" class="ob ' + k + '" role="img" aria-label="' + alt.replace(/"/g, '&quot;') + '"><title>' + alt.replace(/</g, '&lt;') + '</title>' + body + '</svg>\n';
  return { k, h, C, D, rune, runes, grad, sceau, style, svg, f };
}

// ---------- Silhouettes générées ----------
const FORMES = {
  fiole(o, K) {
    const { k, C, D, grad, sceau, style, runes } = K;
    const body = 'M52 26 L52 48 C36 54 31 70 32 80 C33 97 46 106 60 106 C74 106 87 97 88 80 C89 70 84 54 68 48 L68 26 Z';
    const lvl = 62 + (K.h % 8);
    const wave = 'M-40 ' + lvl + ' q10 -4 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 V120 H-40 Z';
    const motif = (o.visuel && o.visuel.motif) === 'lierre'
      ? '<path d="M60 102 C48 96 50 86 58 84 C68 82 70 74 62 70 C54 66 56 58 60 56" fill="none" stroke="' + D(.75) + '" stroke-width="1.2" stroke-linecap="round"/>'
        + [[51, 92, -40], [66, 80, 30], [55, 68, -30], [61, 60, 20]].map(([x, y, r]) => '<path d="M0 0 C3 -3 7 -2 8 0 C7 2 3 3 0 0 Z" transform="translate(' + x + ' ' + y + ') rotate(' + r + ')" fill="' + D(.35) + '" stroke="' + D(.8) + '" stroke-width=".7"/>').join('')
      : '';
    return style('.' + k + '-w{animation:' + k + 'w 4s linear infinite}@keyframes ' + k + 'w{to{transform:translateX(40px)}}'
      + '.' + k + '-b{animation:' + k + 'b 3.6s ease-in infinite;opacity:0}@keyframes ' + k + 'b{0%{transform:translateY(0);opacity:0}20%{opacity:.8}100%{transform:translateY(-34px);opacity:0}}'
      + '.' + k + '-b2{animation-delay:1.2s}.' + k + '-b3{animation-delay:2.4s}')
      + '<defs>' + grad() + '<clipPath id="' + k + 'c"><path d="' + body + '"/></clipPath></defs>' + sceau()
      + '<path d="' + body + '" fill="rgba(8,12,22,.85)"/>'
      + '<g clip-path="url(#' + k + 'c)"><path class="' + k + '-w" d="' + wave + '" fill="url(#' + k + 'g)" opacity=".5"/>' + motif
      + '<circle class="' + k + '-b" cx="50" cy="98" r="1.6" fill="none" stroke="' + D(.7) + '" stroke-width=".8"/>'
      + '<circle class="' + k + '-b ' + k + '-b2" cx="66" cy="100" r="1.2" fill="none" stroke="' + D(.7) + '" stroke-width=".8"/>'
      + '<circle class="' + k + '-b ' + k + '-b3" cx="58" cy="96" r="1" fill="none" stroke="' + D(.7) + '" stroke-width=".8"/></g>'
      + '<path d="' + body + '" fill="none" stroke="' + C(.55) + '" stroke-width="1.5"/>'
      + '<path d="M40 70 C37 78 38 88 44 95" fill="none" stroke="' + C(.2) + '" stroke-width="1" stroke-linecap="round"/>'
      + '<rect x="48.5" y="21" width="23" height="5.5" rx="2" fill="' + C(.15) + '" stroke="' + C(.5) + '" stroke-width="1"/>'
      + '<rect x="53" y="11" width="14" height="10.5" rx="2" fill="' + D(.18) + '" stroke="' + D(.55) + '" stroke-width="1"/>'
      + '<path d="M55 14.5 H65 M55 18 H65" stroke="' + D(.3) + '" stroke-width=".8"/>'
      + '<path d="M52 34 H68" stroke="' + C(.3) + '" stroke-width="1"/><text x="60" y="41.5" text-anchor="middle" font-size="5.5" font-family="serif" fill="' + C(.5) + '">' + runes(3, 2) + '</text>';
  },
  anneau(o, K) {
    const { k, C, D, grad, sceau, style, runes } = K;
    const vagues = (o.visuel && o.visuel.motif) === 'vagues';
    return style('.' + k + '-s{transform-origin:73px 41px;animation:' + k + 's 3.2s ease-in-out infinite}@keyframes ' + k + 's{0%,70%,100%{opacity:0;transform:scale(.4)}80%{opacity:1;transform:scale(1)}}'
      + '.' + k + '-t{animation:' + k + 't 5s ease-in-out infinite}@keyframes ' + k + 't{50%{opacity:.35}}')
      + '<defs>' + grad() + '<path id="' + k + 'p" d="M31 80 A29 17.5 0 0 0 89 80"/></defs>' + sceau()
      + '<ellipse cx="60" cy="80" rx="34" ry="22" fill="rgba(8,12,22,.8)" stroke="' + C(.22) + '" stroke-width="1"/>'
      + '<path d="M26 74 A34 22 0 1 1 94 74 A34 22 0 1 1 26 74 Z M36 76 A24 13 0 1 0 84 76 A24 13 0 1 0 36 76 Z" fill-rule="evenodd" fill="' + C(.1) + '" stroke="' + C(.55) + '" stroke-width="1.5"/>'
      + '<path d="M26 74 V80 M94 74 V80" stroke="' + C(.35) + '" stroke-width="1"/>'
      + (vagues ? '<path d="M34 86 q4 -3 8 0 t8 0 t8 0 t8 0 t8 0 t8 0 t8 0" fill="none" stroke="' + D(.45) + '" stroke-width="1" transform="translate(0 4)"/>' : '')
      + '<text font-size="6" font-family="serif" fill="' + C(.5) + '" class="' + k + '-t"><textPath href="#' + k + 'p" startOffset="50%" text-anchor="middle">' + runes(7, 4) + '</textPath></text>'
      + '<path d="M50 56 L53 46 H67 L70 56 Z" fill="' + C(.14) + '" stroke="' + C(.55) + '" stroke-width="1.2"/>'
      + '<path d="M53 46 L51 41 M67 46 L69 41 M57 46 L56 40 M63 46 L64 40" stroke="' + C(.5) + '" stroke-width="1" stroke-linecap="round"/>'
      + '<path d="M60 26 L71 37 L60 48 L49 37 Z" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width="1"/>'
      + '<path d="M49 37 H71 M60 26 L55 37 L60 48 L65 37 Z" fill="none" stroke="rgba(255,255,255,.22)" stroke-width=".7"/>'
      + '<path class="' + k + '-s" d="M73 36 L74 40 L78 41 L74 42 L73 46 L72 42 L68 41 L72 40 Z" fill="' + D(.9) + '"/>';
  },
  instrument(o, K) {
    const { k, C, D, grad, sceau, style, runes, f } = K;
    let top = 'M34 36', bot = 'M34 84', folds = '';
    for (let i = 0; i <= 8; i++) { const x = 34 + i * 6.5; top += ' L' + f(x) + ' ' + (i % 2 ? 31 : 36); bot += ' L' + f(x) + ' ' + (i % 2 ? 89 : 84); folds += 'M' + f(x) + ' ' + (i % 2 ? 31 : 36) + ' L' + f(x) + ' ' + (i % 2 ? 89 : 84); }
    const keys = []; for (let r = 0; r < 5; r++) for (let cI = 0; cI < 2; cI++) keys.push('<circle cx="' + (92 + cI * 8) + '" cy="' + (44 + r * 8 + cI * 4) + '" r="2" fill="' + C(.18) + '" stroke="' + C(.55) + '" stroke-width=".8"/>');
    return style('.' + k + '-bl{transform-origin:60px 60px;animation:' + k + 'bl 2.8s ease-in-out infinite}@keyframes ' + k + 'bl{50%{transform:scaleX(.9)}}'
      + '.' + k + '-pl{animation:' + k + 'pl 2.8s ease-in-out infinite}@keyframes ' + k + 'pl{50%{transform:translateX(2.6px)}}.' + k + '-pr{animation:' + k + 'pr 2.8s ease-in-out infinite}@keyframes ' + k + 'pr{50%{transform:translateX(-2.6px)}}'
      + '.' + k + '-n{animation:' + k + 'n 4.2s ease-out infinite;opacity:0}@keyframes ' + k + 'n{0%{opacity:0;transform:translate(0,0)}25%{opacity:.85}100%{opacity:0;transform:translate(8px,-26px)}}'
      + '.' + k + '-n2{animation-delay:1.4s}.' + k + '-n3{animation-delay:2.8s}')
      + '<defs>' + grad() + '</defs>' + sceau()
      + '<path d="M22 36 C26 14 94 14 98 36" fill="none" stroke="' + C(.3) + '" stroke-width="1.2" stroke-dasharray="3 2"/>'
      + '<g class="' + k + '-bl"><path d="' + top + ' L86 84 L34 84 Z" fill="rgba(8,12,22,.75)" stroke="none"/>'
      + '<path d="' + top + '" fill="none" stroke="' + D(.6) + '" stroke-width="1.2" stroke-linejoin="round"/><path d="' + bot + '" fill="none" stroke="' + D(.6) + '" stroke-width="1.2" stroke-linejoin="round"/>'
      + '<path d="' + folds + '" stroke="' + D(.28) + '" stroke-width="1"/><path d="M34 60 H86" stroke="' + D(.15) + '" stroke-width="1" stroke-dasharray="1 3"/></g>'
      + '<g class="' + k + '-pl"><rect x="12" y="30" width="22" height="60" rx="4" fill="rgba(10,14,26,.92)" stroke="' + C(.55) + '" stroke-width="1.5"/>'
      + '<circle cx="23" cy="56" r="8" fill="none" stroke="' + C(.4) + '" stroke-width="1"/>'
      + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return '<path d="M' + f(23 + Math.cos(a) * 4) + ' ' + f(56 + Math.sin(a) * 4) + ' L' + f(23 + Math.cos(a) * 7.5) + ' ' + f(56 + Math.sin(a) * 7.5) + '" stroke="' + C(.35) + '" stroke-width=".8"/>'; }).join('')
      + '<circle cx="23" cy="56" r="3" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width=".8"/>'
      + '<text x="23" y="82" text-anchor="middle" font-size="6" font-family="serif" fill="' + C(.5) + '">' + runes(2, 1) + '</text></g>'
      + '<g class="' + k + '-pr"><rect x="86" y="30" width="22" height="60" rx="4" fill="rgba(10,14,26,.92)" stroke="' + C(.55) + '" stroke-width="1.5"/>' + keys.join('') + '</g>'
      + ['', ' ' + k + '-n2', ' ' + k + '-n3'].map((x, i) => '<text class="' + k + '-n' + x + '" x="' + (48 + i * 10) + '" y="' + (28 - i * 2) + '" font-size="9" font-family="serif" fill="' + D(.8) + '">' + ['♪', '♫', '♪'][i] + '</text>').join('');
  },
  trident(o, K) {
    const { k, C, D, grad, sceau, style, runes } = K;
    const prong = (x0, side) => side
      ? 'M' + x0 + ' 46 C' + (x0 - side * 2) + ' 36 ' + (x0 - side * 4) + ' 28 ' + (x0 - side * 3) + ' 16 L' + (x0 - side * 6) + ' 22 M' + (x0 - side * 3) + ' 16 L' + (x0 + side * 1) + ' 21'
      : '';
    return style('.' + k + '-sp{stroke-dasharray:6 4;animation:' + k + 'sp 3s linear infinite}@keyframes ' + k + 'sp{to{stroke-dashoffset:-20}}'
      + '.' + k + '-d{animation:' + k + 'd 2.6s ease-in infinite;opacity:0}@keyframes ' + k + 'd{0%{opacity:0;transform:translateY(0)}30%{opacity:.8}100%{opacity:0;transform:translateY(16px)}}.' + k + '-d2{animation-delay:1.3s}'
      + '.' + k + '-gm{animation:' + k + 'gm 3.5s ease-in-out infinite}@keyframes ' + k + 'gm{50%{opacity:.6}}')
      + '<defs>' + grad() + '</defs>' + sceau()
      + '<g transform="rotate(18 60 62)">'
      + '<rect x="57.5" y="46" width="5" height="66" rx="2" fill="rgba(10,14,26,.9)" stroke="' + C(.55) + '" stroke-width="1.2"/>'
      + '<path d="M57.5 84 L62.5 88 M57.5 89 L62.5 93 M57.5 94 L62.5 98 M57.5 99 L62.5 103" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<path class="' + k + '-sp" d="M50 108 C70 104 46 96 66 90 C80 86 44 80 62 72 C74 66 50 62 60 54" fill="none" stroke="' + D(.55) + '" stroke-width="1.1" stroke-linecap="round"/>'
      + '<path d="M38 42 Q60 54 82 42 L82 46 Q60 58 38 46 Z" fill="' + C(.16) + '" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M60 48 L60 14" stroke="' + C(.6) + '" stroke-width="2.2"/><path d="M60 4 L65 16 L60 13 L55 16 Z" fill="' + C(.2) + '" stroke="' + C(.7) + '" stroke-width="1"/>'
      + '<path d="' + prong(40, 1) + '" fill="none" stroke="' + C(.6) + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<path d="' + prong(80, -1) + '" fill="none" stroke="' + C(.6) + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<circle class="' + k + '-gm" cx="60" cy="50" r="4.2" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width="1"/>'
      + '<text x="60" y="40" text-anchor="middle" font-size="5" font-family="serif" fill="' + C(.55) + '">' + runes(3, 6) + '</text>'
      + '<path class="' + k + '-d" d="M44 26 q-2 3 0 4 q2 -1 0 -4 Z" fill="' + D(.7) + '"/><path class="' + k + '-d ' + k + '-d2" d="M76 24 q-2 3 0 4 q2 -1 0 -4 Z" fill="' + D(.7) + '"/>'
      + '</g>';
  },
  orbe(o, K) {   // repli pour une forme pas encore dessinée
    const { k, C, D, grad, sceau, style, runes } = K;
    return style('.' + k + '-o{transform-origin:60px 62px;animation:' + k + 'o 4s ease-in-out infinite}@keyframes ' + k + 'o{50%{transform:scale(.94);opacity:.8}}')
      + '<defs>' + grad() + '</defs>' + sceau()
      + '<circle cx="60" cy="62" r="26" fill="rgba(8,12,22,.85)" stroke="' + C(.55) + '" stroke-width="1.5"/>'
      + '<circle class="' + k + '-o" cx="60" cy="62" r="12" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width="1"/>'
      + '<text x="60" y="100" text-anchor="middle" font-size="7" font-family="serif" fill="' + C(.45) + '">' + runes(3) + '</text>';
  }
};

Object.assign(FORMES, require('./formes.js'), require('./formes2.js'), require('./formes3.js'));   // silhouettes supplémentaires (remplacent aussi le repli « orbe »)
{ const anneau0 = FORMES.anneau; FORMES.anneau = (o, K) => FORMES.anneauVar(o, K) || anneau0(o, K); }   // variantes d'anneau (formes3) ; « gemme » = dessin d'origine
function genSvg(o) {
  const K = kit(o), MAIN = Object.assign({}, require('./svg-main.js'), ...['L1', 'L2', 'L3', 'A', 'V'].filter(n => fs.existsSync(path.join(__dirname, 'svg-main-' + n + '.js'))).map(n => require('./svg-main-' + n + '.js')));
  const alt = o.nom + ' — ' + o.resume;
  const va = o.visuel && o.visuel.variante;
  const draw = MAIN[o.id] || (o.forme === 'instrument' && (va === 'luth' || va === 'flute') ? FORMES.instrument2 : o.forme === 'fiole' && (va === 'flacon' || va === 'ampoule') ? FORMES.fiole2 : FORMES[o.forme]) || FORMES.orbe;
  return K.svg(draw(o, K), alt);
}

if (require.main === module) {
  const ctx = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data/objets.js'), 'utf8') + ';this.OBJETS=OBJETS;', ctx);
  const only = process.argv[2]; let n = 0;
  ctx.OBJETS.filter(o => !only || o.id === only).forEach(o => { fs.writeFileSync(path.join(ROOT, 'data/svg', o.id + '.svg'), genSvg(o)); n++; });
  console.log(n + ' SVG écrits dans data/svg/');
}
module.exports = { genSvg, kit, FORMES, RGB };
