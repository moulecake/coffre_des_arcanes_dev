// SVG faits main — lot L, partie 2 (ids 219 à 333). DA « Trait Runique ». Boîte à outils : svg-L-kit.js
const { DARK, DEEP, wrap, gem, ru, star, aura, rays, lame, poignee, bague } = require('./svg-L-kit.js');
const ecailles = (K, x0, y0, nx, ny, s, a) => { let d = ''; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = x0 + i * s + (j % 2 ? s / 2 : 0), y = y0 + j * s * .7; d += 'M' + K.f(x - s / 2) + ' ' + K.f(y) + ' Q' + K.f(x) + ' ' + K.f(y + s * .7) + ' ' + K.f(x + s / 2) + ' ' + K.f(y) + ' '; } return '<path d="' + d + '" fill="none" stroke="' + K.C(a || .3) + '" stroke-width=".9"/>'; };
const note = (K, x, y, d) => '<g class="' + K.k + '-nt" style="animation-delay:' + d + 's"><ellipse cx="' + x + '" cy="' + y + '" rx="2.6" ry="2" fill="' + K.D(.85) + '"/><path d="M' + (x + 2.4) + ' ' + y + ' V' + (y - 9) + ' l4 2" fill="none" stroke="' + K.D(.85) + '" stroke-width="1"/></g>';
const NOTE_CSS = '.$-nt{animation:$nt 3.6s ease-out infinite;opacity:0}@keyframes $nt{0%{opacity:0;transform:translateY(0)}20%{opacity:1}100%{opacity:0;transform:translateY(-26px)}}';

