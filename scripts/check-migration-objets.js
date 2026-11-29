'use strict';
// VÉRIFIE LA BASCULE DES OBJETS (anciens slugs aidedd → obj-NNNN) sur les VRAIES données, sans rien écrire.
// Pour chaque joueur d'une sauvegarde (scripts/backup-players.js), Live ET PTU :
//   1. relit l'inventaire avec le code ACTUEL de script.js (unpackInventory : slugs, clés longues, repères « Objet inconnu ») ;
//   2. convertit chaque clé en id stable via objetDeSlug (data/objets.js, table OBJETS_ALIAS) ;
//   3. compare : copies identiques, chaque objet résolu, rareté conservée, aucune fusion de deux objets en un.
// N'affiche que des COMPTEURS (jamais de noms d'objets ni de pseudos). Code de sortie 1 si une seule copie serait perdue.
// Usage : node scripts/check-migration-objets.js <backup-players-....json>
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const [dumpPath] = process.argv.slice(2);
if (!dumpPath) { console.error('Usage : node scripts/check-migration-objets.js <backup-players.json>'); process.exit(1); }

const src = fs.readFileSync(path.join(ROOT, 'script.js'), 'utf8').split('\r\n').join('\n');
const i1 = src.indexOf('const LOOT_ID'), i2 = src.indexOf('// ============================================================\n// SYNCHRONISATION SÛRE');
if (i1 < 0 || i2 < 0) { console.error('Structure de script.js inattendue : vérification impossible.'); process.exit(2); }
const loots = new Function(fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8') + ';return loots;')();
const api = new Function('loots', src.slice(i1, i2) + ';return { unpackInventory, slugOfLine };')(loots);
const cat = {}; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data/objets.js'), 'utf8') + ';this.OBJETS=OBJETS;this.f=objetDeSlug;', cat);
const RAR = {}; cat.OBJETS.forEach(o => { RAR[o.id] = o.rarete; });

// Conversion proposée pour la bascule : clé en mémoire (longue « Nom|lien|Type|R » ou repère « slug|#|Objet inconnu|C ») → obj-NNNN
const versId = k => {
  if (/^obj-\d{4}$/.test(k)) return k;
  const ph = k.match(/^([a-z0-9-]+)\|#\|Objet inconnu\|C$/i);   // repère créé par le code actuel pour une clé qu'il ne connaît pas (y compris un obj-NNNN déjà converti)
  if (ph) return /^obj-\d{4}$/.test(ph[1]) ? (RAR[ph[1]] ? ph[1] : null) : cat.f(ph[1]);
  return cat.f(api.slugOfLine(k)) || cat.f(k);
};

const dump = JSON.parse(fs.readFileSync(dumpPath, 'utf8'));
const T = { joueurs: 0, vides: 0, copiesAvant: 0, copiesApres: 0, uniquesAvant: 0, uniquesApres: 0, nonResolus: 0, rareteChangee: 0, fusions: 0 }, problems = [];
for (const col of ['players', 'ptu_players']) {
  for (const [uid, doc] of Object.entries(dump[col] || {})) {
    const raw = doc && doc.state && doc.state.inventory; T.joueurs++;
    if (!raw || !Object.keys(raw).length) { T.vides++; continue; }
    const un = api.unpackInventory(raw), out = {}, why = [];
    let avant = 0, nr = 0, rc = 0, fu = 0;
    for (const k in un) {
      const c = un[k]; if (!(c > 0)) continue; avant += c;
      const id = versId(k);
      if (!id) { nr++; continue; }
      const r = k.split('|')[3]; if (r && !k.includes('|#|') && RAR[id] !== r) rc++;
      if (out[id]) fu++;
      out[id] = (out[id] || 0) + c;
    }
    const apres = Object.values(out).reduce((a, b) => a + b, 0);
    T.copiesAvant += avant; T.copiesApres += apres; T.uniquesAvant += Object.keys(un).filter(k => un[k] > 0).length; T.uniquesApres += Object.keys(out).length;
    T.nonResolus += nr; T.rareteChangee += rc; T.fusions += fu;
    if (nr) why.push(nr + ' objet(s) non résolu(s)');
    if (apres !== avant) why.push('copies ' + avant + ' → ' + apres);
    if (rc) why.push(rc + ' rareté(s) différente(s)');
    if (fu) why.push(fu + ' fusion(s) de clés');
    if (why.length) problems.push('  ' + (col === 'players' ? 'Live' : 'PTU ') + ' ' + uid.slice(0, 6) + '… : ' + why.join(' ; '));
  }
}
console.log('catalogue : ' + cat.OBJETS.length + ' objets · data.js : ' + loots.length);
console.log('joueurs : ' + T.joueurs + ' (' + T.vides + ' sans inventaire)');
console.log('copies d\'objets : ' + T.copiesAvant + ' → ' + T.copiesApres + '   ·   objets distincts : ' + T.uniquesAvant + ' → ' + T.uniquesApres);
console.log('non résolus : ' + T.nonResolus + '   ·   raretés changées : ' + T.rareteChangee + '   ·   fusions de clés : ' + T.fusions);
if (problems.length) { console.log('\nÀ EXAMINER :'); problems.slice(0, 30).forEach(l => console.log(l)); }
const loss = T.copiesApres < T.copiesAvant || T.nonResolus > 0;
console.log(loss ? '\n❌ PERTE POSSIBLE : ne pas basculer avant d\'avoir compris.' : problems.length ? '\n⚠ Aucune perte, mais des points à examiner (ci-dessus).' : '\n✅ Bascule des objets sans perte sur tous les joueurs.');
process.exit(loss ? 1 : 0);
