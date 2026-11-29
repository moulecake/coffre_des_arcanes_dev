// Silhouettes supplémentaires du générateur (DA « Trait Runique ») — fusionnées dans FORMES par gen-svg.js.
// Chaque forme : (o, K) → contenu SVG (viewBox 120). Variante : o.visuel.variante, sinon dérivée du hash (K.h).
// Rappel DA : aplats sombres, traits fins translucides, UNE touche de dégradé url(#<k>g), runes en texte, aucun reflet brillant.
const DARK = 'rgba(10,14,26,.92)';
const v = (o, K, list) => (o.visuel && o.visuel.variante && list.includes(o.visuel.variante)) ? o.visuel.variante : list[K.h % list.length];
const ru = (K, x, y, n, s, size, a) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 5.5) + '" font-family="serif" fill="' + K.C(a || .5) + '">' + K.runes(n, s) + '</text>';
const anim = (K, css) => K.style(css.replace(/\$/g, K.k));
const pulse = K => '.$-p{animation:$p 3.6s ease-in-out infinite}@keyframes $p{50%{opacity:.55}}'.replace(/\$/g, K.k);
const sparkle = (K, x, y, delay) => '<path class="' + K.k + '-tw" style="animation-delay:' + (delay || 0) + 's;transform-origin:' + x + 'px ' + y + 'px" d="M' + x + ' ' + (y - 4) + ' L' + (x + 1) + ' ' + (y - 1) + ' L' + (x + 4) + ' ' + y + ' L' + (x + 1) + ' ' + (y + 1) + ' L' + x + ' ' + (y + 4) + ' L' + (x - 1) + ' ' + (y + 1) + ' L' + (x - 4) + ' ' + y + ' L' + (x - 1) + ' ' + (y - 1) + ' Z" fill="' + K.D(.9) + '"/>';
const twCss = '.$-tw{animation:$tw 3.4s ease-in-out infinite;opacity:0}@keyframes $tw{0%,60%,100%{opacity:0;transform:scale(.3)}75%{opacity:1;transform:scale(1)}}';

// Petits motifs thématiques (2 emplacements : haut-gauche et bas-droite) — rendent chaque objet unique et lisible
function motif(o, K) {
  const m = o.visuel && o.visuel.motif; if (!m) return '';
  const D = K.D, at = (x, y, s) => '<g class="' + K.k + '-mo" transform="translate(' + x + ' ' + y + ')">' + s + '</g>';
  const P = {
    etoiles: '<path d="M0 -5 L1.2 -1.2 L5 0 L1.2 1.2 L0 5 L-1.2 1.2 L-5 0 L-1.2 -1.2 Z" fill="' + D(.5) + '"/><circle cx="7" cy="5" r=".9" fill="' + D(.6) + '"/>',
    rouages: '<circle r="4" fill="none" stroke="' + D(.6) + '" stroke-width="1"/><path d="M0 -6.5V-4M0 4V6.5M-6.5 0H-4M4 0H6.5M-4.6 -4.6L-2.8 -2.8M2.8 2.8L4.6 4.6M-4.6 4.6L-2.8 2.8M2.8 -2.8L4.6 -4.6" stroke="' + D(.6) + '" stroke-width="1.3"/>',
    spirale: '<path d="M0 0 C2 -1 2 3 -1 3 C-5 3 -5 -3 0 -4 C6 -5 7 4 1 6" fill="none" stroke="' + D(.6) + '" stroke-width="1"/>',
    plumes: '<path d="M-5 6 C-3 -1 2 -5 6 -6 C5 -1 1 4 -5 6 Z M-5 6 L3 -3" fill="' + D(.15) + '" stroke="' + D(.6) + '" stroke-width=".9"/>',
    flammes: '<path d="M0 6 C-5 4 -4 -1 -1 -6 C0 -2 3 -2 2 -5 C6 0 5 5 0 6 Z" fill="' + D(.2) + '" stroke="' + D(.65) + '" stroke-width=".9"/>',
    fumee: '<path d="M-5 5 C-8 1 -2 -1 -4 -4 C-5 -7 1 -8 2 -5 C5 -7 8 -3 5 -1" fill="none" stroke="' + D(.5) + '" stroke-width="1" stroke-linecap="round"/>',
    notes: '<path d="M-2 4 V-5 L4 -6 V3" fill="none" stroke="' + D(.65) + '" stroke-width="1"/><ellipse cx="-3.5" cy="4.5" rx="2" ry="1.4" fill="' + D(.6) + '"/><ellipse cx="2.5" cy="3.5" rx="2" ry="1.4" fill="' + D(.6) + '"/>',
    vagues: '<path d="M-7 0 q2 -3 4 0 t4 0 t4 0 t4 0 M-7 4 q2 -3 4 0 t4 0 t4 0" fill="none" stroke="' + D(.55) + '" stroke-width="1"/>',
    lierre: '<path d="M-6 5 C-2 3 -2 -2 3 -4" fill="none" stroke="' + D(.6) + '" stroke-width=".9"/><path d="M0 0 C2 -2 5 -1 5 1 C3 2 1 2 0 0 Z M-4 3 C-4 0 -1 -1 0 1 C-1 3 -3 4 -4 3 Z" fill="' + D(.3) + '" stroke="' + D(.65) + '" stroke-width=".7"/>',
    eclairs: '<path d="M1 -6 L-3 1 H0 L-2 6 L4 -1 H1 Z" fill="' + D(.25) + '" stroke="' + D(.75) + '" stroke-width=".8" stroke-linejoin="round"/>',
    lune: '<path d="M2 -5 A5.5 5.5 0 1 0 2 5 A4 4 0 1 1 2 -5 Z" fill="' + D(.2) + '" stroke="' + D(.65) + '" stroke-width=".9"/>',
    crane: '<path d="M-4 1 C-5 -5 5 -5 4 1 L3 3 H-3 Z" fill="' + D(.12) + '" stroke="' + D(.6) + '" stroke-width=".9"/><circle cx="-1.6" cy="-1" r="1" fill="' + D(.6) + '"/><circle cx="1.6" cy="-1" r="1" fill="' + D(.6) + '"/><path d="M-1.5 3V5M0 3V5M1.5 3V5" stroke="' + D(.6) + '" stroke-width=".7"/>',
    champignons: '<path d="M-5 0 C-5 -5 5 -5 5 0 Z M-1.2 0 V5 H1.2 V0" fill="' + D(.18) + '" stroke="' + D(.65) + '" stroke-width=".9"/><circle cx="-2" cy="-2" r=".8" fill="' + D(.6) + '"/><circle cx="1.8" cy="-2.6" r=".7" fill="' + D(.6) + '"/>',
    fleurs: Array.from({ length: 5 }, (_, i) => '<ellipse rx="1.6" ry="3.2" transform="rotate(' + i * 72 + ') translate(0 -3)" fill="' + D(.2) + '" stroke="' + D(.6) + '" stroke-width=".7"/>').join('') + '<circle r="1.3" fill="' + D(.7) + '"/>',
    gouttes: '<path d="M0 -6 C-3 -1 -4 1 -4 3 A4 4 0 0 0 4 3 C4 1 3 -1 0 -6 Z" fill="' + D(.18) + '" stroke="' + D(.65) + '" stroke-width=".9"/>',
    yeux: '<path d="M-6 0 Q0 -5 6 0 Q0 5 -6 0 Z" fill="none" stroke="' + D(.6) + '" stroke-width=".9"/><circle r="1.6" fill="' + D(.7) + '"/>',
    cartes: '<rect x="-4" y="-5.5" width="8" height="11" rx="1" fill="' + D(.12) + '" stroke="' + D(.6) + '" stroke-width=".9"/><path d="M0 -2 L2 0 L0 2 L-2 0 Z" fill="' + D(.6) + '"/>',
    cle: '<circle cx="-3" cy="0" r="2.5" fill="none" stroke="' + D(.6) + '" stroke-width="1"/><path d="M-0.5 0 H6 M4 0 V2.5 M6 0 V2" stroke="' + D(.6) + '" stroke-width="1"/>'
  };
  const s = P[m]; if (!s) return '';
  return at(20, 26, s) + at(100, 96, s);
}
const motifCss = '.$-mo{animation:$mo 5s ease-in-out infinite}@keyframes $mo{50%{opacity:.4}}';
const base = (o, K, css, body) => anim(K, motifCss + twCss + (css || '')) + '<defs>' + K.grad() + '</defs>' + K.sceau() + motif(o, K) + body;

