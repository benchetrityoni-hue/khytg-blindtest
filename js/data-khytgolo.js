/* KHYTG'OLO — paquet principal, bâti sur les thèmes du groupe.
   4 types de cartes :
     TH(thème, "sujet")                      tour de table : le premier qui se trompe ou sèche boit
     Q(thème, "question", "réponse")         quiz posé à un joueur tiré au sort
     J("…")                                  j'ai déjà / je n'ai jamais
     N(thème, "sujet", [8 bonnes réponses], "la bombe")   Devineuf : 9 cases, 8 bonnes et 1 bombe
   Les anciennes cartes (défis, duels, règles, cadeaux…) restent dans le paquet « Classiques », décoché par défaut. */
(function () {
  window.KHYTGOLO_THEMES = {
    shonen: ['🍥', 'Animés shonen'], got: ['🐉', 'Game of Thrones'], bd: ['📚', 'BD et dessins animés 2005-2010'], wow: ['⚔️', 'World of Warcraft'],
    marvel: ['🦸', 'Marvel'], dc: ['🦇', 'DC Comics'], hp: ['⚡', 'Harry Potter'], disney: ['🏰', 'Disney et Pixar'], ghibli: ['🌿', 'Studio Ghibli'],
    lol: ['🎮', 'League of Legends'], dofus: ['🥚', 'Dofus'], ygo: ['🃏', 'Yu-Gi-Oh!'], alcool: ['🍺', 'Alcools et bières'], orelsan: ['🎤', 'Orelsan'],
    france: ['🇫🇷', 'Culture G française'], nba: ['🏀', 'NBA'], esport: ['🏆', 'Esport'], echecs: ['♟️', 'Échecs']
  };
  var TH = function (th, s) { return { t: 'theme', th: th, x: 'Thème : ' + s + '. {a} commence, puis on tourne. Le premier qui se trompe ou n\'a plus d\'idée {boit:2}.' }; };
  var Q = function (th, q, ans) { return { t: 'quiz', th: th, ans: ans, x: '{a} : ' + q }; };
  var J = function (s) { return { t: 'jamais', x: 'Je n\'ai jamais ' + s + '. Ceux qui l\'ont déjà fait {boivent:1}.' }; };
  var N = function (th, s, ok, bomb) { return { t: 'neuf', th: th, ok: ok, bomb: bomb, x: 'Devineuf : ' + s + '. Une équipe fait deviner l\'autre : 50 secondes pour citer les 8 bonnes réponses sans dire la bombe.' }; };

  var NEW = [
    /* ---------- Animés shonen ---------- */
    TH('shonen', 'les méchants de Jujutsu Kaisen'), TH('shonen', 'les membres de l\'Akatsuki'), TH('shonen', 'les capitaines et lieutenants de Bleach'),
    TH('shonen', 'les fruits du démon de One Piece'), TH('shonen', 'les piliers de Demon Slayer'), TH('shonen', 'les élèves et profs de My Hero Academia'),
    TH('shonen', 'les transformations de Dragon Ball'), TH('shonen', 'les personnages de Hunter x Hunter'), TH('shonen', 'les titans de L\'Attaque des Titans et leurs porteurs'),
    TH('shonen', 'les pirates de One Piece qui ont une prime'), TH('shonen', 'les techniques de Naruto'),
    Q('shonen', 'comment s\'appelle le sabre maudit que Zoro récupère à Loguetown ?', 'Sandai Kitetsu'),
    Q('shonen', 'quel est le nom du démon renard scellé dans Naruto ?', 'Kurama'),
    Q('shonen', 'comment s\'appelle le shinigami qui laisse tomber le Death Note ?', 'Ryuk'),
    Q('shonen', 'dans L\'Attaque des Titans, qui est le Titan Cuirassé ?', 'Reiner Braun'),
    Q('shonen', 'dans Hunter x Hunter, quel est le type de Nen de Gon ?', 'Renforcement'),
    Q('shonen', 'dans Demon Slayer, quel souffle utilise Zenitsu ?', 'Le souffle de la foudre'),
    Q('shonen', 'dans One Piece, quel est le montant de la toute première prime de Luffy ?', '30 millions de berrys'),
    Q('shonen', 'dans Fullmetal Alchemist, quel est le principe de base de l\'alchimie ?', 'L\'échange équivalent'),
    Q('shonen', 'dans Jujutsu Kaisen, combien de doigts de Sukuna existe-t-il ?', '20'),
    Q('shonen', 'dans My Hero Academia, comment s\'appelle l\'alter de Deku ?', 'One For All'),
    Q('shonen', 'comment s\'appelle le père de Naruto ?', 'Minato Namikaze'),
    Q('shonen', 'comment s\'appelle le navire de Barbe Blanche ?', 'Le Moby Dick'),
    Q('shonen', 'dans Bleach, comment s\'appelle le zanpakuto d\'Ichigo ?', 'Zangetsu'),
    Q('shonen', 'dans Demon Slayer, qui est le tout premier démon ?', 'Muzan Kibutsuji'),
    Q('shonen', 'qui est l\'auteur de One Piece ?', 'Eiichiro Oda'),
    Q('shonen', 'qui est l\'auteur de Naruto ?', 'Masashi Kishimoto'),
    Q('shonen', 'dans Hunter x Hunter, quel est le nom de famille de Kirua ?', 'Zoldyck'),
    Q('shonen', 'dans Dragon Ball Z, qui découpe Freezer à son arrivée sur Terre ?', 'Trunks du futur'),
    N('shonen', 'les membres de l\'équipage du Chapeau de paille', ['Zoro', 'Nami', 'Usopp', 'Sanji', 'Chopper', 'Robin', 'Franky', 'Brook'], 'Vivi'),
    N('shonen', 'les membres de l\'Akatsuki', ['Itachi', 'Kisame', 'Deidara', 'Sasori', 'Hidan', 'Kakuzu', 'Konan', 'Pain'], 'Kimimaro'),
    N('shonen', 'les piliers de Demon Slayer', ['Giyu Tomioka', 'Kyojuro Rengoku', 'Tengen Uzui', 'Shinobu Kocho', 'Mitsuri Kanroji', 'Muichiro Tokito', 'Obanai Iguro', 'Sanemi Shinazugawa'], 'Inosuke'),
    N('shonen', 'les capitaines du Gotei 13 au début de Bleach', ['Yamamoto', 'Soi Fon', 'Byakuya Kuchiki', 'Unohana', 'Kenpachi Zaraki', 'Toshiro Hitsugaya', 'Mayuri Kurotsuchi', 'Ukitake'], 'Renji Abarai'),
    N('shonen', 'les élèves de la classe 1-A de My Hero Academia', ['Deku', 'Bakugo', 'Todoroki', 'Ochaco Uraraka', 'Tenya Iida', 'Tsuyu Asui', 'Kirishima', 'Momo Yaoyorozu'], 'Hitoshi Shinso'),

    /* ---------- Game of Thrones ---------- */
    TH('got', 'les maisons de Westeros'), TH('got', 'les personnages qui meurent dans Game of Thrones'), TH('got', 'les lieux de Westeros et d\'Essos'), TH('got', 'les Stark et les Lannister'),
    Q('got', 'comment s\'appelle l\'épée de Jon Snow ?', 'Grand-Griffe'), Q('got', 'quelle est la devise de la maison Stark ?', 'L\'hiver vient'),
    Q('got', 'comment s\'appellent les trois dragons de Daenerys ?', 'Drogon, Rhaegal et Viserion'), Q('got', 'qui tue le Roi de la Nuit ?', 'Arya Stark'),
    Q('got', 'quel est le vrai nom de Jon Snow ?', 'Aegon Targaryen'), Q('got', 'qui a écrit les livres dont est tirée la série ?', 'George R. R. Martin'),
    Q('got', 'comment s\'appelle la louve d\'Arya ?', 'Nymeria'), Q('got', 'qui a empoisonné Joffrey ?', 'Olenna Tyrell'),
    Q('got', 'que veut dire « Valar Morghulis » ?', 'Tous les hommes doivent mourir'), Q('got', 'comment s\'appelle le continent à l\'est de Westeros ?', 'Essos'),
    N('got', 'les grandes maisons qui règnent sur une région au début de la série', ['Stark', 'Lannister', 'Baratheon', 'Tyrell', 'Martell', 'Arryn', 'Tully', 'Greyjoy'], 'Bolton'),
    N('got', 'les frères de la Garde de Nuit', ['Jon Snow', 'Samwell Tarly', 'Jeor Mormont', 'Mestre Aemon', 'Eddison Tollett', 'Alliser Thorne', 'Benjen Stark', 'Pypar'], 'Tormund'),

    /* ---------- BD et dessins animés 2005-2010 ---------- */
    TH('bd', 'les dessins animés qui passaient à la télé vers 2008'), TH('bd', 'les personnages de Titeuf'), TH('bd', 'les héros de BD franco-belge'),
    TH('bd', 'les séries de Cartoon Network'), TH('bd', 'les personnages d\'Astérix'), TH('bd', 'les personnages de Code Lyoko et de Totally Spies'),
    Q('bd', 'dans Code Lyoko, comment s\'appelle l\'intelligence artificielle ennemie ?', 'XANA'), Q('bd', 'comment s\'appelle le meilleur ami de Titeuf ?', 'Manu'),
    Q('bd', 'dans Totally Spies, comment s\'appelle le patron des espionnes ?', 'Jerry'), Q('bd', 'dans Avatar, le dernier maître de l\'air, comment s\'appelle le bison volant d\'Aang ?', 'Appa'),
    Q('bd', 'dans Foot 2 Rue, quel est le surnom du capitaine des Bleus de Riffler ?', 'Tag'), Q('bd', 'qui a créé Titeuf ?', 'Zep'),
    Q('bd', 'dans Oggy et les Cafards, comment s\'appellent les trois cafards ?', 'Joey, Dee Dee et Marky'), Q('bd', 'dans Ben 10, comment s\'appelle la montre ?', 'L\'Omnitrix'),
    Q('bd', 'dans Phinéas et Ferb, quel animal est Perry ?', 'Un ornithorynque'), Q('bd', 'dans Galactik Football, comment s\'appelle l\'équipe des héros ?', 'Les Snow Kids'),
    Q('bd', 'dans Martin Mystère, comment s\'appelle l\'organisation secrète ?', 'Le Centre'), Q('bd', 'comment s\'appelle le cheval de Lucky Luke ?', 'Jolly Jumper'),
    N('bd', 'les personnages de Code Lyoko', ['Jérémie', 'Aelita', 'Ulrich', 'Odd', 'Yumi', 'William', 'Sissi', 'Kiwi'], 'Clover'),
    N('bd', 'les habitants du village d\'Astérix', ['Astérix', 'Obélix', 'Panoramix', 'Abraracourcix', 'Assurancetourix', 'Idéfix', 'Ordralfabétix', 'Cétautomatix'], 'Numérobis'),

    /* ---------- World of Warcraft ---------- */
    TH('wow', 'les races jouables de WoW'), TH('wow', 'les villes et capitales d\'Azeroth'), TH('wow', 'les boss de raid de WoW'), TH('wow', 'les personnages de l\'histoire de Warcraft'),
    Q('wow', 'qui est le Roi-Liche dans Wrath of the Lich King ?', 'Arthas Menethil'), Q('wow', 'comment s\'appelle l\'épée d\'Arthas ?', 'Deuillegivre (Frostmourne)'),
    Q('wow', 'quelle est la capitale des orcs ?', 'Orgrimmar'), Q('wow', 'quelle est la capitale des humains ?', 'Hurlevent'),
    Q('wow', 'quelle est la toute première extension de WoW ?', 'The Burning Crusade'), Q('wow', 'en quelle année WoW est-il sorti ?', '2004 (début 2005 en Europe)'),
    Q('wow', 'quel dragon ravage Azeroth dans Cataclysm ?', 'Aile de mort'), Q('wow', 'qui dit « Vous n\'êtes pas prêts ! » ?', 'Illidan Hurlorage'),
    Q('wow', 'quel joueur est devenu un mème en fonçant dans un donjon en criant son nom ?', 'Leeroy Jenkins'), Q('wow', 'quel studio développe WoW ?', 'Blizzard'),
    N('wow', 'les classes de WoW Classic', ['Guerrier', 'Paladin', 'Chasseur', 'Voleur', 'Prêtre', 'Chaman', 'Mage', 'Démoniste'], 'Chevalier de la mort'),
    N('wow', 'les races de l\'Alliance', ['Humain', 'Nain', 'Gnome', 'Elfe de la nuit', 'Draeneï', 'Worgen', 'Elfe du Vide', 'Nain sombrefer'], 'Elfe de sang'),
    N('wow', 'les extensions de WoW', ['The Burning Crusade', 'Wrath of the Lich King', 'Cataclysm', 'Mists of Pandaria', 'Warlords of Draenor', 'Legion', 'Battle for Azeroth', 'Shadowlands'], 'Reaper of Souls'),

    /* ---------- Marvel ---------- */
    TH('marvel', 'les films du MCU'), TH('marvel', 'les Avengers'), TH('marvel', 'les X-Men'), TH('marvel', 'les méchants de Spider-Man'),
    Q('marvel', 'comment s\'appelle le marteau de Thor ?', 'Mjolnir'), Q('marvel', 'en quel métal est le bouclier de Captain America ?', 'En vibranium'),
    Q('marvel', 'quel est le vrai nom de Black Panther ?', 'T\'Challa'), Q('marvel', 'combien y a-t-il de Pierres d\'infinité ?', '6'),
    Q('marvel', 'quel est le tout premier film du MCU ?', 'Iron Man (2008)'), Q('marvel', 'sur quelle planète Thanos est-il né ?', 'Titan'),
    Q('marvel', 'quel acteur joue Wolverine ?', 'Hugh Jackman'), Q('marvel', 'comment s\'appelle l\'IA qui remplace Jarvis ?', 'Friday'),
    Q('marvel', 'quel est le vrai nom de Deadpool ?', 'Wade Wilson'), Q('marvel', 'qui crée Ultron dans le MCU ?', 'Tony Stark (avec Bruce Banner)'),
    N('marvel', 'les Gardiens de la Galaxie', ['Star-Lord', 'Gamora', 'Drax', 'Rocket', 'Groot', 'Mantis', 'Nebula', 'Kraglin'], 'Valkyrie'),
    N('marvel', 'les héros Marvel', ['Daredevil', 'Doctor Strange', 'Black Panther', 'Ant-Man', 'Wolverine', 'Punisher', 'Silver Surfer', 'Moon Knight'], 'Green Arrow'),

    /* ---------- DC Comics ---------- */
    TH('dc', 'les méchants de Batman'), TH('dc', 'les membres de la Justice League'), TH('dc', 'les films et séries DC'),
    Q('dc', 'quel est le vrai nom de Batman ?', 'Bruce Wayne'), Q('dc', 'de quelle planète vient Superman ?', 'Krypton'),
    Q('dc', 'qui joue le Joker dans The Dark Knight ?', 'Heath Ledger'), Q('dc', 'quel est le vrai nom de Flash ?', 'Barry Allen'),
    Q('dc', 'comment s\'appelle le majordome de Batman ?', 'Alfred Pennyworth'), Q('dc', 'quel est le nom kryptonien de Superman ?', 'Kal-El'),
    Q('dc', 'de quelle île vient Wonder Woman ?', 'Themyscira'), Q('dc', 'qui a réalisé la trilogie The Dark Knight ?', 'Christopher Nolan'),
    N('dc', 'les méchants de Batman', ['Le Joker', 'Le Pingouin', 'Double-Face', 'L\'Épouvantail', 'Bane', 'Le Sphinx', 'Mr Freeze', 'Poison Ivy'], 'Le Bouffon Vert'),
    N('dc', 'les héros DC', ['Green Lantern', 'Aquaman', 'Cyborg', 'Shazam', 'Green Arrow', 'Nightwing', 'Martian Manhunter', 'Supergirl'], 'Hawkeye'),

    /* ---------- Harry Potter ---------- */
    TH('hp', 'les sorts de Harry Potter'), TH('hp', 'les professeurs de Poudlard'), TH('hp', 'les créatures magiques'), TH('hp', 'les Mangemorts'),
    Q('hp', 'quels sont les trois sortilèges impardonnables ?', 'Avada Kedavra, Endoloris et Impero'), Q('hp', 'quelle forme prend le Patronus de Harry ?', 'Un cerf'),
    Q('hp', 'combien d\'Horcruxes Voldemort a-t-il créés, Harry compris ?', '7'), Q('hp', 'à quel poste joue Harry au Quidditch ?', 'Attrapeur'),
    Q('hp', 'quel est le vrai nom de Voldemort ?', 'Tom Elvis Jedusor'), Q('hp', 'de quelle voie part le Poudlard Express ?', 'La voie 9 ¾'),
    Q('hp', 'qui est le Prince de sang-mêlé ?', 'Severus Rogue'), Q('hp', 'combien de points rapporte le Vif d\'or ?', '150'),
    Q('hp', 'comment s\'appelle la chouette de Harry ?', 'Hedwige'), Q('hp', 'comment s\'appelle l\'elfe de maison des Malefoy ?', 'Dobby'),
    N('hp', 'les membres de la famille Weasley', ['Ron', 'Ginny', 'Fred', 'George', 'Percy', 'Charlie', 'Bill', 'Molly'], 'Cédric'),
    N('hp', 'les professeurs de Poudlard', ['McGonagall', 'Rogue', 'Flitwick', 'Chourave', 'Hagrid', 'Lupin', 'Trelawney', 'Slughorn'], 'Rusard'),

    /* ---------- Disney et Pixar ---------- */
    TH('disney', 'les films Pixar'), TH('disney', 'les princesses Disney'), TH('disney', 'les méchants de Disney'), TH('disney', 'les personnages de Toy Story'),
    TH('disney', 'les chansons Disney (3 secondes de chant obligatoires)'),
    Q('disney', 'comment s\'appelle le père de Simba ?', 'Mufasa'), Q('disney', 'quel est le premier long-métrage de Pixar ?', 'Toy Story (1995)'),
    Q('disney', 'dans Ratatouille, comment s\'appelle le rat ?', 'Rémy'), Q('disney', 'dans Le Monde de Nemo, quelle adresse Dory répète-t-elle ?', '42 Wallaby Way, Sydney'),
    Q('disney', 'dans Les Indestructibles, comment s\'appelle le bébé ?', 'Jack-Jack'), Q('disney', 'dans Monstres et Cie, comment s\'appelle la petite fille ?', 'Bouh'),
    Q('disney', 'quel est le tout premier long-métrage d\'animation Disney ?', 'Blanche-Neige et les Sept Nains (1937)'), Q('disney', 'dans Aladdin, comment s\'appelle le singe ?', 'Abu'),
    Q('disney', 'dans Cars, quel numéro porte Flash McQueen ?', '95'), Q('disney', 'comment s\'appelle le bonhomme de neige de La Reine des Neiges ?', 'Olaf'),
    N('disney', 'les films Pixar', ['Toy Story', 'Le Monde de Nemo', 'Ratatouille', 'Wall-E', 'Là-haut', 'Cars', 'Vice-versa', 'Coco'], 'Shrek'),
    N('disney', 'les princesses Disney', ['Blanche-Neige', 'Cendrillon', 'Aurore', 'Ariel', 'Belle', 'Jasmine', 'Mulan', 'Raiponce'], 'Anastasia'),

    /* ---------- Studio Ghibli ---------- */
    TH('ghibli', 'les films du Studio Ghibli'), TH('ghibli', 'les personnages et créatures des films Ghibli'),
    Q('ghibli', 'qui a réalisé Le Voyage de Chihiro ?', 'Hayao Miyazaki'), Q('ghibli', 'dans Mon voisin Totoro, comment s\'appellent les deux sœurs ?', 'Satsuki et Mei'),
    Q('ghibli', 'en quoi les parents de Chihiro sont-ils transformés ?', 'En cochons'), Q('ghibli', 'comment s\'appelle le démon du feu du Château ambulant ?', 'Calcifer'),
    Q('ghibli', 'dans Kiki la petite sorcière, comment s\'appelle le chat ?', 'Jiji'), Q('ghibli', 'qui a réalisé Le Tombeau des lucioles ?', 'Isao Takahata'),
    Q('ghibli', 'qui compose la musique de presque tous les films de Miyazaki ?', 'Joe Hisaishi'), Q('ghibli', 'dans Princesse Mononoké, comment s\'appelle le héros ?', 'Ashitaka'),
    N('ghibli', 'les films du Studio Ghibli', ['Mon voisin Totoro', 'Le Voyage de Chihiro', 'Princesse Mononoké', 'Le Château ambulant', 'Kiki la petite sorcière', 'Ponyo sur la falaise', 'Le Tombeau des lucioles', 'Porco Rosso'], 'Your Name'),

    /* ---------- League of Legends ---------- */
    TH('lol', 'les champions de LoL'), TH('lol', 'les champions qu\'on joue en support'), TH('lol', 'les objets de LoL'), TH('lol', 'les joueurs pros de LoL'),
    Q('lol', 'comment s\'appelle la carte principale de LoL ?', 'La Faille de l\'invocateur'), Q('lol', 'quel est le pseudo de Lee Sang-hyeok ?', 'Faker'),
    Q('lol', 'pour quelle équipe joue Faker ?', 'T1'), Q('lol', 'quel monstre donne le gros buff violet à toute l\'équipe ?', 'Le Baron Nashor'),
    Q('lol', 'quel studio a créé LoL ?', 'Riot Games'), Q('lol', 'quelle série animée est tirée de LoL ?', 'Arcane'),
    Q('lol', 'quel champion crie « Demacia ! » ?', 'Garen'), Q('lol', 'en quelle année LoL est-il sorti ?', '2009'),
    Q('lol', 'qui sont les deux sœurs héroïnes d\'Arcane ?', 'Vi et Jinx'),
    N('lol', 'les champions de LoL', ['Ahri', 'Yasuo', 'Teemo', 'Lee Sin', 'Thresh', 'Jinx', 'Garen', 'Lux'], 'Pudge'),
    N('lol', 'les régions de Runeterra', ['Demacia', 'Noxus', 'Ionia', 'Freljord', 'Piltover', 'Zaun', 'Shurima', 'Bilgewater'], 'Azeroth'),

    /* ---------- Dofus ---------- */
    TH('dofus', 'les classes de Dofus'), TH('dofus', 'les monstres de Dofus'), TH('dofus', 'les zones et villes du Monde des Douze'),
    Q('dofus', 'quel studio a créé Dofus ?', 'Ankama'), Q('dofus', 'dans quelle ville du Nord est installé Ankama ?', 'Roubaix'),
    Q('dofus', 'comment s\'appelle la monnaie du jeu ?', 'Le kama'), Q('dofus', 'quelle classe est celle des soigneurs ?', 'Eniripsa'),
    Q('dofus', 'quelle classe est celle des archers ?', 'Crâ'), Q('dofus', 'quelle série animée raconte les aventures de Yugo ?', 'Wakfu'),
    Q('dofus', 'quelles sont les deux cités rivales ?', 'Bonta et Brâkmar'), Q('dofus', 'quel boss est un gros mouton couronné ?', 'Le Bouftou Royal'),
    N('dofus', 'les classes de Dofus', ['Iop', 'Crâ', 'Eniripsa', 'Écaflip', 'Sram', 'Xélor', 'Sacrieur', 'Osamodas'], 'Bouftou'),

    /* ---------- Yu-Gi-Oh! ---------- */
    TH('ygo', 'les cartes Yu-Gi-Oh! que tout le monde connaît'), TH('ygo', 'les personnages de Yu-Gi-Oh!'),
    Q('ygo', 'quel est le monstre fétiche de Seto Kaiba ?', 'Le Dragon Blanc aux Yeux Bleus'), Q('ygo', 'combien de cartes faut-il réunir pour invoquer Exodia ?', '5'),
    Q('ygo', 'quel est le monstre fétiche de Yugi ?', 'Le Magicien des Ténèbres'), Q('ygo', 'combien d\'ATK a le Dragon Blanc aux Yeux Bleus ?', '3000'),
    Q('ygo', 'combien d\'ATK a le Magicien des Ténèbres ?', '2500'), Q('ygo', 'cite les trois dieux égyptiens.', 'Slifer, Obelisk et Ra'),
    Q('ygo', 'comment s\'appelle le héros de Yu-Gi-Oh! GX ?', 'Jaden Yuki'), Q('ygo', 'quel objet Yugi porte-t-il autour du cou ?', 'Le Puzzle du Millénium'),
    Q('ygo', 'avec combien de points de vie commence un duel officiel ?', '8000 (4000 dans l\'animé)'),
    N('ygo', 'les cartes de Yu-Gi-Oh!', ['Dragon Blanc aux Yeux Bleus', 'Magicien des Ténèbres', 'Exodia l\'Interdit', 'Dragon Noir aux Yeux Rouges', 'Kuriboh', 'Pot de Cupidité', 'Force de Miroir', 'Monster Reborn'], 'Dracaufeu'),

    /* ---------- Alcools et bières ---------- */
    TH('alcool', 'les marques de bière'), TH('alcool', 'les marques de vodka'), TH('alcool', 'les cocktails'), TH('alcool', 'les marques de whisky'), TH('alcool', 'les bières belges'),
    TH('alcool', 'les marques de rhum'),
    Q('alcool', 'de quel pays vient la Corona ?', 'Du Mexique'), Q('alcool', 'cite au moins 4 ingrédients d\'un mojito.', 'Rhum, menthe, citron vert, sucre, eau gazeuse'),
    Q('alcool', 'de quel pays vient la Heineken ?', 'Des Pays-Bas'), Q('alcool', 'de quelle ville vient la Guinness ?', 'Dublin'),
    Q('alcool', 'avec quelle plante fabrique-t-on la tequila ?', 'L\'agave'), Q('alcool', 'quel est l\'alcool de base de la caïpirinha ?', 'La cachaça'),
    Q('alcool', 'de quelle ville vient le Ricard ?', 'Marseille'), Q('alcool', 'de quel pays vient la vodka Absolut ?', 'De Suède'),
    Q('alcool', 'que met-on dans un Spritz ?', 'Aperol, prosecco et eau gazeuse'), Q('alcool', 'de quel pays vient le Jägermeister ?', 'D\'Allemagne'),
    Q('alcool', 'de quel État américain vient le Jack Daniel\'s ?', 'Le Tennessee'),
    N('alcool', 'les marques de bière', ['Heineken', 'Leffe', '1664', 'Corona', 'Desperados', 'Guinness', 'Kronenbourg', 'Chimay'], 'Absolut'),
    N('alcool', 'les marques de whisky', ['Jack Daniel\'s', 'Jameson', 'Chivas', 'Ballantine\'s', 'Johnnie Walker', 'Glenfiddich', 'Lagavulin', 'Nikka'], 'Havana Club'),

    /* ---------- Orelsan ---------- */
    TH('orelsan', 'les titres d\'Orelsan'), TH('orelsan', 'les albums et projets d\'Orelsan et des Casseurs Flowters'), TH('orelsan', 'les artistes qui ont fait un feat avec Orelsan'),
    Q('orelsan', 'en quelle année est sorti Le chant des sirènes ?', '2011'), Q('orelsan', 'de quelle ville vient Orelsan ?', 'Caen'),
    Q('orelsan', 'comment s\'appelle son duo avec Gringe ?', 'Les Casseurs Flowters'), Q('orelsan', 'quel est le vrai prénom d\'Orelsan ?', 'Aurélien'),
    Q('orelsan', 'comment s\'appelle son premier album, sorti en 2009 ?', 'Perdu d\'avance'), Q('orelsan', 'quel album a-t-il sorti en 2017 ?', 'La fête est finie'),
    Q('orelsan', 'quel album a-t-il sorti en 2021 ?', 'Civilisation'), Q('orelsan', 'comment s\'appelle le documentaire tourné par son frère ?', 'Montre jamais ça à personne'),
    Q('orelsan', 'comment s\'appelle le film des Casseurs Flowters sorti en 2015 ?', 'Comment c\'est loin'), Q('orelsan', 'comment s\'appelle la série courte avec Gringe sur un canapé ?', 'Bloqués'),
    Q('orelsan', 'avec quel artiste belge chante-t-il « La pluie » ?', 'Stromae'), Q('orelsan', 'qui produit la plupart de ses morceaux ?', 'Skread'),
    N('orelsan', 'les titres d\'Orelsan', ['Basique', 'La terre est ronde', 'Suicide social', 'Défaite de famille', 'Tout va bien', 'L\'odeur de l\'essence', 'Jour meilleur', 'San'], 'Dommage'),

    /* ---------- Culture G française ---------- */
    TH('france', 'les présidents de la Ve République'), TH('france', 'les régions françaises'), TH('france', 'les fromages français'),
    TH('france', 'les départements, avec leur numéro'), TH('france', 'les grandes villes françaises'),
    Q('france', 'en quelle année a eu lieu la prise de la Bastille ?', '1789'), Q('france', 'combien y a-t-il de régions en France métropolitaine ?', '13'),
    Q('france', 'quel est le plus long fleuve de France ?', 'La Loire'), Q('france', 'qui a écrit Les Misérables ?', 'Victor Hugo'),
    Q('france', 'quel est le plus haut sommet de France ?', 'Le mont Blanc'), Q('france', 'qui était président juste avant Emmanuel Macron ?', 'François Hollande'),
    Q('france', 'en quelles années la France a-t-elle gagné la Coupe du monde de foot ?', '1998 et 2018'), Q('france', 'quel est le numéro des Bouches-du-Rhône ?', '13'),
    Q('france', 'qui a peint La Liberté guidant le peuple ?', 'Eugène Delacroix'), Q('france', 'combien d\'années dure un mandat présidentiel ?', '5 ans'),
    N('france', 'les présidents de la Ve République', ['De Gaulle', 'Pompidou', 'Giscard d\'Estaing', 'Mitterrand', 'Chirac', 'Sarkozy', 'Hollande', 'Macron'], 'Jospin'),
    N('france', 'les fromages français', ['Camembert', 'Roquefort', 'Comté', 'Brie', 'Reblochon', 'Munster', 'Cantal', 'Saint-Nectaire'], 'Gouda'),

    /* ---------- NBA ---------- */
    TH('nba', 'les franchises NBA'), TH('nba', 'les Français passés par la NBA'), TH('nba', 'les MVP de l\'histoire de la NBA'), TH('nba', 'les joueurs passés par les Lakers'),
    Q('nba', 'combien de titres NBA Michael Jordan a-t-il gagnés ?', '6'), Q('nba', 'quel numéro portait Michael Jordan aux Bulls ?', 'Le 23'),
    Q('nba', 'quelle franchise a drafté Victor Wembanyama ?', 'Les San Antonio Spurs'), Q('nba', 'qui est le meilleur marqueur de l\'histoire de la NBA ?', 'LeBron James'),
    Q('nba', 'combien de points Wilt Chamberlain a-t-il marqués dans son match record ?', '100'), Q('nba', 'quels sont les deux numéros portés par Kobe Bryant ?', 'Le 8 et le 24'),
    Q('nba', 'avec quelle équipe Tony Parker a-t-il gagné ses titres ?', 'Les San Antonio Spurs'), Q('nba', 'combien y a-t-il de franchises en NBA ?', '30'),
    Q('nba', 'dans quelle franchise Stephen Curry a-t-il fait toute sa carrière ?', 'Les Golden State Warriors'), Q('nba', 'combien de secondes dure une possession ?', '24'),
    N('nba', 'les équipes de la conférence Ouest', ['Lakers', 'Warriors', 'Spurs', 'Mavericks', 'Nuggets', 'Suns', 'Clippers', 'Thunder'], 'Chicago Bulls'),
    N('nba', 'les Français qui ont joué en NBA', ['Tony Parker', 'Boris Diaw', 'Rudy Gobert', 'Nicolas Batum', 'Evan Fournier', 'Joakim Noah', 'Victor Wembanyama', 'Ronny Turiaf'], 'Giannis Antetokounmpo'),

    /* ---------- Esport ---------- */
    TH('esport', 'les jeux d\'esport'), TH('esport', 'les équipes d\'esport'), TH('esport', 'les joueurs pros et streamers français'),
    Q('esport', 'quel club a été fondé par Kameto ?', 'La Karmine Corp'), Q('esport', 'sur quel jeu ZywOo est-il une star ?', 'Counter-Strike'),
    Q('esport', 'dans quelle équipe française joue ZywOo ?', 'Team Vitality'), Q('esport', 'comment s\'appelle le grand tournoi annuel de Dota 2 ?', 'The International'),
    Q('esport', 'dans quel jeu joue-t-on sur la carte Dust II ?', 'Counter-Strike'), Q('esport', 'comment s\'appellent les supporters de la Karmine Corp ?', 'Le Blue Wall'),
    Q('esport', 'comment s\'appelle la ligue européenne de LoL ?', 'Le LEC'), Q('esport', 'quel jeu d\'esport mélange foot et voitures ?', 'Rocket League'),
    Q('esport', 'quel studio a créé Valorant ?', 'Riot Games'),
    N('esport', 'les jeux d\'esport', ['League of Legends', 'Counter-Strike', 'Dota 2', 'Valorant', 'Rocket League', 'StarCraft II', 'Street Fighter', 'Overwatch'], 'Animal Crossing'),
    N('esport', 'les équipes d\'esport', ['Karmine Corp', 'Team Vitality', 'G2 Esports', 'Fnatic', 'T1', 'Cloud9', 'Team Liquid', 'FaZe Clan'], 'Golden State Warriors'),

    /* ---------- Échecs ---------- */
    TH('echecs', 'les champions du monde d\'échecs'), TH('echecs', 'les ouvertures d\'échecs'), TH('echecs', 'les mots du vocabulaire des échecs'),
    Q('echecs', 'combien de cases compte un échiquier ?', '64'), Q('echecs', 'quelle pièce ne se déplace qu\'en diagonale ?', 'Le fou'),
    Q('echecs', 'comment s\'appelle le coup qui déplace le roi et une tour en même temps ?', 'Le roque'), Q('echecs', 'quel Norvégien domine les échecs depuis plus de dix ans ?', 'Magnus Carlsen'),
    Q('echecs', 'quel ordinateur a battu Kasparov en 1997 ?', 'Deep Blue'), Q('echecs', 'comment s\'appelle la prise spéciale réservée au pion ?', 'La prise en passant'),
    Q('echecs', 'quelle série Netflix suit une prodige des échecs ?', 'Le Jeu de la dame'), Q('echecs', 'comment s\'appelle le mat en 4 coups qui piège les débutants ?', 'Le coup du berger'),
    Q('echecs', 'combien de pions a chaque joueur au départ ?', '8'),
    N('echecs', 'les champions du monde d\'échecs', ['Kasparov', 'Karpov', 'Fischer', 'Carlsen', 'Anand', 'Kramnik', 'Spassky', 'Capablanca'], 'Nakamura'),
    N('echecs', 'les ouvertures d\'échecs', ['Défense sicilienne', 'Partie espagnole', 'Gambit dame', 'Défense française', 'Partie italienne', 'Caro-Kann', 'Est-indienne', 'Gambit du roi'], 'Défense Maginot'),

    /* ---------- J'ai déjà / je n'ai jamais (en plus de celles du paquet d'origine) ---------- */
    J('quitté une partie de LoL en plein milieu par rage'), J('pleuré devant un Pixar'), J('payé pour un skin dans un jeu'),
    J('séché les cours ou posé un jour de congé pour un jeu vidéo'), J('fait une nuit blanche sur un jeu'), J('triché aux échecs en ligne'),
    J('regardé un match de NBA en pleine nuit'), J('fini un animé de plus de 200 épisodes'), J('ouvert un booster Yu-Gi-Oh! ou Pokémon cette année'),
    J('connu un couplet d\'Orelsan par cœur'), J('revu tous les Harry Potter d\'affilée'), J('été insulté en partie classée'),
    J('défendu la saison 8 de Game of Thrones'), J('acheté des kamas ou de l\'or sur un jeu'), J('lâché un abonnement WoW puis repris le mois d\'après'),
    J('commandé une bière sans connaître la marque pour faire le connaisseur')
  ];

  /* Paquet d'origine : les « je n'ai jamais » rejoignent le paquet principal, le reste devient « Classiques ». */
  var old = window.KHYTGOLO_CARDS || [];
  var keepJ = old.filter(function (c) { return c.t === 'jamais'; }).map(function (c) { return Object.assign({}, c, { p: 'b' }); });
  var classic = old.filter(function (c) { return c.t !== 'jamais' && !(c.t === 'mini' && c.ans); }).map(function (c) { return Object.assign({}, c, { p: 'c' }); });
  window.KHYTGOLO_CARDS = NEW.concat(keepJ, classic);
})();
