// Silhouettes du lot PC (et suivants) — DA « Trait Runique ». Fusionnées APRÈS formes.js : une entrée de même nom l'enrichit (variantes).
const F1 = require('./formes.js');
const DARK = 'rgba(10,14,26,.92)';
const ru = (K, x, y, n, s, size, a) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 5.5) + '" font-family="serif" fill="' + K.C(a || .5) + '">' + K.runes(n, s) + '</text>';
const va = o => o.visuel && o.visuel.variante;
const css = (K, s) => s.replace(/\$/g, K.k);
const P = K => css(K, '.$-p{animation:$p 3.6s ease-in-out infinite}@keyframes $p{50%{opacity:.55}}');
const TW = '.$-tw{animation:$tw 3.4s ease-in-out infinite;opacity:0}@keyframes $tw{0%,60%,100%{opacity:0;transform:scale(.3)}75%{opacity:1;transform:scale(1)}}';
const MO = '.$-mo{animation:$mo 5s ease-in-out infinite}@keyframes $mo{50%{opacity:.4}}';
const motifDe = (o, K) => F1._motif(o, K);
const base = (o, K, extra, body) => K.style(css(K, MO + TW) + (extra || '')) + '<defs>' + K.grad() + '</defs>' + K.sceau() + motifDe(o, K) + body;
const gem = (K, x, y, r) => '<circle class="' + K.k + '-p" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + K.k + 'g)" stroke="' + K.D(.85) + '" stroke-width=".9"/>';

