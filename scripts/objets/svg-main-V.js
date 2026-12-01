// SVG faits main — variantes de qualité L (+4) et A (+5) des 5 familles (lot-V.js). DA « Trait Runique ». Boîte à outils : svg-L-kit.js
// Même silhouette pour une famille, ornements selon le rang : L = halo + runes + gemme ; A = + cercle de runes tournant + rayons + étoiles.
const { DARK, DEEP, wrap, gem, ru, star, aura, rays, lame, poignee } = require('./svg-L-kit.js');
const cercle = (K, r, n, s) => '<g class="' + K.k + '-sp"><circle cx="60" cy="60" r="' + r + '" fill="none" stroke="' + K.C(.18) + '" stroke-width="1"/>'
  + Array.from({ length: n }, (_, i) => ru(K, 60, 60 - r + 2, 1, s + i, 5, .35, i * 360 / n)).join('').replace(/rotate\((\S+) 60 (\S+)\)/g, 'rotate($1 60 60)') + '</g>';
const orne = (K, A, s) => A ? cercle(K, 54, 10, s) + rays(K, 60, 60, 46, 52, 16) + star(K, 22, 24, .8, 0) + star(K, 98, 30, .7, 1.4) + star(K, 96, 96, .6, 2.6) : aura(K, 60, 60, 50, .35) + star(K, 24, 30, .7, .6);
const CSS_PULSE = '.$-ry{animation:$ry 3.2s ease-in-out infinite}@keyframes $ry{50%{opacity:.35}}';