module.exports = {
  // Étole du Wyrm d'Argent — étole drapée à motif d'écailles, souffle de lumière
  'obj-0219'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-wv{animation:$wv 5s ease-in-out infinite}@keyframes $wv{50%{transform:translateX(2px) skewX(-2deg)}}',
      rays(K, 60, 26, 10, 22, 12, Math.PI * .1, Math.PI * .9)
      + '<g class="' + k + '-wv"><path d="M36 22 Q60 34 84 22 L88 30 Q76 40 72 56 L76 108 L62 104 L60 50 L58 104 L44 108 L48 56 Q44 40 32 30 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<defs><clipPath id="' + k + 'e"><path d="M48 56 L44 108 L58 104 L60 50 Z M72 56 L76 108 L62 104 L60 50 Z"/></clipPath></defs>'
      + '<g clip-path="url(#' + k + 'e)">' + ecailles(K, 40, 56, 9, 9, 6, .35) + '</g>'
      + '<path d="M44 108 l2 6 M50 107 l1 6 M56 105 l1 6 M64 105 l-1 6 M70 107 l-1 6 M76 108 l-2 6" stroke="' + C(.45) + '" stroke-width="1"/></g>'
      + '<path d="M54 30 Q60 36 66 30 L60 42 Z" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1"/>' + gem(K, 60, 34, 3.2)
      + star(K, 24, 50, 1, .5) + star(K, 96, 52, 1, 1.9) + ru(K, 60, 18, 3, 3, 5, .45));
  },
  // Égide de Sthérine — bouclier rond au visage de gorgone ; regard qui s'allume, serpents qui ondulent
  'obj-0220'(o, K) {
    const { k, C, D } = K;
    let serp = ''; for (let i = 0; i < 9; i++) { const a = Math.PI * (1.05 + i * .1125), x = 60 + Math.cos(a) * 20, y = 58 + Math.sin(a) * 20, x2 = 60 + Math.cos(a) * 32, y2 = 58 + Math.sin(a) * 32; serp += '<path class="' + k + '-sn" style="animation-delay:' + (i * .25) + 's" d="M' + K.f(x) + ' ' + K.f(y) + ' Q' + K.f((x + x2) / 2 + 4) + ' ' + K.f((y + y2) / 2) + ' ' + K.f(x2) + ' ' + K.f(y2) + '" fill="none" stroke="' + C(.6) + '" stroke-width="1.3" stroke-linecap="round"/><circle cx="' + K.f(x2) + '" cy="' + K.f(y2) + '" r="1.4" fill="' + D(.7) + '"/>'; }
    return wrap(K, '.$-sn{transform-box:fill-box;transform-origin:0 100%;animation:$sn 2.6s ease-in-out infinite}@keyframes $sn{50%{transform:rotate(6deg)}}.$-ey{animation:$ey 4s ease-in-out infinite}@keyframes $ey{0%,70%,100%{opacity:.35}80%{opacity:1}}',
      '<circle cx="60" cy="60" r="46" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.8"/><circle cx="60" cy="60" r="41" fill="none" stroke="' + C(.25) + '" stroke-width="1" stroke-dasharray="2 3"/>'
      + serp + '<path d="M44 58 Q44 40 60 40 Q76 40 76 58 Q76 76 60 82 Q44 76 44 58 Z" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1.2"/>'
      + '<path class="' + k + '-ey" d="M50 56 Q54 52 57 56 Q54 59 50 56 Z M63 56 Q66 52 70 56 Q66 59 63 56 Z" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width=".7"/>'
      + '<path d="M60 60 V68 M54 74 Q60 70 66 74" fill="none" stroke="' + C(.5) + '" stroke-width="1"/>' + ru(K, 60, 98, 4, 4, 5, .45));
  },
  // Épée de la Riposte Juste — épée droite ; deux arcs se croisent, l'un frappe, l'autre répond
  'obj-0231'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-a1{stroke-dasharray:50;animation:$a1 3s ease-in-out infinite}@keyframes $a1{0%{stroke-dashoffset:50}40%,100%{stroke-dashoffset:-50}}.$-a2{stroke-dasharray:50;animation:$a2 3s ease-in-out infinite}@keyframes $a2{0%,40%{stroke-dashoffset:50}80%,100%{stroke-dashoffset:-50}}',
      lame(K, 60, 8, 78, 5) + poignee(K, 60, 78, 18, 18) + gem(K, 60, 84, 2.4)
      + '<path class="' + k + '-a1" d="M20 40 Q40 20 56 44" fill="none" stroke="' + C(.6) + '" stroke-width="1.4" stroke-linecap="round"/>'
      + '<path class="' + k + '-a2" d="M64 44 Q80 20 100 40" fill="none" stroke="' + D(.85) + '" stroke-width="1.6" stroke-linecap="round"/>'
      + ru(K, 60, 40, 1, 2, 5, .5) + ru(K, 60, 60, 1, 8, 5, .5) + ru(K, 30, 104, 3, 4, 5, .4) + ru(K, 90, 104, 3, 6, 5, .4));
  },
  // Lame des Voies d'Ailleurs — épée doublée de reflets décalés qui glissent entre les mondes
  'obj-0232'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-g1{animation:$g1 4s ease-in-out infinite}@keyframes $g1{50%{transform:translateX(-7px);opacity:.15}}.$-g2{animation:$g2 4s ease-in-out infinite}@keyframes $g2{50%{transform:translateX(7px);opacity:.15}}',
      '<g class="' + k + '-g1" opacity=".35"><path d="M60 10 L65 22 V78 H55 V22 Z" fill="none" stroke="' + D(.8) + '" stroke-width="1"/></g>'
      + '<g class="' + k + '-g2" opacity=".35"><path d="M60 10 L65 22 V78 H55 V22 Z" fill="none" stroke="' + D(.8) + '" stroke-width="1"/></g>'
      + lame(K, 60, 10, 78, 5) + '<path d="M60 26 V70" stroke="url(#' + k + 'g)" stroke-width="1.6"/>' + poignee(K, 60, 78, 16, 18)
      + '<ellipse cx="60" cy="50" rx="30" ry="10" fill="none" stroke="' + D(.3) + '" stroke-width="1" stroke-dasharray="2 4"/>' + gem(K, 60, 102, 2.6)
      + star(K, 28, 30, 1, .5) + star(K, 92, 70, 1, 1.6) + ru(K, 60, 116, 3, 5, 5, .45));
  },
  // Fil du Couperet Clair — lame fine en diagonale ; une estafilade lumineuse balaie l'air
  'obj-0237'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-sl{stroke-dasharray:90;animation:$sl 2.6s cubic-bezier(.6,0,.2,1) infinite}@keyframes $sl{0%{stroke-dashoffset:90;opacity:0}20%{opacity:1}60%,100%{stroke-dashoffset:-90;opacity:0}}',
      '<path class="' + k + '-sl" d="M14 30 Q60 70 106 46" fill="none" stroke="' + D(.85) + '" stroke-width="1.6" stroke-linecap="round"/>'
      + '<g transform="rotate(40 60 60)"><path d="M60 4 L63 14 V80 H57 V14 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.2" stroke-linejoin="round"/><path d="M60 10 V78" stroke="url(#' + k + 'g)" stroke-width="1"/>'
      + poignee(K, 60, 80, 12, 16) + '</g>' + rays(K, 60, 60, 46, 52, 16) + ru(K, 60, 112, 3, 1, 5, .45));
  },
  // Loriot d'Or Chanteur — oiseau d'or sur son perchoir, notes qui s'envolent
  'obj-0243'(o, K) {
    const { k, C, D } = K;
    return wrap(K, NOTE_CSS + '.$-bk{transform-box:fill-box;transform-origin:0 50%;animation:$bk 1.8s ease-in-out infinite}@keyframes $bk{50%{transform:rotate(-12deg)}}',
      '<path d="M26 84 H96" stroke="' + C(.7) + '" stroke-width="3" stroke-linecap="round"/><path d="M40 84 V104 M82 84 V104 M30 104 H92" stroke="' + C(.45) + '" stroke-width="1.4"/>'
      + '<path d="M44 66 C42 52 56 42 68 46 C76 48 80 56 78 64 L96 76 L76 74 C68 82 50 82 44 66 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M50 62 C56 56 66 58 72 66 M52 68 C58 64 64 66 68 72" fill="none" stroke="' + C(.35) + '" stroke-width="1"/>'
      + '<circle cx="70" cy="52" r="2" fill="url(#' + k + 'g)" class="' + k + '-p"/><path class="' + k + '-bk" d="M78 52 L88 50 L78 56 Z" fill="' + D(.6) + '" stroke="' + D(.9) + '" stroke-width=".7"/>'
      + '<path d="M56 78 L54 84 M64 78 L64 84" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + note(K, 90, 42, 0) + note(K, 100, 34, 1.2) + note(K, 84, 30, 2.4) + ru(K, 60, 116, 3, 7, 5, .45));
  },
  // Gourde de Fer des Geôliers — gourde scellée de plomb, enchaînée ; quelque chose cogne à l'intérieur
  'obj-0246'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-kn{animation:$kn 3.2s ease-in-out infinite}@keyframes $kn{0%,70%,100%{transform:translate(0,0)}74%{transform:translate(-1.5px,0)}78%{transform:translate(1.5px,0)}82%{transform:translate(-1px,0)}}',
      '<g class="' + k + '-kn"><path d="M52 18 H68 V34 Q90 40 90 70 Q90 102 60 104 Q30 102 30 70 Q30 40 52 34 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<rect x="48" y="12" width="24" height="9" rx="2" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1.2"/><circle cx="60" cy="16.5" r="2.6" fill="' + C(.2) + '" stroke="' + C(.6) + '" stroke-width=".9"/>'
      + '<circle cx="60" cy="70" r="18" fill="none" stroke="' + C(.3) + '" stroke-width="1"/>'
      + '<path class="' + k + '-p" d="M54 64 Q60 56 66 64 Q70 70 64 76 Q60 80 56 76 Q50 70 54 64 Z" fill="url(#' + k + 'g)" fill-opacity=".7" stroke="' + D(.8) + '" stroke-width=".8"/>'
      + '<circle cx="57" cy="68" r="1" fill="' + DEEP + '"/><circle cx="63" cy="68" r="1" fill="' + DEEP + '"/></g>'
      + '<path d="M22 50 Q40 60 30 80 M98 50 Q80 60 90 80" fill="none" stroke="' + C(.55) + '" stroke-width="1.6" stroke-dasharray="4 2"/>' + ru(K, 60, 96, 3, 3, 5, .5));
  },
  // Fléau de Nyrkhalé — manche court et cinq chaînes, chacune terminée par une tête d'élément
  'obj-0247'(o, K) {
    const { k, C, D } = K;
    const tetes = [-56, -28, 0, 28, 56].map((ang, i) => { const a = (90 + ang) * Math.PI / 180, x = 60 + Math.cos(a) * 44, y = 44 + Math.sin(a) * 44; return '<path d="M60 44 L' + K.f(x) + ' ' + K.f(y) + '" stroke="' + C(.5) + '" stroke-width="1.2" stroke-dasharray="2.5 1.5"/><path d="M' + K.f(x - 5) + ' ' + K.f(y - 3) + ' L' + K.f(x) + ' ' + K.f(y + 6) + ' L' + K.f(x + 5) + ' ' + K.f(y - 3) + ' Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.1" stroke-linejoin="round"/><circle class="' + k + '-p" style="animation-delay:' + (i * .5) + 's" cx="' + K.f(x) + '" cy="' + K.f(y) + '" r="1.8" fill="url(#' + k + 'g)"/>'; }).join('');
    return wrap(K, '.$-sw{transform-origin:60px 44px;animation:$sw 3.4s ease-in-out infinite}@keyframes $sw{50%{transform:rotate(8deg)}}',
      '<rect x="56" y="8" width="8" height="32" rx="2" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.2"/><path d="M56 14 L64 16 M56 20 L64 22 M56 26 L64 28" stroke="' + C(.4) + '" stroke-width="1"/>'
      + '<circle cx="60" cy="44" r="5" fill="' + DEEP + '" stroke="' + C(.75) + '" stroke-width="1.3"/>' + '<g class="' + k + '-sw">' + tetes + '</g>'
      + gem(K, 60, 44, 2.4) + ru(K, 60, 6, 3, 5, 4.5, .45));
  },
  // Lame du Rempart Mouvant — épée dont la garde forme un écu ; l'écu fantôme enfle et décroît
  'obj-0268'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-sh{transform-origin:60px 70px;animation:$sh 4s ease-in-out infinite}@keyframes $sh{0%,100%{transform:scale(.7);opacity:.1}50%{transform:scale(1.15);opacity:.6}}',
      '<path class="' + k + '-sh" d="M60 30 L92 40 C92 76 80 96 60 108 C40 96 28 76 28 40 Z" fill="none" stroke="' + D(.6) + '" stroke-width="1.2"/>'
      + lame(K, 60, 6, 64, 5.5) + '<path d="M44 64 H76 L74 74 Q60 84 46 74 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.3" stroke-linejoin="round"/>' + gem(K, 60, 70, 3)
      + '<rect x="57" y="80" width="6" height="18" rx="2" fill="' + DEEP + '" stroke="' + C(.55) + '" stroke-width="1.1"/><path d="M60 98 l4 4 -4 4 -4 -4 Z" fill="' + C(.18) + '" stroke="' + C(.65) + '" stroke-width="1.1"/>'
      + ru(K, 60, 30, 1, 3, 5, .5) + ru(K, 60, 48, 1, 7, 5, .5));
  },
  // Rubis Tisse-Sort — rubis taillé où tourne un rouet de fils de lumière
  'obj-0273'(o, K) {
    const { k, C, D } = K;
    let rayonsRouet = ''; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; rayonsRouet += '<path d="M60 58 L' + K.f(60 + Math.cos(a) * 12) + ' ' + K.f(58 + Math.sin(a) * 12) + '" stroke="' + D(.6) + '" stroke-width=".8"/>'; }
    return wrap(K, '.$-rw{transform-origin:60px 58px;animation:$rw 8s linear infinite}@keyframes $rw{to{transform:rotate(360deg)}}',
      '<path d="M40 30 H80 L96 50 L60 104 L24 50 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M24 50 H96 M40 30 L50 50 L60 30 L70 50 L80 30 M50 50 L60 104 L70 50" fill="none" stroke="' + C(.3) + '" stroke-width="1"/>'
      + '<circle cx="60" cy="58" r="13" fill="url(#' + k + 'g)" fill-opacity=".35" stroke="' + D(.7) + '" stroke-width="1"/><g class="' + k + '-rw">' + rayonsRouet + '</g>' + gem(K, 60, 58, 3)
      + '<path class="' + k + '-dr" d="M73 58 Q96 66 104 90 M47 58 Q24 66 16 90" fill="none" stroke="' + D(.55) + '" stroke-width="1"/>'
      + star(K, 60, 18, 1.2, .3) + ru(K, 60, 116, 3, 8, 5, .45));
  },
  // Harnois du Voile Pâle — harnois à demi translucide, traversé de voiles de brume
  'obj-0284'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-ph{animation:$ph 5s ease-in-out infinite}@keyframes $ph{50%{opacity:.4}}.$-vl{animation:$vl 6s linear infinite}@keyframes $vl{0%{transform:translateX(-14px);opacity:0}30%,70%{opacity:.6}100%{transform:translateX(14px);opacity:0}}',
      '<g class="' + k + '-ph"><path d="M30 30 Q36 20 48 22 L52 30 L44 42 L32 42 Z M90 30 Q84 20 72 22 L68 30 L76 42 L88 42 Z" fill="' + DARK + '" stroke="' + C(.6) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M46 22 Q60 30 74 22 L80 42 L78 82 Q60 100 42 82 L40 42 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.5" stroke-linejoin="round" stroke-dasharray="6 2"/>'
      + '<path d="M60 30 V92 M42 54 Q60 60 78 54 M42 70 Q60 76 78 70" fill="none" stroke="' + C(.25) + '" stroke-width="1"/>'
      + '<path d="M52 12 Q60 6 68 12 L68 20 H52 Z" fill="' + DARK + '" stroke="' + C(.55) + '" stroke-width="1.1"/></g>' + gem(K, 60, 46, 3.4)
      + '<path class="' + k + '-vl" d="M20 62 Q40 56 60 62 T100 62" fill="none" stroke="' + D(.5) + '" stroke-width="1.2"/><path class="' + k + '-vl" style="animation-delay:-3s" d="M24 86 Q44 80 64 86 T100 86" fill="none" stroke="' + D(.35) + '" stroke-width="1"/>'
      + ru(K, 60, 112, 4, 3, 5, .45));
  },
  // Harpe de Caspel — harpe à col courbe, cordes qui vibrent, notes qui montent
  'obj-0286'(o, K) {
    const { k, C, D } = K;
    let cordes = ''; for (let i = 0; i < 7; i++) { const x = 44 + i * 6; cordes += '<path class="' + k + '-vb" style="animation-delay:' + (i * .15) + 's" d="M' + x + ' ' + (30 + i * 4) + ' V96" stroke="' + D(.55) + '" stroke-width=".8"/>'; }
    return wrap(K, NOTE_CSS + '.$-vb{transform-box:fill-box;transform-origin:center;animation:$vb .5s ease-in-out infinite alternate}@keyframes $vb{to{transform:scaleX(2.4)}}',
      '<path d="M38 100 L36 26 Q38 14 50 18 Q70 26 86 52 Q92 60 88 66" fill="none" stroke="' + C(.8) + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'
      + '<path d="M38 100 L36 26 Q38 14 50 18 Q70 26 86 52 Q92 60 88 66" fill="none" stroke="' + DEEP + '" stroke-width="1.6" stroke-linecap="round"/>'
      + '<path d="M88 66 L84 100 H34" fill="none" stroke="' + C(.75) + '" stroke-width="3" stroke-linejoin="round"/>' + cordes
      + gem(K, 40, 22, 3) + note(K, 96, 40, 0) + note(K, 102, 28, 1.3) + note(K, 92, 22, 2.5) + ru(K, 60, 112, 3, 2, 5, .45));
  },
  // Lame de la Bonne Étoile — épée dont le pommeau est une étoile à sept branches qui scintille
  'obj-0307'(o, K) {
    const { k, C, D } = K;
    let et = 'M'; for (let i = 0; i < 14; i++) { const a = -Math.PI / 2 + i * Math.PI / 7, r = i % 2 ? 4.5 : 10; et += K.f(60 + Math.cos(a) * r) + ' ' + K.f(98 + Math.sin(a) * r) + (i < 13 ? ' L' : ' Z'); }
    return wrap(K, '.$-st{transform-origin:60px 98px;animation:$st 10s linear infinite}@keyframes $st{to{transform:rotate(360deg)}}',
      lame(K, 60, 6, 70, 5) + '<path d="M42 70 Q60 64 78 70 L76 76 Q60 72 44 76 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.2"/>'
      + '<rect x="57" y="76" width="6" height="12" rx="2" fill="' + DEEP + '" stroke="' + C(.55) + '" stroke-width="1.1"/>'
      + '<g class="' + k + '-st"><path d="' + et + '" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.1" stroke-linejoin="round"/></g>' + gem(K, 60, 98, 3)
      + star(K, 30, 24, 1.2, .2) + star(K, 92, 36, 1, 1.4) + star(K, 84, 104, .9, 2.3) + ru(K, 60, 40, 1, 6, 5, .5));
  },
  // Lame des Sept Lunes — lame elfique courbe ; sept phases de lune le long du fil
  'obj-0309'(o, K) {
    const { k, C, D } = K;
    const lunes = Array.from({ length: 7 }, (_, i) => { const t = i / 6, x = 46 + t * 30, y = 86 - t * 70 + Math.sin(t * Math.PI) * -6; const ph = (i - 3) * 1.1; return '<circle class="' + k + '-p" style="animation-delay:' + (i * .4) + 's" cx="' + K.f(x) + '" cy="' + K.f(y) + '" r="2.4" fill="' + D(.85) + '"/><circle cx="' + K.f(x + ph) + '" cy="' + K.f(y) + '" r="2.3" fill="' + DEEP + '"/>'; }).join('');
    return wrap(K, '', '<path d="M40 94 C40 60 60 30 84 8 C74 34 60 64 52 96 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.4" stroke-linejoin="round"/>' + lunes
      + '<path d="M30 92 Q46 86 62 98" fill="none" stroke="' + C(.75) + '" stroke-width="2.4" stroke-linecap="round"/>'
      + '<path d="M44 98 L40 112" stroke="' + C(.6) + '" stroke-width="4" stroke-linecap="round"/><path d="M44 98 L40 112" stroke="' + DEEP + '" stroke-width="1.6"/>' + gem(K, 46, 95, 2.6)
      + '<path d="M28 92 Q24 86 28 82 M64 98 Q70 96 72 90" fill="none" stroke="' + C(.45) + '" stroke-width="1"/>' + ru(K, 88, 70, 3, 2, 5, .45, -60));
  },
  // Lance du Ciel Écaillé — lance en diagonale, pointe-écaille, ailes de dragon déployées
  'obj-0310'(o, K) {
    const { k, C, D } = K;
    const aile = s => '<path d="M60 60 C' + (60 + s * 20) + ' 50 ' + (60 + s * 34) + ' 54 ' + (60 + s * 44) + ' 46 C' + (60 + s * 40) + ' 60 ' + (60 + s * 36) + ' 66 ' + (60 + s * 30) + ' 68 C' + (60 + s * 26) + ' 64 ' + (60 + s * 20) + ' 70 ' + (60 + s * 14) + ' 70 C' + (60 + s * 10) + ' 66 ' + (60 + s * 6) + ' 68 60 66 Z" fill="' + C(.1) + '" stroke="' + C(.65) + '" stroke-width="1.1" stroke-linejoin="round"/><path d="M60 62 L' + (60 + s * 44) + ' 46 M' + (60 + s * 8) + ' 64 L' + (60 + s * 30) + ' 68" stroke="' + C(.3) + '" stroke-width=".8"/>';
    return wrap(K, '.$-wg{transform-origin:60px 62px;animation:$wg 3s ease-in-out infinite}@keyframes $wg{50%{transform:scaleY(.82)}}',
      '<g class="' + k + '-wg">' + aile(1) + aile(-1) + '</g>'
      + '<g transform="rotate(35 60 60)"><rect x="57.5" y="30" width="5" height="84" rx="2" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.1"/>'
      + '<path d="M60 4 C68 14 68 26 60 34 C52 26 52 14 60 4 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.3"/><path d="M60 10 C64 16 64 24 60 30 C56 24 56 16 60 10 Z" fill="url(#' + k + 'g)" fill-opacity=".6"/>'
      + '<path d="M54 34 H66" stroke="' + C(.7) + '" stroke-width="2"/></g>' + gem(K, 60, 62, 3) + ru(K, 60, 112, 3, 6, 5, .45));
  },
  // Mailles du Génie de Braise — cotte à anneaux de cuivre, ourlet de flammes
  'obj-0319'(o, K) {
    const { k, C, D } = K;
    let mailles = ''; for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) mailles += '<circle cx="' + (44 + i * 6.4 + (j % 2) * 3.2) + '" cy="' + (40 + j * 7) + '" r="2.6" fill="none" stroke="' + C(.3) + '" stroke-width=".8"/>';
    const fl = x => '<path class="' + k + '-fl" style="animation-delay:' + ((x % 5) * .2) + 's" d="M' + x + ' 92 c-4 -5 -2 -10 0 -14 c1 4 4 5 3 9 c2 -2 2 -4 1 -6 c3 4 2 9 -4 11 Z" fill="url(#' + k + 'g)" fill-opacity=".8" stroke="' + D(.8) + '" stroke-width=".7"/>';
    return wrap(K, '.$-fl{transform-box:fill-box;transform-origin:50% 100%;animation:$fl 1.5s ease-in-out infinite}@keyframes $fl{50%{transform:scale(.85,1.15)}}',
      '<path d="M30 30 Q36 20 48 22 L52 30 L44 46 L28 48 Z M90 30 Q84 20 72 22 L68 30 L76 46 L92 48 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M46 22 Q60 30 74 22 L80 40 L82 90 H38 L40 40 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.5" stroke-linejoin="round"/>'
      + '<defs><clipPath id="' + k + 'm"><path d="M46 22 Q60 30 74 22 L80 40 L82 90 H38 L40 40 Z"/></clipPath></defs><g clip-path="url(#' + k + 'm)">' + mailles + '</g>'
      + [42, 50, 58, 66, 74].map(fl).join('') + '<path d="M36 92 H84" stroke="' + C(.6) + '" stroke-width="1.6"/>' + gem(K, 60, 32, 3) + ru(K, 60, 108, 4, 4, 5, .45));
  },
  // Masse-Orage des Pourfendeurs — maillet à nœuds de foudre, éclairs qui crépitent autour de la tête
  'obj-0332'(o, K) {
    const { k, C, D } = K;
    return wrap(K, '.$-zz{animation:$zz 2.2s steps(1) infinite}@keyframes $zz{0%,100%{opacity:0}10%,20%{opacity:1}15%{opacity:.2}}',
      '<rect x="56.5" y="48" width="7" height="60" rx="2" fill="' + DARK + '" stroke="' + C(.65) + '" stroke-width="1.2"/><path d="M56.5 60 L63.5 66 M56.5 72 L63.5 78 M56.5 84 L63.5 90" stroke="' + C(.45) + '" stroke-width="1"/>'
      + '<path d="M28 22 Q28 14 36 14 H84 Q92 14 92 22 V42 Q92 50 84 50 H36 Q28 50 28 42 Z" fill="' + DARK + '" stroke="' + C(.8) + '" stroke-width="1.6"/>'
      + '<path d="M36 14 V50 M84 14 V50" stroke="' + C(.35) + '" stroke-width="1"/><path class="' + k + '-p" d="M62 18 L54 32 H62 L56 46 L70 28 H62 Z" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width=".8"/>'
      + '<path class="' + k + '-zz" d="M24 26 L14 32 L20 34 L10 42 M96 26 L106 32 L100 34 L110 42" fill="none" stroke="' + D(.9) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path class="' + k + '-zz" style="animation-delay:1.1s" d="M40 54 L34 62 L40 62 L34 70 M80 54 L86 62 L80 62 L86 70" fill="none" stroke="' + D(.8) + '" stroke-width="1.1" stroke-linejoin="round"/>'
      + ru(K, 60, 116, 3, 3, 5, .45));
  },
  // Masque du Fou Sacré — masque mi-clair mi-sombre, sourire figé, grelots qui oscillent
  'obj-0333'(o, K) {
    const { k, C, D } = K;
    const grelot = (x, y, d) => '<g class="' + k + '-gr" style="animation-delay:' + d + 's;transform-origin:' + x + 'px ' + (y - 10) + 'px"><path d="M' + x + ' ' + (y - 10) + ' V' + (y - 4) + '" stroke="' + C(.5) + '" stroke-width="1"/><circle cx="' + x + '" cy="' + y + '" r="4" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.1"/><path d="M' + (x - 2) + ' ' + (y + 1) + ' H' + (x + 2) + '" stroke="' + D(.7) + '" stroke-width="1"/></g>';
    return wrap(K, '.$-gr{animation:$gr 2s ease-in-out infinite}@keyframes $gr{25%{transform:rotate(10deg)}75%{transform:rotate(-10deg)}}',
      '<path d="M28 26 Q24 14 34 18 Q44 22 46 34 M92 26 Q96 14 86 18 Q76 22 74 34 M60 18 Q60 6 66 8" fill="none" stroke="' + C(.6) + '" stroke-width="1.4"/>'
      + grelot(30, 30, 0) + grelot(90, 30, .6) + grelot(66, 18, 1.2)
      + '<path d="M60 34 C40 34 30 46 32 64 C34 86 48 100 60 100 Z" fill="' + C(.16) + '" stroke="' + C(.8) + '" stroke-width="1.4"/>'
      + '<path d="M60 34 C80 34 90 46 88 64 C86 86 72 100 60 100 Z" fill="' + DEEP + '" stroke="' + C(.8) + '" stroke-width="1.4"/>'
      + '<path d="M42 58 Q48 52 54 58 Q48 62 42 58 Z" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1"/><path class="' + k + '-p" d="M66 58 Q72 52 78 58 Q72 62 66 58 Z" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width=".9"/>'
      + '<path d="M44 76 Q60 92 76 76" fill="none" stroke="' + C(.75) + '" stroke-width="1.4"/><path d="M48 78 L50 82 M54 81 L55 85 M60 82 V86 M66 81 L65 85 M72 78 L70 82" stroke="' + C(.45) + '" stroke-width=".9"/>'
      + '<path d="M44 66 l2 4 M76 66 l-2 4" stroke="' + D(.6) + '" stroke-width="1"/>' + ru(K, 60, 114, 3, 1, 5, .45));
  },
};
