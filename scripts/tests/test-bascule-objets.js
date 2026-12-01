'use strict';
// Test de la BASCULE OBJETS (v2.a3.38) avec le VRAI code de script.js (bloc TYPE_LABEL → SYNCHRONISATION SÛRE), sans DOM ni Firebase.
// Usage : node scripts/tests/test-bascule-objets.js [backup-players-....json]   (sans sauvegarde : cas synthétiques seulement)
// Affiche des compteurs uniquement. Code de sortie 1 au moindre écart.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const src = fs.readFileSync(path.join(ROOT, 'script.js'), 'utf8').split('\r\n').join('\n');
const i1 = src.indexOf('const TYPE_LABEL'), i2 = src.indexOf('// ============================================================\n// SYNCHRONISATION SÛRE');
if (i1 < 0 || i2 < 0) { console.error('Structure de script.js inattendue'); process.exit(2); }
const ctx = { console: { info() {}, log: console.log, warn() {} }, URL };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'data/objets.js'), 'utf8') + '\n' + src.slice(i1, i2) + '\n' + (src.match(/^const needsRepack = .*$/m) || [''])[0] + '\nthis.api={CHROMA_OF,uniquesDe,chromaDe,isChroma,loots,LOOT_ID,LOOT_BY_ID,packInventory,unpackInventory,needsRepack,objIdOf};', ctx);
const { loots, LOOT_BY_ID, packInventory, unpackInventory, needsRepack, objIdOf } = ctx.api;
const oldLoots = new Function(fs.readFileSync(path.join(ROOT, 'data.js'), 'utf8') + ';return loots;')();
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('✗ ' + m); } };
const sum = o => Object.values(o).reduce((a, b) => a + (b > 0 ? b : 0), 0);

ok(loots.length >= 464 && Object.keys(LOOT_BY_ID).length === 2 * loots.length, 'catalogue : ' + loots.length + ' lignes, un id par ligne + sa version chromatique');
// CHROMATIQUES (obj-NNNNc)
{ const C1 = ctx.api.CHROMA_OF[LOOT_BY_ID['obj-0005']];
  ok(C1 && C1 === LOOT_BY_ID['obj-0005c'] && C1.split('|')[3] === LOOT_BY_ID['obj-0005'].split('|')[3], 'ligne chromatique = même objet, clé obj-0005c');
  let v = unpackInventory({ 'obj-0005c': 1, 'obj-0005': 2 }); ok(v[C1] === 1 && v[LOOT_BY_ID['obj-0005']] === 2, 'chromatique relu à part');
  ok(JSON.stringify(packInventory(v)) === '{"obj-0005c":1,"obj-0005":2}', 'chromatique enregistré en obj-0005c');
  v = unpackInventory({ 'obj-0005c|#|Objet inconnu|C': 3 }); ok(v[C1] === 3, 'repère « Objet inconnu » d’une ancienne version → chromatique récupéré');
  ok(ctx.api.uniquesDe({ [C1]: 1, [LOOT_BY_ID['obj-0005']]: 1, [LOOT_BY_ID['obj-0006']]: 1 }) === 2, 'collection principale : normal + chromatique = 1 unique');
  ok(ctx.api.chromaDe({ [C1]: 1, [LOOT_BY_ID['obj-0005']]: 1 }) === 1, 'compteur chromatique à part');
  ok(ctx.api.uniquesDe({ 'obj-0005c': 1 }) === 1 && ctx.api.isChroma('obj-0005c') && !ctx.api.isChroma('obj-0005'), 'clés courtes reconnues'); }
// cas synthétiques
const L1 = LOOT_BY_ID['obj-0005'], oldLong = oldLoots[4], oldSlug = oldLong.split('vf=')[1].split('|')[0];
ok(objIdOf(oldSlug) === objIdOf(oldLong) && objIdOf(oldSlug) === 'obj-0005', 'ancien slug et ancienne clé longue → même id');
let u = unpackInventory({ 'obj-0005': 2 }); ok(u[L1] === 2, 'obj-NNNN relu');
u = unpackInventory({ [oldSlug]: 3 }); ok(u[L1] === 3, 'ancien slug relu');
u = unpackInventory({ [oldSlug]: 3, 'obj-0005': 2 }); ok(u[L1] === 3, 'même objet sous deux formes : max');
u = unpackInventory({ 'obj-0005|#|Objet inconnu|C': 2 }); ok(u[L1] === 2, 'repère d\'une ancienne version récupéré');
u = unpackInventory({ [oldLong]: 1 }); ok(u[L1] === 1, 'ancienne clé longue relue');
u = unpackInventory({ 'slug-bidon': 4 }); ok(u['slug-bidon|#|Objet inconnu|C'] === 4 && packInventory(u)['slug-bidon'] === 4, 'inconnu gardé tel quel');
ok(JSON.stringify(packInventory({ [L1]: 2 })) === '{"obj-0005":2}', 'enregistré en obj-NNNN');
ok(needsRepack({ [oldSlug]: 1 }) && !needsRepack({ 'obj-0005': 1 }), 'needsRepack : ancien slug oui, obj-NNNN non');

const dumpPath = process.argv[2];
if (dumpPath) {
  const d = JSON.parse(fs.readFileSync(dumpPath, 'utf8')); let n = 0, av = 0, ap = 0, nonObj = 0;
  for (const col of ['players', 'ptu_players']) for (const [uid, doc] of Object.entries(d[col] || {})) {
    const raw = doc && doc.state && doc.state.inventory; if (!raw || !Object.keys(raw).length) continue; n++;
    const un = unpackInventory(raw), pk = packInventory(un), re = unpackInventory(pk);
    av += sum(raw); ap += sum(pk); nonObj += Object.keys(pk).filter(k => !/^obj-\d{4}$/.test(k)).length;
    ok(sum(pk) === sum(raw), (col === 'players' ? 'Live ' : 'PTU ') + uid.slice(0, 6) + '… copies ' + sum(raw) + ' → ' + sum(pk));
    ok(JSON.stringify(re) === JSON.stringify(un), uid.slice(0, 6) + '… aller-retour stable');
  }
  console.log('sauvegarde : ' + n + ' inventaires · copies ' + av + ' → ' + ap + ' · clés non converties : ' + nonObj);
  ok(nonObj === 0, 'toutes les clés converties en obj-NNNN');
}
console.log(fails ? '\n❌ ' + fails + ' échec(s)' : '\n✅ Bascule objets : tous les tests passent');
process.exit(fails ? 1 : 0);
