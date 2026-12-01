// Corrections À LA MAIN du bloc `quete` (prioritaires sur les règles de gen-quete.js). Une entrée remplace les champs donnés.
//   'obj-NNNN': { slot: '…', ecole: '…' | null, traits: ['…'] }
// Écoles : abandonné (décision 2026-11-29) : ne pas en attribuer.
module.exports = {
  'obj-0340': { traits: ['controle'] },                              // Psyché : « Force DD » pris pour de la force brute
  'obj-0295': { slot: 'deux_mains', traits: ['force_brute'] },       // Herminette de Ghorvald : outil de géant à deux mains, remodèle le terrain
  'obj-0341': { slot: 'deux_mains' },                                // Mortier et Pilon : le pilon se manie à deux mains
  'obj-0229': { traits: ['foudre'] }                                 // Parjure : garde son seul élément (pas de bruit)
};
// Variantes de qualité (lot-V.js) : le « +N » du nom REMPLACE la règle de rareté en quête (C +0 … A +5, règles de table)
{
  const BONUS = { C: 0, PC: 1, R: 2, TR: 3, L: 4, A: 5 };
  require('./lots/lot-V.js').forEach(o => {
    const n = BONUS[o.rarete], m = module.exports[o.id] = module.exports[o.id] || {};
    if (o.forme === 'bouclier' || o.type === 'armure') m.stats = { def: n };
    else if (o.forme !== 'fleche') m.stats = { atq: n };          // lames et baguettes ; les pointes restent en besace (traits seulement)
  });
}
