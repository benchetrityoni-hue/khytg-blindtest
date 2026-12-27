/* Thèmes du groupe ajoutés à Undercover (paires "mot A|mot B") et à Pictionary (mots à dessiner). */
(function () {
  var U = window.UNDERCOVER_THEMES, P = window.PICTIONARY_WORDS;
  var add = function (k, name, emoji, pairs, words) {
    if (pairs && !U[k]) U[k] = { name: name, emoji: emoji, pairs: pairs };
    if (words && !P[k]) P[k] = { name: name, emoji: emoji, words: words };
  };
  add('got', 'Game of Thrones', '🐉',
    ['Jon Snow|Robb Stark', 'Daenerys|Cersei', 'Tyrion|Varys', 'Arya|Sansa', 'Stark|Lannister', 'Le Mur|Winterfell', 'Dragon|Marcheur blanc', 'Trône de fer|Couronne',
      'Port-Réal|Peyredragon', 'Joffrey|Ramsay Bolton', 'La Montagne|Le Limier', 'Jaime Lannister|Brienne', 'Garde de Nuit|Garde royale', 'Noces pourpres|Bataille des Bâtards',
      'Dothraki|Immaculés', 'Hodor|Bran', 'Littlefinger|Varys', 'Feu grégeois|Verredragon', 'Drogon|Fantôme', 'Mélisandre|Le Grand Moineau'],
    ['Trône de fer', 'Dragon', 'Le Mur', 'Marcheur blanc', 'Loup géant', 'Hodor qui tient la porte', 'La Main du roi', 'Noces pourpres', 'Couronne en or fondu', 'Corbeau à trois yeux',
      'Feu grégeois', 'Jon Snow', 'Tyrion', 'Œuf de dragon', 'La Montagne', 'Épée en acier valyrien']);
  add('bd', 'BD et dessins animés 2005-2010', '📚',
    ['Titeuf|Cédric', 'Astérix|Obélix', 'Tintin|Spirou', 'Lucky Luke|Les Dalton', 'Code Lyoko|Galactik Football', 'Totally Spies|Martin Mystère', 'Oggy|Jack',
      'Bob l\'éponge|Patrick', 'Ben 10|Danny Fantôme', 'Avatar Aang|Zuko', 'Kim Possible|Totally Spies', 'Foot 2 Rue|Galactik Football', 'Phinéas|Ferb', 'Les Simpson|Les Griffin',
      'Gaston Lagaffe|Boule et Bill', 'Kid Paddle|Game Over', 'Les Schtroumpfs|Les Minimoys', 'Jimmy Neutron|Dexter', 'Scooby-Doo|Sammy', 'Marsupilami|Garfield',
      'Les Supers Nanas|Teen Titans', 'Yakari|Kirikou', 'Franklin|Petit Ours Brun', 'Pokémon|Beyblade'],
    ['Titeuf et sa mèche', 'Obélix et son menhir', 'Idéfix', 'Potion magique', 'Les Dalton', 'Le Marsupilami', 'Schtroumpf', 'Garfield', 'Bob l\'éponge', 'Oggy et les cafards',
      'Scooby-Doo', 'Toupie Beyblade', 'Perry l\'ornithorynque', 'La montre de Ben 10', 'Le scanner de Code Lyoko', 'Tintin et Milou', 'Gaston Lagaffe', 'Les Supers Nanas']);
  add('wow', 'World of Warcraft', '⚔️',
    ['Alliance|Horde', 'Orc|Troll', 'Elfe de la nuit|Elfe de sang', 'Arthas|Illidan', 'Thrall|Garrosh', 'Hurlevent|Orgrimmar', 'Paladin|Chevalier de la mort', 'Mage|Démoniste',
      'Chaman|Druide', 'Voleur|Chasseur', 'Donjon|Raid', 'Tank|Heal', 'Monture|Mascotte', 'Jaina|Sylvanas', 'Pierre de foyer|Portail', 'Murloc|Gnoll',
      'Azeroth|Outreterre', 'Ragnaros|Aile de mort', 'Guilde|Groupe', 'Hôtel des ventes|Banque'],
    ['Murloc', 'Deuillegivre', 'Le Roi-Liche', 'Pierre de foyer', 'Griffon', 'Orc', 'Totem de chaman', 'Druide en ours', 'Gnome', 'Tauren', 'Portail de mage', 'Dragon',
      'Tank', 'Coffre au trésor', 'Canne à pêche', 'Point d\'exclamation de quête']);
  add('dc', 'DC Comics', '🦇',
    ['Batman|Superman', 'Joker|Harley Quinn', 'Gotham|Metropolis', 'Flash|Quicksilver', 'Wonder Woman|Supergirl', 'Aquaman|Namor', 'Robin|Nightwing', 'Lex Luthor|Le Pingouin',
      'Batmobile|Batcave', 'Kryptonite|Anneau de Green Lantern', 'Alfred|Commissaire Gordon', 'Bane|Killer Croc', 'Catwoman|Poison Ivy', 'Green Lantern|Green Arrow',
      'Justice League|Suicide Squad', 'Double-Face|L\'Épouvantail', 'Darkseid|Doomsday', 'Bruce Wayne|Clark Kent', 'Asile d\'Arkham|Batcave', 'Shazam|Black Adam'],
    ['Batman', 'Le Bat-signal', 'Batmobile', 'Le Joker', 'Superman', 'Kryptonite', 'Wonder Woman et son lasso', 'Flash', 'Aquaman et son trident', 'Le Pingouin',
      'Double-Face', 'Catwoman', 'Anneau de Green Lantern', 'Harley Quinn', 'Cabine téléphonique', 'Robin']);
  add('hp', 'Harry Potter', '⚡',
    ['Harry|Ron', 'Hermione|Ginny', 'Dumbledore|Gandalf', 'Voldemort|Grindelwald', 'Gryffondor|Serpentard', 'Serdaigle|Poufsouffle', 'Rogue|Lupin', 'Hagrid|Dobby',
      'Baguette|Balai', 'Quidditch|Tournoi des Trois Sorciers', 'Poudlard|Beauxbâtons', 'Vif d\'or|Cognard', 'Détraqueur|Mangemort', 'Horcruxe|Relique de la Mort',
      'Cape d\'invisibilité|Carte du Maraudeur', 'Hedwige|Buck', 'Chemin de Traverse|Pré-au-Lard', 'Patronus|Expelliarmus', 'Polynectar|Felix Felicis', 'Malefoy|Neville',
      'Sirius Black|Bellatrix', 'Choixpeau|Coupe de feu', 'Moldu|Cracmol', 'Fred|George'],
    ['Cicatrice en éclair', 'Vif d\'or', 'Choixpeau magique', 'Baguette magique', 'Hedwige', 'Balai volant', 'Détraqueur', 'Poudlard', 'Hippogriffe', 'Dobby et sa chaussette',
      'Lunettes rondes', 'Voie 9 ¾', 'Saule cogneur', 'Chaudron', 'Voldemort sans nez', 'Araignée géante', 'Cape d\'invisibilité', 'Voiture volante']);
  add('disney', 'Disney et Pixar', '🏰',
    ['Mickey|Donald', 'Simba|Mufasa', 'Timon|Pumbaa', 'Woody|Buzz', 'Nemo|Dory', 'Elsa|Anna', 'Aladdin|Jasmine', 'Le Génie|Olaf', 'Mulan|Pocahontas', 'Raiponce|La Belle au bois dormant',
      'Scar|Jafar', 'Ursula|Maléfique', 'Ratatouille|Wall-E', 'Cars|Planes', 'Monstres et Cie|Vice-versa', 'Stitch|Baymax', 'Tarzan|Mowgli', 'Peter Pan|Pinocchio',
      'Bambi|Dumbo', 'Hercule|Tarzan', 'Les Indestructibles|Les Nouveaux Héros', 'Coco|Encanto', 'Vaiana|Ariel', 'Là-haut|Coco'],
    ['Oreilles de Mickey', 'Simba présenté au rocher', 'Lampe du génie', 'Tapis volant', 'Olaf', 'Buzz l\'Éclair', 'Nemo', 'La maison de Là-haut', 'Rémy sous la toque', 'Flash McQueen',
      'Pantoufle de verre', 'Pomme empoisonnée', 'Stitch', 'Wall-E', 'Le nez de Pinocchio', 'Bob Razowski', 'Dumbo', 'Le château Disney']);
  add('ghibli', 'Studio Ghibli', '🌿',
    ['Totoro|Chat-bus', 'Chihiro|Kiki', 'Haku|Hauru', 'Sans-Visage|Noiraude', 'Princesse Mononoké|Nausicaä', 'Le Château ambulant|Le Château dans le ciel', 'Ponyo|Arrietty',
      'Calcifer|Jiji', 'Porco Rosso|Le vent se lève', 'Miyazaki|Takahata', 'Le Tombeau des lucioles|Le vent se lève', 'Yubaba|La sorcière des Landes', 'Kodama|Noiraude',
      'San|Ashitaka', 'Sophie|Chihiro'],
    ['Totoro', 'Chat-bus', 'Sans-Visage', 'Noiraude', 'Le Château ambulant', 'Calcifer', 'Kiki sur son balai', 'Ponyo', 'Porco Rosso', 'Kodama', 'Dragon Haku',
      'Parapluie sous la pluie', 'Laputa, le château dans le ciel', 'Princesse Mononoké sur son loup']);
  add('lol', 'League of Legends', '🎮',
    ['Yasuo|Yone', 'Garen|Darius', 'Jinx|Vi', 'Ahri|Lux', 'Teemo|Tristana', 'Lee Sin|Master Yi', 'Thresh|Blitzcrank', 'Baron Nashor|Dragon ancestral', 'Top|Jungle',
      'ADC|Support', 'Flash|Ignite', 'Faker|Caps', 'Demacia|Noxus', 'Piltover|Zaun', 'Bronze|Challenger', 'Pentakill|Ace', 'Ward|Sbire', 'Arcane|Cyberpunk Edgerunners',
      'Nexus|Inhibiteur', 'Zed|Talon', 'Ezreal|Lucian', 'Soraka|Sona'],
    ['Teemo', 'Champignon de Teemo', 'Baron Nashor', 'Nexus', 'Tourelle', 'Sbire', 'Ward', 'Grappin de Blitzcrank', 'Lanterne de Thresh', 'Jinx et sa roquette', 'Pentakill',
      'Ahri et ses neuf queues', 'Garen qui tourne', 'Clavier cassé', 'Poro']);
  add('dofus', 'Dofus', '🥚',
    ['Iop|Crâ', 'Eniripsa|Féca', 'Sram|Écaflip', 'Xélor|Osamodas', 'Sacrieur|Pandawa', 'Enutrof|Roublard', 'Bouftou|Tofu', 'Bonta|Brâkmar', 'Astrub|Incarnam', 'Kama|Ogrine',
      'Dofus|Wakfu', 'Dragodinde|Familier', 'Wabbit|Bworks', 'Yugo|Tristepin', 'Zaap|Zaapi', 'Dofus Émeraude|Dofus Pourpre', 'Kolizéum|Percepteur', 'Bouftou Royal|Chêne Mou',
      'Panoplie|Parchemin', 'Paysan|Alchimiste'],
    ['Œuf de dragon (Dofus)', 'Bouftou', 'Tofu', 'Iop', 'Dragodinde', 'Zaap', 'Pile de kamas', 'Wabbit', 'Arc de Crâ', 'Coffre d\'Enutrof', 'Pandawa et son tonneau',
      'Arakne', 'Chapeau de Yugo', 'Tristepin et son épée']);
  add('ygo', 'Yu-Gi-Oh!', '🃏',
    ['Yugi|Kaiba', 'Dragon Blanc aux Yeux Bleus|Dragon Noir aux Yeux Rouges', 'Magicien des Ténèbres|Magicienne des Ténèbres', 'Exodia|Slifer', 'Obelisk|Ra', 'Joey|Tristan',
      'Carte piège|Carte magie', 'Kuriboh|Kuriboh Ailé', 'Pegasus|Marik', 'Puzzle du Millénium|Œil du Millénium', 'Yu-Gi-Oh!|Pokémon', 'Disque de duel|Deck', 'Jaden|Yusei',
      'Fusion|Synchro', 'Pot de Cupidité|Monster Reborn', 'Force de Miroir|Trou Noir', 'Cimetière|Main', 'Points de vie|Points d\'attaque'],
    ['Dragon Blanc aux Yeux Bleus', 'Magicien des Ténèbres', 'Exodia', 'Kuriboh', 'Puzzle du Millénium', 'Disque de duel', 'Pot de Cupidité', 'Les cheveux de Yugi',
      'Carte face cachée', 'Booster', 'Œil du Millénium', 'Carte piège', 'Dragon à trois têtes']);
  add('alcool', 'Alcools et bières', '🍺',
    ['Heineken|Kronenbourg', 'Leffe|Grimbergen', 'Corona|Desperados', 'Guinness|Chimay', '1664|Pelforth', 'Vodka|Gin', 'Rhum|Whisky', 'Jack Daniel\'s|Jameson', 'Ricard|Pastis 51',
      'Mojito|Caïpirinha', 'Spritz|Mimosa', 'Champagne|Prosecco', 'Vin rouge|Vin blanc', 'Tequila|Mezcal', 'Jägermeister|Get 27', 'Absolut|Grey Goose', 'Captain Morgan|Havana Club',
      'Bière blonde|Bière blanche', 'Pinte|Demi', 'Shot|Cul sec', 'Cidre|Poiré', 'Sangria|Punch', 'Gueule de bois|Trou noir', 'Barman|Sommelier', 'Fût|Pack'],
    ['Pinte de bière', 'Tire-bouchon', 'Décapsuleur', 'Mojito', 'Bouteille de champagne', 'Shot de tequila avec citron', 'Tonneau', 'Gueule de bois', 'Bière pong', 'Cocktail avec parasol',
      'Fût de bière', 'Verre de vin', 'Flasque', 'Tireuse à bière', 'Glaçons', 'Shaker']);
  add('orelsan', 'Orelsan', '🎤',
    ['Orelsan|Gringe', 'Casseurs Flowters|Bloqués', 'Basique|Simple', 'La fête est finie|Civilisation', 'Le chant des sirènes|Perdu d\'avance', 'Caen|Rouen', 'Skread|Ablaye',
      'La terre est ronde|Tout va bien', 'Défaite de famille|Suicide social', 'Stromae|Angèle', 'Rappeur|Slameur', 'Comment c\'est loin|Montre jamais ça à personne',
      'L\'odeur de l\'essence|Jour meilleur', 'Canapé|Lit', 'Featuring|Freestyle', 'Normandie|Bretagne'],
    ['Canapé de Bloqués', 'Micro', 'Sirène', 'La terre est ronde', 'Casquette', 'Jerrican d\'essence', 'Repas de famille qui dégénère', 'Deux potes sur un canapé',
      'Disque d\'or', 'Scène de concert', 'Katana', 'Caméscope', 'Arrêt de bus']);
  add('france', 'Culture G française', '🇫🇷',
    ['Tour Eiffel|Arc de Triomphe', 'Napoléon|Louis XIV', 'De Gaulle|Mitterrand', 'Macron|Sarkozy', 'Baguette|Croissant', 'Camembert|Brie', 'Marseille|Lyon', 'Bretagne|Normandie',
      'La Seine|La Loire', 'Mont Blanc|Mont Saint-Michel', 'Victor Hugo|Molière', 'Zidane|Mbappé', 'Tour de France|Roland-Garros', 'Assemblée nationale|Sénat',
      '14 juillet|11 novembre', 'Versailles|Le Louvre', 'La Joconde|La Vénus de Milo', 'Jeanne d\'Arc|Marie-Antoinette', 'TGV|RER', 'Astérix|Tintin', 'Bac|Brevet',
      'Corse|Alsace', 'Raclette|Tartiflette', 'Coq|Marianne'],
    ['Tour Eiffel', 'Baguette', 'Coq', 'Béret', 'Napoléon', 'Guillotine', 'Mont Saint-Michel', 'La Joconde', 'Arc de Triomphe', 'Camembert', 'Maillot jaune', 'TGV',
      'Carte de France', 'Escargots', 'Grève', 'Pyramide du Louvre', 'Marianne', 'Croissant']);
  add('nba', 'NBA', '🏀',
    ['LeBron James|Michael Jordan', 'Kobe Bryant|Shaquille O\'Neal', 'Stephen Curry|Klay Thompson', 'Lakers|Celtics', 'Bulls|Knicks', 'Warriors|Spurs', 'Tony Parker|Boris Diaw',
      'Wembanyama|Gobert', 'Dunk|Alley-oop', 'Trois points|Lancer franc', 'Meneur|Pivot', 'Playoffs|All-Star Game', 'MVP|Rookie de l\'année', 'Draft|Transfert',
      'Giannis|Jokić', 'Kevin Durant|James Harden', 'Contre|Interception', 'Conférence Est|Conférence Ouest', 'Temps mort|Prolongation', 'Luka Dončić|Kyrie Irving',
      'Panier|Panneau', 'Triple-double|Buzzer beater'],
    ['Dunk', 'Panier de basket', 'Ballon de basket', 'Maillot numéro 23', 'Trophée de champion', 'Lancer franc', 'Arbitre qui siffle', 'Bague de champion', 'Mascotte',
      'Tableau d\'affichage', 'Contre', 'Joueur de 2 m 20', 'Bandeau dans les cheveux', 'Tir au buzzer', 'Banc des remplaçants']);
  add('esport', 'Esport', '🏆',
    ['Karmine Corp|Team Vitality', 'Faker|ZywOo', 'League of Legends|Dota 2', 'Counter-Strike|Valorant', 'Fortnite|Apex Legends', 'Rocket League|FIFA', 'Twitch|YouTube',
      'Kameto|Squeezie', 'Worlds|Major', 'LAN|Tournoi en ligne', 'Coach|Analyste', 'Clavier|Souris', 'Casque|Micro', 'G2|Fnatic', 'Streamer|Caster', 'Clutch|Ace',
      'Smurf|Tricheur', 'ZEvent|GP Explorer', 'Skin|Battle pass', 'Ping|Lag'],
    ['Manette', 'Clavier gamer', 'Casque avec micro', 'Trophée', 'Chaise gaming', 'Écran', 'Souris', 'Public en folie', 'Streamer devant sa caméra', 'Rage quit',
      'Lag', 'Cannette de boisson énergisante', 'Mur bleu de supporters', 'Podium']);
  add('echecs', 'Échecs', '♟️',
    ['Roi|Dame', 'Fou|Cavalier', 'Tour|Pion', 'Échec|Échec et mat', 'Roque|Prise en passant', 'Magnus Carlsen|Garry Kasparov', 'Blancs|Noirs', 'Blitz|Bullet', 'Pat|Nulle',
      'Défense sicilienne|Défense française', 'Gambit dame|Gambit du roi', 'Pendule|Échiquier', 'Dames|Échecs', 'Elo|Classement', 'Grand maître|Maître international',
      'Promotion|Sacrifice', 'Fourchette|Clouage', 'Chess.com|Lichess', 'Le Jeu de la dame|Deep Blue', 'Ouverture|Finale'],
    ['Cavalier', 'Roi couché', 'Échiquier', 'Pendule d\'échecs', 'Tour', 'Fou', 'Pion qui devient dame', 'Échec et mat', 'Poignée de main', 'Joueur qui réfléchit',
      'Dame', 'Robot qui joue aux échecs', 'Roque']);
  /* Pictionary avait déjà « Films et séries » : on lui ajoute les super-héros. */
  add('heros', 'Marvel et DC', '🦸', null,
    ['Marteau de Thor', 'Bouclier de Captain America', 'Iron Man', 'Hulk', 'Spider-Man et sa toile', 'Gant de l\'infini', 'Griffes de Wolverine', 'Groot', 'Deadpool',
      'Batman', 'Superman', 'Le Joker', 'Flash', 'Thanos qui claque des doigts', 'Ant-Man', 'Doctor Strange', 'Venom', 'Arc de Hawkeye']);
})();
