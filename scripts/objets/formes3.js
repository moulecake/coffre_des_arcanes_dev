// Silhouettes du lot R — DA « Trait Runique ». Fusionnées APRÈS formes.js et formes2.js.
// arc (arc/arbalete) · masse (masse/fleau/marteau) · brasier (brasero/encensoir/jatte) · bateau · cloche · tour · fer · (TR) chaudron · ciseaux · miroir · tapis
const F1 = require('./formes.js');
const DARK = 'rgba(10,14,26,.92)';
const ru = (K, x, y, n, s, size, a) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 5.5) + '" font-family="serif" fill="' + K.C(a || .5) + '">' + K.runes(n, s) + '</text>';
const va = o => o.visuel && o.visuel.variante;
const css = (K, s) => s.replace(/\$/g, K.k);
const P = K => css(K, '.$-p{animation:$p 3.6s ease-in-out infinite}@keyframes $p{50%{opacity:.55}}');
const TW = '.$-tw{animation:$tw 3.4s ease-in-out infinite;opacity:0}@keyframes $tw{0%,60%,100%{opacity:0;transform:scale(.3)}75%{opacity:1;transform:scale(1)}}';
const MO = '.$-mo{animation:$mo 5s ease-in-out infinite}@keyframes $mo{50%{opacity:.4}}';
const FL = '.$-fl{transform-box:fill-box;transform-origin:50% 100%;animation:$fl 1.6s ease-in-out infinite}@keyframes $fl{50%{transform:scale(.88,1.1)}}';
const base = (o, K, extra, body) => K.style(css(K, MO + TW) + (extra || '')) + '<defs>' + K.grad() + '</defs>' + K.sceau() + F1._motif(o, K) + body;
const gem = (K, x, y, r) => '<circle class="' + K.k + '-p" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + K.k + 'g)" stroke="' + K.D(.85) + '" stroke-width=".9"/>';
const flamme = (K, x, y, s) => '<path class="' + K.k + '-fl" d="M' + x + ' ' + y + ' c' + (-6 * s) + ' ' + (-6 * s) + ' ' + (-4 * s) + ' ' + (-14 * s) + ' 0 ' + (-20 * s) + ' c' + (1 * s) + ' ' + (6 * s) + ' ' + (6 * s) + ' ' + (8 * s) + ' ' + (5 * s) + ' ' + (14 * s) + ' c' + (2 * s) + ' ' + (-3 * s) + ' ' + (2 * s) + ' ' + (-5 * s) + ' ' + (1 * s) + ' ' + (-7 * s) + ' c' + (4 * s) + ' ' + (5 * s) + ' ' + (4 * s) + ' ' + (11 * s) + ' ' + (-6 * s) + ' ' + (13 * s) + ' Z" fill="url(#' + K.k + 'g)" fill-opacity=".8" stroke="' + K.D(.8) + '" stroke-width=".8"/>';

