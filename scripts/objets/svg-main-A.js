// SVG faits main — lot A (Artefact), 15 objets (obj-0437 est dans svg-main.js). DA « Trait Runique ». Boîte à outils : svg-L-kit.js
// Signature Artefact : un cercle de runes qui tourne lentement derrière l'objet (anneau(K)).
const { DARK, DEEP, wrap, gem, ru, star, aura, rays, lame, poignee, chaine } = require('./svg-L-kit.js');
const anneau = (K, r, n, s) => '<g class="' + K.k + '-sp"><circle cx="60" cy="60" r="' + (r || 52) + '" fill="none" stroke="' + K.C(.18) + '" stroke-width="1"/>'
  + Array.from({ length: n || 8 }, (_, i) => ru(K, 60, 60 - (r || 52) + 2, 1, (s || 0) + i, 5, .35, i * 360 / (n || 8))).join('').replace(/rotate\((\S+) 60 (\S+)\)/g, 'rotate($1 60 60)') + '</g>';

module.exports = {
  // Sceptre-Ossuaire de Morvagh — fémur noir couronné d'un crâne d'obsidienne, fumée verte qui monte des orbites
  'obj-0077'(o, K) {
    const { k, C, D } = K;
    const fum = (x, d) => '<path class="' + k + '-sm" style="animation-delay:' + d + 's" d="M' + x + ' 30 C' + (x - 6) + ' 22 ' + (x + 6) + ' 16 ' + x + ' 6" fill="none" stroke="' + D(.6) + '" stroke-width="1.1" stroke-linecap="round"/>';
    return wrap(K, '.$-sm{stroke-dasharray:6 30;animation:$sm 3.4s ease-out infinite;opacity:0}@keyframes $sm{0%{stroke-dashoffset:36;opacity:0}30%{opacity:.9}100%{stroke-dashoffset:0;opacity:0}}',
      anneau(K, 54, 9, 3) + fum(53, 0) + fum(67, 1.7)
      + '<g transform="rotate(14 60 66)">'
      + '<path d="M56 56 L56 104 Q52 108 54 112 Q58 114 60 110 Q62 114 66 112 Q68 108 64 104 L64 56 Z" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M58 62 V100 M62 66 V96" stroke="' + C(.22) + '" stroke-width="1"/>'
      + '<path d="M54 72 h12 M54 84 h12" stroke="' + C(.5) + '" stroke-width="1.6"/>'
      + '<path d="M42 40 C42 22 78 22 78 40 C78 48 74 52 70 54 L70 60 L50 60 L50 54 C46 52 42 48 42 40 Z" fill="' + DARK + '" stroke="' + C(.85) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M50 40 Q53 35 57 40 Q53 45 50 40 Z M63 40 Q67 35 70 40 Q67 45 63 40 Z" fill="url(#' + k + 'g)" class="' + k + '-p"/>'
      + '<path d="M58 47 L60 51 L62 47" fill="none" stroke="' + C(.6) + '" stroke-width="1"/><path d="M52 56 V60 M56 55 V60 M60 55 V60 M64 55 V60 M68 56 V60" stroke="' + C(.5) + '" stroke-width=".9"/>'
      + '<path d="M48 30 Q60 24 72 30" fill="none" stroke="' + C(.25) + '" stroke-width="1"/>'
      + '</g>' + ru(K, 60, 118, 3, 7, 5, .45));
  },

  // Brassard des Mains de Halvorin — manchon de bronze à cinq doigts gravés ; une main de force pâle se déploie au-dessus
  'obj-0141'(o, K) {
    const { k, C, D } = K;
    const doigt = (x, h, r) => '<path d="M' + x + ' 50 L' + x + ' ' + (50 - h) + ' Q' + (x + 4) + ' ' + (46 - h) + ' ' + (x + 8) + ' ' + (50 - h) + ' L' + (x + 8) + ' 50" transform="rotate(' + r + ' ' + (x + 4) + ' 50)" fill="' + D(.08) + '" stroke="' + D(.7) + '" stroke-width="1.1" stroke-linejoin="round"/>';
    return wrap(K, '.$-mh{transform-origin:60px 70px;animation:$mh 4.5s ease-in-out infinite}@keyframes $mh{0%,100%{transform:scale(.92);opacity:.55}50%{transform:scale(1.04);opacity:1}}',
      anneau(K, 54, 10, 1)
      + '<g class="' + k + '-mh">' + doigt(36, 16, -18) + doigt(46, 26, -6) + doigt(56, 30, 0) + doigt(66, 26, 6) + doigt(78, 12, 30)
      + '<path d="M36 50 Q36 70 50 72 L72 72 Q86 70 86 54 L84 50 Z" fill="' + D(.08) + '" stroke="' + D(.7) + '" stroke-width="1.1"/></g>'
      + '<path d="M38 80 L82 80 L86 108 L34 108 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M36 88 H84 M35 100 H85" stroke="' + C(.4) + '" stroke-width="1"/>'
      + [44, 52, 60, 68, 76].map(x => '<path d="M' + x + ' 90 V98" stroke="' + C(.55) + '" stroke-width="1.6" stroke-linecap="round"/>').join('')
      + gem(K, 60, 84, 3) + star(K, 30, 40, .8, 0) + star(K, 92, 34, .7, 1.6));
  },

  // Houlette de Solenn — crosse de berger, cristal-larme suspendu dans la volute, aura de calme en anneaux
  'obj-0206'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-cw{transform-origin:66px 36px;animation:$cw 4s ease-out infinite;opacity:0}@keyframes $cw{0%{transform:scale(.4);opacity:.8}100%{transform:scale(1.6);opacity:0}}.$-cw2{animation-delay:2s}'
      + '.$-lr{animation:$lr 3s ease-in-out infinite}@keyframes $lr{50%{transform:translateY(2px)}}',
      anneau(K, 54, 8, 5)
      + '<circle class="' + k + '-cw" cx="66" cy="36" r="16" fill="none" stroke="' + D(.5) + '" stroke-width="1"/><circle class="' + k + '-cw ' + k + '-cw2" cx="66" cy="36" r="16" fill="none" stroke="' + D(.5) + '" stroke-width="1"/>'
      + '<path d="M48 114 L48 40 C48 18 84 14 84 36 C84 48 74 52 70 46" fill="none" stroke="' + C(.8) + '" stroke-width="5" stroke-linecap="round"/>'
      + '<path d="M48 114 L48 40 C48 18 84 14 84 36 C84 48 74 52 70 46" fill="none" stroke="' + DEEP + '" stroke-width="2.6" stroke-linecap="round"/>'
      + '<path d="M44 70 h8 M44 76 h8 M44 82 h8" stroke="' + C(.5) + '" stroke-width="1.2"/>'
      + '<g class="' + k + '-lr"><path d="M66 26 Q72 34 66 44 Q60 34 66 26 Z" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width=".9"/><path d="M66 30 V40" stroke="' + C(.3) + '" stroke-width=".7"/></g>'
      + ru(K, 48, 100, 1, 4, 5, .5) + rays(K, 66, 36, 20, 26, 8));
  },

  // Grimoire des Abîmes de Vharelle — livre épais à fermoir griffu, pages qui battent, yeux de démons dans la tranche
  'obj-0214'(o, K) {
    const { k, C, D } = K;
    const oeil = (x, y, d) => '<path class="' + k + '-bl" style="animation-delay:' + d + 's" d="M' + (x - 3) + ' ' + y + ' Q' + x + ' ' + (y - 2.4) + ' ' + (x + 3) + ' ' + y + ' Q' + x + ' ' + (y + 2.4) + ' ' + (x - 3) + ' ' + y + ' Z" fill="' + D(.85) + '"/>';
    return wrap(K, '.$-bl{transform-box:fill-box;transform-origin:center;animation:$bl 4s ease-in-out infinite}@keyframes $bl{0%,88%,100%{transform:scaleY(1)}93%{transform:scaleY(.1)}}'
      + '.$-pg{transform-origin:60px 48px;animation:$pg 3.2s ease-in-out infinite}@keyframes $pg{0%,100%{transform:skewY(0)}50%{transform:skewY(-6deg)}}',
      anneau(K, 54, 9, 2)
      + '<path d="M30 40 L60 48 L90 40 L90 100 L60 108 L30 100 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M60 48 V108" stroke="' + C(.55) + '" stroke-width="1.2"/>'
      + '<path class="' + k + '-pg" d="M60 48 L84 34 L84 40" fill="none" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<path d="M36 48 L54 53 M36 56 L54 61 M36 64 L54 69 M66 53 L84 48 M66 61 L84 56 M66 69 L84 64" stroke="' + C(.2) + '" stroke-width="1"/>'
      + '<path d="M86 62 C96 60 98 70 92 74 L96 80 L88 78 L90 86" fill="none" stroke="' + C(.75) + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<path d="M86 66 L94 64 M86 72 L95 72" stroke="' + C(.6) + '" stroke-width="1.2" stroke-linecap="round"/>'
      + '<circle cx="60" cy="84" r="9" fill="' + DEEP + '" stroke="' + C(.6) + '" stroke-width="1.1"/><path d="M60 76 L62 84 L60 92 L58 84 Z" fill="url(#' + k + 'g)" class="' + k + '-p"/>'
      + oeil(40, 84, 0) + oeil(46, 92, 1.3) + oeil(76, 92, 2.1) + ru(K, 60, 30, 3, 6, 5, .5));
  },

  // Mâchoire de Kaldhur — collier de neuf dents en arc, la dent centrale luit et « mord » à intervalles
  'obj-0215'(o, K) {
    const { k, C, D, f } = K;
    const dent = i => { const a = Math.PI * (.2 + i * .075), x = 60 + Math.cos(a) * 36, y = 30 + Math.sin(a) * 40, r = (Math.atan2(Math.sin(a), Math.cos(a)) * 180 / Math.PI) - 90, h = i === 4 ? 18 : 12 - Math.abs(i - 4);
      return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(r) + ')"' + (i === 4 ? ' class="' + k + '-bi"' : '') + '><path d="M-3 0 Q-3.5 ' + (h * .6) + ' 0 ' + h + ' Q3.5 ' + (h * .6) + ' 3 0 Z" fill="' + (i === 4 ? 'url(#' + k + 'g)' : DARK) + '" stroke="' + C(.8) + '" stroke-width="1.1" stroke-linejoin="round"/><path d="M0 2 V' + (h - 3) + '" stroke="' + C(.25) + '" stroke-width=".8"/><circle cx="0" cy="-2" r="1.6" fill="' + DEEP + '" stroke="' + C(.55) + '" stroke-width=".8"/></g>'; };
    return wrap(K, '.$-bi{animation:$bi 3.6s ease-in-out infinite}@keyframes $bi{0%,80%,100%{opacity:1}88%{opacity:.4}}',
      anneau(K, 54, 9, 8)
      + '<path d="M20 30 Q20 74 60 72 Q100 74 100 30" fill="none" stroke="' + C(.45) + '" stroke-width="1.4" stroke-dasharray="3 2"/>'
      + Array.from({ length: 9 }, (_, i) => dent(i)).join('')
      + '<path d="M40 102 Q60 92 80 102" fill="none" stroke="' + D(.5) + '" stroke-width="1"/><path d="M44 108 Q60 100 76 108" fill="none" stroke="' + D(.35) + '" stroke-width="1"/>'
      + aura(K, 60, 70, 26) + ru(K, 60, 116, 3, 1, 5, .45));
  },

  // Parjure, lame de Sérak — épée longue droite, éclair qui court sur le fil, goutte de sang qui perle à la garde
  'obj-0229'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-zz{stroke-dasharray:10 80;animation:$zz 2.2s linear infinite}@keyframes $zz{to{stroke-dashoffset:-90}}'
      + '.$-dg{animation:$dg 3.6s ease-in infinite;opacity:0}@keyframes $dg{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(14px)}}',
      anneau(K, 54, 10, 4)
      + lame(K, 60, 6, 80, 6)
      + '<path class="' + k + '-zz" d="M60 12 L57 24 L63 32 L57 44 L63 54 L57 66 L60 78" fill="none" stroke="' + D(.9) + '" stroke-width="1.2" stroke-linejoin="round"/>'
      + poignee(K, 60, 80, 20, 18)
      + '<path class="' + k + '-dg" d="M68 86 q-2.4 3.4 0 4.8 q2.4 -1.4 0 -4.8 Z" fill="#e11d48"/>'
      + gem(K, 60, 80, 2.8) + ru(K, 60, 40, 1, 6, 5, .45) + ru(K, 60, 60, 1, 11, 5, .45));
  },

  // Colosse de Tharmen — figurine de fer trapue, rouages qui tournent dans le torse, ombre géante derrière
  'obj-0275'(o, K) {
    const { k, C, D, f } = K;
    const roue = (cx, cy, r, cls) => { let d = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; d += 'M' + f(cx + Math.cos(a) * r) + ' ' + f(cy + Math.sin(a) * r) + ' L' + f(cx + Math.cos(a) * (r + 2.4)) + ' ' + f(cy + Math.sin(a) * (r + 2.4)) + ' '; }
      return '<g class="' + k + '-' + cls + '" style="transform-origin:' + cx + 'px ' + cy + 'px"><circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + DEEP + '" stroke="' + C(.6) + '" stroke-width="1"/><path d="' + d + '" stroke="' + C(.6) + '" stroke-width="1.6"/><circle cx="' + cx + '" cy="' + cy + '" r="1.4" fill="' + C(.6) + '"/></g>'; };
    return wrap(K, '.$-r1{animation:$r 8s linear infinite}.$-r2{animation:$r 6s linear infinite reverse}@keyframes $r{to{transform:rotate(360deg)}}'
      + '.$-gh{animation:$gh 6s ease-in-out infinite}@keyframes $gh{0%,100%{opacity:.15;transform:scale(1)}50%{opacity:.4;transform:scale(1.04)}}',
      anneau(K, 54, 8, 9)
      + '<path class="' + k + '-gh" style="transform-origin:60px 110px" d="M36 110 L34 70 L22 62 L28 30 L46 24 Q60 4 74 24 L92 30 L98 62 L86 70 L84 110 Z" fill="none" stroke="' + D(.6) + '" stroke-width="1" stroke-dasharray="2 3"/>'
      + '<path d="M50 34 h20 v12 h-20 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.3"/><path d="M53 40 h4 M63 40 h4" stroke="url(#' + k + 'g)" stroke-width="2" class="' + k + '-p"/>'
      + '<path d="M42 48 L78 48 L82 80 L38 80 Z" fill="' + DARK + '" stroke="' + C(.85) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M42 48 L32 52 L30 76 L38 76 M78 48 L88 52 L90 76 L82 76" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + roue(54, 62, 6, 'r1') + roue(68, 68, 4.5, 'r2')
      + '<path d="M44 80 L42 104 L54 104 L56 84 M64 84 L66 104 L78 104 L76 80" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M36 108 H84" stroke="' + C(.45) + '" stroke-width="1.4"/>' + ru(K, 60, 117, 3, 2, 5, .45));
  },

  // Hache des Rois de Forge-Monts — hache d'armes à double fer, runes naines, braises qui volent de la lame
  'obj-0281'(o, K) {
    const { k, C, D } = K;
    const fer = s => '<path d="M' + (60 + s * 4) + ' 22 C' + (60 + s * 18) + ' 18 ' + (60 + s * 32) + ' 14 ' + (60 + s * 36) + ' 10 C' + (60 + s * 42) + ' 28 ' + (60 + s * 42) + ' 46 ' + (60 + s * 36) + ' 62 C' + (60 + s * 30) + ' 56 ' + (60 + s * 18) + ' 52 ' + (60 + s * 4) + ' 50 Z" fill="' + DARK + '" stroke="' + C(.85) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M' + (60 + s * 34) + ' 16 C' + (60 + s * 39) + ' 30 ' + (60 + s * 39) + ' 44 ' + (60 + s * 34) + ' 56" fill="none" stroke="' + C(.35) + '" stroke-width="1"/>';
    const braise = (x, y, d) => '<circle class="' + k + '-em" style="animation-delay:' + d + 's" cx="' + x + '" cy="' + y + '" r="1.2" fill="' + D(.9) + '"/>';
    return wrap(K, '.$-em{animation:$em 2.8s ease-out infinite;opacity:0}@keyframes $em{0%{opacity:0;transform:translate(0,0)}20%{opacity:1}100%{opacity:0;transform:translate(6px,-14px)}}',
      anneau(K, 54, 10, 6)
      + '<rect x="57" y="14" width="6" height="98" rx="2" fill="' + DEEP + '" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + [70, 78, 86, 94].map(y => '<path d="M57 ' + y + ' L63 ' + (y - 3) + '" stroke="' + C(.4) + '" stroke-width="1"/>').join('')
      + fer(1) + fer(-1)
      + '<path d="M54 22 h12 v28 h-12 Z" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1.2"/>' + gem(K, 60, 36, 3.2)
      + ru(K, 82, 40, 1, 3, 6, .55) + ru(K, 38, 40, 1, 8, 6, .55)
      + '<path d="M56 112 L64 112 L60 118 Z" fill="' + C(.2) + '" stroke="' + C(.6) + '" stroke-width="1"/>'
      + braise(96, 30, 0) + braise(24, 36, .9) + braise(92, 52, 1.8));
  },

  // Heaume des Mille Promesses — heaume de géant à facettes ; dans la visière, des avenirs qui défilent
  'obj-0290'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-fu{animation:$fu 6s linear infinite}@keyframes $fu{0%{opacity:0}10%,30%{opacity:1}40%,100%{opacity:0}}.$-f2{animation-delay:2s}.$-f3{animation-delay:4s}',
      anneau(K, 54, 8, 7)
      + '<path d="M30 70 L30 44 L42 22 L60 14 L78 22 L90 44 L90 70 L82 98 L60 106 L38 98 Z" fill="' + DARK + '" stroke="' + C(.85) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M60 14 V50 M42 22 L48 50 M78 22 L72 50 M30 44 L48 50 M90 44 L72 50" stroke="' + C(.3) + '" stroke-width="1"/>'
      + '<path d="M38 56 L82 56 L78 72 L42 72 Z" fill="' + DEEP + '" stroke="' + C(.75) + '" stroke-width="1.3"/>'
      + '<g class="' + k + '-fu">' + star(K, 50, 64, .7, 0).replace(/class="[^"]*"/, '') + '</g>'
      + '<path class="' + k + '-fu ' + k + '-f2" d="M54 68 L60 60 L66 68" fill="none" stroke="' + D(.9) + '" stroke-width="1.2"/>'
      + '<circle class="' + k + '-fu ' + k + '-f3" cx="70" cy="64" r="3" fill="none" stroke="' + D(.9) + '" stroke-width="1.1"/>'
      + '<path d="M44 80 L60 86 L76 80 M48 90 L60 94 L72 90" fill="none" stroke="' + C(.4) + '" stroke-width="1"/>'
      + gem(K, 60, 34, 4) + ru(K, 60, 116, 3, 4, 5, .45));
  },

  // Herminette de Ghorvald — herminette géante à lame transversale, mottes de terre qui se soulèvent en vagues
  'obj-0295'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-wv{animation:$wv 3.6s ease-in-out infinite}@keyframes $wv{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}.$-wv2{animation-delay:1.2s}.$-wv3{animation-delay:2.4s}',
      anneau(K, 54, 9, 10)
      + '<path class="' + k + '-wv" d="M8 104 Q20 96 32 104" fill="none" stroke="' + D(.6) + '" stroke-width="1.2"/>'
      + '<path class="' + k + '-wv ' + k + '-wv2" d="M88 104 Q100 96 112 104" fill="none" stroke="' + D(.6) + '" stroke-width="1.2"/>'
      + '<path class="' + k + '-wv ' + k + '-wv3" d="M30 112 Q60 100 90 112" fill="none" stroke="' + D(.45) + '" stroke-width="1"/>'
      + '<g transform="rotate(-20 60 60)">'
      + '<rect x="57" y="30" width="6" height="80" rx="2" fill="' + DEEP + '" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M57 92 h6 M57 98 h6 M57 104 h6" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<path d="M52 22 L68 22 L70 34 L50 34 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.3"/>'
      + '<path d="M68 26 C80 26 94 30 100 40 L102 50 C94 44 82 40 70 34 Z" fill="' + DARK + '" stroke="' + C(.85) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<path d="M98 42 L101 49" stroke="url(#' + k + 'g)" stroke-width="2.4" stroke-linecap="round" class="' + k + '-p"/>'
      + '<path d="M52 26 L42 24 L40 30 L50 32" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.1"/>'
      + ru(K, 82, 36, 1, 5, 5, .5, 20) + '</g>');
  },

  // Codex de la Nuit Écrite — livre noir ouvert, lettres d'encre qui s'échappent en spirale vers le haut
  'obj-0312'(o, K) {
    const { k, C, D } = K;
    const lettre = (x, d, i) => '<text class="' + k + '-ec" style="animation-delay:' + d + 's" x="' + x + '" y="52" text-anchor="middle" font-size="6" font-family="serif" fill="' + D(.9) + '">' + K.runes(1, i) + '</text>';
    return wrap(K, '.$-ec{animation:$ec 4s ease-in infinite;opacity:0}@keyframes $ec{0%{opacity:0;transform:translate(0,0)}25%{opacity:1}100%{opacity:0;transform:translate(8px,-40px) rotate(30deg)}}',
      anneau(K, 54, 9, 12)
      + lettre(46, 0, 1) + lettre(56, .8, 3) + lettre(66, 1.6, 5) + lettre(74, 2.4, 7) + lettre(52, 3.2, 9)
      + '<path d="M18 64 Q38 54 60 64 Q82 54 102 64 L102 98 Q82 88 60 98 Q38 88 18 98 Z" fill="' + DARK + '" stroke="' + C(.85) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M60 64 V98" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M24 70 Q40 63 54 70 M24 77 Q40 70 54 77 M24 84 Q40 77 54 84 M66 70 Q80 63 96 70 M66 77 Q80 70 96 77 M66 84 Q80 77 96 84" fill="none" stroke="' + C(.25) + '" stroke-width="1"/>'
      + '<path d="M18 98 Q38 92 60 102 Q82 92 102 98" fill="none" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<path d="M60 102 L60 112 L56 108 M60 112 L64 108" stroke="url(#' + k + 'g)" stroke-width="1.6" fill="none" class="' + k + '-p"/>');
  },

  // Codex de l'Aube Écrite — livre clair ouvert, soleil levant qui se dessine au-dessus, halo de rayons
  'obj-0313'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-sr{animation:$sr 5s ease-in-out infinite}@keyframes $sr{0%,100%{transform:translateY(3px);opacity:.7}50%{transform:translateY(0);opacity:1}}',
      anneau(K, 54, 9, 13)
      + rays(K, 60, 52, 18, 30, 11, Math.PI, Math.PI * 2)
      + '<g class="' + k + '-sr"><path d="M44 54 A16 16 0 0 1 76 54 Z" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width="1"/></g>'
      + '<path d="M18 64 Q38 54 60 64 Q82 54 102 64 L102 98 Q82 88 60 98 Q38 88 18 98 Z" fill="' + DARK + '" stroke="' + C(.85) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M60 64 V98" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + ru(K, 38, 78, 3, 2, 5.5, .55, -8) + ru(K, 82, 78, 3, 8, 5.5, .55, 8)
      + '<path d="M18 98 Q38 92 60 102 Q82 92 102 98" fill="none" stroke="' + C(.4) + '" stroke-width="1"/>'
      + star(K, 28, 40, .7, 0) + star(K, 94, 36, .8, 1.4) + star(K, 60, 22, .6, 2.6));
  },

  // Mortier et Pilon de Grand-Mère Krevna — mortier de chêne cerclé, pilon en travers, traînée de vol sous le fond
  'obj-0341'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-fl{animation:$fl 3.4s ease-in-out infinite}@keyframes $fl{50%{transform:translateY(-4px) rotate(-2deg)}}',
      anneau(K, 54, 9, 14)
      + '<path class="' + k + '-dr" d="M34 110 Q48 102 60 108 Q72 114 86 106" fill="none" stroke="' + D(.6) + '" stroke-width="1.1"/>'
      + '<path class="' + k + '-dr" style="animation-delay:-1.5s" d="M40 116 Q54 110 66 114 Q76 118 82 114" fill="none" stroke="' + D(.4) + '" stroke-width="1"/>'
      + '<g class="' + k + '-fl" style="transform-origin:60px 70px">'
      + '<g transform="rotate(28 60 50)"><rect x="57" y="8" width="7" height="56" rx="3.5" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.3"/><ellipse cx="60.5" cy="12" rx="6" ry="5" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.3"/><path d="M58 26 h5 M58 32 h5" stroke="' + C(.35) + '" stroke-width="1"/></g>'
      + '<path d="M28 54 L92 54 L84 94 Q60 102 36 94 Z" fill="' + DARK + '" stroke="' + C(.85) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<ellipse cx="60" cy="54" rx="32" ry="6" fill="' + DEEP + '" stroke="' + C(.8) + '" stroke-width="1.4"/>'
      + '<path d="M30 64 Q60 72 90 64 M33 82 Q60 90 87 82" fill="none" stroke="' + C(.55) + '" stroke-width="1.6"/>'
      + '<path d="M44 70 Q46 76 44 80 M60 74 Q62 78 60 84 M76 70 Q74 76 76 80" fill="none" stroke="' + C(.2) + '" stroke-width="1"/>'
      + gem(K, 60, 77, 3) + '</g>');
  },

  // Œil et Main d'Ulthaar — main desséchée ouverte, un œil dans la paume qui regarde à droite et à gauche
  'obj-0348'(o, K) {
    const { k, C, D } = K;
    const doigt = (x0, y0, x1, y1, w) => '<path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + '" stroke="' + C(.8) + '" stroke-width="' + (w + 2.4) + '" stroke-linecap="round"/><path d="M' + x0 + ' ' + y0 + ' L' + x1 + ' ' + y1 + '" stroke="' + DARK + '" stroke-width="' + w + '" stroke-linecap="round"/>';
    return wrap(K, '.$-lk{animation:$lk 6s ease-in-out infinite}@keyframes $lk{0%,20%,100%{transform:translateX(0)}30%,45%{transform:translateX(-2.6px)}60%,75%{transform:translateX(2.6px)}}',
      anneau(K, 54, 9, 15)
      + doigt(48, 50, 40, 20, 6) + doigt(56, 46, 54, 14, 6) + doigt(64, 46, 68, 16, 6) + doigt(72, 50, 80, 26, 5.4) + doigt(44, 64, 28, 52, 6)
      + '<path d="M42 50 Q60 42 78 50 L80 84 Q70 96 60 106 Q50 96 40 84 Z" fill="' + DARK + '" stroke="' + C(.85) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M40 24 h3 M54 20 h3 M67 22 h3" stroke="' + C(.35) + '" stroke-width="1"/>'
      + '<path d="M46 68 Q60 56 74 68 Q60 80 46 68 Z" fill="' + DEEP + '" stroke="' + C(.75) + '" stroke-width="1.2"/>'
      + '<g class="' + k + '-lk"><circle cx="60" cy="68" r="5.4" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width=".8"/><ellipse cx="60" cy="68" rx="1.2" ry="3.6" fill="rgba(5,8,4,.95)"/></g>'
      + '<path d="M50 90 Q60 96 70 90" fill="none" stroke="' + C(.3) + '" stroke-width="1"/>' + aura(K, 60, 68, 18, .5));
  },

  // Orbe des Wyrms Captifs — sphère de cristal fumé sur trépied griffu, silhouette de dragon lové qui tourne à l'intérieur
  'obj-0351'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-wy{transform-origin:60px 50px;animation:$wy 14s linear infinite}@keyframes $wy{to{transform:rotate(360deg)}}',
      anneau(K, 54, 10, 16)
      + '<path d="M36 76 L28 108 M60 82 L60 112 M84 76 L92 108" stroke="' + C(.7) + '" stroke-width="2.4" stroke-linecap="round"/>'
      + '<path d="M24 108 l4 -4 4 4 M56 112 l4 -4 4 4 M88 108 l4 -4 4 4" fill="none" stroke="' + C(.6) + '" stroke-width="1.2" stroke-linecap="round"/>'
      + '<circle cx="60" cy="50" r="30" fill="' + DEEP + '" stroke="' + C(.85) + '" stroke-width="1.6"/>'
      + '<defs><clipPath id="' + k + 'c"><circle cx="60" cy="50" r="28"/></clipPath></defs>'
      + '<g clip-path="url(#' + k + 'c)"><g class="' + k + '-wy">'
      + '<path d="M60 30 C80 30 82 56 64 60 C50 63 44 50 54 44 C62 40 68 48 62 52" fill="none" stroke="' + D(.75) + '" stroke-width="2" stroke-linecap="round"/>'
      + '<path d="M60 30 L54 26 L58 32 M60 30 L62 24" fill="none" stroke="' + D(.75) + '" stroke-width="1.2" stroke-linecap="round"/>'
      + '<path d="M74 40 L84 34 L80 44 Z" fill="' + D(.25) + '" stroke="' + D(.6) + '" stroke-width=".8"/></g></g>'
      + gem(K, 60, 50, 3.4) + '<path d="M42 34 Q50 26 60 25" fill="none" stroke="' + C(.3) + '" stroke-width="1.2" stroke-linecap="round"/>'
      + ru(K, 60, 92, 3, 3, 5, .45));
  }
};
