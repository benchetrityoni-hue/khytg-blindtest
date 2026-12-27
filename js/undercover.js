/* UNDERCOVER — civils, undercover et Mr White. Les mots sont dans data-undercover.js. */
(function () {
  var KP = window.KP, esc = KP.esc, TH = window.UNDERCOVER_THEMES;
  var ROLE = { civ: ['Civil', '😇'], uc: ['Undercover', '🕵️'], mw: ['Mr White', '👻'] };
  var PTS = { civ: 2, uc: 5, mw: 5, guess: 6 };
  function G() { return KP.g('uc'); }
  function maxImp() { return Math.max(1, Math.floor((KP.ids().length - 1) / 2)); }
  function fix(g, keep) {
    var o = g.opts, m = maxImp(), other = keep === 'nUC' ? 'nMW' : 'nUC';
    if (!keep) keep = 'nUC';
    while (o.nUC + o.nMW > m) { if (o[other] > 0) o[other]--; else o[keep]--; }
    if (o.nUC + o.nMW < 1) o.nUC = 1;
  }
  function norm(s) { return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, ''); }
  function alive(g, role) { return g.alive.filter(function (id) { return !role || (role === 'imp' ? g.roles[id] !== 'civ' : g.roles[id] === role); }); }

  KP.games.uc = {
    fresh: function () { var g = { phase: 'setup', opts: { themes: ['anime', 'onepiece', 'general'], nUC: 1, nMW: 1 } }; fix(g); return g; },
    fix: fix,
    start: function (over) {
      var g = G(); fix(g);
      var o = Object.assign({}, g.opts, over || {}), seen = KP.state.seen.uc = KP.state.seen.uc || [];
      var pool = [];
      o.themes.forEach(function (t) { TH[t].pairs.forEach(function (p, i) { pool.push(t + ':' + i); }); });
      var left = pool.filter(function (k) { return seen.indexOf(k) < 0; });
      if (!left.length) { KP.state.seen.uc = seen = seen.filter(function (k) { return pool.indexOf(k) < 0; }); left = pool; }
      var key = KP.pick(left); seen.push(key);
      var pr = TH[key.split(':')[0]].pairs[+key.split(':')[1]].split('|');
      if (Math.random() < 0.5) pr.reverse();
      g.theme = key.split(':')[0]; g.words = { civ: pr[0], uc: pr[1] };
      var ids = KP.shuffle(KP.ids()); g.roles = {};
      ids.forEach(function (id, i) { g.roles[id] = i < o.nUC ? 'uc' : i < o.nUC + o.nMW ? 'mw' : 'civ'; });
      g.alive = KP.ids(); g.di = 0; g.round = 1; g.out = null; g.winner = null; g.awarded = false; g.drunk = false; g.guess = null; g.peek = null;
      g.phase = 'deal';
      return true;
    }
  };

  function firstSpeaker(g) {
    var ok = g.alive.filter(function (id) { return g.roles[id] !== 'mw'; });
    g.first = KP.pick(ok.length ? ok : g.alive);
  }
  function speakOrder(g) {
    var seats = KP.ids().filter(function (id) { return g.alive.indexOf(id) >= 0; }), i = Math.max(0, seats.indexOf(g.first));
    return seats.slice(i).concat(seats.slice(0, i));
  }
  function check(g) {
    var imp = alive(g, 'imp').length, civ = alive(g, 'civ').length;
    if (imp === 0) return 'civ';
    var lost = Object.keys(g.roles).filter(function (id) { return g.roles[id] === 'civ'; }).length - civ;
    if (civ <= 1 || lost >= 2) return 'imp';
    return null;
  }
  function finish(g, w) {
    g.winner = w; g.phase = 'end';
    if (g.awarded) return; g.awarded = true;
    Object.keys(g.roles).forEach(function (id) {
      var r = g.roles[id];
      if (w === 'civ' && r === 'civ') KP.addPoints(id, PTS.civ, 'uc');
      if (w === 'imp' && r !== 'civ') KP.addPoints(id, PTS[r], 'uc');
      if (w === 'mw' && r === 'mw' && id === g.out) KP.addPoints(id, PTS.guess, 'uc');
    });
  }
  function won(g, id) { var r = g.roles[id]; return g.winner === 'civ' ? r === 'civ' : g.winner === 'imp' ? r !== 'civ' : (r === 'mw' && id === g.out); }

  KP.screens.uc = function () {
    var g = G(), h = '';
    if (g.phase !== 'setup' && (!g.roles || Object.keys(g.roles).some(function (id) { return !KP.P(id); }))) g.phase = 'setup';
    switch (g.phase) {
      case 'deal': {
        var p = KP.P(KP.ids()[g.di]);
        return '<div class="row"><span class="label grow">Distribution ' + (g.di + 1) + ' / ' + KP.ids().length + '</span>' + KP.quitBtn('uc') + '</div>' +
          '<div class="card hot center"><p class="mute">Passe le téléphone à</p><div class="bigname" style="--c:' + p.color + '">' + p.emoji + ' ' + esc(p.name) + '</div>' +
          '<p class="mute small">Les autres, on regarde ailleurs.</p></div>' +
          '<button class="btn primary wide" data-act="uc.show">Voir mon mot secret</button>';
      }
      case 'dealshow': {
        var q = KP.P(KP.ids()[g.di]);
        return '<p class="center">' + KP.pl(q) + ', rien que pour tes yeux :</p>' + secret(g, q.id) +
          '<button class="btn primary wide" data-act="uc.hide">C\'est retenu, je cache</button>';
      }
      case 'clues': {
        h = '<div class="row"><span class="label grow">Manche ' + g.round + ' · ' + TH[g.theme].emoji + ' ' + TH[g.theme].name + '</span>' + KP.quitBtn('uc') + '</div>' +
          '<h2>Un indice chacun</h2><p class="mute">Chacun donne un seul mot en lien avec le sien, dans cet ordre. Trop précis, tu te grilles. Trop vague, tu es suspect.</p>' +
          '<ol class="order">' + speakOrder(g).map(function (id) { return '<li>' + KP.pl(id) + '</li>'; }).join('') + '</ol>' +
          '<p class="small mute center">Encore en jeu : ' + alive(g, 'civ').length + ' civils et ' + alive(g, 'imp').length + ' infiltrés.</p>' +
          '<button class="btn primary wide" data-act="uc.vote">On débat, puis on vote</button>' +
          '<button class="btn ghost wide" data-act="uc.peekpick">J\'ai oublié mon mot</button>';
        return h;
      }
      case 'peekpick':
        return '<h2>Qui a oublié son mot ?</h2><div class="pgrid">' + g.alive.map(function (id) { return KP.pbtn(KP.P(id), 'uc.peek'); }).join('') + '</div><button class="btn wide" data-act="uc.clues">Retour</button>';
      case 'peek':
        return '<p class="center">Passe le téléphone à ' + KP.pl(g.peek) + '.</p>' +
          '<button class="btn wide hold" style="min-height:8rem"><span class="hl">Maintiens appuyé pour revoir ton mot</span><span class="hs big">' + (g.roles[g.peek] === 'mw' ? 'Tu es Mr White 👻' : esc(g.words[g.roles[g.peek]])) + '</span></button>' +
          '<button class="btn primary wide" data-act="uc.clues">C\'est bon</button>';
      case 'vote':
        return '<h2>Qui est éliminé ?</h2><p class="mute">À 3, tout le monde pointe du doigt. Touchez le joueur qui a pris le plus de votes.</p>' +
          '<div class="pgrid">' + g.alive.map(function (id) { return KP.pbtn(KP.P(id), 'uc.out'); }).join('') + '</div>' +
          '<button class="btn ghost wide" data-act="uc.clues">Revenir aux indices</button>';
      case 'reveal': {
        var r = g.roles[g.out], o = KP.P(g.out);
        h = '<div class="card hot center"><div class="bigname" style="--c:' + o.color + '">' + o.emoji + ' ' + esc(o.name) + '</div><p class="mute">était…</p>' +
          '<div class="secret"><div class="word">' + ROLE[r][1] + ' ' + ROLE[r][0] + '</div></div></div>';
        if (r === 'mw') {
          if (g.guess == null) return h + '<div class="card"><p><b>Dernière chance :</b> ' + esc(o.name) + ' peut deviner le mot des civils pour gagner seul.</p>' +
            '<input type="text" id="uc-guess" maxlength="40" autocomplete="off" placeholder="Le mot des civils">' +
            '<button class="btn primary wide" data-act="uc.guess">Valider ma réponse</button><button class="btn ghost wide" data-act="uc.noguess">Aucune idée</button></div>';
          return h + '<div class="card"><p>Mr White propose « <b>' + esc(g.guess) + '</b> ». Les civils, c\'est votre mot ?</p><div class="row">' +
            '<button class="btn ok grow" data-act="uc.gok">Oui, il a trouvé</button><button class="btn bad grow" data-act="uc.gko">Non, raté</button></div></div>';
        }
        var w = check(g);
        return h + '<button class="btn primary wide" data-act="uc.cont">' + (w ? 'Voir le résultat' : 'La partie continue') + '</button>';
      }
      case 'end': {
        var title = g.winner === 'civ' ? '😇 Les civils gagnent' : g.winner === 'imp' ? '🕵️ Les infiltrés gagnent' : '👻 Mr White a tout deviné';
        h = '<h2>' + title + '</h2><div class="card"><p>Mot des civils : <b>' + esc(g.words.civ) + '</b></p><p>Mot de l\'undercover : <b>' + esc(g.words.uc) + '</b></p>' +
          '<div class="roles">' + KP.ids().map(function (id) {
            var r = g.roles[id], pts = won(g, id) ? (g.winner === 'mw' ? PTS.guess : PTS[r]) : 0;
            return KP.pl(id) + '<span class="tag ' + r + '">' + ROLE[r][1] + ' ' + ROLE[r][0] + '</span><b>' + (pts ? '+' + pts : '–') + '</b>';
          }).join('') + '</div></div>';
        var n = KP.scale(2);
        if (!g.drunk) h += '<button class="btn wide" data-act="uc.drink">' + KP.sipWord() + ' Les perdants : ' + KP.unit(n) + ' chacun</button>';
        return h + '<div class="row"><button class="btn grow" data-act="uc.start">Rejouer</button><button class="btn primary grow" data-act="uc.finish">Terminer</button></div>';
      }
    }
    /* Réglages */
    fix(g);
    var N = KP.ids().length, o2 = g.opts, m = maxImp();
    var nums = function (k, min) { var a = []; for (var i = min; i <= Math.min(m, 3); i++) a.push([i, String(i)]); return KP.seg('uc', k, a); };
    return '<h2>Undercover</h2><p class="mute">Tout le monde reçoit le même mot, sauf les infiltrés. Bluffez, accusez, votez.</p>' + KP.whoPlays(3) +
      '<div class="card">' + KP.field('Thèmes (plusieurs possibles)', KP.multi('uc', 'themes', Object.keys(TH).map(function (k) { return [k, TH[k].emoji + ' ' + TH[k].name]; }))) +
      KP.field('🕵️ Undercover (mot proche)', nums('nUC', 0)) + KP.field('👻 Mr White (aucun mot)', nums('nMW', 0)) +
      '<p class="small mute">' + N + ' joueurs : ' + KP.plural(N - o2.nUC - o2.nMW, 'civil') + ', ' + o2.nUC + ' undercover, ' + o2.nMW + ' Mr White.</p></div>' +
      '<details><summary>Règles et points</summary><ul><li>On se passe le téléphone : chacun lit son mot en secret. L\'undercover ne sait pas qu\'il l\'est.</li>' +
      '<li>Chaque manche : un indice chacun, débat, vote, un joueur est éliminé.</li><li>Mr White éliminé peut deviner le mot des civils : s\'il trouve, il gagne seul (+' + PTS.guess + ').</li>' +
      '<li>Les civils gagnent s\'ils éliminent tous les infiltrés (+' + PTS.civ + ' chacun). Les infiltrés gagnent dès que deux civils sont éliminés, ou s\'il ne reste qu\'un civil (+' + PTS.uc + ' chacun).</li></ul></details>' +
      '<button class="btn primary wide" data-act="uc.start">Distribuer les mots</button>';
  };
  function secret(g, id) {
    var r = g.roles[id];
    if (r === 'mw') return '<div class="secret"><div class="word">👻 Mr White</div><p style="margin-top:.6rem">Tu n\'as pas de mot. Écoute les autres, improvise, et ne te fais pas griller.</p></div>';
    return '<div class="secret"><p class="mute small">Ton mot</p><div class="word">' + esc(g.words[r]) + '</div></div>';
  }
  function R() { KP.render(); window.scrollTo(0, 0); }

  KP.actions['uc.start'] = function () { KP.games.uc.start(); R(); };
  KP.actions['uc.show'] = function () { G().phase = 'dealshow'; R(); };
  KP.actions['uc.hide'] = function () { var g = G(); g.di++; if (g.di >= KP.ids().length) { g.phase = 'clues'; firstSpeaker(g); } else g.phase = 'deal'; R(); };
  KP.actions['uc.clues'] = function () { var g = G(); g.peek = null; g.phase = 'clues'; R(); };
  KP.actions['uc.peekpick'] = function () { G().phase = 'peekpick'; R(); };
  KP.actions['uc.peek'] = function (d) { var g = G(); g.peek = d.p; g.phase = 'peek'; R(); };
  KP.actions['uc.vote'] = function () { G().phase = 'vote'; R(); };
  KP.actions['uc.out'] = function (d) {
    KP.confirm('Éliminer ' + KP.P(d.p).name + ' ?', 'Éliminer', function () {
      var g = G(); g.out = d.p; g.guess = null; g.alive = g.alive.filter(function (id) { return id !== d.p; }); g.phase = 'reveal'; window.scrollTo(0, 0);
    });
  };
  function cont() { var g = G(), w = check(g); if (w) finish(g, w); else { g.round++; g.phase = 'clues'; firstSpeaker(g); } R(); }
  KP.actions['uc.cont'] = cont;
  KP.actions['uc.guess'] = function () {
    var g = G(), v = document.getElementById('uc-guess').value.trim();
    if (!v) { KP.toast('Écris ta réponse, ou touche « Aucune idée »'); return; }
    if (norm(v) === norm(g.words.civ)) { finish(g, 'mw'); R(); return; }
    g.guess = v; R();
  };
  KP.actions['uc.noguess'] = cont;
  KP.actions['uc.gok'] = function () { finish(G(), 'mw'); R(); };
  KP.actions['uc.gko'] = cont;
  KP.actions['uc.drink'] = function () {
    var g = G(), n = KP.scale(2); g.drunk = true;
    KP.ids().forEach(function (id) { if (g.roles[id] && !won(g, id)) KP.state.assign[id] = n; });
    KP.applySips(); KP.render();
  };
  KP.actions['uc.finish'] = function () { KP.finishGame('uc'); };
})();