module.exports = {
  // ----- enrichissements de formes existantes -----
  bottes(o, K) {
    const s = F1.bottes(o, K), C = K.C, D = K.D;
    if (va(o) === 'ailes') return s + '<path d="M70 36 C80 28 92 26 100 30 C94 32 88 36 84 40 C92 40 98 44 100 48 C92 48 82 46 72 46" fill="' + D(.15) + '" stroke="' + D(.7) + '" stroke-width="1"/><path d="M76 38 L94 32 M76 43 L95 45" stroke="' + D(.4) + '" stroke-width=".8"/>';
    if (va(o) === 'fourrure') return s + '<path d="M42 30 q2 -5 4 0 q2 -5 4 0 q2 -5 4 0 q2 -5 4 0 q2 -5 4 0 q2 -5 4 0 q2 -5 4 0 V34 H42 Z" fill="' + C(.18) + '" stroke="' + D(.6) + '" stroke-width=".9"/><path d="M28 110 l3 -4 l3 4 M86 110 l3 -4 l3 4" fill="none" stroke="' + D(.5) + '" stroke-width="1"/>';
    if (va(o) === 'longue') return s + '<path d="M46 62 H70 M46 70 H70" stroke="' + C(.45) + '" stroke-width="1.4"/><path d="M18 104 H34 M38 104 H54" stroke="' + D(.4) + '" stroke-width="1" stroke-dasharray="3 3"/>';
    return s;
  },
  gants(o, K) {
    if (va(o) !== 'mitaine') return F1.gants(o, K);
    const { k, C, D } = K;
    return base(o, K, P(K), [43, 50.5, 58, 65.5].map((x, i) => '<rect x="' + x + '" y="' + (44 - (i === 1 || i === 2 ? 3 : 0)) + '" width="6.5" height="' + (16 + (i === 1 || i === 2 ? 3 : 0)) + '" rx="3.2" fill="none" stroke="' + C(.4) + '" stroke-width="1" stroke-dasharray="2 1.5"/>').join('')
      + '<path d="M42 56 L78 56 Q80 70 78 84 L76 100 L44 100 L42 84 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M42 56 H78" stroke="' + D(.6) + '" stroke-width="2"/><rect x="30" y="58" width="10" height="16" rx="5" transform="rotate(-28 35 66)" fill="' + DARK + '" stroke="' + C(.55) + '" stroke-width="1.1"/>'
      + '<path d="M48 70 Q60 64 72 70 M48 82 Q60 76 72 82" fill="none" stroke="' + D(.35) + '" stroke-width="1"/>' + gem(K, 60, 92, 4));
  },
  baton(o, K) {
    const v = va(o), { k, C, D } = K;
    if (v !== 'serpent' && v !== 'liane') return F1.baton(o, K);
    const head = v === 'serpent'
      ? '<path d="M60 40 C50 34 50 22 58 16 C64 12 72 16 70 22 C68 28 60 26 62 20" fill="none" stroke="' + C(.65) + '" stroke-width="3" stroke-linecap="round"/><circle cx="66" cy="18" r="1.4" fill="url(#' + k + 'g)"/><path d="M71 22 l5 2 M71 22 l5 -1" stroke="' + D(.8) + '" stroke-width=".8"/>'
      : '<path d="M60 40 C70 34 52 26 62 18 C70 12 58 8 66 4" fill="none" stroke="' + D(.7) + '" stroke-width="2" stroke-linecap="round"/><path d="M64 26 C70 24 74 26 74 30 C70 31 66 30 64 26 Z M58 14 C52 12 48 14 48 18 C52 19 56 18 58 14 Z" fill="' + D(.2) + '" stroke="' + D(.7) + '" stroke-width=".8"/>';
    return base(o, K, P(K) + css(K, '.$-sz{animation:$sz 3s ease-in-out infinite}@keyframes $sz{50%{transform:translateX(1.5px)}}'), '<g transform="rotate(10 60 62)">'
      + '<path d="M58 40 L62 40 L63 110 L57 110 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.3"/>'
      + '<path class="' + k + '-sz" d="M57 52 C66 56 54 62 63 66 C54 70 66 76 57 80 C66 84 54 90 63 94" fill="none" stroke="' + D(.5) + '" stroke-width="1.2"/>'
      + head + ru(K, 60, 104, 1, 3, 5, .5) + '<circle class="' + k + '-p" cx="60" cy="44" r="3" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width=".8"/></g>');
  },
  // ----- nouvelles silhouettes -----
  sceptre(o, K) {
    const { k, C, D } = K, v = va(o) || ['sceau', 'aile', 'globe'][K.h % 3];
    const tete = v === 'sceau' ? '<circle cx="60" cy="28" r="13" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5"/><circle cx="60" cy="28" r="9" fill="none" stroke="' + D(.4) + '" stroke-width="1" stroke-dasharray="1.5 2"/>' + gem(K, 60, 28, 5)
      : v === 'aile' ? '<path d="M60 40 C46 36 40 24 44 14 C50 22 56 24 60 26 C64 24 70 22 76 14 C80 24 74 36 60 40 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.4" stroke-linejoin="round"/>' + gem(K, 60, 30, 4)
        : '<circle cx="60" cy="26" r="11" fill="url(#' + k + 'g)" fill-opacity=".5" class="' + k + '-p" stroke="' + D(.85) + '" stroke-width="1.2"/><path d="M49 26 H71 M60 15 V37" stroke="' + C(.5) + '" stroke-width="1"/><path d="M50 38 Q60 44 70 38" fill="none" stroke="' + C(.6) + '" stroke-width="1.4"/>';
    return base(o, K, P(K), '<g transform="rotate(-18 60 62)">'
      + '<path d="M56.5 42 H63.5 L62.5 100 H57.5 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.3"/>'
      + '<path d="M54 46 H66 M55 70 H65 M56 94 H64" stroke="' + C(.55) + '" stroke-width="2"/>' + ru(K, 60, 84, 1, 2, 5, .55)
      + '<circle cx="60" cy="104" r="3.5" fill="' + C(.2) + '" stroke="' + C(.6) + '" stroke-width="1"/>' + tete + '</g>');
  },
  balai(o, K) {
    const { k, C, D } = K;
    let brins = ''; for (let i = 0; i < 9; i++) brins += '<path d="M' + (54 + i * 1.5) + ' 82 L' + (46 + i * 3.5) + ' 110" stroke="' + C(.4) + '" stroke-width="1"/>';
    return base(o, K, css(K, '.$-fl{animation:$fl 3.2s ease-in-out infinite}@keyframes $fl{50%{transform:translateY(-3px)}}'), '<g class="' + k + '-fl"><g transform="rotate(-40 60 62)">'
      + '<rect x="58" y="4" width="5" height="76" rx="2" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M54 80 H67 C70 92 76 102 78 112 H43 C45 102 51 92 54 80 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.3" stroke-linejoin="round"/>' + brins
      + '<rect x="52" y="78" width="17" height="6" rx="2" fill="' + C(.2) + '" stroke="' + C(.6) + '" stroke-width="1"/>' + gem(K, 60.5, 81, 2.2)
      + ru(K, 60.5, 40, 1, 3, 5, .5) + '</g></g>'
      + '<path d="M14 100 C24 98 30 102 40 98 M20 108 C30 106 36 110 46 106" fill="none" stroke="' + D(.35) + '" stroke-width="1" stroke-dasharray="3 3"/>');
  },
  couronne(o, K) {
    const { k, C, D } = K, v = va(o) || ['bandeau', 'diademe', 'couronne'][K.h % 3];
    if (v === 'bandeau') return base(o, K, P(K),
      '<ellipse cx="60" cy="64" rx="38" ry="14" fill="none" stroke="' + C(.25) + '" stroke-width="8"/><path d="M22 60 A38 14 0 0 0 98 60 M22 66 A38 14 0 0 0 98 66" fill="none" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M22 63 A38 14 0 0 0 98 63" fill="none" stroke="' + DARK + '" stroke-width="5"/><path d="M30 70 L40 74 M80 74 L90 70" stroke="' + D(.4) + '" stroke-width="1"/>'
      + '<path d="M60 70 L67 77 L60 84 L53 77 Z" fill="url(#' + k + 'g)" class="' + k + '-p" stroke="' + D(.85) + '" stroke-width=".9"/>' + ru(K, 60, 44, 4, 1, 6, .45));
    const pts = v === 'diademe' ? 'M24 72 L36 62 L48 66 L60 40 L72 66 L84 62 L96 72' : 'M24 74 L28 46 L42 62 L50 38 L60 56 L70 38 L78 62 L92 46 L96 74';
    return base(o, K, P(K),
      '<path d="' + pts + ' Q60 84 24 74 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M26 72 Q60 82 94 72" fill="none" stroke="' + C(.35) + '" stroke-width="1"/>'
      + (v === 'couronne' ? [[28, 46], [50, 38], [70, 38], [92, 46]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="2" fill="' + C(.3) + '" stroke="' + C(.7) + '" stroke-width=".8"/>').join('') : '')
      + gem(K, 60, v === 'diademe' ? 58 : 66, 4.5) + ru(K, 60, 100, 3, 4));
  },
  onguent(o, K) {
    const { k, C, D } = K;
    return base(o, K, P(K),
      '<rect x="36" y="38" width="48" height="12" rx="3" fill="' + C(.16) + '" stroke="' + C(.65) + '" stroke-width="1.3"/><path d="M40 44 H80" stroke="' + C(.3) + '" stroke-width="1" stroke-dasharray="2 2"/>'
      + '<path d="M38 52 H82 L80 96 Q60 104 40 96 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<ellipse cx="60" cy="56" rx="20" ry="3.5" fill="url(#' + k + 'g)" class="' + k + '-p" stroke="' + D(.8) + '" stroke-width=".8"/>'
      + '<path d="M50 68 H70 V84 H50 Z" fill="none" stroke="' + C(.35) + '" stroke-width="1"/>' + ru(K, 60, 80, 2, 2, 7, .55)
      + '<path d="M60 22 C62 26 64 28 64 31 A4 4 0 0 1 56 31 C56 28 58 26 60 22 Z" fill="' + D(.2) + '" stroke="' + D(.7) + '" stroke-width=".9"/>');
  },
  sac(o, K) {
    const { k, C, D } = K, v = va(o) || ['besace', 'bourse'][K.h % 2];
    if (v === 'bourse') return base(o, K, P(K),
      '<path d="M48 40 H72 L66 50 C86 58 90 96 60 100 C30 96 34 58 54 50 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M54 50 Q60 54 66 50" fill="none" stroke="' + C(.6) + '" stroke-width="2"/><path d="M60 50 C54 58 48 56 46 62 M60 50 C66 58 72 56 74 62" fill="none" stroke="' + D(.5) + '" stroke-width="1"/>'
      + gem(K, 60, 76, 5) + ru(K, 60, 94, 3, 3, 5, .5));
    return base(o, K, P(K),
      '<path d="M38 40 C38 18 82 18 82 40" fill="none" stroke="' + C(.55) + '" stroke-width="3"/>'
      + '<rect x="28" y="40" width="64" height="56" rx="8" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5"/>'
      + '<path d="M28 48 Q60 70 92 48 L92 58 Q60 78 28 58 Z" fill="' + C(.12) + '" stroke="' + C(.55) + '" stroke-width="1.1"/>'
      + '<rect x="55" y="62" width="10" height="10" rx="2" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1"/>' + gem(K, 60, 67, 2.6)
      + '<path d="M36 86 H84" stroke="' + C(.25) + '" stroke-width="1" stroke-dasharray="3 2"/>' + ru(K, 60, 84, 4, 5, 5.5, .45));
  },
  bracelet(o, K) {
    const { k, C, D } = K;
    const anneau = (cy, rx) => '<ellipse cx="60" cy="' + cy + '" rx="' + rx + '" ry="10" fill="none" stroke="' + C(.6) + '" stroke-width="1.4"/><ellipse cx="60" cy="' + (cy + 5) + '" rx="' + rx + '" ry="10" fill="none" stroke="' + C(.3) + '" stroke-width="1"/>';
    return base(o, K, P(K), anneau(46, 30) + anneau(76, 30)
      + '<path d="M30 46 V51 M90 46 V51 M30 76 V81 M90 76 V81" stroke="' + C(.5) + '" stroke-width="1"/>'
      + '<rect x="52" y="50" width="16" height="10" rx="2" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.1"/>' + gem(K, 60, 55, 3)
      + '<rect x="52" y="80" width="16" height="10" rx="2" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.1"/><circle cx="60" cy="85" r="2.6" fill="' + D(.6) + '"/>'
      + ru(K, 60, 104, 3, 2));
  },
  lanterne(o, K) {
    const { k, C, D } = K;
    return base(o, K, css(K, '.$-fl{transform-origin:60px 66px;animation:$fl 1.8s ease-in-out infinite}@keyframes $fl{50%{transform:scale(.9,1.08)}}'),
      '<path d="M50 24 A10 10 0 0 1 70 24" fill="none" stroke="' + C(.6) + '" stroke-width="2"/><path d="M44 30 H76 L72 38 H48 Z" fill="' + C(.16) + '" stroke="' + C(.65) + '" stroke-width="1.2"/>'
      + '<rect x="44" y="38" width="32" height="50" rx="3" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.4"/>'
      + '<path d="M52 38 V88 M68 38 V88" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<path class="' + k + '-fl" d="M60 52 C65 58 66 64 63 70 C61 72 59 72 57 70 C54 64 55 58 60 52 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>'
      + '<path d="M42 88 H78 L74 96 H46 Z" fill="' + C(.16) + '" stroke="' + C(.65) + '" stroke-width="1.2"/>' + ru(K, 60, 110, 3, 6));
  },
  rouleau(o, K) {
    const { k, C, D } = K;
    return base(o, K, P(K),
      '<rect x="30" y="30" width="60" height="60" fill="' + DARK + '" stroke="' + C(.55) + '" stroke-width="1.2"/>'
      + '<rect x="24" y="22" width="72" height="10" rx="5" fill="' + C(.15) + '" stroke="' + C(.65) + '" stroke-width="1.3"/><rect x="24" y="88" width="72" height="10" rx="5" fill="' + C(.15) + '" stroke="' + C(.65) + '" stroke-width="1.3"/>'
      + [44, 52, 60, 68].map((y, i) => '<path d="M38 ' + y + ' H' + (82 - i * 6) + '" stroke="' + C(.3) + '" stroke-width="1" stroke-dasharray="' + (3 + i) + ' 2"/>').join('')
      + '<path d="M60 82 L54 96 M60 82 L66 96" stroke="' + D(.6) + '" stroke-width="2"/>' + gem(K, 60, 80, 5.5) + ru(K, 60, 40, 4, 2, 6, .55));
  },
  plume(o, K) {
    const { k, C, D } = K;
    let barbes = ''; for (let i = 0; i < 9; i++) { const t = 26 + i * 8; barbes += '<path d="M' + (38 + i * 4.2) + ' ' + (92 - i * 8.2) + ' l-' + (8 - i * .5) + ' -6 M' + (38 + i * 4.2) + ' ' + (92 - i * 8.2) + ' l' + (6 - i * .3) + ' 7" stroke="' + D(.4) + '" stroke-width=".8"/>'; }
    return base(o, K, P(K),
      '<path d="M32 104 C40 80 60 40 88 16 C84 46 64 84 36 102 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.4"/>'
      + '<path d="M30 108 C46 84 66 50 86 20" fill="none" stroke="' + C(.6) + '" stroke-width="1.6"/>' + barbes
      + '<path class="' + k + '-p" d="M86 20 C84 28 80 32 76 34 C78 28 82 22 86 20 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>' + ru(K, 82, 96, 2, 3, 6, .5));
  },
  tambour(o, K) {
    const { k, C, D } = K;
    let cordes = ''; for (let i = 0; i < 6; i++) cordes += '<path d="M' + (32 + i * 11.2) + ' ' + (i % 2 ? 50 : 52) + ' L' + (37.6 + i * 11.2) + ' 86" stroke="' + C(.45) + '" stroke-width="1"/>';
    return base(o, K, css(K, '.$-bt{transform-origin:60px 46px;animation:$bt 1.2s ease-in-out infinite}@keyframes $bt{10%{transform:scale(1.03,.94)}25%{transform:none}}'),
      '<path d="M28 46 V86 Q60 98 92 86 V46" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5"/>' + cordes
      + '<ellipse class="' + k + '-bt" cx="60" cy="46" rx="32" ry="10" fill="url(#' + k + 'g)" fill-opacity=".35" stroke="' + C(.7) + '" stroke-width="1.5"/>'
      + '<path d="M28 84 Q60 96 92 84" fill="none" stroke="' + C(.5) + '" stroke-width="2"/>'
      + '<path d="M76 30 L96 14 M44 30 L28 12" stroke="' + C(.6) + '" stroke-width="2.4" stroke-linecap="round"/><circle cx="97" cy="13" r="3" fill="' + D(.5) + '"/><circle cx="27" cy="11" r="3" fill="' + D(.5) + '"/>'
      + ru(K, 60, 74, 3, 5, 6, .5));
  },
  eventail(o, K) {
    const { k, C, D } = K;
    let lames = ''; for (let i = 0; i <= 8; i++) { const a = Math.PI * (1.1 + i * .1); lames += '<path d="M60 96 L' + K.f(60 + Math.cos(a) * 48) + ' ' + K.f(96 + Math.sin(a) * 48) + '" stroke="' + C(.4) + '" stroke-width="1"/>'; }
    return base(o, K, css(K, '.$-ev{transform-origin:60px 96px;animation:$ev 4s ease-in-out infinite}@keyframes $ev{50%{transform:rotate(-4deg)}}'), '<g class="' + k + '-ev">'
      + '<path d="M60 96 L' + K.f(60 + Math.cos(Math.PI * 1.1) * 48) + ' ' + K.f(96 + Math.sin(Math.PI * 1.1) * 48) + ' A48 48 0 0 1 ' + K.f(60 + Math.cos(Math.PI * 1.9) * 48) + ' ' + K.f(96 + Math.sin(Math.PI * 1.9) * 48) + ' Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + lames + '<path d="M' + K.f(60 + Math.cos(Math.PI * 1.15) * 38) + ' ' + K.f(96 + Math.sin(Math.PI * 1.15) * 38) + ' A38 38 0 0 1 ' + K.f(60 + Math.cos(Math.PI * 1.85) * 38) + ' ' + K.f(96 + Math.sin(Math.PI * 1.85) * 38) + '" fill="none" stroke="' + D(.45) + '" stroke-width="1" stroke-dasharray="2 3"/>'
      + gem(K, 60, 96, 4) + '</g>' + ru(K, 60, 70, 3, 4, 6, .5));
  },
  selle(o, K) {
    const { k, C, D } = K;
    return base(o, K, P(K),
      '<path d="M22 58 C30 50 40 56 48 62 C56 66 64 66 72 62 C80 56 88 42 98 46 C102 50 98 58 92 64 L86 80 L34 80 L26 68 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M34 80 L30 96 M86 80 L90 96" stroke="' + C(.5) + '" stroke-width="1.4"/><path d="M52 80 V100 H60 V92" fill="none" stroke="' + C(.55) + '" stroke-width="1.6"/>'
      + '<path d="M36 70 Q60 76 84 70" fill="none" stroke="' + C(.3) + '" stroke-width="1" stroke-dasharray="2 2"/>' + gem(K, 92, 52, 3) + ru(K, 60, 112, 3, 3));
  },
  serpe(o, K) {
    const { k, C, D } = K;
    return base(o, K, P(K), '<g transform="rotate(-14 60 62)">'
      + '<rect x="57" y="58" width="6" height="50" rx="2" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.2"/><path d="M57 66 L63 70 M57 74 L63 78 M57 82 L63 86" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<path d="M60 58 C60 30 80 16 96 22 C84 22 70 32 68 58 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M66 50 C68 36 78 26 90 24" fill="none" stroke="' + D(.45) + '" stroke-width="1"/>' + gem(K, 60, 58, 3.5) + ru(K, 60, 100, 1, 5, 5, .5) + '</g>');
  },
  lance(o, K) {
    const { k, C, D } = K;
    return base(o, K, P(K), '<g transform="rotate(35 60 62)">'
      + '<rect x="58" y="30" width="4" height="84" rx="1.5" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.1"/>'
      + '<path d="M60 4 L67 22 L62 32 H58 L53 22 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.3" stroke-linejoin="round"/><path d="M60 8 V30" stroke="' + D(.5) + '" stroke-width="1"/>'
      + '<path d="M58 38 H62 M58 41 H62" stroke="' + C(.5) + '" stroke-width="1.2"/>' + gem(K, 60, 34, 2.6) + ru(K, 60, 76, 1, 2, 5, .5) + '</g>');
  },
  vase(o, K) {
    const { k, C, D } = K, v = va(o) || ['carafe', 'cruche'][K.h % 2];
    const corps = v === 'carafe' ? 'M54 20 H66 V40 C82 48 86 70 82 86 C78 100 42 100 38 86 C34 70 38 48 54 40 Z' : 'M46 30 H74 L72 40 C86 48 90 72 84 88 C78 102 42 102 36 88 C30 72 34 48 48 40 Z';
    return base(o, K, P(K) + css(K, '.$-w{animation:$w 4s linear infinite}@keyframes $w{to{transform:translateX(20px)}}'),
      '<clipPath id="' + k + 'c"><path d="' + corps + '"/></clipPath><path d="' + corps + '" fill="' + DARK + '"/>'
      + '<g clip-path="url(#' + k + 'c)"><path class="' + k + '-w" d="M0 66 q5 -3 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 V120 H0 Z" fill="url(#' + k + 'g)" opacity=".45"/></g>'
      + '<path d="' + corps + '" fill="none" stroke="' + C(.65) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + (v === 'cruche' ? '<path d="M84 52 C98 54 98 78 84 80" fill="none" stroke="' + C(.6) + '" stroke-width="2.4"/><path d="M46 30 L40 26" stroke="' + C(.6) + '" stroke-width="2"/>' : '<rect x="52" y="14" width="16" height="7" rx="2" fill="' + C(.16) + '" stroke="' + C(.6) + '" stroke-width="1"/>')
      + ru(K, 60, 80, 3, 2, 6, .5));
  },
  fiole2(o, K) {   // potions : flacon carré / ampoule (la fiole ronde du pilote reste la forme « fiole » par défaut)
    const { k, C, D } = K, v = va(o) === 'ampoule' ? 'ampoule' : 'flacon';
    const corps = v === 'flacon' ? 'M50 24 V40 H40 Q36 40 36 44 V100 Q36 104 40 104 H80 Q84 104 84 100 V44 Q84 40 80 40 H70 V24 Z' : 'M56 18 V44 C46 54 44 76 48 92 C50 102 70 102 72 92 C76 76 74 54 64 44 V18 Z';
    const lvl = 60 + (K.h % 10);
    return base(o, K, css(K, '.$-w{animation:$w 4s linear infinite}@keyframes $w{to{transform:translateX(20px)}}.$-b{animation:$b 3.4s ease-in infinite;opacity:0}@keyframes $b{20%{opacity:.8}100%{transform:translateY(-26px);opacity:0}}.$-b2{animation-delay:1.6s}'),
      '<clipPath id="' + k + 'c"><path d="' + corps + '"/></clipPath><path d="' + corps + '" fill="' + DARK + '"/>'
      + '<g clip-path="url(#' + k + 'c)"><path class="' + k + '-w" d="M0 ' + lvl + ' q5 -3 10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 t10 0 V120 H0 Z" fill="url(#' + k + 'g)" opacity=".55"/>'
      + '<circle class="' + k + '-b" cx="54" cy="96" r="1.4" fill="none" stroke="' + D(.7) + '" stroke-width=".8"/><circle class="' + k + '-b ' + k + '-b2" cx="66" cy="94" r="1.1" fill="none" stroke="' + D(.7) + '" stroke-width=".8"/></g>'
      + '<path d="' + corps + '" fill="none" stroke="' + C(.6) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<rect x="' + (v === 'flacon' ? 47 : 53) + '" y="' + (v === 'flacon' ? 14 : 10) + '" width="' + (v === 'flacon' ? 26 : 14) + '" height="10" rx="2" fill="' + D(.18) + '" stroke="' + D(.6) + '" stroke-width="1"/>'
      + (v === 'flacon' ? '<rect x="44" y="54" width="32" height="16" rx="2" fill="rgba(10,14,26,.6)" stroke="' + C(.4) + '" stroke-width="1"/>' + ru(K, 60, 65, 3, 4, 6, .6) : ru(K, 60, 30, 1, 4, 6, .5)));
  },
  amulette(o, K) {   // + variante « broche » (épingle ronde) et « collier » (rang de perles)
    const v = va(o), { k, C, D } = K;
    if (v === 'broche') return base(o, K, P(K),
      '<path d="M24 86 L96 40" stroke="' + C(.55) + '" stroke-width="1.6"/><path d="M96 40 l-6 1 l2 4 Z" fill="' + C(.6) + '"/>'
      + '<circle cx="60" cy="62" r="24" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5"/>'
      + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return '<circle cx="' + K.f(60 + Math.cos(a) * 19) + '" cy="' + K.f(62 + Math.sin(a) * 19) + '" r="1.5" fill="' + C(.45) + '"/>'; }).join('')
      + '<path d="M60 48 L72 62 L60 76 L48 62 Z" fill="none" stroke="' + D(.45) + '" stroke-width="1"/>' + gem(K, 60, 62, 6) + ru(K, 60, 104, 3, 2));
    if (v === 'collier') return base(o, K, P(K),
      Array.from({ length: 15 }, (_, i) => { const a = Math.PI * (0.05 + i * 0.064); return '<circle cx="' + K.f(60 + Math.cos(a) * 38) + '" cy="' + K.f(40 + Math.sin(a) * 42) + '" r="3" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1"/>'; }).join('')
      + '<path d="M60 82 L68 92 L60 104 L52 92 Z" fill="url(#' + k + 'g)" class="' + k + '-p" stroke="' + D(.85) + '" stroke-width="1"/>' + ru(K, 60, 58, 3, 6, 6, .45));
    return F1.amulette(o, K);
  }
};
