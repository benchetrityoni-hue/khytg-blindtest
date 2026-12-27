/* Devine la réponse à partir du nom d'un fichier audio. Première règle qui correspond = réponse.
   Pour corriger une réponse : ajoute une ligne [/mot du nom de fichier/i, 'Bonne réponse'] en haut de la liste. */
window.KBT_NAMES = [
  [/shippu?den/i, 'Naruto Shippuden'], [/naruto/i, 'Naruto'], [/blue exorcist/i, 'Blue Exorcist'], [/charlotte/i, 'Charlotte'], [/guilty crown/i, 'Guilty Crown'],
  [/チェンソーマン|chainsaw/i, 'Chainsaw Man'], [/フリーレン|frieren/i, 'Frieren'], [/angel beats/i, 'Angel Beats!'], [/assassination classroom/i, 'Assassination Classroom'],
  [/attack on titan|shingeki/i, 'L\'Attaque des Titans'], [/black clover/i, 'Black Clover'], [/boku dake ga inai machi|erased/i, 'Erased'],
  [/hero academia/i, 'My Hero Academia'], [/classroom of the elite/i, 'Classroom of the Elite'], [/code geass/i, 'Code Geass'], [/cowboy bebop/i, 'Cowboy Bebop'],
  [/danmachi/i, 'DanMachi'], [/death note/i, 'Death Note'], [/death parade/i, 'Death Parade'], [/demon slayer|kimetsu/i, 'Demon Slayer'], [/eyeshield/i, 'Eyeshield 21'],
  [/fairy tail/i, 'Fairy Tail'], [/fire force/i, 'Fire Force'], [/food wars|shokugeki/i, 'Food Wars'], [/fullmetal/i, 'Fullmetal Alchemist: Brotherhood'],
  [/g[am]{2}bling ?school|kakegurui/i, 'Kakegurui (Gambling School)'], [/gto|onizuka/i, 'GTO'], [/haiky/i, 'Haikyu!!'], [/hajime no ippo/i, 'Hajime no Ippo'],
  [/hell.?s paradise/i, 'Hell\'s Paradise'], [/high ?school ?of ?the ?dead/i, 'Highschool of the Dead'], [/kuroko/i, 'Kuroko\'s Basket'], [/mirai nikki/i, 'Mirai Nikki'],
  [/mob psycho/i, 'Mob Psycho 100'], [/no game no life/i, 'No Game No Life'], [/noragami/i, 'Noragami'], [/one piece/i, 'One Piece'], [/one punch/i, 'One Punch Man'],
  [/bleach/i, 'Bleach'], [/overlord/i, 'Overlord'], [/parasyte|parasite/i, 'Parasite'], [/psycho pass/i, 'Psycho-Pass'], [/re.?zero/i, 'Re:Zero'],
  [/samurai champloo/i, 'Samurai Champloo'], [/\bsao\b|sword art/i, 'Sword Art Online'], [/solo leveling/i, 'Solo Leveling'], [/soul eater/i, 'Soul Eater'],
  [/steins.?gate/i, 'Steins;Gate'], [/seven deadly sins/i, 'The Seven Deadly Sins'], [/tokyo ghoul/i, 'Tokyo Ghoul'], [/tokyo revengers/i, 'Tokyo Revengers'],
  [/tower of god/i, 'Tower of God'], [/dr\.? ?stone/i, 'Dr. Stone'], [/マッシュル|mashle/i, 'Mashle'], [/呪術廻戦|jujutsu/i, 'Jujutsu Kaisen'],
  /* Dessins animés */
  [/batman/i, 'Batman, la série animée'], [/loud/i, 'Bienvenue chez les Loud'], [/bob l.?.?ponge/i, 'Bob l\'éponge'], [/c[ée]dric/i, 'Cédric'], [/famille pirate/i, 'La Famille Pirate'],
  [/dexter/i, 'Le Laboratoire de Dexter'], [/supers? nanas|powerpuff/i, 'Les Supers Nanas'], [/dalton/i, 'Les Dalton'], [/lucky luke/i, 'Lucky Luke'], [/oggy/i, 'Oggy et les Cafards'],
  [/pok[ée]mon/i, 'Pokémon'], [/titeuf/i, 'Titeuf'], [/titi et grosminet/i, 'Titi et Grosminet mènent l\'enquête'], [/yu.?gi.?oh.?gx/i, 'Yu-Gi-Oh! GX'], [/yu.?gi.?oh/i, 'Yu-Gi-Oh!'],
  [/goldorak/i, 'Goldorak'], [/gadget/i, 'Inspecteur Gadget'], [/nicky larson/i, 'Nicky Larson'], [/jimmy ?neutron/i, 'Jimmy Neutron'], [/kangoo/i, 'Kangoo Juniors'],
  [/lyoko/i, 'Code Lyoko'], [/cit[ée]s d.?or/i, 'Les Mystérieuses Cités d\'or'], [/zinzins/i, 'Les Zinzins de l\'espace'], [/looney/i, 'Looney Tunes'], [/marcelino/i, 'Marcelino'],
  [/martin myst/i, 'Martin Mystère'], [/maya/i, 'Maya l\'abeille'], [/marsupilami/i, 'Mon ami Marsupilami'], [/parrains magiques/i, 'Mes parrains sont magiques'],
  [/scooby/i, 'Quoi d\'neuf Scooby-Doo ?'], [/ratz/i, 'Ratz'], [/shuriken school/i, 'Shuriken School'], [/sourire d.?enfer/i, 'Sourire d\'enfer'], [/south park/i, 'South Park'],
  [/spider.?man ?1994/i, 'Spider-Man, l\'homme-araignée (1994)'], [/teen titans/i, 'Teen Titans'], [/tom et jerry/i, 'Tom et Jerry'], [/winx/i, 'Winx Club'], [/garfield/i, 'Garfield'],
  [/totally spies/i, 'Totally Spies!']
];
window.kbtAnswer = function (file) {
  var n = file.replace(/\.[a-z0-9]{2,4}$/i, '');
  for (var i = 0; i < window.KBT_NAMES.length; i++) if (window.KBT_NAMES[i][0].test(n)) return window.KBT_NAMES[i][1];
  return n.replace(/[「」『』\[\]()|_]+/g, ' ').replace(/\b(creditless|credit(less)?|opening|ending|op ?\d*|ed ?\d*|g[ée]n[ée]rique|intro|theme song|official|full|hd|uhd|4k|1080p|720p|60 ?fps|subbed|vostfr|tv|saison \d+|season \d+|s\d+|french|fran[cç]ais(e)?|fr|mp3)\b/gi, ' ').replace(/\s+/g, ' ').trim() || n;
};