module.exports = {
  arc(o, K) {
    const { k, C, D } = K;
    if (va(o) === 'arbalete') return base(o, K, P(K) + css(K, '.$-cr{animation:$cr 2.6s ease-in-out infinite}@keyframes $cr{50%{transform:translateY(2px)}}'), '<g transform="rotate(-35 60 62)">'
      + '<path d="M56 30 H64 L66 104 Q60 110 54 104 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M60 36 V98" stroke="' + C(.3) + '" stroke-width="1" stroke-dasharray="3 2"/>'
      + '<path d="M22 46 Q60 22 98 46" fill="none" stroke="' + C(.7) + '" stroke-width="3" stroke-linecap="round"/><path d="M22 46 Q60 30 98 46" fill="none" stroke="' + D(.35) + '" stroke-width="1"/>'
      + '<path class="' + k + '-cr" d="M22 46 L60 58 L98 46" fill="none" stroke="' + D(.6) + '" stroke-width=".9"/>'
      + '<path d="M60 20 L64 30 H56 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/><path d="M60 30 V58" stroke="' + C(.55) + '" stroke-width="1.4"/>'
      + '<path d="M56 76 Q50 80 52 86" fill="none" stroke="' + C(.55) + '" stroke-width="1.6"/>' + gem(K, 60, 66, 3.6) + ru(K, 60, 96, 1, 3, 5, .5) + '</g>');
    return base(o, K, P(K) + css(K, '.$-cd{transform-origin:60px 62px;animation:$cd 3s ease-in-out infinite}@keyframes $cd{50%{transform:scaleX(.96)}}'),
      '<path d="M44 12 C80 26 86 98 44 112" fill="none" stroke="' + C(.7) + '" stroke-width="3.6" stroke-linecap="round"/>'
      + '<path d="M46 16 C76 30 82 94 46 108" fill="none" stroke="' + D(.3) + '" stroke-width="1"/>'
      + '<path d="M44 12 L42 8 M44 112 L42 116" stroke="' + C(.6) + '" stroke-width="2" stroke-linecap="round"/>'
      + '<path class="' + k + '-cd" d="M43 12 L43 112" stroke="' + D(.6) + '" stroke-width=".9"/>'
      + '<rect x="66" y="54" width="7" height="16" rx="2" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.1"/>'
      + '<path d="M30 62 H96" stroke="' + C(.55) + '" stroke-width="1.4"/><path d="M96 62 l-8 -4 v8 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>'
      + '<path d="M30 62 l-6 -5 M30 62 l-6 5 M34 62 l-6 -5 M34 62 l-6 5" stroke="' + C(.5) + '" stroke-width="1"/>'
      + gem(K, 70, 62, 2.6) + ru(K, 74, 36, 1, 2, 5, .45) + ru(K, 74, 92, 1, 6, 5, .45));
  },
  masse(o, K) {
    const { k, C, D } = K, v = va(o) || ['masse', 'fleau', 'marteau'][K.h % 3];
    const manche = '<rect x="57" y="50" width="6" height="58" rx="2" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.2"/><path d="M57 92 L63 95 M57 98 L63 101 M57 104 L63 107" stroke="' + C(.4) + '" stroke-width="1"/>';
    if (v === 'marteau') return base(o, K, P(K), '<g transform="rotate(-25 60 62)">' + manche
      + '<path d="M34 30 H86 V50 H34 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M34 30 L28 34 V46 L34 50 M86 30 L92 34 V46 L86 50" fill="' + C(.12) + '" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M40 35 H80 M40 45 H80" stroke="' + D(.35) + '" stroke-width="1" stroke-dasharray="3 2"/>' + gem(K, 60, 40, 4.5) + ru(K, 60, 84, 1, 4, 5, .5) + '</g>');
    if (v === 'fleau') return base(o, K, P(K) + css(K, '.$-sw{transform-origin:60px 48px;animation:$sw 2.8s ease-in-out infinite}@keyframes $sw{50%{transform:rotate(8deg)}}'),
      manche.replace('y="50"', 'y="54"') + '<circle cx="60" cy="50" r="3.2" fill="none" stroke="' + C(.65) + '" stroke-width="1.3"/>'
      + '<g class="' + k + '-sw">' + [0, 1, 2, 3, 4].map(i => '<ellipse cx="' + (56 - i * 5) + '" cy="' + (45 - i * 4.2) + '" rx="2.8" ry="1.6" transform="rotate(40 ' + (56 - i * 5) + ' ' + (45 - i * 4.2) + ')" fill="none" stroke="' + C(.6) + '" stroke-width="1.1"/>').join('')
      + '<circle cx="28" cy="18" r="11" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5"/>'
      + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return '<path d="M' + K.f(28 + Math.cos(a) * 11) + ' ' + K.f(18 + Math.sin(a) * 11) + ' L' + K.f(28 + Math.cos(a) * 16) + ' ' + K.f(18 + Math.sin(a) * 16) + '" stroke="' + C(.65) + '" stroke-width="1.6" stroke-linecap="round"/>'; }).join('')
      + gem(K, 28, 18, 4) + '</g>' + ru(K, 82, 104, 2, 3, 5.5, .5));
    return base(o, K, P(K), '<g transform="rotate(-20 60 62)">' + manche
      + '<circle cx="60" cy="36" r="16" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5"/>'
      + Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return '<path d="M' + K.f(60 + Math.cos(a) * 9) + ' ' + K.f(36 + Math.sin(a) * 9) + ' L' + K.f(60 + Math.cos(a) * 21) + ' ' + K.f(36 + Math.sin(a) * 21) + ' L' + K.f(60 + Math.cos(a + .3) * 14) + ' ' + K.f(36 + Math.sin(a + .3) * 14) + ' Z" fill="' + C(.14) + '" stroke="' + C(.65) + '" stroke-width="1.1" stroke-linejoin="round"/>'; }).join('')
      + gem(K, 60, 36, 5.5) + '<path d="M54 54 H66" stroke="' + C(.6) + '" stroke-width="2"/>' + ru(K, 60, 84, 1, 5, 5, .5) + '</g>');
  },
  brasier(o, K) {
    const { k, C, D } = K, v = va(o) || ['brasero', 'encensoir', 'jatte'][K.h % 3];
    if (v === 'encensoir') return base(o, K, P(K) + css(K, '.$-sw{transform-origin:60px 8px;animation:$sw 3.6s ease-in-out infinite}@keyframes $sw{50%{transform:rotate(-7deg)}}.$-sm{animation:$sm 4s ease-in-out infinite}@keyframes $sm{0%{opacity:0;transform:translateY(6px)}40%{opacity:.7}100%{opacity:0;transform:translateY(-14px)}}'),
      '<g class="' + k + '-sw"><path d="M60 8 V40 M48 40 L60 8 L72 40" stroke="' + C(.5) + '" stroke-width="1" fill="none"/>'
      + '<path d="M40 52 Q40 40 60 40 Q80 40 80 52 Z" fill="' + C(.14) + '" stroke="' + C(.65) + '" stroke-width="1.3"/>'
      + '<path d="M38 52 H82 Q84 76 60 84 Q36 76 38 52 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5"/>'
      + [46, 54, 62, 70].map(x => '<path d="M' + x + ' 58 V70" stroke="' + D(.4) + '" stroke-width="1.6" stroke-linecap="round"/>').join('')
      + '<path d="M56 84 L52 92 H68 L64 84" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.1"/>' + gem(K, 60, 46, 3) + '</g>'
      + '<path class="' + k + '-sm" d="M70 38 C78 30 68 24 76 16 C82 10 76 6 80 2" fill="none" stroke="' + D(.5) + '" stroke-width="1.4" stroke-linecap="round"/>'
      + ru(K, 60, 108, 3, 4, 5.5, .5));
    if (v === 'jatte') return base(o, K, P(K) + css(K, '.$-w{animation:$w 4s linear infinite}@keyframes $w{to{transform:translateX(20px)}}'),
      '<clipPath id="' + k + 'c"><path d="M24 50 H96 Q94 84 60 90 Q26 84 24 50 Z"/></clipPath>'
      + '<path d="M24 50 H96 Q94 84 60 90 Q26 84 24 50 Z" fill="' + DARK + '"/>'
      + '<g clip-path="url(#' + k + 'c)"><path class="' + k + '-w" d="M0 56 q5 -3 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 V100 H0 Z" fill="url(#' + k + 'g)" opacity=".5"/></g>'
      + '<path d="M24 50 H96 Q94 84 60 90 Q26 84 24 50 Z" fill="none" stroke="' + C(.7) + '" stroke-width="1.5"/>'
      + '<ellipse cx="60" cy="50" rx="36" ry="6" fill="none" stroke="' + C(.55) + '" stroke-width="1.2"/>'
      + '<path d="M48 90 L44 102 H76 L72 90" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M34 64 q4 -4 8 0 q4 4 8 0 M70 70 q4 -4 8 0 q4 4 8 0" fill="none" stroke="' + D(.4) + '" stroke-width="1"/>'
      + ru(K, 60, 80, 3, 2, 5.5, .5));
    return base(o, K, P(K) + css(K, FL),
      '<path d="M30 56 H90 L84 76 Q60 84 36 76 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M28 56 H92" stroke="' + C(.6) + '" stroke-width="2.4" stroke-linecap="round"/>'
      + '<path d="M44 78 L36 106 M76 78 L84 106 M60 82 V108" stroke="' + C(.6) + '" stroke-width="2" stroke-linecap="round"/><path d="M38 96 H82" stroke="' + C(.35) + '" stroke-width="1"/>'
      + flamme(K, 60, 56, 1.4) + flamme(K, 46, 56, .8) + flamme(K, 74, 56, .9)
      + ru(K, 60, 70, 3, 6, 5.5, .55));
  },
  bateau(o, K) {
    const { k, C, D } = K;
    return base(o, K, P(K) + css(K, '.$-bo{animation:$bo 3.4s ease-in-out infinite}@keyframes $bo{50%{transform:translateY(2px) rotate(1.5deg)}}.$-wv{animation:$wv 4s linear infinite}@keyframes $wv{to{transform:translateX(-20px)}}'),
      '<g class="' + k + '-bo"><path d="M60 18 V74" stroke="' + C(.6) + '" stroke-width="1.6"/>'
      + '<path d="M62 22 C80 34 84 54 80 70 H62 Z" fill="' + C(.12) + '" stroke="' + C(.65) + '" stroke-width="1.2"/><path d="M58 30 C46 42 44 58 46 70 H58 Z" fill="' + C(.08) + '" stroke="' + C(.5) + '" stroke-width="1"/>'
      + '<path d="M22 74 H98 L88 92 Q60 98 32 92 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M30 82 H90" stroke="' + D(.35) + '" stroke-width="1" stroke-dasharray="3 3"/><path d="M60 18 l8 3 l-8 3" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width=".7"/>'
      + gem(K, 70, 50, 3) + ru(K, 60, 90, 3, 2, 5, .5) + '</g>'
      + '<g class="' + k + '-wv"><path d="M0 104 q5 -4 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0" fill="none" stroke="' + D(.45) + '" stroke-width="1.2"/></g>');
  },
  cloche(o, K) {
    const { k, C, D } = K;
    return base(o, K, P(K) + css(K, '.$-bl{transform-origin:60px 20px;animation:$bl 2.4s ease-in-out infinite}@keyframes $bl{25%{transform:rotate(7deg)}75%{transform:rotate(-7deg)}}.$-sn{animation:$sn 2.4s ease-out infinite}@keyframes $sn{0%{opacity:.7;transform:scale(.9)}100%{opacity:0;transform:scale(1.25)}}'),
      '<path d="M50 14 Q60 4 70 14" fill="none" stroke="' + C(.6) + '" stroke-width="2.2"/>'
      + '<g class="' + k + '-bl"><path d="M60 20 C42 20 40 40 40 60 C40 74 34 80 28 86 H92 C86 80 80 74 80 60 C80 40 78 20 60 20 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M44 70 H76 M42 78 H78" stroke="' + C(.4) + '" stroke-width="1"/><path d="M28 86 H92" stroke="' + C(.6) + '" stroke-width="2.4" stroke-linecap="round"/>'
      + '<path d="M60 86 V94" stroke="' + C(.55) + '" stroke-width="1.4"/>' + gem(K, 60, 98, 4) + ru(K, 60, 52, 3, 3, 6, .55) + '</g>'
      + '<g style="transform-origin:60px 60px"><path class="' + k + '-sn" d="M18 50 Q12 62 18 74 M102 50 Q108 62 102 74" fill="none" stroke="' + D(.45) + '" stroke-width="1.2" style="transform-origin:60px 62px"/></g>');
  },
  tour(o, K) {
    const { k, C, D } = K;
    let creneaux = ''; for (let i = 0; i < 5; i++) creneaux += '<rect x="' + (36 + i * 10) + '" y="18" width="6" height="8" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1"/>';
    let pierres = ''; for (let r = 0; r < 7; r++) pierres += '<path d="M38 ' + (38 + r * 10) + ' H82" stroke="' + C(.22) + '" stroke-width="1"/>' + '<path d="M' + (r % 2 ? 50 : 56) + ' ' + (28 + r * 10) + ' v10 M' + (r % 2 ? 70 : 76) + ' ' + (28 + r * 10) + ' v10" stroke="' + C(.18) + '" stroke-width="1"/>';
    return base(o, K, P(K) + css(K, '.$-wi{animation:$wi 3s ease-in-out infinite}@keyframes $wi{50%{opacity:.4}}'),
      creneaux + '<path d="M34 26 H86 V30 H34 Z" fill="' + C(.14) + '" stroke="' + C(.65) + '" stroke-width="1.2"/>'
      + '<path d="M38 30 H82 L84 104 H36 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5" stroke-linejoin="round"/>' + pierres
      + '<path d="M52 104 V88 Q60 80 68 88 V104" fill="rgba(5,8,16,.95)" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path class="' + k + '-wi" d="M56 46 Q60 40 64 46 V56 H56 Z" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width=".8"/>'
      + '<path d="M26 104 H94" stroke="' + C(.5) + '" stroke-width="1.6"/>' + ru(K, 60, 72, 3, 5, 5.5, .5)
      + '<rect x="88" y="94" width="10" height="10" rx="1.5" fill="none" stroke="' + D(.55) + '" stroke-width="1"/><circle cx="93" cy="99" r="1.2" fill="' + D(.6) + '"/>');
  },
  anneauVar(o, K) {   // chevalière / torsade / double ; renvoie null pour « gemme » (dessin d'origine de gen-svg)
    const { k, C, D } = K, v = va(o) || ['gemme', 'chevaliere', 'torsade', 'double'][K.h % 4];
    if (v === 'gemme') return null;
    const bague = (cx, cy, rx, ry, w) => '<path d="M' + (cx - rx) + ' ' + cy + ' A' + rx + ' ' + ry + ' 0 1 1 ' + (cx + rx) + ' ' + cy + ' A' + rx + ' ' + ry + ' 0 1 1 ' + (cx - rx) + ' ' + cy + ' Z M' + (cx - rx + w) + ' ' + (cy + 2) + ' A' + (rx - w) + ' ' + (ry - w * .75) + ' 0 1 0 ' + (cx + rx - w) + ' ' + (cy + 2) + ' A' + (rx - w) + ' ' + (ry - w * .75) + ' 0 1 0 ' + (cx - rx + w) + ' ' + (cy + 2) + ' Z" fill-rule="evenodd" fill="' + C(.1) + '" stroke="' + C(.55) + '" stroke-width="1.5"/>';
    if (v === 'chevaliere') return base(o, K, P(K),
      '<ellipse cx="60" cy="80" rx="34" ry="22" fill="rgba(8,12,22,.8)" stroke="' + C(.22) + '" stroke-width="1"/>' + bague(60, 78, 34, 22, 9)
      + '<path d="M40 60 L44 44 H76 L80 60 Q60 68 40 60 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<ellipse cx="60" cy="46" rx="16" ry="6" fill="' + C(.12) + '" stroke="' + C(.65) + '" stroke-width="1.2"/>'
      + '<path class="' + k + '-p" d="M60 41.5 L64 46 L60 50.5 L56 46 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>'
      + ru(K, 60, 92, 5, 4, 6, .5));
    if (v === 'torsade') {
      let brins = ''; for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; brins += '<path d="M' + K.f(60 + Math.cos(a) * 29) + ' ' + K.f(76 + Math.sin(a) * 17) + ' l' + K.f(Math.cos(a + 1.2) * 7) + ' ' + K.f(Math.sin(a + 1.2) * 5) + '" stroke="' + C(.5) + '" stroke-width="1.6" stroke-linecap="round"/>'; }
      return base(o, K, P(K),
        '<ellipse cx="60" cy="80" rx="34" ry="22" fill="rgba(8,12,22,.8)" stroke="' + C(.22) + '" stroke-width="1"/>'
        + '<ellipse cx="60" cy="76" rx="32" ry="19" fill="none" stroke="' + C(.6) + '" stroke-width="1.4"/><ellipse cx="60" cy="76" rx="26" ry="14" fill="none" stroke="' + C(.45) + '" stroke-width="1.2"/>' + brins
        + '<path d="M60 50 C52 40 52 30 60 24 C68 30 68 40 60 50 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.2"/>'
        + '<path class="' + k + '-p" d="M60 46 C56 40 56 33 60 29 C64 33 64 40 60 46 Z" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width=".7"/>'
        + '<path d="M60 50 V58" stroke="' + C(.55) + '" stroke-width="1.4"/>' + ru(K, 60, 106, 3, 6, 5.5, .45));
    }
    return base(o, K, P(K) + css(K, '.$-db{transform-origin:60px 74px;animation:$db 4s ease-in-out infinite}@keyframes $db{50%{transform:rotate(-4deg)}}'),
      '<ellipse cx="60" cy="84" rx="40" ry="18" fill="rgba(8,12,22,.75)" stroke="' + C(.18) + '" stroke-width="1"/>'
      + '<g transform="rotate(-14 46 74)">' + bague(46, 72, 24, 16, 6) + '</g>'
      + '<g class="' + k + '-db"><g transform="rotate(14 74 76)">' + bague(74, 74, 24, 16, 6) + '</g></g>'
      + gem(K, 60, 56, 4.5) + '<path d="M54 56 H48 M66 56 H72" stroke="' + D(.5) + '" stroke-width="1"/>' + ru(K, 60, 108, 3, 3, 5.5, .45));
  },
  fer(o, K) {
    const { k, C, D } = K;
    let clous = ''; for (let i = 0; i < 6; i++) { const a = Math.PI * (.95 + i * .22); clous += '<circle cx="' + K.f(60 + Math.cos(a) * 30) + '" cy="' + K.f(58 + Math.sin(a) * 30) + '" r="1.6" fill="' + C(.55) + '"/>'; }
    const one = (tr, sc) => '<g transform="' + tr + '"><path d="M36 92 L32 60 C30 34 46 22 60 22 C74 22 90 34 88 60 L84 92 H72 L75 62 C76 44 70 36 60 36 C50 36 44 44 45 62 L48 92 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="' + (1.5 / sc) + '" stroke-linejoin="round"/>'
      + '<path d="M40 88 L37 60 C36 40 48 29 60 29 C72 29 84 40 83 60 L80 88" fill="none" stroke="' + C(.3) + '" stroke-width="1" stroke-dasharray="2 3"/>' + clous + '</g>';
    return base(o, K, P(K) + css(K, '.$-fy{animation:$fy 3.2s ease-in-out infinite}@keyframes $fy{50%{transform:translate(2px,-2px)}}'),
      one('translate(18 30) scale(.62)', .62) + '<g class="' + k + '-fy">' + one('translate(4 -2)', 1) + '</g>'
      + gem(K, 64, 26, 3.4) + '<path d="M90 30 C98 24 106 26 110 30 C104 31 99 34 96 38 M92 40 C100 38 106 42 108 46" fill="none" stroke="' + D(.55) + '" stroke-width="1"/>'
      + ru(K, 64, 112, 3, 7, 5.5, .5));
  },
  // --- Lot TR : chaudron · ciseaux · miroir · tapis ---
  chaudron(o, K) {
    const { k, C, D } = K;
    return base(o, K, P(K) + css(K, '.$-bu{animation:$bu 2.8s ease-in infinite;opacity:0}@keyframes $bu{0%{opacity:0;transform:translateY(0)}30%{opacity:.8}100%{opacity:0;transform:translateY(-22px)}}.$-st{animation:$st 4s ease-in-out infinite}@keyframes $st{50%{transform:translateX(3px);opacity:.35}}'),
      '<path d="M34 50 Q24 50 26 40 M86 50 Q96 50 94 40" fill="none" stroke="' + C(.6) + '" stroke-width="2.2" stroke-linecap="round"/>'
      + '<path d="M26 50 H94 L92 58 C92 86 80 100 60 100 C40 100 28 86 28 58 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M24 50 H96" stroke="' + C(.75) + '" stroke-width="3" stroke-linecap="round"/>'
      + '<path d="M30 54 Q60 62 90 54" fill="url(#' + k + 'g)" fill-opacity=".55" stroke="' + D(.7) + '" stroke-width=".9"/>'
      + '<path d="M34 66 Q60 72 86 66 M36 80 Q60 86 84 80" fill="none" stroke="' + C(.28) + '" stroke-width="1"/>'
      + '<path d="M40 98 L34 110 M80 98 L86 110 M60 100 V110" stroke="' + C(.6) + '" stroke-width="2.2" stroke-linecap="round"/>'
      + '<circle class="' + k + '-bu" cx="50" cy="50" r="2.4" fill="none" stroke="' + D(.7) + '" stroke-width=".9"/><circle class="' + k + '-bu" cx="66" cy="48" r="1.8" fill="none" stroke="' + D(.7) + '" stroke-width=".9" style="animation-delay:1.1s"/><circle class="' + k + '-bu" cx="74" cy="51" r="1.4" fill="none" stroke="' + D(.7) + '" stroke-width=".8" style="animation-delay:2s"/>'
      + '<path class="' + k + '-st" d="M52 40 C46 32 58 26 52 16 M68 40 C62 32 74 26 68 18" fill="none" stroke="' + D(.4) + '" stroke-width="1.1" stroke-linecap="round"/>'
      + gem(K, 60, 76, 3.6) + ru(K, 60, 92, 3, 4, 5.5, .5));
  },
  ciseaux(o, K) {
    const { k, C, D } = K;
    const lame = s => '<path d="M60 64 L' + (60 + s * 8) + ' 60 L' + (60 + s * 4) + ' 14 Q60 10 ' + (60 - s * 1) + ' 18 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.3" stroke-linejoin="round"/><path d="M' + (60 + s * 2) + ' 58 L' + (60 + s * 2) + ' 22" stroke="' + D(.35) + '" stroke-width=".8"/>';
    const anse = s => '<path d="M60 66 L' + (60 + s * 10) + ' 80" stroke="' + C(.65) + '" stroke-width="2"/><ellipse cx="' + (60 + s * 14) + '" cy="92" rx="10" ry="13" fill="none" stroke="' + C(.7) + '" stroke-width="2.2"/><ellipse cx="' + (60 + s * 14) + '" cy="92" rx="6" ry="9" fill="none" stroke="' + C(.25) + '" stroke-width="1"/>';
    return base(o, K, P(K) + css(K, '.$-sa{transform-origin:60px 64px;animation:$sa 3.4s ease-in-out infinite}@keyframes $sa{50%{transform:rotate(-6deg)}}.$-sb{transform-origin:60px 64px;animation:$sb 3.4s ease-in-out infinite}@keyframes $sb{50%{transform:rotate(6deg)}}.$-fil{animation:$fil 3.4s ease-in-out infinite}@keyframes $fil{40%,60%{opacity:0}}'),
      '<path class="' + k + '-fil" d="M20 34 Q40 40 60 34 T100 34" fill="none" stroke="' + D(.5) + '" stroke-width="1" stroke-dasharray="1 2"/>'
      + '<g class="' + k + '-sa">' + lame(-1) + anse(-1) + '</g><g class="' + k + '-sb">' + lame(1) + anse(1) + '</g>'
      + gem(K, 60, 64, 3.6) + ru(K, 60, 112, 3, 6, 5.5, .5));
  },
  miroir(o, K) {
    const { k, C, D } = K;
    let perles = ''; for (let i = 0; i < 10; i++) { const a = Math.PI * 2 * i / 10; perles += '<circle cx="' + K.f(60 + Math.cos(a) * 33) + '" cy="' + K.f(52 + Math.sin(a) * 41) + '" r="1.5" fill="' + C(.5) + '"/>'; }
    return base(o, K, P(K) + css(K, '.$-sh{animation:$sh 4.5s ease-in-out infinite}@keyframes $sh{0%,100%{transform:translateX(-30px);opacity:0}50%{opacity:.5}70%{transform:translateX(30px);opacity:0}}.$-gh{animation:$gh 6s ease-in-out infinite}@keyframes $gh{50%{opacity:.15}}'),
      '<defs><clipPath id="' + k + 'm"><ellipse cx="60" cy="52" rx="26" ry="34"/></clipPath></defs>'
      + '<ellipse cx="60" cy="52" rx="30" ry="38" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="2"/>' + perles
      + '<ellipse cx="60" cy="52" rx="26" ry="34" fill="rgba(5,8,16,.95)" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<g clip-path="url(#' + k + 'm)"><path class="' + k + '-gh" d="M52 44 a8 8 0 1 1 16 0 a8 8 0 1 1 -16 0 M46 86 C46 66 74 66 74 86" fill="none" stroke="' + D(.45) + '" stroke-width="1"/>'
      + '<path class="' + k + '-sh" d="M44 10 L52 10 L36 96 L28 96 Z" fill="' + D(.25) + '"/></g>'
      + '<path d="M60 90 V100 M48 112 Q60 100 72 112 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + gem(K, 60, 14, 3.6) + ru(K, 60, 108, 3, 5, 5, .5));
  },
  tapis(o, K) {
    const { k, C, D } = K;
    let frange = ''; for (let i = 0; i < 9; i++) frange += '<path d="M' + (24 + i * 2) + ' ' + (44 + i * 6) + ' l-6 2" stroke="' + C(.45) + '" stroke-width="1"/><path d="M' + (88 + i * 2) + ' ' + (30 + i * 6) + ' l6 -2" stroke="' + C(.45) + '" stroke-width="1"/>';
    return base(o, K, P(K) + css(K, '.$-fy{animation:$fy 3.6s ease-in-out infinite}@keyframes $fy{50%{transform:translateY(-4px)}}.$-wn{animation:$wn 2.4s linear infinite}@keyframes $wn{from{stroke-dashoffset:0}to{stroke-dashoffset:-20}}'),
      '<g class="' + k + '-fy"><path d="M24 44 Q56 34 88 30 Q92 50 106 84 Q72 90 40 98 Q36 70 24 44 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M32 50 Q58 42 84 38 Q88 54 98 78 Q72 84 44 90 Q40 70 32 50 Z" fill="none" stroke="' + C(.35) + '" stroke-width="1"/>'
      + '<path d="M64 52 L74 64 L64 76 L54 64 Z" fill="url(#' + k + 'g)" fill-opacity=".7" stroke="' + D(.8) + '" stroke-width=".9"/>'
      + '<path d="M44 58 l4 4 -4 4 -4 -4 Z M86 52 l4 4 -4 4 -4 -4 Z M52 82 l4 4 -4 4 -4 -4 Z M88 74 l4 4 -4 4 -4 -4 Z" fill="none" stroke="' + C(.4) + '" stroke-width=".9"/>' + frange + '</g>'
      + '<path class="' + k + '-wn" d="M14 104 Q40 96 60 106 T108 102 M20 112 Q46 106 66 112" fill="none" stroke="' + D(.35) + '" stroke-width="1" stroke-dasharray="6 4"/>'
      + gem(K, 64, 64, 2.6) + ru(K, 64, 22, 3, 8, 5.5, .5));
  },
};
