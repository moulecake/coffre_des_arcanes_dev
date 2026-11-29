// LOT A (Artefact) — 15 objets (obj-0437 déjà fait au pilote). Pages aidedd lues une par une (2026-11-29), toutes non OGL ou en résumé seul : adaptation profonde.
// SVG faits main : svg-main-A.js
const ch = (max, recharge, recup) => Object.assign({ max, recharge: recharge || 'aube' }, recup ? { recup } : {});
const E = (n, nom, type, forme, usage, charges, harmonisation, resume, description, effets, elements, tags, visuel) =>
  ({ id: 'obj-' + String(n).padStart(4, '0'), nom, rarete: 'A', type, forme, usage, charges: charges || null, harmonisation, resume, description, effets, elements: elements || [], tags: tags || [], droits: 'MCC', visuel });
const ef = (k, v, n) => Object.assign({ k }, v != null ? { v } : {}, n != null ? { n } : {});

module.exports = [
  E(77, 'Sceptre-Ossuaire de Morvagh', 'baguette', 'baguette', 'charges', ch(6, 'aube', '1d6'), true,
    'Masse +2 (+2d8 nécrotiques), +2 CA tenue. 6 charges : relever des os, flétrir, parler aux morts. 1/lune : armée de cendres. Lien mortel (CON DD 16)',
    "Un fémur de géant serti d'un crâne d'obsidienne, taillé par Morvagh, le prince-démon qui rêve d'un monde sans souffle. Qui le saisit sans en être digne tombe aussitôt, et se relève à son service. Le sceptre murmure sans cesse la même promesse : que rien de ce qui meurt ne se perd vraiment.",
    [ef('bonus_attaque', 'masse', 2), ef('degats', 'nécrotique 2d8'), ef('bonus_ca', 'tant qu\'il est tenu', 2), ef('invocation', 'squelettes et goules relevés'), ef('sort', 'flétrissement, parole des morts'), ef('invocation', 'armée de cendres, 1/lune'), ef('malediction', 'lien : mort et servitude si JS CON DD 16 raté')],
    ['necrotique'], ['artefact', 'maudit', 'mort-vivant', 'morvagh'], { teinte: '#a3e635', motif: 'crane' }),

  E(141, 'Brassard des Mains de Halvorin', 'merveilleux', 'bracelet', 'charges', ch(5, 'aube', '1d4+1'), true,
    'Une main de force à volonté (portée 18 m). 5 charges : poing qui frappe 4d8 (1), main qui saisit (2), paume-rempart 3/4 abri (1). 1/semaine : main colossale',
    "Halvorin, l'archimage des Forge-Monts, n'aimait pas se baisser : il fit forger ce brassard de bronze aux cinq doigts gravés. Des mains d'énergie pâle en jaillissent, assez fines pour enfiler une aiguille, assez fortes, les jours de colère, pour soulever un pont.",
    [ef('utilitaire', 'main de force à volonté, 18 m'), ef('degats', 'poing de force 4d8'), ef('controle', 'main qui saisit et entrave'), ef('protection', 'paume-rempart : abri 3/4'), ef('controle', 'main colossale, 1/semaine')],
    ['force'], ['artefact', 'halvorin'], { teinte: '#fbbf24', motif: 'mains' }),

  E(206, 'Houlette de Solenn', 'merveilleux', 'baton', 'charges', ch(7, 'aube', '1d6+1'), true,
    'Aura de calme 9 m (avantage vs charme et peur). 7 charges : soin de groupe (3), purifier (2), renvoyer un démon (2). Chaque usage : 1 chance sur 10 de fêlure',
    "La crosse de berger de Solenn, le dieu qui préférait les mots aux épées. Le cristal qui la couronne garde une larme qu'il versa sur la première guerre. Elle chasse les démons comme on chasse des loups, mais une fêlure court dans sa pierre : à trop la presser, une porte s'ouvre de l'autre côté.",
    [ef('protection', 'aura de calme 9 m : avantage contre charme et peur'), ef('soin', 'soin de groupe'), ef('sort', 'purification'), ef('controle', 'renvoi des démons à 1 km'), ef('malediction', 'fêlure : 1 chance sur 10 d\'ouvrir une brèche')],
    ['radiant'], ['artefact', 'sacre', 'solenn'], { teinte: '#fde68a', motif: 'cristal' }),

  E(214, 'Grimoire des Abîmes de Vharelle', 'merveilleux', 'livre', 'charges', ch(8, 'aube', '1d8'), 'lanceur de sorts',
    'Piège un démon dans ses pages (CHA DD 19). 8 charges : cercle de garde (1), pacte (2), appel d\'un démon lié (3). Repos long : un captif tente la possession',
    "Vharelle, la mère des sorcières, nomma chaque démon qu'elle rencontra, puis les enferma un par un dans ce livre relié de cuir écailleux. Les pages griffées se tournent seules la nuit. Celui qui le lit commande aux prisonniers… tant qu'aucun ne trouve la phrase qui lui ouvre la porte de son esprit.",
    [ef('controle', 'emprisonner un démon (CHA DD 19)'), ef('protection', 'cercle de garde'), ef('sort', 'pacte infernal'), ef('invocation', 'démon captif lié'), ef('malediction', 'tentative de possession à chaque repos long')],
    ['ombre', 'feu'], ['artefact', 'maudit', 'demon', 'vharelle'], { teinte: '#f43f5e', motif: 'griffes' }),

  E(215, 'Mâchoire de Kaldhur', 'merveilleux', 'collier', 'charges', ch(1, 'lune'), true,
    'Collier de 9 dents. Implanter une dent : pouvoir permanent tiré au sort (+1 caractéristique, sort, résistance…) et une marque. 1/lune : morsure-écho 6d6',
    "Kaldhur, le prêtre-roi au sourire terrible, s'arracha une dent pour chaque secret qu'il volait. Ses neuf dents pendent à ce cordon de tendon. Celui qui s'en fait poser une dans la bouche gagne un fragment de son savoir, et une part de sa faim : la mâchoire n'est jamais rassasiée.",
    [ef('bonus_carac', 'dent implantée (au hasard)', 1), ef('sort', 'chaque dent offre un sort'), ef('resistance', 'selon la dent'), ef('degats', 'morsure-écho 6d6, 1/lune'), ef('malediction', 'chaque dent laisse une marque et une faim')],
    ['necrotique', 'psychique'], ['artefact', 'maudit', 'kaldhur'], { teinte: '#e7e5e4', motif: 'dents' }),

  E(229, 'Parjure, lame de Sérak', 'arme', 'epee', 'charges', ch(3), true,
    'Épée longue +2, critique sur 18-20, +2d12 contre les morts-vivants, +1d8 initiative. 3/aube : foudre, parole d\'autorité, coup fatal. Doit boire le sang',
    "Sérak forgea cette lame pour servir une liche, puis la retourna contre son maître. Depuis, l'épée pense, juge et réclame : tirée du fourreau, elle doit goûter le sang avant la fin de la minute, ou elle impose sa volonté à celui qui la tient. Elle hait Ulthaar plus que tout au monde.",
    [ef('bonus_attaque', null, 2), ef('bonus_degats', null, 2), ef('utilitaire', 'critique sur 18-20'), ef('degats', 'morts-vivants +2d12'), ef('bonus', 'initiative', 8), ef('sort', 'foudre, parole d\'autorité, coup fatal'), ef('malediction', 'doit boire le sang sous 1 min (CHA DD 16)')],
    ['foudre'], ['artefact', 'sentient', 'maudit', 'serak', 'ulthaar'], { teinte: '#60a5fa', motif: 'sang' }),

  E(275, 'Colosse de Tharmen', 'merveilleux', 'figurine', 'charges', ch(1, 'semaine'), true,
    'Figurine de fer. 1/semaine : devient un colosse de 6 m pour 8 h (CA 20, 250 PV, poings 4d10) ; sans ordre, il garde le lieu et frappe tout intrus',
    "Tharmen, seigneur de guerre des géants, fit sculpter un gardien à sa propre ressemblance, puis le fit réduire à la taille d'une main pour l'emporter partout. Posée au sol, la figurine grandit dans un fracas de rouages et se dresse, plus haute qu'une maison, prête à défendre son maître.",
    [ef('invocation', 'colosse de fer 6 m, 8 h'), ef('degats', 'poings 4d10'), ef('protection', 'garde le lieu sans ordre')],
    ['force', 'terre'], ['artefact', 'construct', 'geant', 'tharmen'], { teinte: '#94a3b8', motif: 'rouages' }),

  E(281, 'Hache des Rois de Forge-Monts', 'arme', 'hache', 'charges', ch(2), true,
    'Hache +2 lançable, revient. Tranche un membre sur 20. 1/aube : élémentaire de pierre, ou traverser la roche. Non-nain : se change en nain en 9 jours',
    "Les rois de Forge-Monts se la transmettent depuis la première mine. Elle connaît chaque veine de la montagne : son porteur entend la pierre, voit dans le noir, ne craint plus le poison. Mais elle n'aime que les nains, et façonne patiemment ceux qui ne le sont pas jusqu'à leur ressembler.",
    [ef('bonus_attaque', null, 2), ef('bonus_degats', null, 2), ef('utilitaire', 'lancée, revient en main'), ef('degats', 'tranche un membre sur un 20'), ef('invocation', 'élémentaire de pierre, 1/aube'), ef('deplacement', 'traverser la roche, 1/aube'), ef('immunite', 'poison (nain lié)'), ef('malediction', 'non-nain : devient nain en 9 jours')],
    ['terre'], ['artefact', 'nain', 'forge-monts'], { teinte: '#f59e0b', motif: 'runes' }),

  E(290, 'Heaume des Mille Promesses', 'merveilleux', 'casque', 'charges', ch(5, 'aube', '1d4+1'), true,
    'Avantage Perspicacité et Tromperie. 5 charges : changer de taille (1), voir les fils du destin (2), éclat de prophétie 5d6, DEX DD 17 (2)',
    "Ghorvald, le père de tous les géants, offrit ce heaume au fils qui n'avait encore rien accompli. Ses huit faces montrent chacune un avenir possible. Le porteur y lit les mensonges des autres et le sien, et le heaume lui souffle ce qu'il pourrait devenir s'il osait.",
    [ef('bonus', 'Perspicacité et Tromperie (avantage)'), ef('sort', 'agrandissement ou rapetissement'), ef('detection', 'fils du destin'), ef('degats', 'éclat de prophétie 5d6, DEX DD 17')],
    ['psychique', 'radiant'], ['artefact', 'geant', 'ghorvald', 'divination'], { teinte: '#c084fc', motif: 'facettes' }),

  E(295, 'Herminette de Ghorvald', 'arme', 'hache', 'charges', ch(1), true,
    'Arme +2 à deux mains, 2d12 tranchants. 1/aube : remodeler 30 m de terrain (collines, fossés, murs) ou façonner un objet fini d\'un bloc de matière',
    "L'outil avec lequel Ghorvald, le père des géants, aurait taillé les vallées. La lame d'adze est assez large pour fendre un tronc d'un seul coup, et ceux qui la manient sentent le sol obéir sous leurs pieds comme de l'argile fraîche.",
    [ef('bonus_attaque', null, 2), ef('degats', '2d12 tranchants'), ef('utilitaire', 'remodeler le terrain, 30 m'), ef('utilitaire', 'façonner un objet fini')],
    ['terre'], ['artefact', 'geant', 'ghorvald'], { teinte: '#a8a29e', motif: 'terre' }),

  E(312, 'Codex de la Nuit Écrite', 'merveilleux', 'livre', 'charges', ch(1), true,
    'Après 60 h d\'étude : +2 à une caractéristique, −2 à une autre. 1/aube : domination (SAG DD 17). Corrompt ; disparaît sans acte cruel en 9 jours',
    "Personne ne sait qui écrivit ces pages d'encre noire, mais chaque mot y est vivant et cruel. Le lecteur y trouve des vérités qui rendent fort et une langue, le Verbe-Nuit, qui brûle la bouche et l'esprit. Le livre réclame des actes : s'il n'en voit pas, il s'en va trouver un lecteur plus docile.",
    [ef('bonus_carac', 'au choix (max 22)', 2), ef('malediction', '−2 à une autre caractéristique'), ef('controle', 'ordre de l\'Ombre, SAG DD 17'), ef('degats', 'Verbe-Nuit : 3d6 psychiques autour, 1d10 à soi'), ef('malediction', 'corrompt le lecteur ; l\'âme est réclamée à sa mort')],
    ['ombre', 'psychique'], ['artefact', 'maudit', 'livre'], { teinte: '#a78bfa', motif: 'encre' }),

  E(313, 'Codex de l\'Aube Écrite', 'merveilleux', 'livre', 'permanent', null, 'créature bonne',
    'Après 60 h d\'étude : SAG +2 (max 22). Vos sorts de soin et de protection montent d\'un niveau. Halo 6 m : démons et morts-vivants ont désavantage contre vous',
    "Le jumeau lumineux du Codex de la Nuit, écrit dit-on par les disciples de Solenn. Ses lettres d'or ne se lisent qu'au cœur pur ; un lecteur malveillant y brûle comme un papier sec. Le porteur marche entouré d'une lueur douce qui rassure les siens et fait reculer les ombres.",
    [ef('bonus_carac', 'SAG (max 22)', 2), ef('sort', 'soins et protections +1 niveau'), ef('protection', 'démons et morts-vivants : désavantage contre vous'), ef('bonus', 'Persuasion (avantage)'), ef('degats', 'lecteur malveillant : 20d6 radiants')],
    ['radiant'], ['artefact', 'sacre', 'solenn', 'livre'], { teinte: '#fde047', motif: 'lumiere' }),

  E(341, 'Mortier et Pilon de Grand-Mère Krevna', 'merveilleux', 'mortier', 'charges', ch(10), true,
    'Pilon = bâton +2, 10 charges (2 max par coup, +1d10 force chacune). Le mortier vole (24 m) et broie 3d10. 1 voyage/semaine jusqu\'à 1 000 km',
    "Grand-Mère Krevna, la sorcière des forêts noires, ne marche jamais : elle file à travers le ciel dans ce mortier de chêne cerclé de fer, ramant avec son pilon. Le mortier écrase ce qu'on y jette, os ou pierre, et le pilon cogne comme un tronc d'arbre. Ils ne se quittent jamais longtemps.",
    [ef('bonus_attaque', 'pilon', 2), ef('degats', 'force +1d10 par charge'), ef('deplacement', 'vol du mortier, 24 m'), ef('degats', 'broyage 3d10'), ef('deplacement', 'voyage de 1 000 km, 1/semaine')],
    ['force'], ['artefact', 'sorciere', 'krevna'], { teinte: '#84cc16', motif: 'chene' }),

  E(348, 'Œil et Main d\'Ulthaar', 'merveilleux', 'relique', 'charges', ch(7, 'aube', '1d4+3'), true,
    'Œil : vision lointaine, regard qui désintègre. Main : FOR 20, toucher glacé, saut d\'ombre. 7 charges. Les deux liés : 1 vœu/lune. Coûte un œil et une main',
    "Ulthaar, la liche qui gardait tous les secrets, laissa derrière lui un œil et une main desséchés. Pour s'en servir, il faut s'arracher les siens. L'œil voit au travers des murs et des mensonges ; la main frappe avec une force de pierre. Chaque usage rapproche le porteur de la liche, qui attend son retour.",
    [ef('vision', 'clairvoyance, voit l\'invisible'), ef('degats', 'regard désintégrant'), ef('bonus_carac', 'FOR 20'), ef('degats', 'toucher glacé 4d8'), ef('deplacement', 'saut d\'ombre, 30 m'), ef('sort', 'vœu, 1/lune (les deux liés)'), ef('malediction', 'mutilation ; 1 chance sur 20 par sort de perdre son âme')],
    ['necrotique', 'froid'], ['artefact', 'maudit', 'ulthaar'], { teinte: '#4ade80', motif: 'oeil' }),

  E(351, 'Orbe des Wyrms Captifs', 'merveilleux', 'orbe', 'charges', ch(6, 'aube', '1d4+2'), true,
    'Appel des dragons à 50 km (pas forcément amicaux). 6 charges : soins (2), clarté du jour (1), garde contre la mort (2), vision lointaine (2). Lien : CHA DD 16',
    "Les anciens mages qui défirent Nyrkhalé emprisonnèrent l'essence d'un grand dragon dans cette sphère de cristal fumé. Elle appelle tous ses semblables à des lieues à la ronde : ils viennent, furieux ou soumis. Celui qui la tient doit lutter contre la volonté du wyrm prisonnier, qui veut être libre.",
    [ef('controle', 'appel des dragons, 50 km'), ef('soin', 'soins'), ef('sort', 'clarté du jour'), ef('protection', 'garde contre la mort'), ef('vision', 'vision lointaine'), ef('malediction', 'lien : CHA DD 16 ou charmé par le wyrm')],
    ['feu', 'froid', 'foudre', 'acide', 'poison'], ['artefact', 'dragon', 'nyrkhale'], { teinte: '#fb7185', motif: 'wyrm' })
];
