// Sérialiseur commun du catalogue data/objets.js (utilisé par ajouter-lot.js et gen-quete.js) : seul le tableau OBJETS est réécrit,
// l'en-tête, OBJETS_META et le bloc ALIAS restent intacts.
const fs = require('fs'), path = require('path'), vm = require('vm');
const FILE = path.join(__dirname, '..', '..', 'data', 'objets.js');
const J = x => JSON.stringify(x);
const ser = o => '  {\n'
  + '    id: ' + J(o.id) + ', nom: ' + J(o.nom) + ', rarete: ' + J(o.rarete) + ', type: ' + J(o.type) + ', forme: ' + J(o.forme) + ',\n'
  + '    usage: ' + J(o.usage) + ', charges: ' + J(o.charges) + ', harmonisation: ' + J(o.harmonisation) + ',\n'
  + '    resume: ' + J(o.resume) + ',\n'
  + '    description: ' + J(o.description) + ',\n'
  + '    effets: ' + J(o.effets) + ',\n'
  + '    elements: ' + J(o.elements) + ', tags: ' + J(o.tags) + ', droits: ' + J(o.droits) + (o.visuel ? ', visuel: ' + J(o.visuel) : '')
  + (o.quete ? ',\n    quete: ' + J(o.quete) : '') + '\n'
  + '  }';
function lire() { const src = fs.readFileSync(FILE, 'utf8'), ctx = {}; vm.runInNewContext(src + ';this.OBJETS=OBJETS;this.OBJETS_META=OBJETS_META;', ctx); return { src, OBJETS: ctx.OBJETS, META: ctx.OBJETS_META }; }
function ecrire(src, liste) {
  const tri = [...liste].sort((a, b) => a.id.localeCompare(b.id));
  const i0 = src.indexOf('const OBJETS = ['), i1 = src.indexOf('\n];', i0);
  if (i0 < 0 || i1 < 0) throw new Error('tableau OBJETS introuvable');
  fs.writeFileSync(FILE, src.slice(0, i0) + 'const OBJETS = [\n' + tri.map(ser).join(',\n') + src.slice(i1));
  return tri.length;
}
module.exports = { FILE, ser, lire, ecrire };
