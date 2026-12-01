// Génère OBJETS_ALIAS dans data/objets.js : { <empreinte FNV-1a 32 bits de l'ancien slug> : 'obj-NNNN' }.
// Source : data/_prive/correspondance.json (privé). Aucun ancien nom ni slug n'est écrit en clair dans le dépôt.
// Sert à la BASCULE (pas encore activée) : un inventaire stocké en anciens slugs (ou clés longues « Nom|lien|Type|R ») sera relu en obj-NNNN.
// Échec (code 1) si : collision d'empreinte, slug de data.js sans correspondance, id inconnu du catalogue, id attribué deux fois.
// Usage : node scripts/objets/build-alias.js        (réécrit seulement le bloc entre les balises ALIAS)
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), FILE = path.join(ROOT, 'data/objets.js');
const fnv1a = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };

const corr = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/_prive/correspondance.json'), 'utf8')).objets;
const src = fs.readFileSync(FILE, 'utf8');
const cat = {}; vm.runInNewContext(src + ';this.OBJETS=OBJETS;', cat);
const ids = new Set(cat.OBJETS.map(o => o.id));
const old = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8') + ';this.L=loots;', old);

const err = [], alias = {}, vus = {};
old.L.forEach(l => { const s = (l.split('|')[1] || '').split('vf=')[1]; if (!s || !corr[s]) err.push('sans correspondance : ' + s); });
for (const s in corr) {
  const id = corr[s].id, h = fnv1a(s);
  if (!ids.has(id)) err.push('id inconnu du catalogue : ' + id);
  if (vus[id]) err.push('id attribué deux fois : ' + id);
  if (alias[h]) err.push('collision d\'empreinte : ' + h);
  alias[h] = id; vus[id] = 1;
}
if (Object.keys(alias).length !== old.L.length) err.push('alias ' + Object.keys(alias).length + ' ≠ anciens objets ' + old.L.length);   // les objets nouveaux (variantes +N…) n'ont pas d'alias
if (err.length) { err.forEach(e => console.log('✗ ' + e)); process.exit(1); }

const keys = Object.keys(alias).sort((a, b) => alias[a] < alias[b] ? -1 : 1);
const bloc = '// <ALIAS> — généré par scripts/objets/build-alias.js, ne pas éditer à la main.\n'
  + '// Ancien identifiant d\'inventaire (slug) → id stable. Clé = empreinte FNV-1a 32 bits du slug, en base 36 (objetDeSlug fait le calcul).\n'
  + 'const OBJETS_ALIAS = {\n' + keys.map(h => '  "' + h + '": "' + alias[h] + '"').join(',\n') + '\n};\n'
  + 'function objetDeSlug(s) { let h = 0x811c9dc5; s = String(s || \'\'); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return OBJETS_ALIAS[h.toString(36)] || null; }\n'
  + '// </ALIAS>\n';
const EXP = 'if (typeof module !== \'undefined\') module.exports = ';
let out = /\/\/ <ALIAS>[\s\S]*?\/\/ <\/ALIAS>\n/.test(src) ? src.replace(/\/\/ <ALIAS>[\s\S]*?\/\/ <\/ALIAS>\n/, bloc) : src.replace(EXP, bloc + '\n' + EXP);
out = out.replace(/module\.exports = \{[^}]*\};/, 'module.exports = { OBJETS, OBJETS_META, OBJETS_ALIAS, objetDeSlug };');
fs.writeFileSync(FILE, out);
console.log('OBJETS_ALIAS : ' + keys.length + ' entrées, aucune collision → data/objets.js');
