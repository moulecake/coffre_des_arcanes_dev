// SVG DESSINÉS À LA MAIN (objets Légendaires et Artefacts) — même DA « Trait Runique » et même boîte à outils (kit) que gen-svg.js.
// Une entrée = id → function(o, K) qui rend le contenu du <svg> (viewBox 0 0 120 120). Une seule touche de dégradé : url(#<k>g).
module.exports = {
  // Serment d'Aube (L) — épée longue : soleil levant dans la garde, rayons d'aube, cercle d'aura qui respire
  'obj-0459'(o, K) {
    const { k, C, D, grad, sceau, style, runes, f } = K;
    const rays = Array.from({ length: 16 }, (_, i) => { const a = Math.PI + i * Math.PI / 15, r2 = i % 2 ? 30 : 40; return 'M' + f(60 + Math.cos(a) * 13) + ' ' + f(82 + Math.sin(a) * 13) + ' L' + f(60 + Math.cos(a) * r2) + ' ' + f(82 + Math.sin(a) * r2); }).join(' ');
    const wing = s => 'M' + (60 - s * 7) + ' 80 C' + (60 - s * 16) + ' 77 ' + (60 - s * 24) + ' 72 ' + (60 - s * 32) + ' 75 C' + (60 - s * 30) + ' 80 ' + (60 - s * 26) + ' 85 ' + (60 - s * 19) + ' 85 C' + (60 - s * 13) + ' 85 ' + (60 - s * 10) + ' 85 ' + (60 - s * 7) + ' 87 Z';
    return style('.' + k + '-ry{animation:' + k + 'ry 4s ease-in-out infinite}@keyframes ' + k + 'ry{50%{opacity:.45}}'
      + '.' + k + '-au{transform-origin:60px 82px;animation:' + k + 'au 5s ease-in-out infinite}@keyframes ' + k + 'au{0%,100%{transform:scale(.9);opacity:.25}50%{transform:scale(1.04);opacity:.7}}'
      + '.' + k + '-tw{transform-origin:60px 6px;animation:' + k + 'tw 3.4s ease-in-out infinite}@keyframes ' + k + 'tw{0%,65%,100%{opacity:0;transform:scale(.3)}78%{opacity:1;transform:scale(1)}}'
      + '.' + k + '-sn{animation:' + k + 'sn 4s ease-in-out infinite}@keyframes ' + k + 'sn{50%{opacity:.75}}')
      + '<defs>' + grad() + '</defs>' + sceau()
      + '<path d="M12 82 Q60 68 108 82" fill="none" stroke="' + D(.22) + '" stroke-width="1"/><path d="M20 88 Q60 78 100 88" fill="none" stroke="' + D(.12) + '" stroke-width="1"/>'
      + '<path class="' + k + '-ry" d="' + rays + '" stroke="' + D(.3) + '" stroke-width="1" stroke-linecap="round"/>'
      + '<circle class="' + k + '-au" cx="60" cy="82" r="30" fill="none" stroke="' + D(.5) + '" stroke-width="1" stroke-dasharray="1.5 4"/>'
      + '<path d="M60 5 L65.5 18 L65.5 77 L54.5 77 L54.5 18 Z" fill="rgba(12,14,24,.92)" stroke="' + C(.7) + '" stroke-width="1.4" stroke-linejoin="round"/>'
      + '<path d="M60 7 V74" stroke="' + C(.35) + '" stroke-width="1"/><path d="M57 21 V74 M63 21 V74" stroke="' + C(.16) + '" stroke-width="1"/>'
      + '<path d="M55 30 L65 30 M55 52 L65 52" stroke="' + D(.25) + '" stroke-width=".8" stroke-dasharray="1 2"/>'
      + '<path d="' + wing(1) + '" fill="' + C(.15) + '" stroke="' + C(.65) + '" stroke-width="1.2" stroke-linejoin="round"/>'
      + '<path d="' + wing(-1) + '" fill="' + C(.15) + '" stroke="' + C(.65) + '" stroke-width="1.2" stroke-linejoin="round"/>'
      + '<circle cx="27" cy="75.5" r="1.6" fill="none" stroke="' + C(.6) + '" stroke-width="1"/><circle cx="93" cy="75.5" r="1.6" fill="none" stroke="' + C(.6) + '" stroke-width="1"/>'
      + '<text x="38" y="82.5" text-anchor="middle" font-size="5" font-family="serif" fill="' + C(.55) + '">' + runes(2, 3) + '</text><text x="82" y="82.5" text-anchor="middle" font-size="5" font-family="serif" fill="' + C(.55) + '">' + runes(2, 9) + '</text>'
      + '<circle cx="60" cy="82" r="9.5" fill="rgba(12,14,24,.95)" stroke="' + D(.7) + '" stroke-width="1.2"/>'
      + '<circle class="' + k + '-sn" cx="60" cy="82" r="6.5" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width=".8"/>'
      + '<path d="M54.5 84 H65.5" stroke="rgba(12,14,24,.7)" stroke-width="1.2"/>'
      + '<rect x="56.5" y="91.5" width="7" height="16" rx="2" fill="rgba(12,14,24,.95)" stroke="' + C(.55) + '" stroke-width="1.2"/>'
      + '<path d="M56.5 95 L63.5 92.5 M56.5 99 L63.5 96.5 M56.5 103 L63.5 100.5 M56.5 107 L63.5 104.5" stroke="' + C(.38) + '" stroke-width="1"/>'
      + '<path d="M60 107.5 L64.5 112 L60 116.5 L55.5 112 Z" fill="' + C(.18) + '" stroke="' + C(.65) + '" stroke-width="1.1"/>'
      + '<path class="' + k + '-tw" d="M60 1 L61 5 L65 6 L61 7 L60 11 L59 7 L55 6 L59 5 Z" fill="' + D(.95) + '"/>';
  },

  // Arcane des Sept Voiles (A) — trois cartes d'os en éventail, œil voilé, sept voiles en orbite (le creux = Voile du Gouffre), volutes qui montent
  'obj-0437'(o, K) {
    const { k, C, D, grad, sceau, style, runes, f } = K;
    const card = (rot, front) => {
      const inner = front
        ? '<path d="M47 77 Q60 65 73 77 Q60 89 47 77 Z" fill="' + C(.1) + '" stroke="' + D(.8) + '" stroke-width="1"/>'
          + '<circle class="' + k + '-ey" cx="60" cy="77" r="5" fill="url(#' + k + 'g)" stroke="' + D(.9) + '" stroke-width=".7"/>'
          + '<ellipse cx="60" cy="77" rx="1" ry="3.4" fill="rgba(10,4,10,.95)"/>'
          + Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (1.12 + i * 0.127); return '<path d="M' + f(60 + Math.cos(a) * 10.5) + ' ' + f(77 + Math.sin(a) * 10.5) + ' L' + f(60 + Math.cos(a) * 14) + ' ' + f(77 + Math.sin(a) * 14) + '" stroke="' + C(.6) + '" stroke-width="1" stroke-linecap="round"/>'; }).join('')
          + '<text x="60" y="59" text-anchor="middle" font-size="5" font-family="serif" fill="' + C(.6) + '">' + runes(3, 2) + '</text>'
          + '<text x="60" y="95" text-anchor="middle" font-size="5" font-family="serif" fill="' + C(.6) + '" transform="rotate(180 60 93.3)">' + runes(3, 8) + '</text>'
        : '<path d="M48 68 Q60 60 72 68 M48 75 Q60 67 72 75 M48 82 Q60 74 72 82" fill="none" stroke="' + C(.25) + '" stroke-width="1"/>'
          + '<text x="60" y="92" text-anchor="middle" font-size="6" font-family="serif" fill="' + C(.4) + '">' + K.rune(rot > 0 ? 4 : 11) + '</text>';
      return '<g transform="rotate(' + rot + ' 60 104)"><rect x="43" y="50" width="34" height="50" rx="3" fill="' + (front ? 'rgba(18,8,14,.97)' : 'rgba(12,8,14,.9)') + '" stroke="' + C(front ? .75 : .45) + '" stroke-width="' + (front ? 1.5 : 1.1) + '"/>'
        + '<rect x="46" y="53" width="28" height="44" rx="1.5" fill="none" stroke="' + C(front ? .35 : .2) + '" stroke-width="1"/>' + inner + '</g>';
    };
    const souls = Array.from({ length: 7 }, (_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 7, x = f(60 + Math.cos(a) * 47), y = f(60 + Math.sin(a) * 47);
      return i === 0 ? '<circle cx="' + x + '" cy="' + y + '" r="1.8" fill="none" stroke="' + D(.45) + '" stroke-width=".7" stroke-dasharray="1 1"/>' : '<circle cx="' + x + '" cy="' + y + '" r="2" fill="' + D(.6) + '"/>'; }).join('');
    return style('.' + k + '-so{transform-origin:60px 60px;animation:' + k + 'so 40s linear infinite reverse}@keyframes ' + k + 'so{to{transform:rotate(360deg)}}'
      + '.' + k + '-wi{stroke-dasharray:4 30;animation:' + k + 'wi 4.5s ease-in-out infinite;opacity:0}@keyframes ' + k + 'wi{0%{stroke-dashoffset:34;opacity:0}30%{opacity:.8}100%{stroke-dashoffset:0;opacity:0}}.' + k + '-wi2{animation-delay:2.2s}'
      + '.' + k + '-ey{animation:' + k + 'ey 5s ease-in-out infinite}@keyframes ' + k + 'ey{0%,100%{opacity:1}48%,52%{opacity:.35}}')
      + '<defs>' + grad() + '</defs>' + sceau()
      + '<g class="' + k + '-so">' + souls + '</g>'
      + '<path class="' + k + '-wi" d="M50 48 C44 40 54 34 48 24 C44 18 50 14 47 8" fill="none" stroke="' + D(.7) + '" stroke-width="1.1" stroke-linecap="round"/>'
      + '<path class="' + k + '-wi ' + k + '-wi2" d="M72 50 C78 42 68 36 74 26 C78 20 72 16 75 10" fill="none" stroke="' + D(.7) + '" stroke-width="1.1" stroke-linecap="round"/>'
      + card(-18, false) + card(18, false) + card(0, true);
  }
};
