/* SOIRÉE ALÉATOIRE — enchaîne des manches courtes tirées au sort parmi les 4 jeux. */
(function () {
  var KP = window.KP, GM = KP.GAMES;
  var QUICK = {
    ko: { txt: '8 cartes', run: function () { return KP.games.ko.start({ len: 8 }); } },
    uc: { txt: 'une partie', run: function () { return KP.games.uc.start({ themes: Object.keys(window.UNDERCOVER_THEMES) }); } },
    pi: { txt: '3 dessins, mode surprise', run: function () { return KP.games.pi.start({ mode: 'random', turns: 1, limit: 3, dur: 45, cats: Object.keys(window.PICTIONARY_WORDS) }); } },
    bt: { txt: '5 questions', run: function () { return KP.games.bt.start({ src: 'lists', lists: ['series', 'cartoons', 'quotes'], n: 5, finale: false }); } }
  };
  var len = 6;
  function plan(n) {
    var ids = Object.keys(GM).filter(function (g) { return g !== 'bt'; }), out = KP.shuffle(ids);
    while (out.length < n) { var c = KP.pick(ids.filter(function (g) { return g !== out[out.length - 1]; })); out.push(c); }
    return out.slice(0, n);
  }
  KP.screens.soiree = function () {
    var so = KP.state.soiree, h = '';
    if (!so) {
      return '<h2>Soirée aléatoire</h2><p class="mute">L\'appli tire au sort une suite de manches courtes. Les points s\'additionnent, le classement tombe à la fin.</p>' +
        '<div class="card"><span class="label">Nombre de manches</span><div class="seg">' + [4, 6, 8].map(function (n) { return '<button class="' + (len === n ? 'on' : '') + '" data-act="so.len" data-n="' + n + '">' + n + ' manches</button>'; }).join('') + '</div></div>' +
        '<button class="btn primary wide" data-act="so.start">Tirer le programme</button>';
    }
    var over = so.i >= so.plan.length;
    h = '<h2>' + (over ? 'Soirée terminée' : 'Manche ' + (so.i + 1) + ' sur ' + so.plan.length) + '</h2>';
    if (over) {
      var win = KP.ranking()[0];
      h += '<div class="card hot center"><p class="mute">Le boss de la soirée</p><div class="bigname" style="--c:' + win.color + '">👑 ' + KP.esc(win.name) + '</div></div>' + KP.rankHtml(function (p) { return p.score; }, false) +
        '<div class="row"><button class="btn grow" data-act="so.stop">Retour à l\'accueil</button><button class="btn primary grow" data-act="so.start">Nouvelle série</button></div>';
      return h;
    }
    h += '<ol class="plan">' + so.plan.map(function (g, i) { return '<li class="' + (i < so.i ? 'done' : i === so.i ? 'cur' : '') + '"><span>' + GM[g].emoji + '</span><span>' + GM[g].name + ' <span class="small mute">· ' + QUICK[g].txt + '</span></span></li>'; }).join('') + '</ol>';
    var g = so.plan[so.i];
    h += '<button class="btn primary wide" data-act="so.play">' + (so.playing && KP.inProgress(g) ? 'Reprendre : ' : 'Lancer : ') + GM[g].emoji + ' ' + GM[g].name + '</button>' +
      '<div class="row"><button class="btn grow" data-act="so.skip">Passer cette manche</button><button class="btn ghost grow" data-act="so.quit">Arrêter la soirée</button></div>' +
      '<span class="label">Classement provisoire</span>' + KP.rankHtml(function (p) { return p.score; }, false);
    return h;
  };
  function drop() { var so = KP.state.soiree, g = so && so.plan[so.i]; if (so && so.playing && g) KP.g(g).phase = 'setup'; }
  KP.actions['so.len'] = function (d) { len = +d.n; KP.render(); };
  KP.actions['so.start'] = function () { KP.state.soiree = { plan: plan(len), i: 0, playing: false }; KP.render(); window.scrollTo(0, 0); };
  KP.actions['so.play'] = function () {
    var so = KP.state.soiree, g = so.plan[so.i];
    if (so.playing && KP.inProgress(g)) { KP.go(g); return; }
    KP.g(g); if (QUICK[g].run() === false) return;
    so.playing = true; KP.go(g);
  };
  KP.actions['so.skip'] = function () { var so = KP.state.soiree; drop(); so.i++; so.playing = false; KP.render(); };
  KP.actions['so.stop'] = function () { KP.state.soiree = null; KP.go('hub'); };
  KP.actions['so.quit'] = function () { KP.confirm('Arrêter la soirée aléatoire ? Les points sont gardés.', 'Arrêter', function () { drop(); KP.state.soiree = null; KP.state.screen = 'hub'; }); };
})();