function lameV(A) {
  return (o, K) => { const { k, C, D } = K;
    return wrap(K, CSS_PULSE + '.$-fl{stroke-dasharray:8 70;animation:$fl 2.6s linear infinite}@keyframes $fl{to{stroke-dashoffset:-78}}',
      orne(K, A, 3) + lame(K, 60, 8, 78, 6)
      + '<path class="' + k + '-fl" d="M60 14 V74" stroke="' + D(.95) + '" stroke-width="1.6" stroke-linecap="round"/>'
      + poignee(K, 60, 78, A ? 22 : 18, 18)
      + (A ? '<path d="M38 78 l-6 -6 M82 78 l6 -6" stroke="' + C(.6) + '" stroke-width="1.3" stroke-linecap="round"/>' : '')
      + gem(K, 60, 78, A ? 3.2 : 2.6) + ru(K, 60, 38, 1, A ? 9 : 4, 5.5, .55) + ru(K, 60, 58, 1, A ? 12 : 7, 5.5, .55)
      + '<text x="60" y="118" text-anchor="middle" font-size="7" font-family="serif" fill="' + C(.55) + '">+' + (A ? 5 : 4) + '</text>');
  };
}
function brigandineV(A) {
  return (o, K) => { const { k, C, D } = K;
    const rivets = Array.from({ length: 4 }, (_, r) => Array.from({ length: 5 }, (_, c) => '<circle cx="' + (40 + c * 10) + '" cy="' + (50 + r * 12) + '" r="1.3" fill="' + C(.55) + '"/>').join('')).join('');
    return wrap(K, CSS_PULSE,
      orne(K, A, 5)
      + '<path d="M36 30 L48 24 Q60 32 72 24 L84 30 L92 46 L82 52 L82 100 Q60 108 38 100 L38 52 L28 46 Z" fill="' + DARK + '" stroke="' + C(.85) + '" stroke-width="1.6" stroke-linejoin="round"/>'
      + '<path d="M48 24 Q60 40 72 24" fill="' + DEEP + '" stroke="' + C(.6) + '" stroke-width="1.2"/>'
      + '<path d="M38 62 H82 M38 74 H82 M38 86 H82" stroke="' + C(.28) + '" stroke-width="1"/>' + rivets
      + (A ? '<path class="' + k + '-ry" d="M60 46 L66 58 L60 70 L54 58 Z" fill="none" stroke="' + D(.8) + '" stroke-width="1.2"/>' : '')
      + gem(K, 60, 58, A ? 3.6 : 3) + ru(K, 60, 98, 3, A ? 6 : 2, 5, .5)
      + '<text x="60" y="118" text-anchor="middle" font-size="7" font-family="serif" fill="' + C(.55) + '">+' + (A ? 5 : 4) + '</text>');
  };
}
function baguetteV(A) {
  return (o, K) => { const { k, C, D } = K;
    return wrap(K, CSS_PULSE + '.$-sk{animation:$sk 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes $sk{50%{transform:scale(1.25);opacity:.6}}',
      orne(K, A, 1)
      + '<g transform="rotate(-38 60 60)">'
      + '<path d="M58 22 L62 22 L64 92 L56 92 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.3" stroke-linejoin="round"/>'
      + '<path d="M60 26 V88" stroke="' + C(.25) + '" stroke-width="1"/>'
      + '<path d="M50 80 Q60 74 70 80 L68 84 Q60 80 52 84 Z" fill="' + DARK + '" stroke="' + C(.75) + '" stroke-width="1.2"/>'
      + '<rect x="57" y="84" width="6" height="16" rx="2" fill="' + DEEP + '" stroke="' + C(.55) + '" stroke-width="1"/>'
      + '<g class="' + k + '-sk">' + gem(K, 60, 18, A ? 5 : 4) + '</g>'
      + ru(K, 60, 56, 1, A ? 10 : 5, 5, .5) + '</g>'
      + star(K, 84, 22, .8, .3) + (A ? star(K, 94, 40, .6, 1.2) : '')
      + '<text x="60" y="118" text-anchor="middle" font-size="7" font-family="serif" fill="' + C(.55) + '">+' + (A ? 5 : 4) + '</text>');
  };
}
function targeV(A) {
  return (o, K) => { const { k, C, D } = K;
    return wrap(K, CSS_PULSE + '.$-ar{stroke-dasharray:3 40;animation:$ar 2.8s linear infinite}@keyframes $ar{to{stroke-dashoffset:-43}}',
      orne(K, A, 7)
      + '<path class="' + k + '-ar" d="M8 40 L32 50" stroke="' + D(.7) + '" stroke-width="1.2" stroke-linecap="round"/><path class="' + k + '-ar" style="animation-delay:1.4s" d="M112 76 L88 68" stroke="' + D(.7) + '" stroke-width="1.2" stroke-linecap="round"/>'
      // même silhouette d'écu que les rangs C à TR (générateur), plus ouvragée
      + '<path d="M32 26 H88 V58 Q88 90 60 104 Q32 90 32 58 Z" fill="' + DARK + '" stroke="' + C(.85) + '" stroke-width="1.8" stroke-linejoin="round"/>'
      + '<path d="M38 32 H82 V58 Q82 84 60 96 Q38 84 38 58 Z" fill="none" stroke="' + C(.3) + '" stroke-width="1" stroke-dasharray="2 3"/>'
      + '<path d="M60 30 V100 M34 58 H86" stroke="' + C(.3) + '" stroke-width="1.2"/>'
      + (A ? '<path class="' + k + '-ry" d="M26 20 H94 V58 Q94 96 60 112 Q26 96 26 58 Z" fill="none" stroke="' + D(.5) + '" stroke-width="1" stroke-dasharray="1 3"/>' : '')
      + '<circle cx="60" cy="60" r="9" fill="' + DEEP + '" stroke="' + C(.7) + '" stroke-width="1.2"/>' + gem(K, 60, 60, A ? 5 : 4.2)
      + ru(K, 60, 42, 1, A ? 8 : 3, 5.5, .5) + ru(K, 60, 84, 1, A ? 13 : 9, 5.5, .5)
      + '<text x="60" y="118" text-anchor="middle" font-size="7" font-family="serif" fill="' + C(.55) + '">+' + (A ? 5 : 4) + '</text>');
  };
}
function pointesV(A) {
  return (o, K) => { const { k, C, D } = K;
    const fleche = (x, rot, d) => '<g transform="rotate(' + rot + ' ' + x + ' 64)"><path d="M' + x + ' 30 V96" stroke="' + C(.65) + '" stroke-width="1.6"/>'
      + '<path d="M' + x + ' 18 L' + (x + 5) + ' 32 L' + x + ' 29 L' + (x - 5) + ' 32 Z" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width=".9" class="' + k + '-ry" style="animation-delay:' + d + 's"/>'
      + '<path d="M' + x + ' 88 l-5 8 M' + x + ' 88 l5 8 M' + x + ' 82 l-5 8 M' + x + ' 82 l5 8" stroke="' + C(.45) + '" stroke-width="1.1"/></g>';
    return wrap(K, CSS_PULSE,
      orne(K, A, 11)
      + '<path d="M36 96 Q60 104 84 96 L80 112 Q60 118 40 112 Z" fill="' + DARK + '" stroke="' + C(.7) + '" stroke-width="1.3"/>'
      + fleche(48, -12, 0) + fleche(60, 0, .8) + fleche(72, 12, 1.6)
      + (A ? '<path class="' + k + '-ry" d="M60 6 V14" stroke="' + D(.9) + '" stroke-width="1.4" stroke-linecap="round"/>' : '')
      + ru(K, 60, 108, 3, A ? 4 : 1, 4.5, .5));
  };
}
module.exports = {
  'obj-0468': lameV(false), 'obj-0469': lameV(true),
  'obj-0473': brigandineV(false), 'obj-0474': brigandineV(true),
  'obj-0478': baguetteV(false), 'obj-0479': baguetteV(true),
  'obj-0483': targeV(false), 'obj-0484': targeV(true),
  'obj-0488': pointesV(false), 'obj-0489': pointesV(true)
};
