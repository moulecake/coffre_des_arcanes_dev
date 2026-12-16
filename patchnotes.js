// ============================================================
// PATCHNOTES — à compléter à chaque nouvelle version (la plus récente EN PREMIER).
// Format : { v: 'X.Y.Z', fold: true (facultatif : entrée repliée par défaut), name: 'Titre', date: 'AAAA-MM-JJ', gift: 'texte du cadeau (facultatif)',
//            sections: [ { t: 'Titre de section', items: ['**Mot clé** : texte', ...] } ] }
// `**gras**` est pris en charge. Le patchnote de PATCHNOTES[0] s'affiche une fois à chaque joueur (après connexion), puis reste consultable via Menu › Patchnote.
// Changer PATCHNOTES[0].v suffit à le réafficher à tout le monde (penser à aligner CURRENT_VERSION de script.js et CACHE_NAME de sw.js).
// ============================================================
const PATCHNOTES = [
  {
    v: '2.a3.80', name: 'Un seul coffre, plusieurs appareils', date: '2026-12-16',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: 'Ordinateur et téléphone', h: 'La même partie, partout', items: [
        '**Clés** : une même recharge ne compte plus deux fois quand vous changez d\'appareil, et une clé gagnée n\'est plus perdue.',
        '**Éther, Sagesse et micro-fragments** : les gains de chaque appareil s\'additionnent au lieu de s\'écraser.',
        '**Ouverture puis fermeture rapide** : le coffre ouvert est compté une seule fois.',
        '**Hors connexion** : vous jouez normalement, tout se remet d\'accord au retour du réseau.'
      ] }
    ]
  },
  {
    v: '2.a3.79', fold: true, name: 'Les visites guidées', date: '2026-12-15',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: 'Donjons', h: 'Visites guidées', items: [
        '**Visite de l\'Académie** : un mauvais bouton ne bloque plus l\'essai guidé, seul l\'élément demandé répond.',
        '**Visite de l\'Arène** : Maître Brannoc vous accueille bien à votre première venue, même si l\'autre visite n\'est pas finie.',
        '**Registre de la Tour** : l\'inscription marche pour tous les mages, avec ou sans école, même très équipés.',
        '**Vos choix** : une seule fenêtre pour la mesure d’audience et, à part, l’accord pour que l’Académie cite votre pseudo dans ses annonces (Menu › Options).'
      ] }
    ]
  },
  {
    v: '2.a3.77', fold: true, name: 'Les retouches du lancement', date: '2026-12-15',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: 'Téléphone', h: 'Testé sur un vrai appareil', items: [
        '**Inclinaison des cartes** : elle marche de nouveau, et dans le bon sens, sur les versions récentes de Chrome Android.',
        '**Grimoire** : plus de débordement de l\'écran, boutons du haut sur une seule ligne, messages du bas bien cachés.',
        '**Fausse alerte retirée** : « Apprentissage des sorts remis à zéro » ne s\'affiche plus quand rien n\'est perdu.'
      ] }
    ]
  },
  {
    v: '2.a3.76', fold: true, name: 'La visite de l\'Archimage', date: '2026-12-11',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: 'Grimoire', h: 'Une visite guidée, enfin !', items: [
        '**Archimage Blanchefleur** : à votre prochaine visite du Voile & du Grimoire, elle vous fait le tour : Voile, surchauffe, Grimoire, auxiliaires et paliers, sorts, fragments, Académie, examens, écoles, decks et gains de personnalisation.',
        '**À revoir** : bouton « ? » › « Revoir la visite guidée ».',
        '**Paliers mieux expliqués** : le bouton montre l\'effet actuel → après achat (les paliers se cumulent), et le Lexique détaille le calcul.'
      ] }
    ]
  },
  {
    v: '2.a3.75', fold: true, name: 'Les paliers des auxiliaires', date: '2026-12-11',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: 'Grimoire', h: 'Des paliers à acheter', items: [
        '**Auxiliaires** : les « bâtiments » du Voile et du Grimoire s\'appellent désormais les auxiliaires.',
        '**Paliers achetés** : sous chaque auxiliaire, une ligne de 8 paliers (10, 25, 50, 100 : effet ×2 ; 150, 200, 250, 300 : effet ×1,5). Un palier atteint se met à pulser : il faut l\'acheter pour profiter de son effet. Le précédent est obligatoire.',
        '**Aucune perte** : les paliers 10 à 100 déjà atteints sont offerts.',
        '**On continue de monter** : acheter des auxiliaires reste possible sans acheter le palier.'
      ] }
    ]
  },
  {
    v: '2.a3.74', fold: true, name: 'Le rythme du mercredi', date: '2026-12-11',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '📅 Nouveau calendrier des Donjons', h: 'Tout se renouvelle le mercredi à 5 h (heure de Paris).', items: [
        '**Chapitres, Fléau de l’Antre, Registre, Commandes de la semaine** : remise à zéro chaque mercredi à 5 h.',
        '**Chapitre 1** : allongé jusqu’au mercredi 23 décembre.',
        'Le quotidien (Fosse, essais, commandes du jour) se renouvelle toujours à minuit.'
      ] }
    ]
  },
  {
    v: '2.a3.73', fold: true, name: 'Patchnote allégé', date: '2026-12-11',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '📜 Les nouveautés en un coup d’œil', h: 'Des titres courts, et le détail derrière « Lire plus ».', items: [
        'Les anciennes versions sont rangées dans « Versions précédentes ».'
      ] }
    ]
  },
  {
    v: '2.a3.72', fold: true, name: 'Ouverture fluide', date: '2026-12-11',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🗝️ Coffre', items: [
        '**Ouverture plus fluide**, surtout sur téléphone : effets et sons allégés, sans rien perdre du spectacle.'
      ] }
    ]
  },
  {
    v: '2.a3.71', fold: true, name: 'Le suspense', date: '2026-12-11',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🗝️ Ouverture du Coffre', items: [
        '**Plus de suspense** : la charge dure un peu plus longtemps et monte bien plus haut avant le choc.',
        '**Son originel** : Personnalisation › Son d’ouverture permet de retrouver le son des débuts.',
        '**Ouvrir le coffre** vous fait signe dès que des clés sont disponibles.'
      ] }
    ]
  },
  {
    v: '2.a3.70', fold: true, name: 'L’ouverture', date: '2026-12-11',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🗝️ Ouverture du Coffre', items: [
        '**La carte jaillit du coffre** : l’objet apparaît directement en grand, avec sa vraie carte, ses rayons et ses étincelles aux couleurs de sa rareté.',
        '**Nouveaux sons** : charge, choc et révélation bien plus amples (l’écran blanc reste !).',
        '**Ensuite** : fermez la carte, puis « Ouvrir un autre coffre », désormais bien visible.'
      ] }
    ]
  },
  {
    v: '2.a3.69', fold: true, name: 'Le hall du Coffre', date: '2026-12-11',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🗝️ Coffre', items: [
        '**Nouvelles icônes** : coupe des champions, besace, grimoire et porte des Donjons.',
        '**Ouvrir le coffre** : le bouton se réactive dès qu’une clé arrive (Grimoire, Donjons, recyclage), et vous fait signe quand des clés vous attendent.'
      ] },
      { t: '🏰 Donjons', items: [
        '**Livret et Registre** : votre seconde école apparaît à côté de votre spécialité.'
      ] }
    ]
  },
  {
    v: '2.a3.68', fold: true, name: 'La seconde école', date: '2026-12-11',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '📜 Grimoire', items: [
        '**Écoles** : touchez n’importe quelle école pour consulter ses bonus, même après avoir choisi la vôtre.',
        '**Seconde école** : après l’examen IV, le bouton de spécialité ouvre directement son choix (bonus à 50 %, apparences du Coffre).',
        '**Examen V** : il faut désormais avoir choisi sa seconde école.'
      ] },
      { t: '🏰 Donjons', items: [
        '**Seconde école** : +2 aux épreuves de cette école (votre spécialité garde l’avantage).',
        '**Apparences** : dé et bannière aux couleurs de votre seconde école.'
      ] }
    ]
  },
  {
    v: '2.a3.67', fold: true, name: 'Vos choix', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🍪 Mesure d’audience', items: [
        '**À votre choix** : un bandeau vous demande si nous pouvons compter les visites de façon anonyme. Sans publicité ; rien n’est activé si vous refusez.',
        '**Changer d’avis** : « Gérer les cookies » en bas de chaque page, ou Menu › Options.'
      ] },
      { t: '✦ Retouches', items: [
        '**Connexion** : le logo Google est bien aligné avec le texte.',
        '**Mentions légales** allégées.'
      ] }
    ]
  },
  {
    v: '2.a3.66', fold: true, name: 'Vos retours', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🔄 Synchronisation PC / mobile', items: [
        '**Grimoire** : l’Éther, la Sagesse et les micro-fragments ne repartent plus en arrière quand on passe d’un appareil à l’autre ; vos clics et gains hors ligne sont bien enregistrés.',
        '**Coffre** : plus de clés offertes en double quand on change d’appareil.'
      ] },
      { t: '📜 Grimoire', items: [
        '**Rang 6** : l’examen V donne enfin son 6ᵉ emplacement de sort.',
        '**Diplôme** : il ne se déroule plus deux fois.'
      ] },
      { t: '🗝️ Coffre', items: [
        '**Bouton Menu** plus grand et plus visible.',
        '**Filtre « Doublons »** : tous vos objets en double, triple et plus.',
        '**Cartes** : elles bougent aussi en tenant le téléphone debout.',
        '**Inventaire** : effet de rebond en bout de liste sur mobile.',
        '**Clé du Grimoire** : plus de clé fantôme en haut à gauche.'
      ] },
      { t: '🌙 Et aussi', items: [
        '**Donjons** : le Mode optimisé prend la lune du Grimoire ; mentions légales en bas de page.',
        '**Accueil** refait, **Conditions d’utilisation** et **Confidentialité** mises à jour.'
      ] }
    ]
  },
  {
    v: '2.a3.65', fold: true, name: 'Plus fluide, plus sûr', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '⚡ Fluidité des Donjons', items: [
        '**Mode optimisé** : un bouton ⚡ dans l’en-tête des Donjons (même réglage que le Coffre et le Grimoire) coupe toutes les animations décoratives.',
        '**Défis** : seules les scènes visibles s’animent (portes non choisies et décors hors de l’écran en pause).',
        '**Allègements** : texte des dialogues, états de combat, trophées et surbrillances moins gourmands.'
      ] },
      { t: '🛡️ Sécurité', items: [
        '**Fiches des autres joueurs** (Registre, Arène, historique des duels) : tout est vérifié avant l’affichage.',
        '**Arène** : au plus 5 défenses comptées par attaquant et par jour pour la cote.'
      ] }
    ]
  },
  {
    v: '2.a3.64', fold: true, name: 'Maître Brannoc', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '⚔️ Visite de l’Arène', items: [
        '**Maître Brannoc Sang-de-Fer**, Maître d’armes des Joutes, vous accueille à votre première visite de l’Arène : tranche, cote, Insignes, style de défense, déroulé d’un duel, Observer, Arsenal du Comptoir.',
        '**Lexique › Tutoriel** : revoir la visite de l’Académie (Maîtresse Évelyne) ou celle de l’Arène (Maître Brannoc).',
        '**Lexique** : Résilience, Pénétration, Garde et Élixir de joute.'
      ] }
    ]
  },
  {
    v: '2.a3.63', fold: true, name: 'Comprendre ses coups', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '📖 Aide', items: [
        '**Choix d’un objet** : le bouton « ? » explique ce que donne l’emplacement (ATQ, dé de dégâts, DEF, JdS, PV…).',
        '**Lexique** : une recherche, et les fiches « Attaque » et « Attaque spéciale ».',
        '**Tutoriel** : l’onglet Aide devient Tutoriel, pour revoir la visite de l’Académie.'
      ] },
      { t: '⚔️ Combats', items: [
        '**La Fosse** affiche aussi ses chiffres sur chaque action (toucher, dégâts, point faible, résistance, soin).',
        '**Comptoir › Arène** : l’huile ointe prend la forme d’une goutte.'
      ] }
    ]
  },
  {
    v: '2.a3.62', fold: true, name: 'Retours de jeu', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🛠️ Corrections', items: [
        '**La Fosse** : le combat démarre de nouveau (il restait bloqué, seule la musique se lançait).',
        '**Expédition** : une créature albinos n’est plus annoncée dans le texte avant son apparition.'
      ] },
      { t: '🧙 Mage', items: [
        '**Choix d’un objet** : le badge H (à harmoniser) est sur l’image, et un objet déjà porté ailleurs (l’autre main, l’autre anneau, la besace) est signalé.',
        '**Traits** : chaque bulle indique combien d’objets portent ce trait (×2, ×3…) ; touchez-la pour les mettre en lumière.',
        '**Équipements enregistrés** : bonus, dé et traits de chaque objet, comme pour l’équipement porté.',
        '**Boîtes Fosse et Arène** : elles suivent le curseur Donjon / Fosse / Arène (trait de prédilection du Registre pour la Fosse, style de défense pour l’Arène).',
        '**Arène** : la goutte de l’huile ointe et le rang de gravure apparaissent sur la poupée.'
      ] },
      { t: '⚔️ Arène et Livret', items: [
        '**Actions chiffrées** : toucher, dégâts, défense et soin réels sur chaque bouton ; Observer est une action gratuite.',
        '**Livret d’Académie** : recto (la Tour) et verso (les Joutes) se distinguent au premier coup d’œil ; le verso n’est plus coupé.'
      ] }
    ]
  },
  {
    v: '2.a3.61', fold: true, name: 'Les saisons des Joutes', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🏆 Arène', items: [
        '**Fin de saison** : à chaque nouvelle saison, votre ligue finale vous vaut un trophée et un sceau au palmarès (Mage › Arène, Livret d’Académie).',
        '**Récompenses** (5 duels joués) : Insignes, puis selon la ligue les titres « Lame d’Argent », « Champion d’Or des Joutes », « Arcaniste des Joutes », le dé « Éther » et l’« Étendard du Champion ».',
        '**Nouvelle saison** : la cote repart à mi-chemin de 1 000, les compteurs à zéro.'
      ] }
    ]
  },
  {
    v: '2.a3.60', fold: true, name: 'Le Comptoir des Joutes', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '⚒️ Comptoir › Arène', items: [
        '**Nouvel onglet « Arène » au Comptoir** : la forge des Joutes, où l’on paie en Insignes.',
        '**L’Arsenal** : une case par emplacement (main, main gauche, armure, anneaux, amulette, cape, ceinture). Touchez-en une pour la travailler.',
        '**Gravures (rangs I à V)** : définitives, elles comptent aussi en défense. Chaque case a son effet : saignement, riposte, cuirasse, vivacité, élixir renforcé, œil de joute (zone dorée plus large)… Pour monter d’un rang, on rend l’ancienne gravure et on paie la différence.',
        '**Huiles (rangs I à V)** : achetées à n’importe quel rang, elles s’ajoutent à la gravure pendant 3 duels, en attaque seulement.',
        '**Élixir de joute** (PO ou Insignes) : 3d6+4 PV au lieu de 2d6+3, pour le duel où vous l’emportez.',
        '**Apparences des Joutes** : teinte de dé, fanion et titre, rares et chères.'
      ] }
    ]
  },
  {
    v: '2.a3.59', fold: true, name: 'La musique des Joutes', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🎺 Arène', items: [
        '**Nouvelle musique de duel** : une fanfare de joute, plus vive que celle de la Fosse, qui accélère à chaque manche.'
      ] },
      { t: '⚔️ Arène et Fosse', items: [
        '**Les barres de vie suivent le récit** : elles ne bougent plus qu’au moment où le texte annonce le coup. Fini les PV déjà perdus pendant l’initiative ou la manche suivante dévoilée trop tôt.',
        '**Observer l’adversaire** : des phrases plus claires quand vous lisez (ou manquez) son prochain coup.'
      ] }
    ]
  },
  {
    v: '2.a3.58', fold: true, name: 'Combats bien synchronisés', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '⚔️ Arène et Fosse', items: [
        '**Les barres de vie suivent le récit** : elles ne bougent plus qu’au moment où le texte annonce le coup. Fini les PV déjà perdus pendant l’initiative ou la manche suivante dévoilée trop tôt.',
        '**Observer l’adversaire** : des phrases plus claires quand vous lisez (ou manquez) son prochain coup.'
      ] }
    ]
  },
  {
    v: '2.a3.57', fold: true, name: 'Plus d’adversaires à l’Arène', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '⚔️ Arène', items: [
        '**Tant que peu de mages sont inscrits**, la liste de l’Arène montre tous les adversaires, des plus proches de votre tranche aux plus éloignés.'
      ] }
    ]
  },
  {
    v: '2.a3.56', fold: true, name: 'Outils de test du PTU', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🧪 Version de test', items: [
        '**Recharges de combat remises à zéro** : les testeurs peuvent désormais remettre à zéro, pour tous les joueurs du PTU, les essais de l’Expédition, les entrées de la Fosse et les duels de l’Arène. Chacun le reçoit à sa prochaine visite.'
      ] }
    ]
  },
  {
    v: '2.a3.55', fold: true, name: 'L’Arène ouvre ses portes', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '⚔️ Les Joutes de l’Académie', items: [
        '**L’Arène est ouverte** (Défis) : affrontez le mage d’un autre joueur, piloté par l’Académie. **Trois manches, deux gagnantes.**',
        '**Choisissez votre style de défense** (Fougueux, Prudent ou Retors) : c’est ainsi que l’Académie pilotera votre mage quand on vous défiera. Modifiable dans Mage › Arène. **On ne perd jamais rien en défense.**',
        '**Observer l’adversaire** (un tour sur deux) : son prochain coup apparaît dans un anneau qui se resserre. Touchez la bonne parade dans la zone dorée pour le contrer. Attention : trop d’hésitations peuvent vous faire perdre votre tour.',
        '**Cote et Insignes** : 5 duels par jour, entrée en PO ou en Insignes. Chaque duel rapporte des Insignes (plafond par semaine) ; votre cote monte ou descend selon vos victoires.',
        '**Livret** : son verso montre désormais votre cote, votre ligue et vos défenses tenues.'
      ] }
    ]
  },
  {
    v: '2.a3.54', fold: true, name: 'Apparence du mage', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🎨 Apparence', items: [
        '**Nouvelle section « Apparence »** dans Mage, sous l’équipement : votre **dé**, votre **bannière** et votre **titre**.',
        '**À débloquer** : en Fosse (Braise, Givre, Astre, titres d’Adepte à Archimage), à l’Antre (Pourfendeur de Fléau)… Touchez « À débloquer » pour voir comment obtenir chaque apparence.',
        '**Visibles par tous** : bannière et titre apparaissent sur votre Livret d’Académie et sous votre nom en combat.'
      ] }
    ]
  },
  {
    v: '2.a3.53', fold: true, name: 'Saignements et brûlures', date: '2026-12-10',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🩸 États', items: [
        '**Vos armes laissent des traces** : quand elles touchent, elles ont une petite chance (10 à 25 % selon la rareté) d’infliger un état, selon leur élément ou leur forme.',
        '**Saignement, brûlure, poison** blessent à chaque tour ; **étourdissement** donne le désavantage au prochain coup ; **affaiblissement** réduit les dégâts.',
        '**Une créature qui résiste** à l’élément de votre arme y échappe. Les pastilles sur l’ennemi montrent les tours restants ; tout est expliqué dans le Lexique.'
      ] }
    ]
  },
  {
    v: '2.a3.52', fold: true, name: 'Outils de test', date: '2026-12-02',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🛠️ Version de test', items: [
        '**Outils MJ** (comptes testeurs seulement) : calendrier, entrées illimitées, dés truqués, Fosse, Antre, bourse, et un bouton pour remettre les stats de test.',
        '**Un nouveau bêta-testeur** rejoint la version de test.'
      ] }
    ]
  },
  {
    v: '2.a3.51', fold: true, name: 'La Fosse se mérite', date: '2026-12-02',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '⚔️ La Fosse', items: [
        '**Niveaux à débloquer** : vaincre un niveau ouvre le suivant (Novice → Adepte → Maître → Archimage). Un avertissement prévient si votre Puissance est bien en dessous de celle conseillée.',
        '**Compagnons à votre mesure** : seuls les mages dont la Puissance convient au niveau peuvent être recrutés (les autres sont grisés, avec la raison).',
        '**Trop fort pour le niveau ?** Vous pouvez y aller, mais vos compagnons mages ne seront ni payés ni notés.',
        '**Notez vos compagnons** : +5 PO par note (6 notes payées par jour). En sortant sans avoir noté, la Fosse vous le rappelle. Le nombre de votes s’affiche à côté de la note.'
      ] }
    ]
  },
  {
    v: '2.a3.50', fold: true, name: 'Recruter un compagnon', date: '2026-12-02',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🛠️ La Fosse, plus claire', items: [
        '**Recruter un compagnon** : un seul bouton par place d’allié ouvre la liste des mages du Registre (gratuits) et des étudiants de l’Académie (payés à l’entrée du combat), avec recherche et filtres.',
        '**Bouton retour ‹** : dans les fenêtres ouvertes l’une après l’autre (Registre, Livret…), il ramène à la précédente ; la croix ferme tout.',
        '**Partager** : seulement depuis votre propre Livret.',
        '**Entrer / Sortir** : les boutons de la Fosse portent des noms plus simples.'
      ] }
    ]
  },
  {
    v: '2.a3.49', fold: true, name: 'Petits réglages du Registre', date: '2026-12-02',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🛠️ Réglages', items: [
        '**Version de test** : un nouveau compte de test rejoint le PTU pour éprouver le Registre de la Tour à plusieurs.'
      ] }
    ]
  },
  {
    v: '2.a3.48', fold: true, name: 'Le Registre de la Tour', date: '2026-12-02',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '📜 Nouveauté : le Registre de la Tour (La Fosse)', items: [
        '**Engagez de vrais mages** : votre équipe peut accueillir le mage d’un autre joueur (gratuit), à la place d’un étudiant soudoyé.',
        '**Inscription chaque semaine** : pour descendre dans la Fosse, inscrivez votre mage au Registre et choisissez son trait de prédilection. Chaque jour où il est engagé vous rapporte 1 fragment (puis quelques PO).',
        '**Le Livret d’Académie** : la carte d’identité de chaque mage (Puissance, notes ★, équipement à inspecter, combats comme Meneur ou Allié), à retourner, à mettre en favori et à partager (texte brut ou Discord).',
        '**Notes** : après un combat, notez les mages engagés (de 1 à 5 étoiles).',
        '**Démotivé** : un mage qui ne vient pas pendant 24 h perd 15 % quand il est engagé. Une visite suffit à le remotiver !'
      ] }
    ]
  },
  {
    v: '2.a3.47', fold: true, name: 'La Fosse, plus lisible', date: '2026-12-02',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🛠️ Améliorations', items: [
        '**Entrées du jour** : un compteur clair (3 par jour, tous niveaux confondus). Une fois les 3 utilisées : l’entraînement infini (illusion, sans gain).',
        '**Gains** : seule la 1re entrée du jour compte pour la relique de l’Antre ; à l’entraînement, les gains sont barrés.',
        '**Bulle de texte** : sa hauteur ne bouge plus pendant le combat.'
      ] }
    ]
  },
  {
    v: '2.a3.46', fold: true, name: 'La Fosse ouvre ses grilles', date: '2026-12-01',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '⚔️ Nouveauté : La Fosse (onglet Défis)', items: [
        '**Une menace par jour** : chaque jour, un boss différent attend au fond de la Fosse, avec sa stratégie du jour (une mécanique par phase).',
        '**En équipe de trois** : vous et deux alliés. Pour l’instant, deux étudiants se laissent soudoyer ; le Registre de la Tour (engager le mage d’un autre joueur) arrive bientôt.',
        '**Quatre niveaux**, de Novice à Archimage. Votre **Puissance** (onglet Mage) ouvre les niveaux ; le **Voile égalisateur** ramène les alliés trop forts au niveau choisi.',
        '**Un vrai combat au tour par tour** : l’initiative décide de l’ordre, le boss annonce son prochain coup. Vous jouez votre mage (attaquer, protéger, soigner, attaque spéciale qui se recharge sur un 6) et donnez des ordres à vos alliés… qui peuvent préférer leur stratégie. Trois phases, une musique de combat et un récapitulatif à la fin.',
        '**L’Égide** : l’entrée se paie en PO, mais vos objets ne partent pas en recharge. **3 entrées par jour**, tous niveaux confondus, avec des gains qui diminuent ; ensuite, un **entraînement** gratuit (sans récompense) pour tester vos équipements.',
        '**Trophées** : en Maître (parfois) et en Archimage (première victoire de la semaine), un sceau du boss rejoint votre collection.',
        '**Mes équipements** : rangez-les par catégorie (Donjon, Fosse, Arène) ; chaque catégorie garde son dernier équipement porté. Filtres de rareté cumulables et filtre des objets harmonisés (H).',
        '**L’Antre** compte désormais vos jours de Fosse pour la relique légendaire.'
      ] }
    ]
  },
  {
    v: '2.a3.45', fold: true, name: 'Correctif : pages toujours à jour', date: '2026-12-01',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🛠️ Correctif', items: [
        '**Après une mise à jour**, les pages (Coffre, Grimoire, Donjons) se chargent toujours dans leur version la plus récente : fini l’onglet Défis qui restait vide à l’ouverture suivant une mise à jour.'
      ] }
    ]
  },
  {
    v: '2.a3.44', fold: true, name: 'Les Défis : l’Antre s’éveille', date: '2026-12-01',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '⚔️ Nouveauté : l’onglet Défis (Donjons)', items: [
        '**Trois portes** : La Fosse (Menace du jour), L’Antre (Fléau de la semaine) et, de l’autre côté des Joutes, L’Arène. La Fosse et L’Arène sont encore scellées.',
        '**L’Antre** : chaque semaine, un Fléau menace Porto-Libré. Toute l’Académie le combat ensemble : chaque coup porté au Quotidien et sur l’Île Maudite le blesse.',
        '**Le butin du Fléau** : une relique légendaire (parfois chromatique), des clés, des fragments et des PO selon vos coups. Il faut jouer régulièrement : au lancement de la saison, 5 jours sur 7 suffisent.'
      ] }
    ]
  },
  {
    v: '2.a3.43', fold: true, name: 'Correctif : mises à jour plus sûres', date: '2026-12-01',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🛠️ Correctif', items: [
        '**Mises à jour fiables** : l’appli se tient maintenant à jour toute seule en arrière-plan. Un fichier resté ancien lors d’une mise à jour est corrigé dès l’ouverture suivante (les Commandes de l’Académie pouvaient ne pas apparaître).'
      ] }
    ]
  },
  {
    v: '2.a3.42', fold: true, name: 'Les Commandes de l’Académie', date: '2026-12-01',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '📜 Nouveauté : les Commandes de l’Académie', items: [
        '**Le tableau des Tours** : chaque jour, les maîtres de l’Académie (Tour des Bêtes, des Cartes, des Ruines, de ton école, Intendance) affichent 3 commandes à remplir dans les Donjons, contre des pièces d’or.',
        '**Une commande de la semaine**, plus exigeante, rapporte des fragments de clé.',
        '**Une relance gratuite par jour** (↻) pour changer une commande qui ne te plaît pas.',
        '**Le Grimoire compte aussi** : certaines commandes demandent de lancer des sorts au Grimoire.'
      ] },
      { t: '⚡ Confort', items: [
        '**Donjons instantanés** : la page s’ouvre tout de suite avec tes dernières données, puis se met à jour discrètement (petit anneau près du titre).'
      ] }
    ]
  },
  {
    v: '2.a3.41', fold: true, name: 'Correctif : bourse des Donjons', date: '2026-12-01',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🛠️ Correctif', items: [
        '**Bourse à jour** : dans les Donjons, tes fragments et tes pièces d’or s’affichent maintenant tout de suite après une sortie ou un achat (avant, il fallait changer d’onglet).'
      ] }
    ]
  },
  {
    v: '2.a3.40', fold: true, name: 'Les Donjons ouvrent leurs portes', date: '2026-12-01',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '⚔️ Nouveauté : les Donjons', items: [
        '**Un nouveau bouton « Donjons »** sur l’accueil : équipe ton Mage avec les objets de ta collection et pars à l’aventure sur les pontons de Porto-Libré, puis sur l’Île Maudite.',
        '**Trois portes** : l’Entraînement (une illusion de l’Académie, sans conséquence), le Quotidien (une aventure par jour) et l’Île Maudite, sans fin, où l’on rapporte de l’or.',
        '**Des fragments de clé à gagner** : ils rejoignent automatiquement ton Coffre.',
        '**Ton rang et ton école** viennent du Grimoire, et chaque créature rencontrée remplit ton Livre des Monstres.',
        '**Plusieurs exemplaires d’un objet ?** Un objet ne se porte qu’une fois, mais quand l’exemplaire utilisé se recharge (24 h après l’Île Maudite), un autre exemplaire prend le relais. Le temps restant s’affiche pour chaque objet.'
      ] }
    ]
  },
  {
    v: '2.a3.39', fold: true, name: 'Un ciel plus léger', date: '2026-12-01',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '⚡ Fluidité', items: [
        '**Nuit étoilée allégée** : le ciel du Coffre et du Grimoire scintille toujours, mais demande beaucoup moins d’effort à ton appareil. Le Coffre et le Grimoire sont nettement plus fluides sur smartphone.',
        '**Mode optimisé** : nouvelle option dans Menu › Options (et bouton lune dans le Grimoire). Le ciel se fige, les flous disparaissent et les animations décoratives s’arrêtent. Si ton appareil peine, l’appli te le proposera d’elle-même une fois.',
        '**Firefox** : les effets de flou y sont désactivés, car ils ralentissaient fortement le Grimoire. Le reste du décor est inchangé.',
        '**Cartes d’objets** : leurs dessins sont plus légers à afficher, et le Mode optimisé les fige aussi.'
      ] },
      { t: '🗡️ 25 nouveaux objets', items: [
        '**Le catalogue passe à 489 objets** : 25 nouveautés rejoignent les coffres, dont toute une famille d’armes et d’armures d’apprenti à grand maître (+0 à +3).'
      ] },
      { t: '✦ Nouveauté : les objets chromatiques', items: [
        '**Une version chromatique pour chaque objet** : en ouvrant un coffre, l’objet peut tomber dans une version rarissime, nacrée et irisée. Ses pouvoirs sont les mêmes : sa valeur est celle d’une pièce de collection.',
        '**Plus l’objet est rare, plus sa version chromatique a de chances d’apparaître**, et aucun mage n’attend plus de 60 coffres sans en trouver une.',
        '**Une collection à part** : tes chromatiques ont leur onglet « ✦ Chroma » et leur compteur dans l’inventaire. Le classement ne change pas : un chromatique compte comme l’objet normal.',
        '**Cartes en relief** : chaque carte d’objet s’incline doucement en suivant ta souris, ou ton téléphone quand tu le penches. Sur une chromatique, le reflet irisé glisse avec elle.',
        '**Précieux** : un chromatique ne se recycle pas.'
      ] }
    ]
  },
  {
    v: '2.a3.38', fold: true, name: 'Les Objets d’Ashnard', date: '2026-11-29',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '✨ Nouveautés', items: [
        '**464 objets réinventés** : chaque objet magique du Coffre a été entièrement réécrit pour l’univers d’Ashnard, avec un nouveau nom, une nouvelle histoire et de nouveaux pouvoirs. La rareté et l’esprit de chaque objet restent les mêmes.',
        '**Une carte pour chaque objet** : touche un objet de ton inventaire (ou « Voir la carte » à l’ouverture d’un coffre) pour afficher sa carte, avec son dessin, ses charges, ses éléments et sa description.',
        '**Ta collection est intacte** : chaque objet que tu possédais a été remplacé par sa nouvelle version, avec exactement les mêmes quantités. Ne t’étonne pas si les noms ont changé : ce sont bien les tiens.'
      ] }
    ]
  },
  {
    v: '2.a3.37', fold: true, name: 'Correctif : réductions de prix visibles', date: '2026-11-28',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🛠️ Correctif', items: [
        '**Réductions de prix visibles** : quand tes sorts baissent le prix d’un bâtiment (Charme-Personne, Portail Mineur, Mot de Pouvoir…), l’ancien prix apparaît barré avec un badge vert « −N % ». Les réductions fonctionnaient déjà, elles se voient maintenant.',
        '**Rappel** : Charme-Personne et Portail Mineur s’activent **10 minutes** après avoir été équipés (5 min dans leur école de spécialité). Charme-Personne agit sur les bâtiments du Grimoire, pas sur le prix des cours.'
      ] }
    ]
  },
  {
    v: '2.a3.36', name: 'Le PTU fait peau neuve', date: '2026-11-28',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: 'Version de test', items: ['**Nouvelle saison de test** : la base du PTU a été remise à zéro pendant sa fermeture. Tout le monde repart du début, ta progression sur le jeu officiel n’est pas concernée.'] }
    ]
  },
  {
    v: '2.a3.35', name: 'L’Académie des Arcanes', date: '2026-11-27',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🎁 Nouveautés', items: [
        '!!**Remise à zéro du Grimoire** : ta progression du Clicker (Éther, Sagesse, bâtiments, sorts) repart de zéro pour faire place à une nouvelle version corrigée, améliorée et rééquilibrée. Ton inventaire du Coffre, tes clés et tes fragments sont conservés.!!',
        '**L’Académie des Arcanes** : 8 écoles de magie, des examens du rang I au rang V, une spécialité puis une seconde école, un diplôme pour chaque réussite.',
        '**40 sorts** : passifs et actifs, jusqu’à 5 emplacements par panneau, decks nommés avec résumé et carte détaillée de chaque sort, recherche et filtres.',
        '**Barre de sorts** : rang discret sur chaque case ; un toucher rapide affiche le nom et l’effet du sort. Appui long : verrouiller l’emplacement.',
        '**Hors ligne** : bilan détaillé à ton retour, préparation des sorts avant de partir, plafond de 12 heures.',
        '**Lexique** et **Taxe d’adaptation** : touche un mot souligné pour sa définition ; changer ses sorts juste après un effort a un prix.',
        '**Personnalisation** (Profil) : sceau, couleur et halo du coffre, fond et skins de coffre aux couleurs de ton école, à débloquer à l’Académie.',
        '**Coffre de l’Artefact** : recycle un artefact en double pour obtenir un coffre spécial et sa clé, ouvert en priorité : 30 % de chance d’un Artefact, sinon un Légendaire et 1 à 5 fragments de clé.',
        '**Recommencer à zéro** : depuis la fenêtre de spécialité, repars de zéro dans le Clicker si tu veux changer d’école.',
        '**Classement** : l’école de chaque mage s’affiche à côté de son pseudo.',
        '**Support** : un bouton du menu ouvre le serveur Discord du Coffre.'
      ] },
      { t: '🛠 Améliorations', items: [
        '**Confort** : bouton retour (◁) natif, installation de l’application, compteurs collants, Top 10 du classement.',
        '**Surchauffe** revue, raccourcis clavier des sorts (1-5 / 6-9, 0), effets visuels plus lisibles.',
        '**Mobile** : bulles d’examens qui ne débordent plus, clés rangées sur plusieurs lignes quand tu en as beaucoup, ascenseurs aux couleurs du jeu.',
        '**Mentions légales** accessibles depuis le Clicker.',
        '**Nouvelle icône sur iPhone** : l’iPhone garde l’ancienne icône. Pour voir la nouvelle, supprime l’application de ton écran d’accueil puis réinstalle-la depuis le site (Partager › Sur l’écran d’accueil) : ta progression est conservée.'
      ] }
    ]
  },
  {
    v: '2.2.0', name: 'L’Éveil du Grimoire', date: '2026-11-18',
    gift: 'Cadeau de mise à jour : 3 clés offertes !',
    sections: [
      { t: '🎁 Nouveautés', items: [
        '**Le Clicker** (bouton ⚡ GRIMOIRE) : le Voile d’Éther et le Grimoire aux Pages Infinies. Frappe, lis, recrute des serviteurs et rends-toi à l’Académie. Le reste, à toi de le découvrir !',
        '**Fragments de clé** : le Clicker en produit, par ton effort comme tout seul avec le temps. Ils deviennent des clés pour le Coffre, avec une animation quand la clé arrive.',
        '**Notifications** : sois prévenu quand tes clés sont rechargées ou qu’une clé est prête dans le Clicker. Activées par défaut, modifiables dans Menu › Options.',
        '**Options** (Menu) : coupe les sons et les vibrations.',
        '**Correctifs** : de nombreux bugs ont été répertoriés grâce aux alpha-testeurs. Merci à eux !',
        '**Soutien participatif** : si tu veux soutenir le projet, rends-toi sur le bouton « Soutenir le projet » ou dans le nouveau menu aux diverses fonctionnalités.',
        '**Patchnote** : retrouve les nouveautés ici à tout moment.'
      ] },
      { t: '🛠 Améliorations', items: [
        '**Recyclage plus juste** : un doublon rapporte 1 fragment (commun), 2 (peu commun), 3 (rare), 4 (très rare) ou 5 (légendaire).',
        '**Lancement plus rapide** : plus d’écran de connexion à chaque retour.',
        '**Sauvegarde améliorée** : ta collection est protégée si tu joues sur plusieurs appareils ou hors-ligne, avec des copies de secours automatiques.',
        '**Classement** plus léger et plus rapide.',
        '**Anti-autoclic** : le Voile et le Grimoire réagiront.',
        '**Visuels** : de nombreux ajouts et ajustements visuels effectués.'
      ] },
      { t: '🐛 Corrections', items: [
        'Les objets « peu commun » sont à nouveau classés comme tels.',
        'L’installation de l’appli sur l’écran d’accueil est fiabilisée.'
      ] }
    ]
  },
  {
    v: '2.0', name: 'Le Compte des Mages', date: '',
    sections: [
      { t: 'Au programme', items: [
        'Connexion avec Google : ta progression est sauvegardée en ligne et te suit sur tous tes appareils.',
        'Un pseudo public et le classement des mages 🏆.',
        'Profil, collection avec pourcentage de complétion, recyclage des doublons en fragments, code promo.',
        'Installation possible sur l’écran d’accueil.'
      ] }
    ]
  },
  {
    v: '1.0', name: 'Le Coffre', date: '',
    sections: [
      { t: 'Au programme', items: [
        'Ouvre des coffres et découvre plus de 460 objets magiques, de Commun à Artéfact.',
        'Des clés qui se rechargent avec le temps.',
        'Un inventaire pour garder ta collection.',
        'Sauvegarde locale uniquement, sur ton appareil.'
      ] }
    ]
  }
];
