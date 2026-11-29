// Fusionne un lot d'objets (module Node exportant un tableau) dans data/objets.js, trié par id.
//   node scripts/objets/ajouter-lot.js <chemin/lot.js>
// Un objet de même id est REMPLACÉ. Seul le tableau OBJETS est réécrit (en-tête et OBJETS_META intacts).
const fs = require('fs'), path = require('path'), vm = require('vm');
const FILE = path.join(__dirname, '..', '..', 'data', 'objets.js');
const src = fs.readFileSync(FILE, 'utf8');
const ctx = {}; vm.runInNewContext(src + ';this.OBJETS=OBJETS;', ctx);
const lot = require(path.resolve(process.argv[2]));
const map = new Map(ctx.OBJETS.map(o => [o.id, o]));
let neufs = 0, remplaces = 0;
lot.forEach(o => { if (map.has(o.id)) remplaces++; else neufs++; map.set(o.id, o); });
const J = x => JSON.stringify(x);
const ser = o => '  {\n'
  + '    id: ' + J(o.id) + ', nom: ' + J(o.nom) + ', rarete: ' + J(o.rarete) + ', type: ' + J(o.type) + ', forme: ' + J(o.forme) + ',\n'
  + '    usage: ' + J(o.usage) + ', charges: ' + J(o.charges) + ', harmonisation: ' + J(o.harmonisation) + ',\n'
  + '    resume: ' + J(o.resume) + ',\n'
  + '    description: ' + J(o.description) + ',\n'
  + '    effets: ' + J(o.effets) + ',\n'
  + '    elements: ' + J(o.elements) + ', tags: ' + J(o.tags) + ', droits: ' + J(o.droits) + (o.visuel ? ', visuel: ' + J(o.visuel) : '') + '\n'
  + '  }';
const tri = [...map.values()].sort((a, b) => a.id.localeCompare(b.id));
const i0 = src.indexOf('const OBJETS = ['), i1 = src.indexOf('\n];', i0);
if (i0 < 0 || i1 < 0) throw new Error('tableau OBJETS introuvable');
fs.writeFileSync(FILE, src.slice(0, i0) + 'const OBJETS = [\n' + tri.map(ser).join(',\n') + src.slice(i1));
console.log('data/objets.js : ' + tri.length + ' objets (' + neufs + ' ajoutés, ' + remplaces + ' remplacés)');
