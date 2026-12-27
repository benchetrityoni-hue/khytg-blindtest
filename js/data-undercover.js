/* UNDERCOVER — paires de mots par thème, au format "mot A|mot B".
   Pour en ajouter : une ligne de plus dans le bon thème. */
window.UNDERCOVER_THEMES = {
  anime: { name: "Animés", emoji: "🍥", pairs: [
    "Naruto|Sasuke", "Goku|Vegeta", "Luffy|Naruto", "Light Yagami|L", "Eren|Livaï", "Tanjiro|Zenitsu", "Gojo|Sukuna", "Deku|Bakugo",
    "Edward Elric|Alphonse Elric", "Saitama|Genos", "Gon|Kirua", "Kakashi|Jiraya", "Itachi|Madara", "Sharingan|Byakugan", "Rasengan|Chidori",
    "Kamehameha|Genkidama", "Super Saiyan|Ultra Instinct", "Konoha|Soul Society", "Shinigami|Hollow", "Titan|Kaiju", "Death Note|Code Geass",
    "Pokémon|Digimon", "Pikachu|Dracaufeu", "Sangohan|Trunks", "Freezer|Cell", "Ichigo|Rukia", "Chakra|Nen", "Haki|Ki",
    "Akatsuki|Brigade Fantôme", "Hokage|Roi des pirates", "Demon Slayer|Jujutsu Kaisen", "Nezuko|Power", "Denji|Aki", "Mikasa|Annie",
    "All Might|Endeavor", "Hisoka|Orochimaru", "Jotaro|Dio", "Fairy Tail|Black Clover", "Totoro|Ponyo", "Le Voyage de Chihiro|Princesse Mononoké",
    "Kirito|Sung Jin-Woo", "Haikyuu|Kuroko no Basket", "Blue Lock|Captain Tsubasa", "Opening|Ending", "Manga|Webtoon", "Shonen|Seinen",
    "Tsundere|Yandere", "Senpai|Sensei", "Ramen|Onigiri", "Bataillon d'exploration|Brigade spéciale"
  ] },
  onepiece: { name: "One Piece", emoji: "👒", pairs: [
    "Zoro|Sanji", "Luffy|Ace", "Nami|Robin", "Usopp|Chopper", "Franky|Brook", "Shanks|Barbe Blanche", "Kaido|Big Mom", "Barbe Noire|Crocodile",
    "Law|Kid", "Sabo|Koala", "Garp|Sengoku", "Akainu|Aokiji", "Kizaru|Fujitora", "Mihawk|Rayleigh", "Doflamingo|Katakuri", "Boa Hancock|Vivi",
    "Jinbe|Arlong", "Baggy|Foxy", "Vogue Merry|Thousand Sunny", "Gomu Gomu no Mi|Mera Mera no Mi", "Haki des rois|Haki de l'armement",
    "Marine|Gouvernement mondial", "Grand Corsaire|Empereur", "Rob Lucci|Kaku", "Alabasta|Dressrosa", "Wano|Whole Cake Island",
    "Skypiea|Île des Hommes-Poissons", "Impel Down|Marineford", "Enies Lobby|Thriller Bark", "Sabaody|Water Seven", "Grand Line|Nouveau Monde",
    "Le One Piece|Ponéglyphe", "Log Pose|Den Den Mushi", "Vivre Card|Avis de recherche", "Gear Second|Gear Fourth", "Gear 5|Éveil du fruit",
    "Armée révolutionnaire|CP0", "Dragon céleste|Cinq Étoiles", "Gol D. Roger|Monkey D. Dragon", "Oden|Kinemon", "Yamato|Momonosuke",
    "Carrot|Bepo", "Marco|Chopper", "Perona|Moria", "Bon Clay|Ivankov", "Smoker|Tashigi", "Kobby|Hermep", "Bartolomeo|Cavendish"
  ] },
  marvel: { name: "Marvel", emoji: "🦸", pairs: [
    "Iron Man|War Machine", "Captain America|Bucky", "Thor|Loki", "Hulk|La Chose", "Spider-Man|Venom", "Black Widow|Hawkeye", "Thanos|Ultron",
    "Wolverine|Deadpool", "Professeur X|Magneto", "Doctor Strange|Wanda", "Vision|Jarvis", "Black Panther|Killmonger", "Star-Lord|Rocket",
    "Groot|Drax", "Gamora|Nebula", "Ant-Man|La Guêpe", "Captain Marvel|Miss Marvel", "Nick Fury|Phil Coulson", "Mjolnir|Stormbreaker",
    "Bouclier de Captain America|Armure d'Iron Man", "Gant de l'infini|Pierres d'infinité", "Wakanda|Asgard", "Avengers|X-Men", "S.H.I.E.L.D.|Hydra",
    "Peter Parker|Miles Morales", "Bouffon Vert|Docteur Octopus", "Daredevil|Punisher", "Cyclope|Jean Grey", "Les 4 Fantastiques|Les Gardiens de la Galaxie",
    "Shang-Chi|Moon Knight", "Tony Stark|Bruce Banner", "Vibranium|Adamantium", "Tesseract|Œil d'Agamotto", "Endgame|Infinity War",
    "Multivers|Royaume quantique", "Odin|Héla", "Kang|Docteur Fatalis", "Mystique|Malicia", "Gambit|Diablo", "Stan Lee|Kevin Feige",
    "Tom Holland|Tobey Maguire", "Robert Downey Jr.|Chris Evans", "Valkyrie|Lady Sif", "Falcon|Le Vautour", "Le Snap|Le Blip"
  ] },
  got: { name: "Game of Thrones", emoji: "🐉", pairs: [
    "Jon Snow|Robb Stark", "Daenerys|Cersei", "Tyrion|Varys", "Jaime|Brienne", "Arya|Sansa", "Ned Stark|Robert Baratheon", "Joffrey|Ramsay",
    "Le Limier|La Montagne", "Littlefinger|Tywin", "Stannis|Renly", "Mélisandre|Thoros de Myr", "Bran|Rickon", "Drogon|Viserion",
    "Marcheurs blancs|Sauvageons", "Roi de la Nuit|Roi fou", "Garde de Nuit|Garde royale", "Winterfell|Port-Réal", "Le Mur|Châteaunoir",
    "Trône de fer|Main du roi", "Stark|Lannister", "Targaryen|Baratheon", "Tyrell|Martell", "Greyjoy|Bolton", "Dothrakis|Immaculés",
    "Khal Drogo|Daario", "Jorah|Barristan", "Samwell|Mestre Aemon", "Ygritte|Tormund", "Hodor|Podrick", "Bronn|Davos",
    "Oberyn Martell|Euron Greyjoy", "Theon|Yara", "Missandei|Ver Gris", "Margaery|Olenna", "Noces pourpres|Bataille des bâtards",
    "Feu grégeois|Verredragon", "Acier valyrien|Aiguille", "Grand Septuaire|Banque de Fer", "Sans-Visage|Fils de la Harpie", "Essos|Westeros",
    "Braavos|Meereen", "Fantôme|Nymeria", "Valar Morghulis|Winter is coming", "Peyredragon|Castral Roc", "Rhaenyra|Alicent", "Daemon|Aemond"
  ] },
  hp: { name: "Harry Potter", emoji: "⚡", pairs: [
    "Harry|Neville", "Ron|Hermione", "Dumbledore|McGonagall", "Voldemort|Grindelwald", "Rogue|Lupin", "Sirius Black|James Potter", "Drago|Dudley",
    "Hagrid|Dobby", "Fred Weasley|Percy Weasley", "Ginny|Luna", "Bellatrix|Ombrage", "Lucius Malefoy|Peter Pettigrow", "Gryffondor|Serpentard",
    "Poufsouffle|Serdaigle", "Poudlard|Beauxbâtons", "Azkaban|Gringotts", "Pré-au-Lard|Chemin de Traverse", "Quidditch|Tournoi des Trois Sorciers",
    "Vif d'or|Cognard", "Baguette de sureau|Épée de Gryffondor", "Nimbus 2000|Éclair de Feu", "Cape d'invisibilité|Carte du Maraudeur",
    "Pierre philosophale|Pierre de résurrection", "Horcruxe|Relique de la Mort", "Expelliarmus|Stupéfix", "Avada Kedavra|Endoloris",
    "Patronus|Détraqueur", "Mangemort|Auror", "Ministère de la Magie|Ordre du Phénix", "Armée de Dumbledore|Brigade inquisitoriale",
    "Hedwige|Croûtard", "Buck|Fumseck", "Basilic|Aragog", "Choixpeau|Coupe de feu", "Polynectar|Felix Felicis", "Moldu|Cracmol",
    "Sang-Pur|Sang-Mêlé", "Loup-garou|Animagus", "Elfe de maison|Gobelin", "Poudlard Express|Magicobus", "Bièraubeurre|Jus de citrouille",
    "Dragées de Bertie Crochue|Chocogrenouille", "Maugrey|Lockhart", "Cho Chang|Fleur Delacour", "Cédric Diggory|Viktor Krum",
    "Chambre des Secrets|Salle sur Demande", "Saule cogneur|Forêt interdite"
  ] },
  mixte: { name: "Réalité / animés", emoji: "🌍", pairs: [
    "Luffy|Jack Sparrow", "Goku|Superman", "Zoro|Samouraï", "Naruto|Ninja", "Pikachu|Hamster", "Hokage|Président", "Titan|Godzilla",
    "Death Note|Journal intime", "L|Sherlock Holmes", "Saitama|Mike Tyson", "Rock Lee|Bruce Lee", "All Might|Captain America", "Totoro|Winnie l'Ourson",
    "Shinigami|La Faucheuse", "Konoha|Tokyo", "Akatsuki|Mafia", "La Marine de One Piece|La police", "Poké Ball|Balle de tennis",
    "Dragon Ball|Boule de pétanque", "Kamehameha|Hadouken", "Captain Tsubasa|Mbappé", "Kuroko no Basket|NBA", "Hajime no Ippo|Rocky",
    "Sanji|Philippe Etchebest", "Food Wars|Top Chef", "Blue Lock|Clairefontaine", "Initial D|Fast and Furious", "Kaiji|Squid Game",
    "Sword Art Online|Casque VR", "Senku|Einstein", "Nami|Miss Météo", "Usopp|Pinocchio", "Chopper|Bambi", "Franky|Terminator",
    "Sharingan|Lentilles de contact", "Chakra|Yoga", "Cosplay|Déguisement", "Japan Expo|Comic-Con", "Crunchyroll|Netflix", "Manga|BD",
    "Opening|Générique", "Otaku|Geek", "Sensei|Prof", "Bento|Tupperware", "Kimono|Peignoir", "Dojo|Salle de sport",
    "Shonen Jump|Journal de Mickey", "Light Yagami|Dexter", "Katana|Sabre laser"
  ] },
  general: { name: "Culture générale", emoji: "🧠", pairs: [
    "Chat|Chien", "Pizza|Tacos", "Kebab|Burger", "Coca|Pepsi", "McDo|Burger King", "PlayStation|Xbox", "iPhone|Samsung", "Netflix|YouTube",
    "Messi|Ronaldo", "PSG|OM", "Paris|Londres", "Plage|Piscine", "Ski|Snowboard", "Bière|Vin", "Vodka|Rhum", "Café|Thé", "Guitare|Ukulélé",
    "Avion|Hélicoptère", "Vélo|Trottinette", "Métro|Bus", "Instagram|TikTok", "Snapchat|WhatsApp", "Fortnite|Minecraft", "FIFA|Rocket League",
    "Mario|Sonic", "Zelda|Peach", "Batman|Superman", "Star Wars|Dune", "Le Seigneur des Anneaux|Harry Potter", "Noël|Nouvel An",
    "Anniversaire|Mariage", "Lune|Soleil", "Requin|Dauphin", "Lion|Tigre", "Croissant|Pain au chocolat", "Raclette|Fondue", "Nutella|Confiture",
    "Ketchup|Mayonnaise", "Douche|Bain", "Lit|Canapé", "Lycée|Fac", "Dentiste|Médecin", "Pompier|Policier", "Squid Game|Koh-Lanta",
    "Rap|Rock", "Uber|Taxi", "Sieste|Grasse matinée", "Tinder|Leboncoin"
  ] }
};
