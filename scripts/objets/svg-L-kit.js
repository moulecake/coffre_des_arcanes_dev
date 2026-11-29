// Boîte à outils des SVG faits main du lot L (Légendaire) — DA « Trait Runique ».
// Aplats sombres, traits fins translucides, UNE touche de dégradé (url(#<k>g)), runes en <text>, halo en CSS.
// Classes d'animation communes ($ = préfixe de l'objet) : -p pulse · -tw étincelle · -fy flottement · -sp rotation lente · -gl lueur · -dr dérive
const DARK = 'rgba(10,14,26,.92)', DEEP = 'rgba(5,8,16,.96)';
const COMMUN = '.$-p{animation:$p 3.6s ease-in-out infinite}@keyframes $p{50%{opacity:.55}}'
  + '.$-tw{transform-box:fill-box;transform-origin:center;animation:$tw 3.4s ease-in-out infinite;opacity:0}@keyframes $tw{0%,60%,100%{opacity:0;transform:scale(.3)}75%{opacity:1;transform:scale(1)}}'
  + '.$-fy{animation:$fy 4s ease-in-out infinite}@keyframes $fy{50%{transform:translateY(-3px)}}'
  + '.$-sp{transform-origin:60px 60px;animation:$sp 40s linear infinite}@keyframes $sp{to{transform:rotate(360deg)}}'
  + '.$-gl{animation:$gl 5s ease-in-out infinite}@keyframes $gl{50%{opacity:.35}}'
  + '.$-dr{stroke-dasharray:4 6;animation:$dr 3s linear infinite}@keyframes $dr{to{stroke-dashoffset:-20}}';
const css = (K, s) => s.replace(/\$/g, K.k);
const wrap = (K, extra, body) => K.style(css(K, COMMUN + (extra || ''))) + '<defs>' + K.grad() + '</defs>' + K.sceau() + body;
const gem = (K, x, y, r, cls) => '<circle class="' + K.k + '-' + (cls || 'p') + '" cx="' + x + '" cy="' + y + '" r="' + r + '" fill="url(#' + K.k + 'g)" stroke="' + K.D(.9) + '" stroke-width=".9"/>';
const ru = (K, x, y, n, s, size, a, rot) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="' + (size || 5.5) + '" font-family="serif" fill="' + K.C(a || .5) + '"' + (rot ? ' transform="rotate(' + rot + ' ' + x + ' ' + y + ')"' : '') + '>' + K.runes(n, s) + '</text>';
const star = (K, x, y, s, delay) => '<path class="' + K.k + '-tw" style="animation-delay:' + (delay || 0) + 's" d="M' + x + ' ' + (y - 4 * s) + ' L' + (x + s) + ' ' + (y - s) + ' L' + (x + 4 * s) + ' ' + y + ' L' + (x + s) + ' ' + (y + s) + ' L' + x + ' ' + (y + 4 * s) + ' L' + (x - s) + ' ' + (y + s) + ' L' + (x - 4 * s) + ' ' + y + ' L' + (x - s) + ' ' + (y - s) + ' Z" fill="' + K.D(.95) + '"/>';
const aura = (K, cx, cy, r, a) => '<circle class="' + K.k + '-gl" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + K.D(a || .4) + '" stroke-width="1" stroke-dasharray="1.5 4"/>';
const rays = (K, cx, cy, r1, r2, n, a0, a1) => { let d = ''; for (let i = 0; i < n; i++) { const a = (a0 != null ? a0 : 0) + i * ((a1 != null ? a1 : Math.PI * 2) - (a0 || 0)) / (a1 != null ? n - 1 : n), r = i % 2 ? r2 * .8 : r2; d += 'M' + K.f(cx + Math.cos(a) * r1) + ' ' + K.f(cy + Math.sin(a) * r1) + ' L' + K.f(cx + Math.cos(a) * r) + ' ' + K.f(cy + Math.sin(a) * r) + ' '; } return '<path class="' + K.k + '-gl" d="' + d + '" stroke="' + K.D(.32) + '" stroke-width="1" stroke-linecap="round"/>'; };
// lame droite verticale de (x, y0) pointe à y1 garde, largeur w
const lame = (K, x, y0, y1, w) => '<path d="M' + x + ' ' + y0 + ' L' + (x + w) + ' ' + (y0 + w * 2.2) + ' L' + (x + w) + ' ' + y1 + ' L' + (x - w) + ' ' + y1 + ' L' + (x - w) + ' ' + (y0 + w * 2.2) + ' Z" fill="' + DARK + '" stroke="' + K.C(.7) + '" stroke-width="1.4" stroke-linejoin="round"/><path d="M' + x + ' ' + (y0 + 3) + ' V' + (y1 - 2) + '" stroke="' + K.C(.32) + '" stroke-width="1"/>';
// garde + fusée + pommeau centrés en x, garde à y, demi-largeur g
const poignee = (K, x, y, g, long) => { const L = long || 18; return '<path d="M' + (x - g) + ' ' + y + ' Q' + x + ' ' + (y - 4) + ' ' + (x + g) + ' ' + y + ' L' + (x + g - 2) + ' ' + (y + 4) + ' Q' + x + ' ' + (y + 1) + ' ' + (x - g + 2) + ' ' + (y + 4) + ' Z" fill="' + DARK + '" stroke="' + K.C(.7) + '" stroke-width="1.2" stroke-linejoin="round"/>'
  + '<rect x="' + (x - 3) + '" y="' + (y + 4) + '" width="6" height="' + L + '" rx="2" fill="' + DEEP + '" stroke="' + K.C(.55) + '" stroke-width="1.1"/>'
  + Array.from({ length: Math.floor(L / 4) }, (_, i) => '<path d="M' + (x - 3) + ' ' + (y + 7 + i * 4) + ' L' + (x + 3) + ' ' + (y + 5 + i * 4) + '" stroke="' + K.C(.35) + '" stroke-width=".9"/>').join('')
  + '<path d="M' + x + ' ' + (y + L + 4) + ' l4 4 -4 4 -4 -4 Z" fill="' + K.C(.18) + '" stroke="' + K.C(.65) + '" stroke-width="1.1"/>'; };
// anneau vu de 3/4 (bande + chaton optionnel)
const bague = (K, cx, cy, rx, ry, ep) => '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + K.C(.75) + '" stroke-width="' + (ep || 5) + '"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + DEEP + '" stroke-width="' + ((ep || 5) - 2.4) + '"/><ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="' + K.C(.25) + '" stroke-width=".8" stroke-dasharray="2 3"/>';
// amulette : chaîne en V + médaillon
const chaine = (K, x, y) => '<path d="M' + (x - 30) + ' 8 Q' + (x - 22) + ' ' + (y - 20) + ' ' + x + ' ' + (y - 2) + ' Q' + (x + 22) + ' ' + (y - 20) + ' ' + (x + 30) + ' 8" fill="none" stroke="' + K.C(.45) + '" stroke-width="1.4" stroke-dasharray="3 2"/>';

module.exports = { DARK, DEEP, css, wrap, gem, ru, star, aura, rays, lame, poignee, bague, chaine };
