// Fusionne un lot d'objets (module Node exportant un tableau) dans data/objets.js, trié par id.
//   node scripts/objets/ajouter-lot.js <chemin/lot.js>
// Un objet de même id est REMPLACÉ (son bloc `quete` est conservé si le lot n'en fournit pas). Seul le tableau OBJETS est réécrit.
const path = require('path');
const { lire, ecrire } = require('./ser.js');
const { src, OBJETS } = lire();
const lot = require(path.resolve(process.argv[2]));
const map = new Map(OBJETS.map(o => [o.id, o]));
let neufs = 0, remplaces = 0;
lot.forEach(o => { const old = map.get(o.id); if (old) { remplaces++; if (!o.quete && old.quete) o = Object.assign({}, o, { quete: old.quete }); } else neufs++; map.set(o.id, o); });
const n = ecrire(src, map.values());
console.log('data/objets.js : ' + n + ' objets (' + neufs + ' ajoutés, ' + remplaces + ' remplacés)');
