// SVG faits main — lot L, partie 1 (ids 16 à 213). DA « Trait Runique ». Boîte à outils : svg-L-kit.js
const { DARK, DEEP, wrap, gem, ru, star, aura, rays, lame, poignee, bague, chaine } = require('./svg-L-kit.js');

module.exports = {
  // Anneau du Néant Clair — anneau de verre qui s'efface et revient, éclats autour
  'obj-0016'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-va{animation:$va 5s ease-in-out infinite}@keyframes $va{0%,100%{opacity:1}45%,55%{opacity:.3}}',
      aura(K, 60, 64, 40) + '<g class="' + k + '-va">' + bague(K, 60, 70, 30, 14, 6)
      + '<path d="M52 56 L60 40 L68 56 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.2" stroke-linejoin="round"/>'
      + '<path d="M60 44 L56 54 H64 Z" fill="url(#' + k + 'g)" fill-opacity=".6" stroke="' + D(.8) + '" stroke-width=".8"/></g>'
      + '<path d="M30 70 Q60 96 90 70" fill="none" stroke="' + D(.25) + '" stroke-width="1" stroke-dasharray="1 3"/>'
      + star(K, 24, 46, 1.2, 0) + star(K, 96, 50, 1, 1.2) + star(K, 60, 100, 1, 2.2) + ru(K, 60, 112, 3, 2, 5, .45));
  },
  // Anneau des Quatre Souffles — quatre petites gemmes élémentaires en orbite autour du chaton
  'obj-0020'(o, K) {
    const { k, C, D } = K;
    const sym = ['M0 -4 C-3 0 -2 3 0 4 C2 3 3 0 0 -4 Z', 'M0 -4 Q4 1 0 4 Q-4 1 0 -4 Z', 'M-4 2 L-1 -3 L3 -2 L4 3 Z', 'M-3 -1 Q0 -5 3 -1 Q0 2 -3 -1 M-3 2 Q0 -2 3 2'];
    const orb = sym.map((d, i) => { const a = i * Math.PI / 2; return '<g transform="translate(' + K.f(60 + Math.cos(a) * 34) + ' ' + K.f(60 + Math.sin(a) * 34) + ')"><circle r="6.5" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.1"/><path d="' + d + '" fill="' + (i === 3 ? 'none' : D(.45)) + '" stroke="' + D(.85) + '" stroke-width=".9"/></g>'; }).join('');
    return wrap(K, '', '<circle cx="60" cy="60" r="34" fill="none" stroke="' + C(.2) + '" stroke-width="1" stroke-dasharray="2 4"/>'
      + '<g class="' + k + '-sp" style="animation-duration:24s">' + orb + '</g>'
      + bague(K, 60, 66, 18, 9, 5) + '<path d="M50 58 L60 46 L70 58 L60 64 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.2" stroke-linejoin="round"/>'
      + gem(K, 60, 56, 4.5) + ru(K, 60, 86, 4, 1, 5, .5));
  },
  // Anneau du Génie des Vents — une volute de génie s'élève de la spirale d'argent
  'obj-0021'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-wi{stroke-dasharray:60 20;animation:$wi 4s linear infinite}@keyframes $wi{to{stroke-dashoffset:-80}}',
      bague(K, 60, 90, 24, 10, 5) + '<path d="M44 86 Q52 80 60 86 T76 86" fill="none" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<path d="M56 80 L60 72 L64 80 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.1"/>' + gem(K, 60, 77, 2.4)
      + '<path class="' + k + '-wi" d="M60 72 C46 62 72 54 58 44 C46 36 66 28 62 18" fill="none" stroke="' + D(.6) + '" stroke-width="2" stroke-linecap="round"/>'
      + '<path class="' + k + '-wi" style="animation-delay:-2s" d="M60 72 C72 64 50 56 64 46 C74 38 54 32 58 22" fill="none" stroke="' + D(.35) + '" stroke-width="1.2" stroke-linecap="round"/>'
      + '<g class="' + k + '-fy"><circle cx="62" cy="16" r="5" fill="' + DARK + '" stroke="' + D(.7) + '" stroke-width="1"/><path d="M59 15 h1.5 M63.5 15 h1.5" stroke="' + D(.9) + '" stroke-width="1"/><path d="M52 22 Q62 30 72 22" fill="none" stroke="' + D(.5) + '" stroke-width="1"/></g>'
      + star(K, 30, 40, 1, .4) + star(K, 92, 34, 1, 1.8) + ru(K, 60, 110, 3, 5, 5, .45));
  },
  // Anneau du Reflet Rebelle — chaton-miroir ; un trait arrive et repart en sens inverse
  'obj-0029'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-in{animation:$in 3s ease-in infinite}@keyframes $in{0%{transform:translate(-26px,-26px);opacity:0}30%{opacity:1}50%,100%{transform:translate(0,0);opacity:0}}.$-ou{animation:$ou 3s ease-out infinite;opacity:0}@keyframes $ou{0%,50%{transform:translate(0,0);opacity:0}60%{opacity:1}100%{transform:translate(-26px,-26px);opacity:0}}',
      bague(K, 60, 76, 26, 12, 5) + '<circle cx="60" cy="56" r="14" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.4"/>'
      + '<circle cx="60" cy="56" r="10" fill="url(#' + k + 'g)" fill-opacity=".45" stroke="' + D(.8) + '" stroke-width=".9"/><path d="M54 50 Q57 47 61 47" fill="none" stroke="' + D(.7) + '" stroke-width="1"/>'
      + '<g class="' + k + '-in"><path d="M40 36 L52 48" stroke="' + D(.8) + '" stroke-width="1.6" stroke-linecap="round"/><path d="M52 48 l-5 -1 4 -4 Z" fill="' + D(.8) + '"/></g>'
      + '<g class="' + k + '-ou"><path d="M52 48 L40 36" stroke="' + C(.8) + '" stroke-width="1.6" stroke-linecap="round"/><path d="M40 36 l5 1 -4 4 Z" fill="' + C(.8) + '"/></g>'
      + rays(K, 60, 56, 17, 24, 12) + ru(K, 60, 104, 3, 7, 5, .45));
  },
  // Anneau des Trois Vœux — trois pierres alignées, chacune un vœu, l'une déjà éteinte
  'obj-0036'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '', aura(K, 60, 62, 42) + bague(K, 60, 74, 30, 14, 6)
      + '<path d="M34 60 Q60 40 86 60 L80 66 Q60 52 40 66 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<circle cx="44" cy="58" r="4.5" fill="' + DEEP + '" stroke="' + C(.45) + '" stroke-width="1" stroke-dasharray="1.5 1.5"/>'
      + gem(K, 60, 50, 5.5) + '<circle class="' + k + '-p" style="animation-delay:1.2s" cx="76" cy="58" r="4.5" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width=".9"/>'
      + star(K, 60, 32, 1.4, 0) + star(K, 80, 40, 1, 1.1) + star(K, 40, 40, .9, 2.1) + ru(K, 60, 104, 3, 3, 6, .5));
  },
  // Croc d'Ambre du Wyrm Soleil — dent de dragon d'ambre sur manche court, rayon qui file
  'obj-0038'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-bm{stroke-dasharray:6 50;animation:$bm 2.2s linear infinite}@keyframes $bm{to{stroke-dashoffset:-56}}',
      '<g transform="rotate(-30 60 62)"><path d="M60 10 C70 26 72 52 66 70 L54 70 C52 50 54 28 60 10 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M60 18 C65 32 66 50 63 64 L57 64 C56 48 57 32 60 18 Z" fill="url(#' + k + 'g)" fill-opacity=".55" stroke="' + D(.7) + '" stroke-width=".8"/>'
      + '<path d="M50 70 H70 L68 76 H52 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.2"/><rect x="56" y="76" width="8" height="22" rx="2" fill="' + DEEP + '" stroke="' + C(.55) + '" stroke-width="1.1"/>'
      + '<path d="M56 82 L64 80 M56 88 L64 86 M56 94 L64 92" stroke="' + C(.35) + '" stroke-width="1"/><circle cx="60" cy="102" r="3.4" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1"/>'
      + ru(K, 60, 50, 2, 4, 5, .45) + '</g>'
      + '<path class="' + k + '-bm" d="M78 36 L112 16" stroke="' + D(.8) + '" stroke-width="1.6" stroke-linecap="round"/>' + star(K, 100, 22, 1.2, .6) + rays(K, 60, 62, 46, 52, 16));
  },
  // Arc du Foyer Retrouvé — arc long et flèche à pointe de braise ; étincelles de foyer qui montent
  'obj-0044'(o, K) {
    const { k, C, D } = K;
    const braises = [36, 50, 66, 80].map((x, i) => '<circle class="' + k + '-em" style="animation-delay:' + (i * .7) + 's" cx="' + x + '" cy="104" r="1.3" fill="' + D(.9) + '"/>').join('');
    return wrap(K, '.$-em{animation:$em 3s ease-out infinite;opacity:0}@keyframes $em{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-40px)}}',
      '<path d="M40 10 C78 26 82 94 40 110" fill="none" stroke="' + C(.75) + '" stroke-width="3.6" stroke-linecap="round"/><path d="M42 14 C74 30 78 90 42 106" fill="none" stroke="' + C(.28) + '" stroke-width="1"/>'
      + '<path d="M40 10 V110" stroke="' + D(.55) + '" stroke-width=".9"/><rect x="62" y="52" width="8" height="18" rx="2" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.1"/>'
      + '<path d="M26 60 H96" stroke="' + C(.6) + '" stroke-width="1.4"/><path d="M26 60 l-6 -5 M26 60 l-6 5 M30 60 l-6 -5 M30 60 l-6 5" stroke="' + C(.5) + '" stroke-width="1"/>'
      + '<path d="M96 60 C100 54 104 54 106 58 C108 54 112 55 112 60 C112 66 104 70 102 72 C100 70 96 66 96 60 Z" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width=".9" class="' + k + '-p"/>'
      + braises + '<path d="M30 112 Q44 104 58 112 Q72 104 86 112" fill="none" stroke="' + D(.3) + '" stroke-width="1"/>' + ru(K, 66, 84, 2, 6, 5, .45));
  },
  // Plates de l'Inébranlable — cuirasse lourde à épaulières, rayures de coups, éclats qui ricochent
  'obj-0057'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-ri{animation:$ri 2.8s ease-out infinite;opacity:0}@keyframes $ri{0%,40%{opacity:0;transform:translate(0,0)}50%{opacity:1}100%{opacity:0;transform:translate(10px,-10px)}}',
      '<path d="M26 34 Q30 22 44 22 L48 30 L40 44 L28 46 Z M94 34 Q90 22 76 22 L72 30 L80 44 L92 46 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M44 22 Q60 30 76 22 L82 40 L80 80 Q60 104 40 80 L38 40 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M60 30 V96 M42 56 Q60 62 78 56 M42 72 Q60 78 78 72" fill="none" stroke="' + C(.3) + '" stroke-width="1"/>'
      + '<path d="M48 40 l6 4 M70 46 l-5 5 M50 82 l4 -3" stroke="' + C(.4) + '" stroke-width=".9"/>'
      + '<path d="M60 40 L70 46 V56 Q60 64 50 56 V46 Z" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1.1"/>' + gem(K, 60, 50, 3.6)
      + '<g class="' + k + '-ri"><path d="M86 62 l4 -2 M88 66 l5 0 M86 70 l4 2" stroke="' + D(.85) + '" stroke-width="1.1" stroke-linecap="round"/></g>'
      + ru(K, 60, 112, 4, 5, 5.5, .5));
  },
  // Baguette des Fils Tissés — trois fils (or, argent, noir) s'enroulent autour de la baguette
  'obj-0091'(o, K) {
    const { k, C, D } = K;
    const fil = (ph, col, w) => { let d = 'M30 94'; for (let t = 1; t <= 24; t++) { const u = t / 24, x = 30 + u * 60, y = 94 - u * 64, n = Math.sin(u * Math.PI * 5 + ph) * 6; d += ' L' + K.f(x + n * .7) + ' ' + K.f(y + n * .7); } return '<path class="' + k + '-dr" d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"/>'; };
    return wrap(K, '', '<path d="M28 96 L88 28 L92 32 L32 100 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + fil(0, D(.75), 1.2) + fil(2.1, C(.55), 1) + fil(4.2, 'rgba(200,210,230,.35)', 1)
      + '<path d="M86 26 Q96 18 98 30 Q90 40 86 26 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.1"/>' + gem(K, 92, 28, 3.4)
      + star(K, 104, 16, 1, .5) + star(K, 22, 40, .9, 1.7) + ru(K, 40, 64, 3, 8, 5, .45, -48));
  },
  // Bâton du Grand Arcaniste — croissant-cage tenant un orbe, anneau de runes en orbite
  'obj-0112'(o, K) {
    const { k, C, D } = K;
    let ring = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; ring += '<text x="' + K.f(60 + Math.cos(a) * 24) + '" y="' + K.f(32 + Math.sin(a) * 9 + 2) + '" text-anchor="middle" font-size="5" font-family="serif" fill="' + C(.5) + '">' + K.rune(i * 3) + '</text>'; }
    return wrap(K, '.$-or{transform-origin:60px 32px;animation:$or 12s linear infinite}@keyframes $or{to{transform:rotate(360deg)}}',
      '<rect x="56.5" y="46" width="7" height="66" rx="2.5" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.2"/><path d="M56.5 70 H63.5 M56.5 74 H63.5 M56.5 96 H63.5" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<path d="M44 46 C38 30 46 14 60 12 C50 18 48 34 56 46 Z M76 46 C82 30 74 14 60 12 C70 18 72 34 64 46 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<circle cx="60" cy="32" r="9" fill="' + DEEP + '" stroke="' + D(.6) + '" stroke-width="1"/>' + gem(K, 60, 32, 6.5)
      + '<g class="' + k + '-or"><ellipse cx="60" cy="32" rx="24" ry="9" fill="none" stroke="' + D(.3) + '" stroke-width="1"/></g>' + ring
      + star(K, 60, 8, 1.2, .3) + rays(K, 60, 32, 30, 36, 14) + ru(K, 60, 88, 1, 4, 6, .5));
  },
  // Écu de la Forge Vivante — écu à enclume, fêlures incandescentes, étincelles
  'obj-0133'(o, K) {
    const { k, C, D } = K;
    const sp = [[34, 30], [86, 28], [92, 48], [28, 52]].map(([x, y], i) => star(K, x, y, .9, i * .8)).join('');
    return wrap(K, '', '<path d="M60 12 L96 22 C96 62 84 90 60 108 C36 90 24 62 24 22 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.8" stroke-linejoin="round"/>'
      + '<path d="M60 18 L90 26 C90 60 80 84 60 100 C40 84 30 60 30 26 Z" fill="none" stroke="' + C(.28) + '" stroke-width="1"/>'
      + '<path d="M42 50 H78 Q78 58 70 60 L72 70 H48 L50 60 Q42 58 42 50 Z" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1.2" stroke-linejoin="round"/><path d="M46 74 H74" stroke="' + C(.6) + '" stroke-width="2"/>'
      + '<path class="' + k + '-p" d="M60 30 L56 40 L62 46 L58 50 M60 74 L64 84 L58 92" fill="none" stroke="url(#' + k + 'g)" stroke-width="2" stroke-linecap="round"/>'
      + gem(K, 60, 56, 3) + sp + ru(K, 60, 116, 3, 2, 5, .45));
  },
  // Capuchon de l'Absent — cape à capuche, visage vide, bas qui se dissout en brume
  'obj-0150'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-mi{animation:$mi 4s ease-in-out infinite}@keyframes $mi{50%{opacity:.25;transform:translateY(3px)}}',
      '<path d="M60 12 C40 12 34 30 36 46 L28 92 Q60 100 92 92 L84 46 C86 30 80 12 60 12 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M60 20 C48 20 44 32 46 44 Q60 52 74 44 C76 32 72 20 60 20 Z" fill="' + DEEP + '" stroke="' + C(.45) + '" stroke-width="1"/>'
      + '<circle class="' + k + '-p" cx="55" cy="36" r="1.2" fill="url(#' + k + 'g)"/><circle class="' + k + '-p" cx="65" cy="36" r="1.2" fill="url(#' + k + 'g)"/>'
      + '<path d="M48 54 L44 90 M60 54 V94 M72 54 L76 90" stroke="' + C(.22) + '" stroke-width="1"/>'
      + '<g class="' + k + '-mi"><path d="M26 96 Q40 90 52 98 Q64 92 76 98 Q86 92 96 96" fill="none" stroke="' + D(.45) + '" stroke-width="1.2"/><path d="M32 104 Q46 98 60 106 Q74 98 88 104" fill="none" stroke="' + D(.25) + '" stroke-width="1"/></g>'
      + ru(K, 60, 72, 3, 9, 5, .35));
  },
  // Jeu du Destin Retourné — trois cartes en éventail, celle du centre à l'envers, roue du destin
  'obj-0170'(o, K) {
    const { k, C, D } = K;
    const carte = (rot, inner) => '<g transform="rotate(' + rot + ' 60 100)"><rect x="42" y="26" width="36" height="56" rx="3" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.3"/><rect x="46" y="30" width="28" height="48" rx="2" fill="none" stroke="' + C(.25) + '" stroke-width="1"/>' + inner + '</g>';
    let roue = '<circle cx="60" cy="54" r="10" fill="none" stroke="' + D(.7) + '" stroke-width="1.1"/>'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; roue += '<path d="M60 54 L' + K.f(60 + Math.cos(a) * 10) + ' ' + K.f(54 + Math.sin(a) * 10) + '" stroke="' + D(.45) + '" stroke-width=".8"/>'; }
    return wrap(K, '.$-wh{transform-origin:60px 54px;animation:$wh 9s linear infinite}@keyframes $wh{to{transform:rotate(-360deg)}}',
      carte(-22, ru(K, 60, 58, 1, 2, 9, .4)) + carte(22, ru(K, 60, 58, 1, 7, 9, .4))
      + carte(0, '<g class="' + k + '-wh">' + roue + '</g>' + gem(K, 60, 54, 3.2) + '<text x="60" y="38" text-anchor="middle" font-size="5" font-family="serif" fill="' + C(.6) + '" transform="rotate(180 60 36.3)">' + K.runes(3, 4) + '</text>' + ru(K, 60, 76, 3, 1, 5, .6))
      + star(K, 22, 30, 1, .4) + star(K, 98, 30, 1, 1.6) + star(K, 60, 14, 1.2, 2.4));
  },
  // Résine des Éternels Liens — fiole trapue, coulure dorée lente qui s'étire
  'obj-0190'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-dp{transform-box:fill-box;transform-origin:50% 0;animation:$dp 4s ease-in-out infinite}@keyframes $dp{0%,100%{transform:scaleY(.6)}60%{transform:scaleY(1.15)}}',
      '<defs><clipPath id="' + k + 'c"><path d="M40 50 Q40 40 50 38 H70 Q80 40 80 50 V92 Q80 100 70 100 H50 Q40 100 40 92 Z"/></clipPath></defs>'
      + '<rect x="50" y="22" width="20" height="10" rx="2" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.2"/><path d="M48 32 H72 V38 H48 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1"/>'
      + '<path d="M40 50 Q40 40 50 38 H70 Q80 40 80 50 V92 Q80 100 70 100 H50 Q40 100 40 92 Z" fill="' + DEEP + '" stroke="' + C(.75) + '" stroke-width="1.5"/>'
      + '<g clip-path="url(#' + k + 'c)"><path d="M38 62 Q50 58 60 62 T82 62 V102 H38 Z" fill="url(#' + k + 'g)" fill-opacity=".6"/></g>'
      + '<path d="M44 46 V90" stroke="' + C(.25) + '" stroke-width="1"/>'
      + '<path class="' + k + '-dp" d="M72 32 Q76 34 76 44 Q76 50 74 52 Q72 50 72 44 Z" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width=".7"/>'
      + ru(K, 60, 84, 3, 3, 5.5, .5) + '<path d="M30 108 H90" stroke="' + C(.35) + '" stroke-width="1"/>');
  },
  // Faux du Glas Muet — grande faux noire, lune voilée, ondes de silence
  'obj-0205'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-si{animation:$si 3.5s ease-out infinite;opacity:0}@keyframes $si{0%{opacity:.6;transform:scale(.6)}100%{opacity:0;transform:scale(1.3)}}',
      '<circle cx="84" cy="34" r="12" fill="none" stroke="' + D(.3) + '" stroke-width="1"/><path d="M84 22 A12 12 0 0 0 84 46 A9 12 0 0 1 84 22 Z" fill="' + D(.2) + '"/>'
      + '<path d="M44 16 L76 112" stroke="' + C(.7) + '" stroke-width="4" stroke-linecap="round"/><path d="M44 16 L76 112" stroke="' + DEEP + '" stroke-width="1.6"/>'
      + '<path d="M46 22 C24 18 12 34 14 52 C22 36 34 30 50 34 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M18 46 C24 36 34 32 46 32" fill="none" stroke="url(#' + k + 'g)" stroke-width="1.4"/>' + gem(K, 48, 28, 2.8)
      + '<path d="M54 50 L62 48 M60 68 L68 66" stroke="' + C(.6) + '" stroke-width="2" stroke-linecap="round"/>'
      + '<g style="transform-origin:30px 44px"><circle class="' + k + '-si" cx="30" cy="44" r="18" fill="none" stroke="' + D(.4) + '" stroke-width="1" style="transform-origin:30px 44px"/></g>'
      + ru(K, 66, 90, 2, 5, 5, .45, 71));
  },
  // Cube des Six Seuils — cube isométrique, une porte par face, la face avant s'illumine
  'obj-0209'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-do{animation:$do 4s ease-in-out infinite}@keyframes $do{50%{opacity:.35}}',
      '<path d="M60 18 L96 36 L60 54 L24 36 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M24 36 L60 54 V96 L24 78 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M96 36 L60 54 V96 L96 78 Z" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M54 36 Q60 28 66 36 L66 40 L54 40 Z" fill="none" stroke="' + C(.45) + '" stroke-width="1" transform="skewX(0)"/>'
      + '<path d="M34 84 V62 Q42 52 50 66 V88 Z" fill="none" stroke="' + C(.45) + '" stroke-width="1"/>'
      + '<path class="' + k + '-do" d="M70 88 V66 Q78 52 86 62 V82 Z" fill="url(#' + k + 'g)" fill-opacity=".7" stroke="' + D(.9) + '" stroke-width="1"/>'
      + rays(K, 78, 72, 14, 20, 10) + star(K, 100, 20, 1, .8) + star(K, 20, 22, .9, 2) + ru(K, 60, 112, 4, 6, 5, .45));
  },
  // Cuirasse du Cœur de Roc — plastron en dalles de pierre, fissure où bat un cœur de lumière
  'obj-0210'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-hb{transform-box:fill-box;transform-origin:center;animation:$hb 1.8s ease-in-out infinite}@keyframes $hb{0%,100%{transform:scale(1)}15%{transform:scale(1.18)}30%{transform:scale(1)}45%{transform:scale(1.1)}}',
      '<path d="M40 20 L80 20 L92 36 L88 84 Q60 108 32 84 L28 36 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M28 36 L50 40 L60 30 L70 40 L92 36 M32 62 L48 60 L56 68 M64 68 L72 60 L88 62 M38 84 L50 80 M70 80 L82 84" fill="none" stroke="' + C(.32) + '" stroke-width="1"/>'
      + '<path d="M60 30 L56 46 L62 54 L58 64 L62 76" fill="none" stroke="' + D(.5) + '" stroke-width="1.2"/>'
      + '<path class="' + k + '-hb" d="M60 64 C54 56 46 60 50 68 C52 72 58 76 60 78 C62 76 68 72 70 68 C74 60 66 56 60 64 Z" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width=".9"/>'
      + '<path d="M20 100 L30 94 L38 100 M82 100 L90 94 L100 100" fill="none" stroke="' + C(.35) + '" stroke-width="1"/>' + ru(K, 60, 112, 4, 2, 5.5, .5));
  },
  // Grondeval — lourd marteau des Forge-Monts, emblème de montagne, ondes de choc au sol
  'obj-0213'(o, K) {
    const { k, C, D } = K;
    const onde = d => '<ellipse class="' + k + '-sh" style="animation-delay:' + d + 's" cx="60" cy="104" rx="20" ry="4" fill="none" stroke="' + D(.5) + '" stroke-width="1"/>';
    return wrap(K, '.$-sh{transform-box:fill-box;transform-origin:center;animation:$sh 2.4s ease-out infinite;opacity:0}@keyframes $sh{0%{opacity:.7;transform:scale(.5)}100%{opacity:0;transform:scale(2.2)}}',
      onde(0) + onde(1.2) + '<rect x="56" y="44" width="8" height="58" rx="2" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.2"/>'
      + '<path d="M56 84 L64 87 M56 90 L64 93 M56 96 L64 99" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<path d="M26 18 H94 L98 26 V40 L94 48 H26 L22 40 V26 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M30 24 V42 M90 24 V42" stroke="' + C(.35) + '" stroke-width="1"/>'
      + '<path d="M44 42 L54 28 L60 34 L66 26 L78 42 Z" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1.1" stroke-linejoin="round"/>'
      + '<path d="M51 32 L54 28 L57 31 M63 30 L66 26 L69 30" fill="none" stroke="' + D(.7) + '" stroke-width=".9"/>' + gem(K, 60, 40, 2.6)
      + ru(K, 36, 36, 1, 3, 6, .5) + ru(K, 84, 36, 1, 9, 6, .5));
  },
};
