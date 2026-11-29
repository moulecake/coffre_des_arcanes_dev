// SVG faits main — lot L, partie 3 (ids 346 à 454). DA « Trait Runique ». Boîte à outils : svg-L-kit.js
const { DARK, DEEP, wrap, gem, ru, star, aura, rays, lame, poignee, chaine } = require('./svg-L-kit.js');
const hexa = (K, cx, cy, r) => { let d = 'M'; for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; d += K.f(cx + Math.cos(a) * r) + ' ' + K.f(cy + Math.sin(a) * r) + (i < 5 ? ' L' : ' Z'); } return d; };

module.exports = {
  // Avale-Âme — grande épée noire ; des âmes-volutes s'enroulent et plongent dans la lame
  'obj-0346'(o, K) {
    const { k, C, D } = K;
    const ame = d => '<path class="' + k + '-so" style="animation-delay:' + d + 's" d="M18 30 C30 20 40 40 54 34" fill="none" stroke="' + D(.6) + '" stroke-width="1.2" stroke-linecap="round"/>';
    return wrap(K, '.$-so{stroke-dasharray:14 60;animation:$so 3s ease-in infinite}@keyframes $so{0%{stroke-dashoffset:14;opacity:0}20%{opacity:1}100%{stroke-dashoffset:-60;opacity:0}}',
      ame(0) + '<g transform="scale(-1 1) translate(-120 0)">' + ame(1.5) + '</g>' + ame(.8).replace('M18 30 C30 20 40 40 54 34', 'M20 70 C32 60 40 70 54 60')
      + '<path d="M60 4 L68 18 V80 H52 V18 Z" fill="' + DEEP + '" stroke="' + C(.8) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M60 12 V76" stroke="url(#' + k + 'g)" stroke-width="2" class="' + k + '-p"/><path d="M55 22 V76 M65 22 V76" stroke="' + C(.2) + '" stroke-width="1"/>'
      + '<path d="M36 80 Q48 74 60 80 Q72 74 84 80 L80 88 Q60 82 40 88 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<rect x="56.5" y="88" width="7" height="18" rx="2" fill="' + DEEP + '" stroke="' + C(.55) + '" stroke-width="1.1"/><circle cx="60" cy="110" r="4" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.1"/>' + gem(K, 60, 84, 2.6)
      + ru(K, 60, 44, 1, 2, 5, .5) + ru(K, 60, 62, 1, 9, 5, .5));
  },
  // Orbe d'Ombrak — orbe de pierre à strates, œil de cristal, posé sur un socle de roc
  'obj-0350'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-st{animation:$st 6s ease-in-out infinite}@keyframes $st{50%{opacity:.3}}',
      '<path d="M26 104 L36 86 L50 92 L60 82 L72 92 L86 86 L96 104 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<circle cx="60" cy="54" r="32" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.6"/>'
      + '<defs><clipPath id="' + k + 'o"><circle cx="60" cy="54" r="32"/></clipPath></defs><g clip-path="url(#' + k + 'o)" class="' + k + '-st">'
      + '<path d="M26 40 Q44 34 60 40 T96 38 M26 52 Q44 46 62 54 T96 50 M26 68 Q44 62 60 68 T96 66 M26 80 Q44 76 60 80 T96 78" fill="none" stroke="' + C(.3) + '" stroke-width="1"/></g>'
      + '<path d="M44 54 Q60 40 76 54 Q60 68 44 54 Z" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1.1"/>' + gem(K, 60, 54, 6)
      + '<path d="M60 49 V59" stroke="' + DEEP + '" stroke-width="1.4"/>' + aura(K, 60, 54, 40) + ru(K, 60, 116, 3, 5, 5, .45));
  },
  // Élixir du Sang de Wyrm — flacon à épaules ailées, liquide qui bat comme un cœur
  'obj-0387'(o, K) {
    const { k, C, D } = K;
    const aile = s => '<path d="M' + (60 + s * 16) + ' 50 C' + (60 + s * 30) + ' 40 ' + (60 + s * 40) + ' 44 ' + (60 + s * 46) + ' 34 C' + (60 + s * 44) + ' 50 ' + (60 + s * 38) + ' 58 ' + (60 + s * 30) + ' 60 C' + (60 + s * 26) + ' 56 ' + (60 + s * 22) + ' 62 ' + (60 + s * 18) + ' 62 Z" fill="' + C(.1) + '" stroke="' + C(.65) + '" stroke-width="1.1" stroke-linejoin="round"/>';
    return wrap(K, '.$-hb{transform-box:fill-box;transform-origin:50% 100%;animation:$hb 1.6s ease-in-out infinite}@keyframes $hb{0%,100%{transform:scaleY(1)}15%{transform:scaleY(1.08)}30%{transform:scaleY(1)}45%{transform:scaleY(1.05)}}',
      aile(1) + aile(-1)
      + '<defs><clipPath id="' + k + 'c"><path d="M50 38 V48 Q38 56 38 76 Q38 104 60 104 Q82 104 82 76 Q82 56 70 48 V38 Z"/></clipPath></defs>'
      + '<rect x="52" y="20" width="16" height="10" rx="2" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.2"/><path d="M49 30 H71 L70 38 H50 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1"/>'
      + '<path d="M50 38 V48 Q38 56 38 76 Q38 104 60 104 Q82 104 82 76 Q82 56 70 48 V38 Z" fill="' + DEEP + '" stroke="' + C(.8) + '" stroke-width="1.5"/>'
      + '<g clip-path="url(#' + k + 'c)"><path class="' + k + '-hb" d="M36 70 Q48 64 60 70 T84 70 V106 H36 Z" fill="url(#' + k + 'g)" fill-opacity=".65"/></g>'
      + '<path d="M60 76 L56 84 L60 92 L64 84 Z" fill="none" stroke="' + D(.85) + '" stroke-width="1"/>' + ru(K, 60, 116, 3, 2, 5, .45));
  },
  // Nappe du Puits Sans Fond — nappe en perspective ; en son centre, un puits d'étoiles qui tourne
  'obj-0400'(o, K) {
    const { k, C, D } = K;
    let et = ''; for (let i = 0; i < 9; i++) { const a = i * 2.3, r = 4 + (i * 3) % 14; et += '<circle cx="' + K.f(60 + Math.cos(a) * r * 1.6) + '" cy="' + K.f(66 + Math.sin(a) * r * .6) + '" r="' + (i % 3 ? .8 : 1.2) + '" fill="' + D(.9) + '"/>'; }
    return wrap(K, '.$-vo{transform-origin:60px 66px;animation:$vo 14s linear infinite}@keyframes $vo{to{transform:rotate(360deg)}}',
      '<path d="M30 40 H90 L108 94 H12 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M34 46 H86 L100 88 H20 Z" fill="none" stroke="' + C(.28) + '" stroke-width="1"/>'
      + '<path d="M30 40 l-2 -6 M42 40 l-1 -6 M78 40 l1 -6 M90 40 l2 -6 M12 94 l-3 6 M108 94 l3 6" stroke="' + C(.45) + '" stroke-width="1"/>'
      + '<ellipse cx="60" cy="66" rx="30" ry="12" fill="' + DEEP + '" stroke="' + D(.6) + '" stroke-width="1.2"/>'
      + '<defs><clipPath id="' + k + 'p"><ellipse cx="60" cy="66" rx="30" ry="12"/></clipPath></defs><g clip-path="url(#' + k + 'p)"><g class="' + k + '-vo">' + et
      + '<path d="M60 66 m-24 0 a24 9 0 1 0 48 0 a18 6 0 1 0 -36 0 a12 4 0 1 0 24 0" fill="none" stroke="' + D(.35) + '" stroke-width=".9"/></g></g>'
      + gem(K, 60, 66, 2.4) + star(K, 60, 24, 1.2, .6) + ru(K, 60, 112, 4, 4, 5, .45));
  },
  // Toge du Haut Conseil — toge à haut col, pan central brodé d'un sceau
  'obj-0405'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '', '<path d="M44 14 L38 26 L52 34 L60 22 L68 34 L82 26 L76 14 Q60 22 44 14 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M38 26 L22 44 L26 64 L34 60 L32 108 H88 L86 60 L94 64 L98 44 L82 26 L68 34 L60 46 L52 34 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M52 46 H68 V108 H52 Z" fill="' + DEEP + '" stroke="' + C(.5) + '" stroke-width="1"/>'
      + '<path d="M54 52 H66 M54 98 H66" stroke="' + C(.35) + '" stroke-width="1"/><circle cx="60" cy="72" r="7" fill="none" stroke="' + D(.6) + '" stroke-width="1"/>' + gem(K, 60, 72, 3.6)
      + rays(K, 60, 72, 9, 12, 8) + ru(K, 60, 90, 2, 3, 5, .5) + ru(K, 40, 84, 1, 6, 5, .4) + ru(K, 80, 84, 1, 8, 5, .4)
      + '<path d="M32 108 Q40 104 48 108 M72 108 Q80 104 88 108" fill="none" stroke="' + C(.4) + '" stroke-width="1"/>' + star(K, 60, 10, 1, .4));
  },
  // Scarabée de l'Âme Gardée — scarabée de lapis, élytres qui s'entrouvrent sur une lueur
  'obj-0414'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-el{transform-box:fill-box;transform-origin:100% 0;animation:$el 4s ease-in-out infinite}@keyframes $el{50%{transform:rotate(-10deg)}}.$-er{transform-box:fill-box;transform-origin:0 0;animation:$er 4s ease-in-out infinite}@keyframes $er{50%{transform:rotate(10deg)}}',
      '<path d="M40 50 L22 44 M40 64 L20 66 M40 78 L24 88 M80 50 L98 44 M80 64 L100 66 M80 78 L96 88" stroke="' + C(.55) + '" stroke-width="1.4" stroke-linecap="round"/>'
      + '<path d="M50 24 Q60 16 70 24 L72 34 H48 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.2"/><path d="M52 20 L46 12 M68 20 L74 12" stroke="' + C(.55) + '" stroke-width="1.1"/>'
      + '<ellipse cx="60" cy="68" rx="18" ry="30" fill="url(#' + k + 'g)" fill-opacity=".5" class="' + k + '-p"/>'
      + '<g class="' + k + '-el"><path d="M60 36 Q40 36 40 64 Q40 92 60 100 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.4"/><path d="M52 46 Q46 64 54 86" fill="none" stroke="' + C(.3) + '" stroke-width="1"/></g>'
      + '<g class="' + k + '-er"><path d="M60 36 Q80 36 80 64 Q80 92 60 100 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.4"/><path d="M68 46 Q74 64 66 86" fill="none" stroke="' + C(.3) + '" stroke-width="1"/></g>'
      + '<path d="M50 34 H70" stroke="' + C(.6) + '" stroke-width="1.4"/>' + ru(K, 60, 114, 3, 7, 5, .45));
  },
  // Sceptre aux Six Formes — sceptre dont la tête porte six gemmes-boutons qui s'allument tour à tour
  'obj-0417'(o, K) {
    const { k, C, D } = K;
    const bt = Array.from({ length: 6 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; return '<circle class="' + k + '-bt" style="animation-delay:' + (i * .5) + 's" cx="' + K.f(60 + Math.cos(a) * 15) + '" cy="' + K.f(30 + Math.sin(a) * 15) + '" r="3" fill="url(#' + k + 'g)" stroke="' + D(.8) + '" stroke-width=".7"/>'; }).join('');
    return wrap(K, '.$-bt{animation:$bt 3s ease-in-out infinite;opacity:.25}@keyframes $bt{0%,20%{opacity:1}35%,100%{opacity:.25}}',
      '<rect x="56.5" y="48" width="7" height="58" rx="2" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.2"/><path d="M54 62 H66 M54 90 H66" stroke="' + C(.55) + '" stroke-width="1.6"/>'
      + '<path d="M60 112 l4 -4 -4 -4 -4 4 Z" fill="' + C(.2) + '" stroke="' + C(.65) + '" stroke-width="1"/>'
      + '<path d="' + hexa(K, 60, 30, 20) + '" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.5" stroke-linejoin="round"/><path d="' + hexa(K, 60, 30, 9) + '" fill="' + DEEP + '" stroke="' + C(.5) + '" stroke-width="1"/>'
      + bt + gem(K, 60, 30, 4) + '<path d="M50 48 L60 52 L70 48" fill="none" stroke="' + C(.6) + '" stroke-width="1.2"/>' + ru(K, 60, 78, 1, 4, 6, .5));
  },
  // Sceptre du Retour à l'Aube — tête en soleil levant au-dessus d'un horizon, rayons qui pulsent
  'obj-0418'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-ri{animation:$ri 5s ease-in-out infinite}@keyframes $ri{0%,100%{transform:translateY(3px)}50%{transform:translateY(-1px)}}',
      '<rect x="56.5" y="44" width="7" height="62" rx="2" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.2"/><path d="M56.5 60 L63.5 64 M56.5 66 L63.5 70 M56.5 72 L63.5 76" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<path d="M60 112 l4 -4 -4 -6 -4 6 Z" fill="' + C(.2) + '" stroke="' + C(.65) + '" stroke-width="1"/>'
      + '<g class="' + k + '-ri">' + rays(K, 60, 34, 14, 26, 11, Math.PI, Math.PI * 2) + '<path d="M44 34 A16 16 0 0 1 76 34 Z" fill="url(#' + k + 'g)" fill-opacity=".75" stroke="' + D(.9) + '" stroke-width="1"/></g>'
      + '<path d="M34 34 H86" stroke="' + C(.8) + '" stroke-width="2" stroke-linecap="round"/><path d="M40 38 Q60 50 80 38 L64 46 H56 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.2" stroke-linejoin="round"/>'
      + star(K, 30, 22, 1, .5) + star(K, 92, 24, 1, 1.5) + ru(K, 60, 92, 1, 7, 6, .5));
  },
  // Eau des Liens Défaits — ampoule claire ; à côté, des maillons de chaîne qui s'écartent
  'obj-0428'(o, K) {
    const { k, C, D } = K;
    const maillon = (x, y, r, cls) => '<g class="' + k + '-' + cls + '"><rect x="' + (x - 5) + '" y="' + (y - 8) + '" width="10" height="16" rx="5" fill="none" stroke="' + C(.7) + '" stroke-width="1.6" transform="rotate(' + r + ' ' + x + ' ' + y + ')"/></g>';
    return wrap(K, '.$-m1{animation:$m1 4s ease-in-out infinite}@keyframes $m1{50%{transform:translate(-5px,-3px) rotate(-8deg)}}.$-m2{animation:$m2 4s ease-in-out infinite}@keyframes $m2{50%{transform:translate(5px,3px) rotate(8deg)}}',
      '<defs><clipPath id="' + k + 'c"><path d="M54 30 V44 Q40 54 40 74 Q40 96 60 96 Q80 96 80 74 Q80 54 66 44 V30 Z"/></clipPath></defs>'
      + '<path d="M54 18 H66 V30 H54 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.2"/>'
      + '<path d="M54 30 V44 Q40 54 40 74 Q40 96 60 96 Q80 96 80 74 Q80 54 66 44 V30 Z" fill="' + DEEP + '" stroke="' + C(.8) + '" stroke-width="1.5"/>'
      + '<g clip-path="url(#' + k + 'c)"><path class="' + k + '-dr" d="M36 64 Q48 58 60 64 T84 64" fill="none" stroke="' + D(.7) + '" stroke-width="1"/><path d="M36 68 Q48 62 60 68 T84 68 V100 H36 Z" fill="url(#' + k + 'g)" fill-opacity=".55"/></g>'
      + '<path d="M46 54 Q44 64 46 76" fill="none" stroke="' + C(.3) + '" stroke-width="1"/>'
      + maillon(22, 82, -30, 'm1') + maillon(98, 82, 30, 'm2') + '<path d="M30 84 L34 80 M90 84 L86 80" stroke="' + D(.6) + '" stroke-width="1"/>'
      + star(K, 60, 108, 1, .8) + ru(K, 60, 84, 2, 4, 5, .55));
  },
  // Globe du Vide Noir — sphère de néant absolu, anneau de lumière déformée, poussières aspirées
  'obj-0429'(o, K) {
    const { k, C, D } = K;
    const pou = [[18, 30], [102, 40], [96, 96], [24, 90], [60, 10]].map(([x, y], i) => '<circle class="' + k + '-in" style="animation-delay:' + (i * .6) + 's;transform-origin:' + (60 - x) + 'px ' + (60 - y) + 'px" cx="' + x + '" cy="' + y + '" r="1.3" fill="' + D(.9) + '"/>').join('');
    return wrap(K, '.$-in{transform-origin:60px 60px;animation:$in 3s ease-in infinite}@keyframes $in{0%{opacity:0;transform:scale(1)}30%{opacity:1}100%{opacity:0;transform:scale(.25)}}.$-ac{transform-origin:60px 60px;animation:$ac 7s linear infinite}@keyframes $ac{to{transform:rotate(360deg)}}',
      '<g class="' + k + '-ac"><ellipse cx="60" cy="60" rx="42" ry="12" fill="none" stroke="' + D(.45) + '" stroke-width="1.2" stroke-dasharray="10 4 2 4"/></g>'
      + '<circle cx="60" cy="60" r="30" fill="url(#' + k + 'g)" fill-opacity=".25" class="' + k + '-p"/>'
      + '<circle cx="60" cy="60" r="26" fill="#020205" stroke="' + C(.8) + '" stroke-width="1.4"/><circle cx="60" cy="60" r="22" fill="none" stroke="' + C(.15) + '" stroke-width="1"/>'
      + '<path d="M18 60 Q60 70 102 60" fill="none" stroke="' + D(.6) + '" stroke-width="1.4"/>'
      + pou.replace(/style="animation-delay:([\d.]+)s;transform-origin:[^"]*"/g, (m, d) => 'style="animation-delay:' + d + 's"') + ru(K, 60, 112, 5, 3, 5, .4));
  },
  // Homard d'Acier de Brizolet — homard mécanique à plaques rivetées, pinces, leviers ; bulles qui montent
  'obj-0431'(o, K) {
    const { k, C, D } = K;
    const bulle = (x, d) => '<circle class="' + k + '-bu" style="animation-delay:' + d + 's" cx="' + x + '" cy="100" r="2" fill="none" stroke="' + D(.6) + '" stroke-width=".9"/>';
    const pince = s => '<path d="M' + (60 + s * 14) + ' 52 L' + (60 + s * 26) + ' 34 L' + (60 + s * 34) + ' 18 C' + (60 + s * 44) + ' 14 ' + (60 + s * 46) + ' 26 ' + (60 + s * 38) + ' 30 L' + (60 + s * 34) + ' 24 L' + (60 + s * 30) + ' 34 C' + (60 + s * 40) + ' 34 ' + (60 + s * 40) + ' 42 ' + (60 + s * 30) + ' 40 L' + (60 + s * 20) + ' 56 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.2" stroke-linejoin="round"/>';
    return wrap(K, '.$-bu{animation:$bu 3.4s ease-in infinite;opacity:0}@keyframes $bu{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-80px)}}',
      bulle(20, 0) + bulle(100, 1.2) + bulle(28, 2.3) + pince(1) + pince(-1)
      + '<path d="M46 50 Q60 40 74 50 L76 74 Q60 82 44 74 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M46 74 Q60 82 74 74 L70 86 Q60 90 50 86 Z M50 86 Q60 90 70 86 L66 96 Q60 98 54 96 Z M54 96 L48 108 H72 L66 96" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.2" stroke-linejoin="round"/>'
      + '<circle cx="52" cy="56" r="1.2" fill="' + C(.6) + '"/><circle cx="68" cy="56" r="1.2" fill="' + C(.6) + '"/><circle cx="52" cy="70" r="1.2" fill="' + C(.6) + '"/><circle cx="68" cy="70" r="1.2" fill="' + C(.6) + '"/>'
      + '<rect x="53" y="58" width="14" height="10" rx="3" fill="' + DEEP + '" stroke="' + D(.6) + '" stroke-width="1"/>' + gem(K, 60, 63, 3)
      + '<path d="M54 44 L50 36 M66 44 L70 36" stroke="' + C(.6) + '" stroke-width="1.2"/><circle cx="50" cy="35" r="1.6" fill="' + D(.8) + '"/><circle cx="70" cy="35" r="1.6" fill="' + D(.8) + '"/>'
      + '<path d="M44 66 L36 70 M44 70 L36 76 M76 66 L84 70 M76 70 L84 76" stroke="' + C(.5) + '" stroke-width="1.1"/>');
  },
  // Talisman du Maître du Vide — disque d'obsidienne percé, une petite sphère noire tenue en orbite
  'obj-0432'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-ob{transform-origin:60px 66px;animation:$ob 6s linear infinite}@keyframes $ob{to{transform:rotate(360deg)}}',
      chaine(K, 60, 40) + '<circle cx="60" cy="66" r="24" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.6"/>'
      + '<circle cx="60" cy="66" r="18" fill="none" stroke="' + C(.25) + '" stroke-width="1"/><circle cx="60" cy="66" r="7" fill="#020205" stroke="' + D(.8) + '" stroke-width="1.2"/>'
      + '<circle cx="60" cy="66" r="10" fill="none" stroke="url(#' + k + 'g)" stroke-width="1.4" class="' + k + '-p"/>'
      + '<g class="' + k + '-ob"><path d="M60 66 L96 66" stroke="' + D(.35) + '" stroke-width=".8" stroke-dasharray="2 2"/><circle cx="98" cy="66" r="5" fill="#020205" stroke="' + D(.8) + '" stroke-width="1"/></g>'
      + ru(K, 60, 102, 4, 3, 5, .45));
  },
  // Talisman de l'Aube Pure — médaillon hexagonal où se lève un soleil, rayons dorés
  'obj-0433'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '', chaine(K, 60, 42) + rays(K, 60, 70, 30, 44, 18)
      + '<path d="' + hexa(K, 60, 70, 26) + '" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.6" stroke-linejoin="round"/><path d="' + hexa(K, 60, 70, 21) + '" fill="none" stroke="' + C(.28) + '" stroke-width="1"/>'
      + '<circle cx="60" cy="70" r="11" fill="url(#' + k + 'g)" fill-opacity=".8" stroke="' + D(.9) + '" stroke-width="1" class="' + k + '-p"/>'
      + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return '<path d="M' + K.f(60 + Math.cos(a) * 13) + ' ' + K.f(70 + Math.sin(a) * 13) + ' L' + K.f(60 + Math.cos(a) * 18) + ' ' + K.f(70 + Math.sin(a) * 18) + '" stroke="' + D(.7) + '" stroke-width="1.1" stroke-linecap="round"/>'; }).join('')
      + star(K, 24, 92, 1, .4) + star(K, 96, 92, 1, 1.6) + ru(K, 60, 112, 3, 1, 5, .5));
  },
  // Talisman de la Nuit Totale — jumeau sombre : soleil noir éclipsé, rayons qui rentrent vers lui
  'obj-0434'(o, K) {
    const { k, C, D } = K;
    let r = ''; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; r += '<path class="' + k + '-ra" style="animation-delay:' + (i % 4 * .4) + 's" d="M' + K.f(60 + Math.cos(a) * 44) + ' ' + K.f(70 + Math.sin(a) * 44) + ' L' + K.f(60 + Math.cos(a) * 32) + ' ' + K.f(70 + Math.sin(a) * 32) + '" stroke="' + D(.5) + '" stroke-width="1" stroke-linecap="round"/>'; }
    return wrap(K, '.$-ra{stroke-dasharray:12;animation:$ra 2.4s linear infinite}@keyframes $ra{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}',
      chaine(K, 60, 42) + r + '<path d="' + hexa(K, 60, 70, 26) + '" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.6" stroke-linejoin="round"/><path d="' + hexa(K, 60, 70, 21) + '" fill="none" stroke="' + C(.28) + '" stroke-width="1"/>'
      + '<circle cx="60" cy="70" r="12" fill="url(#' + k + 'g)" fill-opacity=".7" class="' + k + '-p"/><circle cx="62" cy="68" r="11" fill="#020205" stroke="' + D(.5) + '" stroke-width=".8"/>'
      + ru(K, 60, 112, 3, 8, 5, .45));
  },
  // Marque de la Rage Rouge — avant-bras tatoué d'une coulée rouge qui s'embrase par vagues
  'obj-0442'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-rg{stroke-dasharray:110;animation:$rg 3s ease-in-out infinite}@keyframes $rg{0%{stroke-dashoffset:110}50%{stroke-dashoffset:0}100%{stroke-dashoffset:-110}}',
      '<path d="M30 112 C32 88 36 64 44 40 C48 28 54 18 62 14 C70 12 78 16 80 24 C84 40 80 70 76 112 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M58 14 C56 8 64 4 70 8" fill="none" stroke="' + C(.5) + '" stroke-width="1.2"/>'
      + '<path d="M52 104 C40 88 62 80 50 66 C40 54 64 46 56 32 C52 24 62 20 66 24" fill="none" stroke="' + C(.35) + '" stroke-width="3.4" stroke-linecap="round"/>'
      + '<path class="' + k + '-rg" d="M52 104 C40 88 62 80 50 66 C40 54 64 46 56 32 C52 24 62 20 66 24" fill="none" stroke="url(#' + k + 'g)" stroke-width="2" stroke-linecap="round"/>'
      + '<path d="M48 90 l-6 -2 M58 74 l6 -3 M48 58 l-6 -1 M60 42 l6 -2" stroke="' + D(.6) + '" stroke-width="1.1" stroke-linecap="round"/>'
      + '<circle class="' + k + '-p" cx="66" cy="24" r="2.4" fill="url(#' + k + 'g)"/>' + ru(K, 96, 60, 3, 2, 5, .45, 90));
  },
  // Grimoire à la Langue Liée — livre relié, fermoir en langue de bronze, murmures qui s'en échappent
  'obj-0449'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-wh{animation:$wh 3s ease-out infinite;opacity:0}@keyframes $wh{0%{opacity:0;transform:translateX(0)}30%{opacity:.8}100%{opacity:0;transform:translateX(14px)}}',
      '<path d="M30 22 H84 Q90 22 90 28 V98 Q90 104 84 104 H30 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M30 22 Q24 22 24 28 V98 Q24 104 30 104" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1.4"/><path d="M28 30 V96" stroke="' + C(.3) + '" stroke-width="1"/>'
      + '<rect x="38" y="30" width="44" height="66" rx="2" fill="none" stroke="' + C(.25) + '" stroke-width="1"/>'
      + '<path d="M50 50 Q60 40 70 50 Q60 46 50 50 Z M50 50 Q60 64 70 50" fill="none" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M84 58 C98 58 100 66 92 70 C86 72 84 66 90 64" fill="none" stroke="' + C(.75) + '" stroke-width="2.6" stroke-linecap="round"/>' + gem(K, 60, 72, 4)
      + '<path class="' + k + '-wh" d="M96 48 q4 -2 8 0 M98 54 q4 -2 8 0" fill="none" stroke="' + D(.7) + '" stroke-width="1"/><path class="' + k + '-wh" style="animation-delay:1.4s" d="M94 80 q4 -2 8 0 M96 86 q4 -2 8 0" fill="none" stroke="' + D(.6) + '" stroke-width="1"/>'
      + ru(K, 60, 88, 3, 6, 5, .5));
  },
  // Longue-Vue des Mondes Lointains — longue-vue sur trépied braquée sur un monde à anneau
  'obj-0454'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-pl{transform-origin:94px 24px;animation:$pl 9s linear infinite}@keyframes $pl{to{transform:rotate(360deg)}}',
      '<circle cx="94" cy="24" r="8" fill="url(#' + k + 'g)" fill-opacity=".7" stroke="' + D(.9) + '" stroke-width="1"/><g class="' + k + '-pl"><ellipse cx="94" cy="24" rx="15" ry="4" fill="none" stroke="' + D(.7) + '" stroke-width="1" transform="rotate(-20 94 24)"/></g>'
      + '<g transform="rotate(-32 56 62)"><path d="M22 56 H44 V68 H22 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.2"/><path d="M44 54 H70 V70 H44 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.3"/><path d="M70 52 H94 L96 50 V74 L94 72 H70 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M44 58 H70 M70 56 H94" stroke="' + C(.3) + '" stroke-width="1"/><ellipse cx="96" cy="62" rx="2" ry="12" fill="' + DEEP + '" stroke="' + D(.7) + '" stroke-width="1"/></g>'
      + '<path d="M56 64 L40 108 M56 64 L60 108 M56 64 L78 108" stroke="' + C(.6) + '" stroke-width="1.5" stroke-linecap="round"/><circle cx="56" cy="64" r="3" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.1"/>'
      + star(K, 70, 12, 1, .2) + star(K, 108, 50, .9, 1.4) + star(K, 20, 24, 1, 2.2) + ru(K, 60, 116, 3, 4, 5, .45));
  },
};