module.exports = {
  amulette(o, K) {
    const { k, C, D } = K, va = v(o, K, ['disque', 'goutte', 'hexa']);
    const pend = va === 'disque' ? '<circle cx="60" cy="72" r="20" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.5"/><circle cx="60" cy="72" r="14.5" fill="none" stroke="' + D(.3) + '" stroke-width="1" stroke-dasharray="1 2.5"/>'
      : va === 'goutte' ? '<path d="M60 50 C72 64 80 74 80 82 A20 20 0 0 1 40 82 C40 74 48 64 60 50 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.5"/><path d="M60 58 C68 68 73 76 73 82 A13 13 0 0 1 47 82 C47 76 52 68 60 58 Z" fill="none" stroke="' + D(.3) + '" stroke-width="1"/>'
        : '<path d="M60 50 L79 61 V83 L60 94 L41 83 V61 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.5"/><path d="M60 57 L73 64.5 V79.5 L60 87 L47 79.5 V64.5 Z" fill="none" stroke="' + D(.3) + '" stroke-width="1"/>';
    const cy = va === 'goutte' ? 80 : 72;
    return base(o, K, pulse(K), '<path d="M30 14 Q34 40 56 50 M90 14 Q86 40 64 50" fill="none" stroke="' + C(.45) + '" stroke-width="1.2" stroke-dasharray="2.5 1.5"/>'
      + '<rect x="56" y="46" width="8" height="6" rx="2" fill="' + C(.2) + '" stroke="' + C(.6) + '" stroke-width="1"/>' + pend
      + Array.from({ length: 6 }, (_, i) => { const a = i * Math.PI / 3; return '<path d="M' + K.f(60 + Math.cos(a) * 8.5) + ' ' + K.f(cy + Math.sin(a) * 8.5) + 'L' + K.f(60 + Math.cos(a) * 11) + ' ' + K.f(cy + Math.sin(a) * 11) + '" stroke="' + C(.5) + '" stroke-width="1"/>'; }).join('')
      + '<circle class="' + k + '-p" cx="60" cy="' + cy + '" r="6" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width="1"/>' + ru(K, 60, 108, 3, 3));
  },
  armure(o, K) {
    const { k, C, D } = K, va = v(o, K, ['lamelles', 'mailles', 'ecailles']);
    const torse = 'M36 34 L48 27 Q60 34 72 27 L84 34 L90 56 L80 60 L80 96 Q60 104 40 96 L40 60 L30 56 Z';
    let deco = '';
    if (va === 'lamelles') deco = [66, 76, 86].map(y => '<path d="M41 ' + y + ' Q60 ' + (y + 5) + ' 79 ' + y + '" fill="none" stroke="' + C(.35) + '" stroke-width="1"/>').join('');
    else if (va === 'mailles') { for (let y = 64; y < 96; y += 5) for (let x = 44 + (y % 10 ? 2.5 : 0); x < 78; x += 5) deco += '<circle cx="' + x + '" cy="' + y + '" r="1.5" fill="none" stroke="' + C(.28) + '" stroke-width=".7"/>'; }
    else { for (let y = 64; y < 96; y += 6) for (let x = 44 + (y % 12 ? 3 : 0); x < 78; x += 6) deco += '<path d="M' + (x - 3) + ' ' + y + ' Q' + x + ' ' + (y + 5) + ' ' + (x + 3) + ' ' + y + '" fill="none" stroke="' + C(.3) + '" stroke-width=".8"/>'; }
    return base(o, K, pulse(K), '<clipPath id="' + k + 'c"><path d="' + torse + '"/></clipPath>'
      + '<path d="' + torse + '" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<g clip-path="url(#' + k + 'c)">' + deco + '</g>'
      + '<path d="M48 27 Q60 40 72 27" fill="none" stroke="' + C(.5) + '" stroke-width="1.2"/><path d="M60 38 V98" stroke="' + C(.2) + '" stroke-width="1"/>'
      + '<path d="M30 56 L40 60 M90 56 L80 60" stroke="' + C(.45) + '" stroke-width="1"/>'
      + '<path class="' + k + '-p" d="M60 45 L66 52 L60 59 L54 52 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width="1"/>' + ru(K, 60, 112, 3, 5));
  },
  baguette(o, K) {
    const { k, C, D } = K, va = v(o, K, ['etoile', 'cristal', 'perle']);
    const tip = va === 'etoile' ? '<path class="' + k + '-p" d="M60 12 L62.5 19.5 L70 22 L62.5 24.5 L60 32 L57.5 24.5 L50 22 L57.5 19.5 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/>'
      : va === 'cristal' ? '<path class="' + k + '-p" d="M60 10 L65 22 L60 32 L55 22 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/><path d="M55 22 H65 M60 10 V32" stroke="rgba(255,255,255,.2)" stroke-width=".6"/>'
        : '<circle class="' + k + '-p" cx="60" cy="24" r="6.5" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/><path d="M55 30 Q60 34 65 30" fill="none" stroke="' + C(.6) + '" stroke-width="1"/>';
    return base(o, K, pulse(K), '<g transform="rotate(32 60 62)">'
      + '<path d="M58 32 L62 32 L63 72 L57 72 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<rect x="56" y="72" width="8" height="34" rx="2.5" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.3"/>'
      + '<path d="M56 78 L64 82 M56 85 L64 89 M56 92 L64 96 M56 99 L64 103" stroke="' + C(.35) + '" stroke-width="1"/>'
      + '<circle cx="60" cy="108" r="2.5" fill="' + C(.2) + '" stroke="' + C(.6) + '" stroke-width="1"/>' + ru(K, 60, 56, 1, 2, 5, .55) + tip + '</g>'
      + sparkle(K, 92, 22, 0) + sparkle(K, 78, 12, 1.4));
  },
  gants(o, K) {
    const { k, C, D } = K, va = v(o, K, ['bandes', 'gantelet']);
    const doigts = [43, 50.5, 58, 65.5].map((x, i) => '<rect x="' + x + '" y="' + (34 - (i === 1 || i === 2 ? 4 : 0)) + '" width="6.5" height="' + (26 + (i === 1 || i === 2 ? 4 : 0)) + '" rx="3.2" fill="' + DARK + '" stroke="' + C(.55) + '" stroke-width="1.1"/>').join('');
    const bandes = va === 'bandes' ? [62, 70, 78, 86, 94].map(y => '<path d="M41 ' + y + ' L79 ' + (y - 4) + '" stroke="' + D(.35) + '" stroke-width="1.4"/>').join('') : '<path d="M42 66 H78 M42 74 H78" stroke="' + C(.35) + '" stroke-width="1"/>';
    return base(o, K, pulse(K), doigts
      + '<path d="M42 56 L78 56 Q80 70 78 84 L76 100 L44 100 L42 84 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<rect x="30" y="56" width="10" height="22" rx="5" transform="rotate(-28 35 67)" fill="' + DARK + '" stroke="' + C(.55) + '" stroke-width="1.1"/>' + bandes
      + '<rect x="42" y="100" width="36" height="8" rx="2" fill="' + C(.14) + '" stroke="' + C(.55) + '" stroke-width="1"/>'
      + '<path class="' + k + '-p" d="M60 58 L65 64 L60 70 L55 64 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width="1"/>');
  },
  baton(o, K) {
    const { k, C, D } = K, va = v(o, K, ['crosse', 'fourche', 'oiseau', 'canne', 'perche']);
    let head = '';
    if (va === 'crosse') head = '<path d="M60 30 C60 14 78 12 80 24 C82 32 72 34 70 28" fill="none" stroke="' + C(.6) + '" stroke-width="3"/><circle class="' + k + '-p" cx="73" cy="24" r="4" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/>';
    else if (va === 'fourche') head = '<path d="M60 34 C52 28 50 18 54 10 M60 34 C68 28 70 18 66 10" fill="none" stroke="' + C(.6) + '" stroke-width="2.2"/><path class="' + k + '-p" d="M60 12 L65 21 L60 30 L55 21 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/>';
    else if (va === 'oiseau') head = '<path d="M50 24 C54 16 66 14 72 20 L80 18 L74 24 C72 30 62 32 56 30 L46 34 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.2" stroke-linejoin="round"/><circle class="' + k + '-p" cx="68" cy="21" r="1.8" fill="url(#' + k + 'g)"/><path d="M56 24 Q62 28 66 24" fill="none" stroke="' + D(.5) + '" stroke-width=".9"/>';
    else if (va === 'canne') head = '<path d="M60 34 V26 C60 16 44 14 42 24" fill="none" stroke="' + C(.6) + '" stroke-width="3" stroke-linecap="round"/><rect class="' + k + '-p" x="55" y="32" width="10" height="8" rx="2" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/>';
    else head = '<path d="M57 14 H63 M57 22 H63 M57 30 H63" stroke="' + C(.55) + '" stroke-width="1.2"/><circle class="' + k + '-p" cx="60" cy="12" r="3.5" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/>';
    return base(o, K, pulse(K), '<g transform="rotate(10 60 62)">'
      + '<path d="M58 ' + (va === 'perche' ? 14 : 32) + ' L62 ' + (va === 'perche' ? 14 : 32) + ' L63 110 L57 110 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.3"/>'
      + '<path d="M57.5 62 L62.5 65 M57.5 67 L62.5 70 M57.5 72 L62.5 75" stroke="' + C(.4) + '" stroke-width="1"/>'
      + ru(K, 60, 92, 1, 4, 5, .55) + head + '</g>');
  },
  bottes(o, K) {
    const { k, C, D } = K;
    const botte = 'M46 22 L70 22 L70 72 Q70 80 78 82 L94 86 Q101 88 101 96 L101 100 L40 100 L40 94 Q44 90 46 84 Z';
    return base(o, K, pulse(K) + '.$-fp{animation:$fp 4s ease-in-out infinite;opacity:0}@keyframes $fp{20%,60%{opacity:.6}100%{opacity:0}}.$-fp2{animation-delay:1s}.$-fp3{animation-delay:2s}'.replace(/\$/g, k),
      '<path d="' + botte + '" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M44 30 H72 L70 22 H46 Z" fill="' + C(.14) + '" stroke="' + C(.55) + '" stroke-width="1"/>'
      + '<path d="M50 40 L66 48 M66 40 L50 48 M50 52 L66 60 M66 52 L50 60" stroke="' + D(.45) + '" stroke-width="1"/>'
      + '<path d="M40 96 H101" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<rect class="' + k + '-p" x="72" y="82" width="8" height="6" rx="1.5" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>'
      + ['', ' ' + k + '-fp2', ' ' + k + '-fp3'].map((c, i) => '<ellipse class="' + k + '-fp' + c + '" cx="' + (22 + i * 10) + '" cy="' + (108 - i * 2) + '" rx="3" ry="1.6" fill="none" stroke="' + D(.6) + '" stroke-width=".8"/>').join(''));
  },
  bouclier(o, K) {
    const { k, C, D } = K, va = v(o, K, ['chevron', 'croix', 'rayons']);
    const sh = 'M30 24 H90 V56 Q90 88 60 106 Q30 88 30 56 Z', in2 = 'M36 30 H84 V56 Q84 84 60 99 Q36 84 36 56 Z';
    const deco = va === 'chevron' ? '<path d="M38 50 L60 66 L82 50 M38 62 L60 78 L82 62" fill="none" stroke="' + D(.4) + '" stroke-width="1.2"/>'
      : va === 'croix' ? '<path d="M60 30 V99 M36 56 H84" stroke="' + D(.35) + '" stroke-width="1.2"/>'
        : Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return '<path d="M' + K.f(60 + Math.cos(a) * 12) + ' ' + K.f(60 + Math.sin(a) * 12) + 'L' + K.f(60 + Math.cos(a) * 22) + ' ' + K.f(60 + Math.sin(a) * 22) + '" stroke="' + D(.35) + '" stroke-width="1"/>'; }).join('');
    return base(o, K, pulse(K), '<clipPath id="' + k + 'c"><path d="' + in2 + '"/></clipPath>'
      + '<path d="' + sh + '" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="' + in2 + '" fill="none" stroke="' + C(.3) + '" stroke-width="1"/><g clip-path="url(#' + k + 'c)">' + deco + '</g>'
      + [[34, 28], [86, 28], [34, 56], [86, 56], [60, 102]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="1.6" fill="' + C(.4) + '"/>').join('')
      + '<circle cx="60" cy="60" r="9" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.2"/><circle class="' + k + '-p" cx="60" cy="60" r="5.5" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/>'
      + ru(K, 60, 90, 2, 6, 5.5, .5));
  },
  orbe(o, K) {
    const { k, C, D } = K;
    return base(o, K, '.$-sw{transform-origin:60px 52px;animation:$sw 12s linear infinite}@keyframes $sw{to{transform:rotate(360deg)}}'.replace(/\$/g, k),
      '<circle cx="60" cy="52" r="27" fill="' + DARK + '"/><circle cx="60" cy="52" r="27" fill="url(#' + k + 'g)" opacity=".3"/>'
      + '<g class="' + k + '-sw"><path d="M46 52 C46 40 62 38 66 46 C70 54 58 60 54 54 C51 49 58 46 60 50" fill="none" stroke="' + D(.6) + '" stroke-width="1.1" stroke-linecap="round"/><path d="M38 60 C46 70 70 72 80 58" fill="none" stroke="' + D(.3) + '" stroke-width="1"/></g>'
      + '<circle cx="60" cy="52" r="27" fill="none" stroke="' + C(.6) + '" stroke-width="1.5"/><path d="M42 40 A22 22 0 0 1 56 30" fill="none" stroke="' + C(.3) + '" stroke-width="1" stroke-linecap="round"/>'
      + '<path d="M42 78 L78 78 L84 96 L36 96 Z" fill="' + DARK + '" stroke="' + C(.55) + '" stroke-width="1.3" stroke-linejoin="round"/><path d="M40 86 H80" stroke="' + C(.3) + '" stroke-width="1"/>'
      + ru(K, 60, 93, 3, 7, 5, .55));
  },
  outil(o, K) {
    const { k, C, D } = K, va = v(o, K, ['sablier', 'moulin']);
    if (va === 'sablier') return base(o, K, '.$-sd{stroke-dasharray:2 3;animation:$sd 1.2s linear infinite}@keyframes $sd{to{stroke-dashoffset:-10}}'.replace(/\$/g, k),
      '<rect x="36" y="18" width="48" height="7" rx="2" fill="' + C(.15) + '" stroke="' + C(.6) + '" stroke-width="1.2"/><rect x="36" y="95" width="48" height="7" rx="2" fill="' + C(.15) + '" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M40 25 V28 C40 46 56 52 58 60 C56 68 40 74 40 92 V95 M80 25 V28 C80 46 64 52 62 60 C64 68 80 74 80 92 V95" fill="' + DARK + '" stroke="' + C(.55) + '" stroke-width="1.3"/>'
      + '<path d="M47 40 Q60 46 73 40 L66 52 Q60 56 54 52 Z" fill="url(#' + k + 'g)" opacity=".7"/><path class="' + k + '-sd" d="M60 56 V90" stroke="' + D(.8) + '" stroke-width="1.2"/>'
      + '<path d="M46 92 Q60 80 74 92 Z" fill="url(#' + k + 'g)" opacity=".7"/><path d="M33 25 V95 M87 25 V95" stroke="' + C(.4) + '" stroke-width="1.5"/>' + ru(K, 60, 113, 3, 1));
    return base(o, K, pulse(K),
      '<path d="M48 40 Q44 60 46 76 Q44 92 50 100 H70 Q76 92 74 76 Q76 60 72 40 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.4"/>'
      + '<path d="M47 56 H73 M46 76 H74" stroke="' + C(.35) + '" stroke-width="1"/><rect x="50" y="32" width="20" height="8" rx="2" fill="' + C(.14) + '" stroke="' + C(.55) + '" stroke-width="1"/>'
      + '<path d="M60 32 V22 H78" fill="none" stroke="' + C(.6) + '" stroke-width="2"/><circle class="' + k + '-p" cx="80" cy="22" r="3.5" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/>'
      + ru(K, 60, 69, 2, 2, 6, .55) + '<path d="M54 104 l1 4 M60 104 l0 5 M66 104 l-1 4" stroke="' + D(.5) + '" stroke-width="1" stroke-linecap="round"/>');
  },
  cadenas(o, K) {
    const { k, C, D } = K;
    return base(o, K, pulse(K),
      '<path d="M44 56 V40 A16 16 0 0 1 76 40 V56" fill="none" stroke="' + C(.6) + '" stroke-width="4"/><path d="M44 56 V40 A16 16 0 0 1 76 40 V56" fill="none" stroke="' + DARK + '" stroke-width="1.6"/>'
      + '<path d="M50 30 l2 4 l2 -4 l2 4 l2 -4 l2 4 l2 -4 l2 4 l2 -4" fill="none" stroke="' + D(.6) + '" stroke-width="1"/>'
      + '<rect x="34" y="54" width="52" height="44" rx="7" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5"/><rect x="38" y="58" width="44" height="36" rx="4" fill="none" stroke="' + C(.25) + '" stroke-width="1"/>'
      + '<circle class="' + k + '-p" cx="60" cy="72" r="5" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/><path d="M58 76 L57 86 H63 L62 76" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width=".8"/>'
      + [[40, 60], [80, 60], [40, 92], [80, 92]].map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="1.5" fill="' + C(.45) + '"/>').join('') + ru(K, 60, 110, 3, 3));
  },
  cape(o, K) {
    const { k, C, D } = K;
    const cape = 'M44 24 Q60 33 76 24 L94 100 Q77 93 60 102 Q43 93 26 100 Z';
    return base(o, K, pulse(K) + '.$-ond{transform-origin:60px 24px;animation:$ond 5s ease-in-out infinite}@keyframes $ond{50%{transform:skewX(-2.5deg)}}'.replace(/\$/g, k),
      '<g class="' + k + '-ond"><path d="' + cape + '" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M52 34 L44 96 M60 36 V100 M68 34 L76 96" stroke="' + C(.22) + '" stroke-width="1"/>'
      + '<path d="M30 94 Q45 88 60 96 Q75 88 90 94" fill="none" stroke="' + D(.35) + '" stroke-width="1" stroke-dasharray="2 2"/></g>'
      + '<path d="M44 24 Q60 16 76 24 Q60 30 44 24 Z" fill="' + C(.15) + '" stroke="' + C(.55) + '" stroke-width="1"/>'
      + '<circle cx="60" cy="30" r="6" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.1"/><circle class="' + k + '-p" cx="60" cy="30" r="3.6" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>'
      + ru(K, 60, 80, 3, 8, 6, .4));
  },
  carte(o, K) {
    const { k, C, D } = K, va = v(o, K, ['etoile', 'oiseau', 'maison', 'bourse']);
    const sym = { etoile: '<path d="M60 64 L63 72 L71 74 L63 77 L60 85 L57 77 L49 74 L57 72 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>',
      oiseau: '<path d="M48 76 C54 70 58 72 60 76 C62 72 66 70 72 76 C66 74 62 78 60 82 C58 78 54 74 48 76 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>',
      maison: '<path d="M50 84 V74 L60 64 L70 74 V84 Z M57 84 V78 H63 V84" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>',
      bourse: '<path d="M54 68 H66 L63 72 C70 76 70 86 60 86 C50 86 50 76 57 72 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>' }[va];
    const card = (rot, front) => '<g transform="rotate(' + rot + ' 60 104)"><rect x="42" y="48" width="36" height="52" rx="3" fill="' + (front ? 'rgba(14,16,28,.97)' : 'rgba(12,14,24,.88)') + '" stroke="' + C(front ? .7 : .4) + '" stroke-width="' + (front ? 1.4 : 1) + '"/>'
      + '<rect x="45" y="51" width="30" height="46" rx="1.5" fill="none" stroke="' + C(front ? .3 : .18) + '" stroke-width="1"/>'
      + (front ? sym + ru(K, 60, 58, 2, 1, 5, .55) + ru(K, 60, 94, 2, 9, 5, .55) : '<path d="M48 60 L72 88 M72 60 L48 88" stroke="' + C(.2) + '" stroke-width="1"/>') + '</g>';
    return base(o, K, '.$-cf{transform-origin:60px 104px;animation:$cf 4s ease-in-out infinite}@keyframes $cf{50%{transform:rotate(3deg)}}'.replace(/\$/g, k),
      card(-14, false) + '<g class="' + k + '-cf">' + card(0, true) + '</g>');
  },
  ceinture(o, K) {
    const { k, C, D } = K;
    return base(o, K, pulse(K),
      '<ellipse cx="60" cy="68" rx="42" ry="17" fill="none" stroke="' + C(.22) + '" stroke-width="9"/>'
      + '<path d="M18 64 A42 17 0 0 0 102 64" fill="none" stroke="' + DARK + '" stroke-width="8"/><path d="M18 60 A42 17 0 0 0 102 60 M18 68 A42 17 0 0 0 102 68" fill="none" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M18 60 A42 17 0 0 1 102 60" fill="none" stroke="' + C(.3) + '" stroke-width="1"/>'
      + [30, 40, 80, 90].map(x => '<circle cx="' + x + '" cy="' + (x < 60 ? 72 : 72) + '" r="1.3" fill="' + C(.5) + '"/>').join('')
      + '<rect x="48" y="68" width="24" height="20" rx="3" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.4"/><rect x="52" y="72" width="16" height="12" rx="1.5" fill="none" stroke="' + C(.35) + '" stroke-width="1"/>'
      + '<rect class="' + k + '-p" x="58" y="73" width="4" height="10" rx="1" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".7"/>' + ru(K, 60, 46, 4, 2, 6, .45));
  },
  chandelle(o, K) {
    const { k, C, D } = K;
    return base(o, K, '.$-fl{transform-origin:60px 44px;animation:$fl 1.6s ease-in-out infinite}@keyframes $fl{25%{transform:scale(.92,1.06) skewX(3deg)}75%{transform:scale(1.04,.96) skewX(-3deg)}}'.replace(/\$/g, k),
      '<ellipse cx="60" cy="98" rx="26" ry="6" fill="' + DARK + '" stroke="' + C(.55) + '" stroke-width="1.3"/><path d="M34 98 V102 Q60 112 86 102 V98" fill="none" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<path d="M86 98 C96 96 98 88 90 86" fill="none" stroke="' + C(.5) + '" stroke-width="1.6"/>'
      + '<rect x="50" y="48" width="20" height="50" rx="2" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.3"/>'
      + '<path d="M52 48 V58 Q54 62 56 58 V48 M64 48 V54 Q66 58 68 54 V48" fill="' + C(.12) + '" stroke="' + C(.4) + '" stroke-width=".9"/>'
      + '<path d="M60 48 V42" stroke="' + C(.6) + '" stroke-width="1"/>'
      + '<path class="' + k + '-fl" d="M60 22 C66 30 68 36 64 42 C62 45 58 45 56 42 C52 36 54 30 60 22 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/>' + ru(K, 60, 80, 2, 4, 6, .5));
  },
  chapeau(o, K) {
    const { k, C, D } = K, va = v(o, K, ['pointu', 'large']);
    if (va === 'pointu') return base(o, K, pulse(K),
      '<ellipse cx="60" cy="88" rx="40" ry="10" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.4"/>'
      + '<path d="M38 86 L54 30 C56 22 60 18 68 16 C74 15 78 20 76 24 C70 22 66 26 66 32 L82 86 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M40 80 Q60 86 80 80 L79 74 Q60 80 41 74 Z" fill="' + C(.16) + '" stroke="' + C(.5) + '" stroke-width="1"/>'
      + '<path class="' + k + '-p" d="M60 70 L64 76 L60 82 L56 76 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>' + ru(K, 58, 56, 2, 3, 6, .45));
    return base(o, K, pulse(K),
      '<ellipse cx="60" cy="74" rx="48" ry="16" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.4"/><ellipse cx="60" cy="74" rx="40" ry="12" fill="none" stroke="' + C(.2) + '" stroke-width="1"/>'
      + '<path d="M40 72 C40 44 80 44 80 72 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.4"/>'
      + '<path d="M41 66 Q60 72 79 66 L80 72 Q60 78 40 72 Z" fill="' + C(.16) + '" stroke="' + C(.5) + '" stroke-width="1"/>'
      + '<circle class="' + k + '-p" cx="70" cy="69" r="3.5" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>' + ru(K, 60, 98, 3, 4, 5.5, .45));
  },
  chope(o, K) {
    const { k, C, D } = K;
    return base(o, K, pulse(K),
      '<path d="M74 50 C92 50 92 84 74 84" fill="none" stroke="' + C(.6) + '" stroke-width="4"/><path d="M74 50 C92 50 92 84 74 84" fill="none" stroke="' + DARK + '" stroke-width="1.5"/>'
      + '<rect x="36" y="40" width="40" height="60" rx="5" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5"/>'
      + '<ellipse class="' + k + '-p" cx="56" cy="44" rx="17" ry="4" fill="url(#' + k + 'g)" stroke="' + D(.7) + '" stroke-width=".8"/>'
      + '<path d="M36 52 H76 M36 90 H76" stroke="' + C(.4) + '" stroke-width="1.2"/>' + ru(K, 56, 75, 3, 5, 7, .5));
  },
  cle(o, K) {
    const { k, C, D } = K;
    return base(o, K, pulse(K), '<g transform="rotate(-38 60 60)">'
      + '<circle cx="60" cy="28" r="14" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5"/>'
      + '<path d="M60 18 C64 22 64 26 60 28 C56 26 56 22 60 18 Z M60 38 C64 34 64 30 60 28 C56 30 56 34 60 38 Z M50 28 C54 24 58 24 60 28 C58 32 54 32 50 28 Z M70 28 C66 24 62 24 60 28 C62 32 66 32 70 28 Z" fill="none" stroke="' + C(.4) + '" stroke-width=".9"/>'
      + '<circle class="' + k + '-p" cx="60" cy="28" r="3" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>'
      + '<rect x="57.5" y="42" width="5" height="58" rx="1.5" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.2"/><path d="M56 46 H64 M56 50 H64" stroke="' + C(.45) + '" stroke-width="1"/>'
      + '<path d="M62.5 86 H72 V92 H68 V96 H72 V100 H62.5" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.2" stroke-linejoin="round"/>' + ru(K, 52, 74, 1, 3, 5, .5) + '</g>');
  },
  cor(o, K) {
    const { k, C, D } = K, va = v(o, K, ['cor', 'conque']);
    if (va === 'conque') return base(o, K, '.$-ec{transform-origin:84px 60px;animation:$ec 3s ease-out infinite;opacity:0}@keyframes $ec{0%{opacity:.7;transform:scale(.6)}100%{opacity:0;transform:scale(1.4)}}'.replace(/\$/g, k),
      '<path d="M30 76 C24 56 40 36 62 36 C86 36 98 56 92 74 C86 92 60 96 46 90 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.5"/>'
      + '<path d="M62 40 C80 42 86 58 78 70 C70 80 54 76 54 64 C54 54 66 52 68 60" fill="none" stroke="' + C(.4) + '" stroke-width="1.1"/>'
      + '<path d="M36 72 L26 70 M40 80 L32 82 M48 86 L44 94" stroke="' + C(.45) + '" stroke-width="1.2" stroke-linecap="round"/>'
      + '<circle class="' + k + '-p" cx="68" cy="60" r="3" fill="url(#' + k + 'g)"/><path class="' + k + '-ec" d="M96 50 A16 16 0 0 1 96 70" fill="none" stroke="' + D(.6) + '" stroke-width="1"/>');
    return base(o, K, pulse(K),
      '<path d="M24 38 C40 34 58 40 70 56 C78 66 84 72 96 72 L98 94 C80 96 66 84 58 70 C50 58 40 50 26 46 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<ellipse cx="97" cy="83" rx="4" ry="11.5" fill="' + C(.12) + '" stroke="' + C(.65) + '" stroke-width="1.3"/>'
      + '<path d="M40 38 L38 48 M62 50 L56 60" stroke="' + C(.45) + '" stroke-width="2"/>'
      + '<rect x="18" y="38" width="7" height="8" rx="2" fill="' + C(.18) + '" stroke="' + C(.6) + '" stroke-width="1"/>'
      + '<circle class="' + k + '-p" cx="76" cy="77" r="3.2" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>' + ru(K, 46, 64, 2, 6, 5.5, .5));
  },
  corde(o, K) {
    const { k, C, D } = K;
    const ell = (rx, ry) => '<ellipse cx="60" cy="66" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + C(.6) + '" stroke-width="5"/><ellipse cx="60" cy="66" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + DARK + '" stroke-width="3" stroke-dasharray="2 2"/>';
    return base(o, K, pulse(K), ell(34, 18) + ell(25, 13) + ell(16, 8)
      + '<path d="M94 66 C100 82 86 92 92 104" fill="none" stroke="' + C(.6) + '" stroke-width="4"/><path d="M94 66 C100 82 86 92 92 104" fill="none" stroke="' + DARK + '" stroke-width="2" stroke-dasharray="2 2"/>'
      + '<circle class="' + k + '-p" cx="60" cy="34" r="8" fill="none" stroke="url(#' + k + 'g)" stroke-width="2.5"/><path d="M60 42 V50" stroke="' + C(.6) + '" stroke-width="3"/>' + ru(K, 60, 69, 2, 5, 5, .5));
  },
  de(o, K) {
    const { k, C, D } = K, pip = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="2" fill="' + D(.75) + '"/>';
    return base(o, K, '.$-rl{transform-origin:60px 64px;animation:$rl 6s ease-in-out infinite}@keyframes $rl{0%,80%,100%{transform:none}88%{transform:rotate(-8deg)}94%{transform:rotate(5deg)}}'.replace(/\$/g, k),
      '<g class="' + k + '-rl"><path d="M60 30 L90 44 L60 58 L30 44 Z" fill="url(#' + k + 'g)" opacity=".55" stroke="' + C(.7) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M30 44 L60 58 L60 96 L30 82 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.4" stroke-linejoin="round"/><path d="M90 44 L60 58 L60 96 L90 82 Z" fill="rgba(14,18,32,.95)" stroke="' + C(.6) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + pip(60, 44) + pip(38, 60) + pip(52, 80) + pip(45, 70) + pip(68, 66) + pip(82, 60) + pip(68, 82) + pip(82, 76) + '</g>');
  },
  epee(o, K) {
    const { k, C, D } = K;
    return base(o, K, pulse(K), '<g transform="rotate(-30 60 62)">'
      + '<path d="M60 8 L64.5 18 L64.5 78 L55.5 78 L55.5 18 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M60 12 V74" stroke="' + C(.3) + '" stroke-width="1"/>' + ru(K, 60, 40, 1, 2, 5, .5) + ru(K, 60, 56, 1, 7, 5, .5)
      + '<path d="M38 78 H82 Q84 82 80 84 H40 Q36 82 38 78 Z" fill="' + C(.16) + '" stroke="' + C(.65) + '" stroke-width="1.2"/>'
      + '<rect x="56.5" y="84" width="7" height="18" rx="2" fill="' + DARK + '" stroke="' + C(.55) + '" stroke-width="1.1"/><path d="M56.5 88 L63.5 91 M56.5 93 L63.5 96 M56.5 98 L63.5 101" stroke="' + C(.35) + '" stroke-width="1"/>'
      + '<circle class="' + k + '-p" cx="60" cy="106" r="4.2" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/></g>');
  },
  figurine(o, K) {
    const { k, C, D } = K, va = v(o, K, ['bete', 'pantin']);
    const socle = '<path d="M36 94 H84 L88 104 H32 Z" fill="' + DARK + '" stroke="' + C(.55) + '" stroke-width="1.3" stroke-linejoin="round"/>' + ru(K, 60, 102, 3, 2, 5, .5);
    if (va === 'bete') return base(o, K, pulse(K), socle
      + '<path d="M38 92 L40 70 C38 60 44 52 54 52 L70 52 C76 46 80 40 86 42 C90 44 90 50 86 54 L82 58 L82 70 L84 92 M44 92 L46 76 M74 92 L76 76" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"/>'
      + '<path d="M84 42 L86 34 L89 42" fill="none" stroke="' + C(.6) + '" stroke-width="1.1"/><circle class="' + k + '-p" cx="85" cy="47" r="2" fill="url(#' + k + 'g)"/>'
      + '<path d="M46 62 Q58 66 70 60" fill="none" stroke="' + D(.4) + '" stroke-width="1" stroke-dasharray="2 2"/>');
    return base(o, K, '.$-sg{transform-origin:60px 14px;animation:$sg 4s ease-in-out infinite}@keyframes $sg{50%{transform:rotate(3deg)}}'.replace(/\$/g, k) + pulse(K), socle
      + '<path d="M40 12 H80" stroke="' + C(.6) + '" stroke-width="2"/><g class="' + k + '-sg"><path d="M48 12 V52 M72 12 V52 M60 12 V30" stroke="' + D(.35) + '" stroke-width=".8"/>'
      + '<circle cx="60" cy="38" r="8" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.3"/><circle class="' + k + '-p" cx="57" cy="37" r="1.4" fill="url(#' + k + 'g)"/><circle cx="63" cy="37" r="1.4" fill="' + D(.6) + '"/>'
      + '<rect x="52" y="47" width="16" height="22" rx="3" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.3"/>'
      + '<path d="M52 50 L44 62 M68 50 L76 62 M55 69 L53 92 M65 69 L67 92" stroke="' + C(.6) + '" stroke-width="3" stroke-linecap="round"/>'
      + '<circle cx="52" cy="50" r="1.5" fill="' + C(.5) + '"/><circle cx="68" cy="50" r="1.5" fill="' + C(.5) + '"/></g>');
  },
  fleche(o, K) {
    const { k, C, D } = K, va = v(o, K, ['fleche', 'carreau', 'faisceau']);
    const one = (rot, len) => '<g transform="rotate(' + rot + ' 60 62)"><path d="M60 ' + (62 - len) + ' V' + (62 + len) + '" stroke="' + C(.6) + '" stroke-width="2"/>'
      + '<path d="M60 ' + (62 - len - 12) + ' L65 ' + (62 - len) + ' L60 ' + (62 - len - 3) + ' L55 ' + (62 - len) + ' Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/>'
      + (va === 'carreau' ? '<path d="M60 ' + (62 + len) + ' L54 ' + (62 + len + 6) + ' M60 ' + (62 + len) + ' L66 ' + (62 + len + 6) + '" stroke="' + C(.6) + '" stroke-width="2"/>'
        : '<path d="M60 ' + (62 + len - 14) + ' L53 ' + (62 + len - 4) + ' L53 ' + (62 + len + 4) + ' L60 ' + (62 + len - 4) + ' L67 ' + (62 + len + 4) + ' L67 ' + (62 + len - 4) + ' Z" fill="' + C(.14) + '" stroke="' + C(.6) + '" stroke-width="1"/>') + '</g>';
    return base(o, K, '.$-fy{animation:$fy 3s ease-in-out infinite}@keyframes $fy{50%{transform:translate(2px,-2px)}}'.replace(/\$/g, k),
      '<g class="' + k + '-fy">' + (va === 'faisceau' ? one(30, 34) + one(42, 34) + one(18, 34) : one(40, va === 'carreau' ? 26 : 36)) + '</g>'
      + '<path d="M22 98 L34 86 M28 104 L38 94" stroke="' + D(.35) + '" stroke-width="1" stroke-dasharray="2 3"/>');
  },
  fronde(o, K) {
    const { k, C, D } = K;
    return base(o, K, '.$-sl{transform-origin:60px 16px;animation:$sl 2.4s ease-in-out infinite}@keyframes $sl{50%{transform:rotate(-6deg)}}'.replace(/\$/g, k),
      '<circle cx="60" cy="16" r="5" fill="none" stroke="' + C(.6) + '" stroke-width="1.5"/><g class="' + k + '-sl">'
      + '<path d="M57 20 C40 50 42 80 52 92 M63 20 C80 50 78 80 68 92" fill="none" stroke="' + C(.6) + '" stroke-width="1.6"/>'
      + '<path d="M48 88 Q60 104 72 88 Q60 94 48 88 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.3"/>'
      + '<circle cx="60" cy="90" r="6" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/></g>' + ru(K, 60, 60, 1, 5, 6, .5));
  },
  gemme(o, K) {
    const { k, C, D } = K, va = v(o, K, ['ovale', 'coussin', 'goutte', 'oeil', 'perle']);
    let g;
    if (va === 'oeil') g = '<path d="M28 62 Q60 34 92 62 Q60 90 28 62 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5"/><circle class="' + k + '-p" cx="60" cy="62" r="13" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width="1"/><circle cx="60" cy="62" r="5" fill="rgba(6,8,14,.95)"/><circle cx="60" cy="62" r="9" fill="none" stroke="rgba(255,255,255,.18)" stroke-width=".7" stroke-dasharray="1 2"/>';
    else if (va === 'perle') g = '<ellipse cx="60" cy="96" rx="26" ry="6" fill="' + DARK + '" stroke="' + C(.5) + '" stroke-width="1.2"/><path d="M34 96 C34 84 44 80 46 88 M86 96 C86 84 76 80 74 88" fill="none" stroke="' + C(.5) + '" stroke-width="1.2"/><circle class="' + k + '-p" cx="60" cy="72" r="20" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width="1"/><path d="M47 64 A15 15 0 0 1 58 56" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1"/>';
    else {
      const sh = va === 'ovale' ? 'M60 28 C80 28 86 50 86 62 C86 74 80 96 60 96 C40 96 34 74 34 62 C34 50 40 28 60 28 Z'
        : va === 'coussin' ? 'M40 32 H80 Q90 32 90 42 V82 Q90 92 80 92 H40 Q30 92 30 82 V42 Q30 32 40 32 Z' : 'M60 24 C74 44 86 58 86 72 A26 26 0 0 1 34 72 C34 58 46 44 60 24 Z';
      g = '<path d="' + sh + '" fill="' + DARK + '"/><path class="' + k + '-p" d="' + sh + '" fill="url(#' + k + 'g)" fill-opacity=".55" stroke="' + D(.85) + '" stroke-width="1.2"/>'
        + '<path d="M60 40 L74 52 L74 74 L60 84 L46 74 L46 52 Z" fill="none" stroke="rgba(255,255,255,.22)" stroke-width=".8"/><path d="M60 40 V84 M46 52 L74 74 M74 52 L46 74" stroke="rgba(255,255,255,.12)" stroke-width=".7"/>'
        + [[60, 22], [92, 62], [60, 102], [28, 62]].map(([x, y]) => '<path d="M' + (x - 3) + ' ' + y + ' L' + x + ' ' + (y + (y < 62 ? 6 : y > 62 ? -6 : 0)) + ' L' + (x + 3) + ' ' + y + '" fill="none" stroke="' + C(.55) + '" stroke-width="1.2"/>').join('');
    }
    return base(o, K, pulse(K), g + ru(K, 60, 113, 3, 6));
  },
  livre(o, K) {
    const { k, C, D } = K;
    return base(o, K, pulse(K),
      '<path d="M34 28 H82 Q86 28 86 32 V94 Q86 98 82 98 H34 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5"/>'
      + '<rect x="28" y="26" width="8" height="74" rx="2" fill="' + C(.16) + '" stroke="' + C(.6) + '" stroke-width="1.2"/><path d="M28 40 H36 M28 86 H36" stroke="' + C(.5) + '" stroke-width="1"/>'
      + '<rect x="42" y="34" width="38" height="58" rx="2" fill="none" stroke="' + C(.25) + '" stroke-width="1"/>'
      + '<circle cx="61" cy="56" r="10" fill="none" stroke="' + D(.45) + '" stroke-width="1"/>' + ru(K, 61, 59, 1, 3, 9, .6)
      + '<path d="M80 58 H92 V70 H80" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.2"/><rect class="' + k + '-p" x="84" y="60" width="6" height="8" rx="1.5" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>'
      + [[82, 32], [82, 94]].map(([x, y]) => '<path d="M' + (x - 6) + ' ' + y + ' H' + x + ' V' + (y < 60 ? y + 6 : y - 6) + '" fill="none" stroke="' + C(.55) + '" stroke-width="1.4"/>').join('') + ru(K, 61, 84, 3, 9, 5.5, .45));
  },
  hache(o, K) {
    const { k, C, D } = K;
    return base(o, K, pulse(K), '<g transform="rotate(24 60 62)">'
      + '<rect x="57.5" y="20" width="5" height="90" rx="2" fill="' + DARK + '" stroke="' + C(.55) + '" stroke-width="1.2"/>'
      + '<path d="M62 26 C76 20 88 26 92 38 C88 46 80 52 62 48 Z M58 26 C44 20 32 26 28 38 C32 46 40 52 58 48 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M88 30 C90 34 90 40 88 44 M32 30 C30 34 30 40 32 44" fill="none" stroke="' + D(.5) + '" stroke-width="1.2"/>'
      + '<circle class="' + k + '-p" cx="60" cy="37" r="4.5" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".9"/>'
      + '<path d="M57.5 84 L62.5 88 M57.5 90 L62.5 94 M57.5 96 L62.5 100" stroke="' + C(.4) + '" stroke-width="1"/>' + ru(K, 60, 68, 1, 5, 5, .5) + '</g>');
  },
  casque(o, K) {
    const { k, C, D } = K;
    return base(o, K, '.$-ey{animation:$ey 3s ease-in-out infinite}@keyframes $ey{50%{opacity:.45}}'.replace(/\$/g, k),
      '<path d="M32 70 C32 40 44 24 60 24 C76 24 88 40 88 70 L88 92 Q60 102 32 92 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M60 24 V54" stroke="' + C(.4) + '" stroke-width="1.2"/><path d="M40 52 C46 50 54 52 57 56 L57 60 C52 58 46 58 40 60 Z M80 52 C74 50 66 52 63 56 L63 60 C68 58 74 58 80 60 Z" fill="url(#' + k + 'g)" class="' + k + '-ey" stroke="' + D(.8) + '" stroke-width=".8"/>'
      + '<path d="M57 60 V88 H63 V60" fill="none" stroke="' + C(.5) + '" stroke-width="1.1"/>'
      + [70, 76, 82].map(y => '<path d="M40 ' + y + ' H52 M68 ' + y + ' H80" stroke="' + C(.3) + '" stroke-width="1"/>').join('')
      + '<path d="M60 24 C56 16 62 10 70 12" fill="none" stroke="' + C(.5) + '" stroke-width="1.6"/>' + ru(K, 60, 112, 3, 7));
  },
  lunettes(o, K) {
    const { k, C, D } = K;
    const lens = x => '<circle cx="' + x + '" cy="62" r="15" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.8"/><circle class="' + k + '-p" cx="' + x + '" cy="62" r="11.5" fill="url(#' + k + 'g)" opacity=".45"/><path d="M' + (x - 8) + ' 56 A10 10 0 0 1 ' + (x - 2) + ' 52" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1"/>';
    return base(o, K, pulse(K), lens(40) + lens(80)
      + '<path d="M55 60 Q60 54 65 60" fill="none" stroke="' + C(.6) + '" stroke-width="1.6"/><path d="M25 58 L12 50 L10 56 M95 58 L108 50 L110 56" fill="none" stroke="' + C(.55) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M36 78 L32 86 M84 78 L88 86" stroke="' + D(.5) + '" stroke-width="1"/>' + ru(K, 60, 96, 3, 6));
  },
  pipe(o, K) {
    const { k, C, D } = K;
    return base(o, K, '.$-sm{stroke-dasharray:60;animation:$sm 4.5s ease-in-out infinite}@keyframes $sm{0%{stroke-dashoffset:60;opacity:0}30%{opacity:.8}100%{stroke-dashoffset:0;opacity:0}}'.replace(/\$/g, k),
      '<path d="M18 74 C30 76 50 80 64 78" fill="none" stroke="' + C(.6) + '" stroke-width="4" stroke-linecap="round"/><path d="M18 74 C30 76 50 80 64 78" fill="none" stroke="' + DARK + '" stroke-width="1.8" stroke-linecap="round"/>'
      + '<path d="M64 60 H86 L84 88 Q75 96 66 88 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<ellipse class="' + k + '-p" cx="75" cy="60" rx="11" ry="3" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width=".8"/>' + ru(K, 75, 80, 2, 3, 6, .5)
      + '<path class="' + k + '-sm" d="M75 56 C68 48 80 42 72 34 C66 28 74 22 70 14" fill="none" stroke="' + D(.6) + '" stroke-width="1.2" stroke-linecap="round"/>');
  },
  pot(o, K) {
    const { k, C, D } = K;
    return base(o, K, '.$-gr{transform-origin:60px 58px;animation:$gr 5s ease-in-out infinite}@keyframes $gr{50%{transform:scale(1.06) rotate(-2deg)}}'.replace(/\$/g, k),
      '<path d="M38 64 H82 L76 104 H44 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5" stroke-linejoin="round"/><rect x="34" y="58" width="52" height="8" rx="2" fill="' + C(.14) + '" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M44 78 Q60 84 76 78" fill="none" stroke="' + C(.3) + '" stroke-width="1"/>' + ru(K, 60, 96, 3, 4, 6, .5)
      + '<g class="' + k + '-gr"><path d="M60 58 C60 44 56 36 60 24" fill="none" stroke="' + D(.7) + '" stroke-width="1.4"/>'
      + '<path d="M59 44 C50 42 44 36 46 30 C54 30 59 36 59 44 Z M61 36 C70 34 76 28 74 22 C66 22 61 28 61 36 Z" fill="' + D(.18) + '" stroke="' + D(.7) + '" stroke-width="1"/>'
      + '<circle cx="60" cy="22" r="3.5" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/></g>');
  },
  tatouage(o, K) {
    const { k, C, D } = K, va = v(o, K, ['lezard', 'plume']);
    const fig = va === 'lezard'
      ? '<path d="M60 36 C66 36 68 44 64 50 C70 56 70 66 64 72 C66 80 62 88 56 92 C60 84 60 78 56 72 C50 66 50 56 56 50 C52 44 54 36 60 36 Z" fill="' + D(.12) + '" stroke="' + D(.75) + '" stroke-width="1.2"/><path d="M57 54 L48 50 M63 54 L72 50 M57 66 L48 72 M63 66 L72 72" stroke="' + D(.7) + '" stroke-width="1.2" stroke-linecap="round"/>'
      : '<path d="M44 90 C48 70 60 46 80 32 C78 52 66 76 44 90 Z" fill="' + D(.12) + '" stroke="' + D(.75) + '" stroke-width="1.2"/><path d="M44 90 L74 42 M54 74 L62 76 M60 64 L68 66 M66 54 L73 55" stroke="' + D(.6) + '" stroke-width="1"/>';
    return base(o, K, '.$-ink{stroke-dasharray:3 3;animation:$ink 6s linear infinite}@keyframes $ink{to{stroke-dashoffset:-30}}'.replace(/\$/g, k) + pulse(K),
      '<circle cx="60" cy="62" r="36" fill="rgba(14,12,20,.85)" stroke="' + C(.55) + '" stroke-width="1.3"/><circle class="' + k + '-ink" cx="60" cy="62" r="31" fill="none" stroke="' + D(.35) + '" stroke-width="1"/>'
      + fig + '<path class="' + k + '-p" d="M80 82 C83 86 84 88 84 90 A4 4 0 0 1 76 90 C76 88 77 86 80 82 Z" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>'
      + ru(K, 60, 108, 3, 2));
  },
  fouet(o, K) {
    const { k, C, D } = K;
    let th = ''; for (let i = 0; i < 9; i++) { const a = i * 0.75, r = 12 + i * 3.2, x = 62 + Math.cos(a) * r, y = 60 + Math.sin(a) * r * .8; th += '<path d="M' + K.f(x) + ' ' + K.f(y) + ' l' + K.f(Math.cos(a + 1.2) * 3) + ' ' + K.f(Math.sin(a + 1.2) * 3) + '" stroke="' + D(.7) + '" stroke-width="1.1" stroke-linecap="round"/>'; }
    return base(o, K, pulse(K),
      '<path d="M62 60 C74 56 76 70 66 74 C52 78 46 62 56 52 C68 40 88 48 88 64 C88 82 66 92 50 86 C30 78 30 50 46 38" fill="none" stroke="' + C(.6) + '" stroke-width="2.2" stroke-linecap="round"/>' + th
      + '<rect x="40" y="18" width="7" height="22" rx="2.5" transform="rotate(-24 43 29)" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.3"/>'
      + '<circle class="' + k + '-p" cx="39" cy="17" r="3.5" fill="url(#' + k + 'g)" stroke="' + D(.85) + '" stroke-width=".8"/>' + ru(K, 60, 110, 3, 4));
  },
  instrument2(o, K) {   // luth et flûte (l'accordéon reste la variante par défaut de « instrument »)
    const { k, C, D } = K, va = v(o, K, ['luth', 'flute']);
    if (va === 'luth') return base(o, K, pulse(K), '<g transform="rotate(-28 60 62)">'
      + '<path d="M60 52 C80 52 86 72 82 86 C78 102 42 102 38 86 C34 72 40 52 60 52 Z" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.5"/>'
      + '<rect x="56" y="14" width="8" height="40" rx="2" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.2"/><path d="M56 14 L54 6 H66 L64 14" fill="' + C(.16) + '" stroke="' + C(.6) + '" stroke-width="1.1"/>'
      + '<path d="M58 16 V92 M60 16 V92 M62 16 V92" stroke="' + C(.3) + '" stroke-width=".6"/><circle class="' + k + '-p" cx="60" cy="74" r="7" fill="url(#' + k + 'g)" opacity=".75" stroke="' + D(.8) + '" stroke-width=".8"/>'
      + '<rect x="52" y="88" width="16" height="3" rx="1" fill="' + C(.4) + '"/></g>');
    return base(o, K, pulse(K), '<g transform="rotate(-38 60 62)">'
      + '<rect x="55" y="12" width="10" height="96" rx="4" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.4"/>'
      + [36, 48, 60, 72, 84].map(y => '<circle cx="60" cy="' + y + '" r="2" fill="none" stroke="' + C(.55) + '" stroke-width="1"/>').join('')
      + '<path d="M55 20 H65 M55 100 H65" stroke="' + C(.45) + '" stroke-width="1.2"/><rect class="' + k + '-p" x="57" y="12" width="6" height="7" rx="2" fill="url(#' + k + 'g)"/></g>');
  }
};
Object.defineProperty(module.exports, '_motif', { value: motif });   // non énumérable : n'est pas une forme
