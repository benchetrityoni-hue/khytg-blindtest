/* KHYTG'OLO — jeu de cartes à gorgées. Les cartes sont dans data-khytgolo.js. */
(function () {
  var KP = window.KP, esc = KP.esc;
  var TYPES = {
    defi: ['Défi', '🎯', 'var(--pink)'], tous: ['Tout le monde', '🙌', 'var(--cyan)'], jamais: ["Je n'ai jamais", '🙈', 'var(--violet)'],
    qui: ['Qui pourrait…', '👉', 'var(--yellow)'], duel: ['Duel', '⚔️', '#ff8a3d'], theme: ['Thème', '🔁', '#6fa8ff'],
    quiz: ['Quiz', '🧠', 'var(--cyan)'], neuf: ['Devineuf', '💣', '#ff5470'],
    regle: ['Règle', '🦠', 'var(--ok)'], mini: ['Mini-jeu', '🎲', '#ff6bd6'], cadeau: ['Cadeau', '🎁', '#c6ff4d'], fin: ['Fin de règle', '✅', 'var(--ok)']
  };
  var PACKS = [['b', '🎯 Thèmes du groupe'], ['c', '🃏 Classiques (défis, duels, règles)'], ['k', '🤫 Private jokes']];
  var KINDS = [['theme', '🔁 Thèmes'], ['quiz', '🧠 Quiz'], ['jamais', '🙈 J\'ai déjà'], ['neuf', '💣 Devineuf']];
  var THS = window.KHYTGOLO_THEMES, MIX = ['quiz', 'theme', 'neuf', 'quiz', 'jamais', 'theme', 'quiz', 'neuf', 'jamais', 'quiz'];
  function fix(g) {
    var o = g.opts, ok = function (a, valid) { return (a || []).filter(function (x) { return valid.indexOf(x) >= 0; }); };
    if (!o.v5) { o.v5 = true; o.packs = ['b', 'k']; o.kinds = null; o.ths = null; }
    o.packs = ok(o.packs, ['b', 'c', 'k']); if (!o.packs.length) o.packs = ['b', 'k'];
    o.kinds = ok(o.kinds, ['theme', 'quiz', 'jamais', 'neuf']); if (!o.kinds.length) o.kinds = ['theme', 'quiz', 'jamais', 'neuf'];
    o.ths = ok(o.ths, Object.keys(THS)); if (!o.ths.length) o.ths = Object.keys(THS);
  }
  function eligible(c, o, lvl) {
    if (o.packs.indexOf(c.p) < 0 || (c.l || 0) > lvl || banned(c)) return false;
    if (c.p === 'b') { if (o.kinds.indexOf(c.t) < 0) return false; if (c.th && o.ths.indexOf(c.th) < 0) return false; }
    return true;
  }
  function G() { return KP.g('ko'); }
  function allCards() {
    var base = window.KHYTGOLO_CARDS.map(function (c) { return Object.assign({ p: 'b', l: 0 }, c, { id: hid(c) }); });
    var mine = KP.state.custom.map(function (c) { return Object.assign({ l: 0 }, c, { p: 'k' }); });
    return base.concat(mine);
  }
  /* Identifiant stable d'une carte (ne dépend pas de sa place dans le fichier). */
  function hid(c) { var s = c.t + '|' + c.x, h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return 'k' + h.toString(36); }
  /* Carte marquée « à supprimer » dans le mode admin : elle ne sort plus. */
  function banned(c) { var r = KP.state.review || {}; return r[c.id] && r[c.id].v === 'del'; }
  function maxLevel() { return { soft: 0, normal: 1, hardcore: 2 }[KP.state.settings.intensity]; }

  /* Remplace {a} {b} {c} et les jetons de gorgées. Renvoie le HTML et la première dose trouvée. */
  function fmt(x, cur) {
    var n0 = null;
    var h = esc(x).replace(/\{(a|b|c)\}/g, function (m, k) { return KP.nm(cur[k]); })
      .replace(/\{(boit|bois|boivent|buvez|distribue|g):(\d+)\}/g, function (m, v, n) { n = KP.scale(+n); if (n0 == null) n0 = n; return '<b class="sip">' + KP.verb(v, n) + '</b>'; });
    return { h: h, n: n0 == null ? KP.scale(1) : n0 };
  }

  KP.games.ko = {
    TYPES: TYPES, cards: allCards,
    THS: THS, fix: fix,
    fresh: function () { var g = { phase: 'setup', opts: { packs: ['b', 'k'], len: 30, v5: true } }; fix(g); return g; },
    start: function (over) {
      var g = G(); fix(g); var o = Object.assign({}, g.opts, over || {}), lvl = maxLevel();
      var pool = allCards().filter(function (c) { return eligible(c, o, lvl); });
      if (!pool.length) { KP.toast('Ce paquet est vide : ajoute des cartes ou coche un autre paquet'); return false; }
      var mine = KP.shuffle(pool.filter(function (c) { return c.p === 'k'; })).slice(0, Math.ceil(o.len / 3));
      var rest = KP.shuffle(pool.filter(function (c) { return c.p !== 'k'; }));
      var maxRules = Math.max(1, Math.round(o.len / 7)), rules = 0, deck = mine.slice();
      /* On alterne les types pour que le quiz, plus nombreux, n'écrase pas le reste. */
      var q = {}, mix = MIX.concat(o.packs.indexOf('c') >= 0 ? ['c', 'c', 'c', 'c'] : []), k = 0, left = rest.length;
      rest.forEach(function (c) { var key = c.p === 'c' ? 'c' : c.t; (q[key] = q[key] || []).push(c); });
      while (deck.length < o.len && left > 0) {
        var c = (q[mix[k++ % mix.length]] || []).pop(); if (!c) continue; left--;
        if (c.t === 'regle') { if (rules >= maxRules) continue; rules++; }
        deck.push(c);
      }
      g.deck = KP.shuffle(deck).map(function (c) { return c.id; });
      g.i = 0; g.rules = []; g.notices = []; g.cnt = {}; g.cur = null; g.phase = over ? 'play' : 'teams'; g.start = {}; g.teams = null; g.nt = 0; teams(g);
      KP.state.players.forEach(function (p) { g.start[p.id] = p.sips; });
      draw(); return true;
    }
  };

  /* Deux équipes tirées au sort (2 contre 3 à cinq joueurs). */
  var TN = ['🔴 Équipe rouge', '🔵 Équipe bleue'];
  function teams(g) {
    var ids = KP.ids(), ok = g.teams && g.teams.length === 2 && g.teams[0].concat(g.teams[1]).slice().sort().join() === ids.slice().sort().join();
    if (!ok) { var sh = KP.shuffle(ids), h = Math.floor(sh.length / 2); g.teams = [sh.slice(0, h), sh.slice(h)]; }
    return g.teams;
  }
  function names(t) { return t.map(function (id) { return KP.nm(id); }).join(', '); }
  function teamsHtml(g) { return teams(g).map(function (t, i) { return '<div class="card"><span class="label">' + TN[i] + '</span><p class="big">' + names(t) + '</p></div>'; }).join(''); }
  function teamsScreen(g) {
    return '<div class="row"><span class="label grow">Tirage au sort</span>' + KP.quitBtn('ko') + '</div><h2>Les équipes</h2>' +
      '<p class="mute">Elles servent pour le Devineuf : une équipe fait deviner l\'autre.</p>' + teamsHtml(g) +
      '<button class="btn primary wide" data-act="ko.go">C\'est parti</button><button class="btn wide" data-act="ko.redraw">🎲 Retirer les équipes au sort</button>';
  }
  function pickPlayers(g) {
    /* Tirage équilibré : ceux qui sont moins sortis ont plus de chances. */
    var ids = KP.ids().sort(function (x, y) { return ((g.cnt[x] || 0) + Math.random() * 1.6) - ((g.cnt[y] || 0) + Math.random() * 1.6); });
    return ids;
  }
  function draw() {
    var g = G(), cards = allCards();
    if (g.notices.length) { g.cur = { t: 'fin', s: g.notices.shift() }; return; }
    var c = null;
    while (g.i < g.deck.length && !c) { var id = g.deck[g.i++]; c = cards.find(function (x) { return x.id === id; }); }
    if (!c) { g.phase = 'end'; g.cur = null; return; }
    var ids = pickPlayers(g), cur = { id: c.id, t: c.t, x: c.x, a: ids[0], b: ids[1], c: ids[2], timer: c.timer || 0, ans: c.ans || '', win: !!c.win, who: c.who || '', winners: [], show: false, timing: false, th: c.th || '' };
    if (c.t === 'neuf') {
      cur.cells = KP.shuffle(c.ok.map(function (x) { return { x: x }; }).concat([{ x: c.bomb, b: 1 }])); cur.open = []; cur.st = 'wait'; cur.boom = false;
      teams(g); cur.gt = (g.nt = (g.nt || 0) + 1) % 2;
    }
    ['a', 'b', 'c'].forEach(function (k) { if (c.x.indexOf('{' + k + '}') >= 0 || (c.s || '').indexOf('{' + k + '}') >= 0) g.cnt[cur[k]] = (g.cnt[cur[k]] || 0) + 1; });
    if (c.t === 'regle') { cur.s = c.s; cur.dur = c.dur; g.rules.push({ s: c.s, a: cur.a, b: cur.b, left: c.dur, fresh: true }); }
    g.cur = cur;
    /* Pré-sélection quand la carte désigne clairement quelqu'un */
    var n = fmt(c.x, cur).n; KP.state.assign = {};
    if (cur.who === 'a' || cur.who === 'b') KP.state.assign[cur[cur.who]] = n;
    if (cur.who === 'all') KP.ids().forEach(function (p) { KP.state.assign[p] = n; });
  }
  function next() {
    var g = G(), cur = g.cur;
    KP.timer.stop(); KP.applySips();
    if (cur && cur.winners) cur.winners.forEach(function (p) { KP.addPoints(p, 1, 'ko'); });
    if (cur && cur.t !== 'fin') {
      g.rules = g.rules.filter(function (r) {
        if (r.fresh) { r.fresh = false; return true; }
        r.left--; if (r.left <= 0) { g.notices.push(fmt(r.s, r).h); return false; } return true;
      });
    }
    draw(); KP.render(); window.scrollTo(0, 0);
  }

  KP.screens.ko = function () {
    var g = G();
    if (g.phase === 'edit') return editScreen();
    if (g.phase === 'admin') return KP.adminScreen();
    if (g.phase === 'teams' && g.cur) return teamsScreen(g);
    if (g.phase === 'play' && g.cur) return playScreen(g);
    if (g.phase === 'end') return endScreen(g);
    g.phase = 'setup';
    var nMine = KP.state.custom.length, lvl = maxLevel();
    fix(g); var hasB = g.opts.packs.indexOf('b') >= 0;
    var count = allCards().filter(function (c) { return eligible(c, g.opts, lvl); }).length;
    return '<h2>Khytg\'olo</h2><p class="mute">Thèmes, quiz, j\'ai déjà et Devineuf sur ce que vous aimez. On décide ensemble qui trinque.</p>' + KP.whoPlays(2) +
      '<div class="card">' + KP.field('Paquets', KP.multi('ko', 'packs', PACKS)) +
      (hasB ? KP.field('Types de cartes', KP.multi('ko', 'kinds', KINDS)) +
        KP.field('Thèmes (' + g.opts.ths.length + ' sur ' + Object.keys(THS).length + ')', KP.multi('ko', 'ths', Object.keys(THS).map(function (k) { return [k, THS[k][0] + ' ' + THS[k][1]]; })) +
          '<button class="btn sm ghost" data-act="ko.allth">' + (g.opts.ths.length === Object.keys(THS).length ? 'Tout décocher sauf un' : 'Tout cocher') + '</button>') : '') +
      KP.field('Durée', KP.seg('ko', 'len', [[20, '20 cartes'], [30, '30 cartes'], [50, '50 cartes']])) +
      '<p class="small mute">' + count + ' cartes disponibles avec ces réglages' + (nMine ? ', dont ' + nMine + ' à vous' : '') + '.</p></div>' +
      '<button class="btn wide" data-act="ko.edit">🤫 Mes cartes private jokes (' + nMine + ')</button>' +
      '<button class="btn wide" data-act="adm.open">🛠 Mode admin : voir et commenter toutes les cartes</button>' +
      '<details><summary>Comment ça marche</summary><ul><li>🔁 Thème : chacun cite un élément à son tour, le premier qui sèche boit.</li><li>🧠 Quiz : une question pour un joueur. Trouvé, il gagne un point et distribue. Raté, il boit.</li><li>Deux équipes sont tirées au sort au début.</li><li>💣 Devineuf : une équipe tient le téléphone, l\'autre a 50 secondes pour citer les 8 bonnes réponses sans dire la bombe. Tout trouvé : l\'équipe qui tient le téléphone prend 5 gorgées chacun. Sinon, ceux qui devinent distribuent une gorgée par réponse trouvée.</li><li>Les cartes citent des joueurs au hasard.</li><li>Sous chaque carte, règle qui prend combien : l\'appli propose, vous décidez.</li>' +
      '<li>Les règles 🦠 durent quelques cartes puis s\'annulent toutes seules.</li><li>En mode sans alcool, une gorgée vaut un point en moins, ou un gage.</li></ul></details>' +
      '<button class="btn primary wide" data-act="ko.start">Distribuer les cartes</button>' +
      '<p class="note">À consommer avec modération. Chacun peut refuser une carte.</p>';
  };

  function playScreen(g) {
    var cur = g.cur, ty = TYPES[cur.t], h = '';
    h += '<div class="row"><span class="label grow">Carte ' + Math.min(g.i, g.deck.length) + ' / ' + g.deck.length + '</span>' + KP.quitBtn('ko') + '</div>';
    h += '<p class="small mute">' + teams(g).map(function (t, i) { return TN[i].slice(0, 2) + ' ' + names(t); }).join(' · ') + '</p>';
    if (g.rules.length) h += '<div class="rules">' + g.rules.map(function (r) { return '<span class="rule">🦠 ' + fmt(r.s, r).h + ' · ' + (r.fresh ? r.left : r.left) + ' c.</span>'; }).join('') + '</div>';
    if (cur.t === 'fin') {
      h += '<div class="kcard in" style="--kc:' + ty[2] + '"><span class="ktype">' + ty[1] + ' ' + ty[0] + '</span><p class="ktxt">La règle « ' + cur.s + ' » est terminée. Vous êtes libres.</p></div>';
      return h + '<button class="btn primary wide" data-act="ko.next">Carte suivante</button>';
    }
    var f = fmt(cur.x, cur);
    if (cur.t === 'quiz') f.n = KP.scale(2);
    var found = cur.cells ? cur.open.filter(function (i) { return !cur.cells[i].b; }).length : 0, sipLabel = KP.alcohol() ? 'Qui boit, et combien ?' : 'Qui perd des points ?';
    if (cur.t === 'neuf') { f.n = found === 8 ? KP.scale(5) : Math.max(1, found); if (cur.st === 'done' && found < 8 && found > 0) sipLabel = TN[cur.gt] + ' distribue ' + KP.plural(found, 'gorgée') + ' : à qui ?'; }
    h += '<div class="kcard' + (cur.fresh === false ? '' : ' in') + '" style="--kc:' + ty[2] + '"><span class="ktype">' + ty[1] + ' ' + ty[0] + '</span>' +
      (cur.th && THS[cur.th] ? '<span class="kth">' + THS[cur.th][0] + ' ' + THS[cur.th][1] + '</span>' : '') + '<p class="ktxt">' + f.h + '</p>';
    if (cur.t === 'neuf') h += neufHtml(cur);
    if (cur.t === 'regle') h += '<p class="small"><b>Règle active pendant ' + cur.dur + ' cartes.</b></p>';
    if (cur.timer) h += cur.timing ? KP.timerHtml(cur.timer, true) : '<button class="btn sm" data-act="ko.timer">⏱ Lancer le chrono (' + cur.timer + ' s)</button>';
    if (cur.ans) h += cur.show ? '<span class="ans">Réponse : ' + esc(cur.ans) + '</span>' : '<button class="btn sm" data-act="ko.ans">👁 Voir la réponse</button>';
    if (cur.t === 'quiz') h += cur.show ? '<div class="row"><button class="btn sm grow' + (cur.res === 'ok' ? ' primary' : '') + '" data-act="ko.q" data-v="ok">✅ Trouvé</button><button class="btn sm grow' + (cur.res === 'ko' ? ' primary' : '') + '" data-act="ko.q" data-v="ko">❌ Raté</button></div>'
      : '<p class="small mute">' + fmt('Trouvé : +1 point et {a} {distribue:2}. Raté : {a} {boit:2}.', cur).h + '</p>';
    h += '</div>';
    cur.fresh = false;
    if (cur.win) h += '<div class="stack"><span class="label">Un gagnant ? +1 point</span><div class="chips">' + KP.active().map(function (p) {
      return '<button class="chip' + (cur.winners.indexOf(p.id) >= 0 ? ' on' : '') + '" style="--c:' + p.color + '" data-act="ko.win" data-p="' + p.id + '">' + p.emoji + ' ' + esc(p.name) + '</button>';
    }).join('') + '</div></div>';
    h += '<div class="card"><span class="label">' + sipLabel + '</span>' + KP.sipPanel(f.n) + '</div>';
    h += '<button class="btn primary wide" data-act="ko.next">Carte suivante</button>';
    if (!KP.alcohol()) h += '<button class="btn ghost wide" data-act="gage">🎭 Un gage à la place</button>';
    return h;
  }
  function neufHtml(cur) {
    var g = G(), T = teams(g), gt = cur.gt, ht = 1 - gt, found = cur.open.filter(function (i) { return !cur.cells[i].b; }).length, h = '';
    if (cur.st === 'wait') return '<p class="nturn">📱 Le téléphone va à : ' + TN[ht] + ' (' + names(T[ht]) + ')</p><p>' + TN[gt] + ' (' + names(T[gt]) + ') devine <b>sans voir l\'écran</b>.</p>' +
      '<button class="btn primary wide" data-act="ko.nstart">Afficher la grille et lancer les 50 s</button>';
    if (cur.st === 'run') h += KP.timerHtml(50, true) + '<p class="small">Touchez chaque réponse citée par ' + TN[gt] + '. S\'ils disent la bombe 💣, touchez-la. Trouvées : <b>' + found + ' / 8</b></p>';
    else h += '<p class="nturn">' + (found === 8 ? '🎉 Grille complète ! ' + TN[ht] + ' prend ' + KP.plural(KP.scale(5), 'gorgée') + ' chacun.' :
      (cur.boom ? '💥 La bombe ! ' : '⏰ Temps écoulé. ') + (found ? TN[gt] + ' distribue ' + KP.plural(found, 'gorgée') + ' (une par réponse trouvée).' : 'Aucune réponse trouvée : rien à distribuer.')) + '</p>';
    h += '<div class="ngrid">';
    cur.cells.forEach(function (c, i) {
      var op = cur.open.indexOf(i) >= 0;
      h += '<button class="ncell' + (op ? (c.b ? ' boom' : ' ok') : c.b ? ' bomb' : '') + '" data-act="ko.cell" data-i="' + i + '"' + (op || cur.st !== 'run' ? ' disabled' : '') + '>' + (c.b ? '💣 ' : '') + esc(c.x) + '</button>';
    });
    h += '</div>';
    if (cur.st === 'run') h += '<button class="btn sm ghost" data-act="ko.nend">Arrêter la manche</button>';
    return h;
  }
  function endN() {
    var g = G(), cur = g.cur; if (!cur || !cur.cells || cur.st === 'done') return;
    KP.timer.stop(); cur.st = 'done'; KP.state.assign = {};
    var found = cur.open.filter(function (i) { return !cur.cells[i].b; }).length, T = teams(g);
    if (found === 8) { T[1 - cur.gt].forEach(function (id) { KP.state.assign[id] = KP.scale(5); }); cur.winners = T[cur.gt].slice(); }
    KP.alarm(); KP.render();
  }
  function endScreen(g) {
    var st = g.start || {};
    var h = '<h2>Paquet terminé</h2><p class="mute">Bilan de cette partie, en ' + (KP.alcohol() ? 'gorgées' : 'pénalités') + ' :</p>' +
      KP.rankHtml(function (p) { return p.sips - (st[p.id] || 0); }, false);
    var top = KP.state.players.slice().sort(function (a, b) { return (b.sips - (st[b.id] || 0)) - (a.sips - (st[a.id] || 0)); })[0];
    if (top && top.sips - (st[top.id] || 0) > 0) h += '<p class="center big">🏅 Gosier en pente : ' + KP.nm(top) + '</p>';
    return h + '<div class="row"><button class="btn grow" data-act="ko.start">Rejouer</button><button class="btn primary grow" data-act="ko.finish">Terminer</button></div>';
  }
  function editScreen() {
    var list = KP.state.custom;
    var h = '<h2>Vos private jokes</h2><p class="mute">Des cartes rien qu\'à vous, gardées sur cet appareil. Écris <b>{a}</b> ou <b>{b}</b> pour citer un joueur au hasard.</p>' +
      '<div class="card">' + KP.field('Type', '<select id="cc-type">' + Object.keys(TYPES).filter(function (t) { return ['fin', 'regle', 'quiz', 'neuf'].indexOf(t) < 0; }).map(function (t) { return '<option value="' + t + '">' + TYPES[t][1] + ' ' + TYPES[t][0] + '</option>'; }).join('') + '</select>') +
      KP.field('Texte de la carte', '<textarea id="cc-text" maxlength="220" placeholder="Ex. : {a}, raconte LA soirée dont on ne parle plus."></textarea>') +
      '<div class="row"><button class="btn sm" data-act="ko.ins" data-v="{a}">+ {a}</button><button class="btn sm" data-act="ko.ins" data-v="{b}">+ {b}</button></div>' +
      KP.field('Gorgées en jeu', '<select id="cc-n"><option value="0">Aucune</option><option value="1">1</option><option value="2" selected>2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option></select>') +
      '<button class="btn primary wide" data-act="ko.add">Ajouter la carte</button></div>';
    h += '<div class="clist">' + (list.length ? list.map(function (c) { return '<div><span>' + TYPES[c.t][1] + ' ' + esc(c.x) + '</span><button class="btn sm icon ghost" data-act="ko.del" data-id="' + c.id + '" aria-label="Supprimer">✕</button></div>'; }).join('') : '<p class="note">Aucune carte pour l\'instant. Le paquet se remplit ici.</p>') + '</div>';
    return h + '<button class="btn wide" data-act="ko.back">Retour</button>';
  }

  KP.actions['ko.start'] = function () { if (KP.games.ko.start()) { KP.render(); window.scrollTo(0, 0); } };
  KP.actions['ko.next'] = next;
  KP.actions['ko.finish'] = function () { KP.finishGame('ko'); };
  KP.actions['ko.timer'] = function () { var g = G(); g.cur.timing = true; KP.render(); KP.timer.start(g.cur.timer, { onEnd: function () { KP.alarm(); KP.toast('⏰ Temps écoulé !'); } }); };
  KP.actions['ko.q'] = function (d) {
    var cur = G().cur; cur.res = d.v; KP.state.assign = {};
    if (d.v === 'ok') { cur.winners = [cur.a]; KP.toast('+1 point : à toi de distribuer'); } else { cur.winners = []; KP.state.assign[cur.a] = KP.scale(2); }
    KP.render();
  };
  KP.actions['ko.go'] = function () { G().phase = 'play'; KP.render(); window.scrollTo(0, 0); };
  KP.actions['ko.redraw'] = function () { var g = G(); g.teams = null; teams(g); KP.render(); };
  KP.actions['ko.nstart'] = function () { var cur = G().cur; cur.st = 'run'; KP.render(); KP.timer.start(50, { onEnd: endN }); };
  KP.actions['ko.nend'] = endN;
  KP.actions['ko.cell'] = function (d) {
    var cur = G().cur, i = +d.i; if (!cur.cells || cur.st !== 'run' || cur.open.indexOf(i) >= 0) return;
    cur.open.push(i);
    if (cur.cells[i].b) { cur.boom = true; endN(); return; }
    if (cur.open.length >= 8) { endN(); return; }
    KP.beep(880, 0.08); KP.render();
  };
  KP.actions['ko.allth'] = function () { var o = G().opts, all = Object.keys(THS); o.ths = o.ths.length === all.length ? [all[0]] : all; KP.render(); };
  KP.actions['ko.ans'] = function () { G().cur.show = true; KP.render(); };
  KP.actions['ko.win'] = function (d, el) { var w = G().cur.winners, i = w.indexOf(d.p); if (i >= 0) w.splice(i, 1); else w.push(d.p); el.classList.toggle('on'); KP.save(); };
  KP.actions['ko.edit'] = function () { G().phase = 'edit'; KP.render(); window.scrollTo(0, 0); };
  KP.actions['ko.back'] = function () { G().phase = 'setup'; KP.render(); };
  KP.actions['ko.ins'] = function (d) { var t = document.getElementById('cc-text'); t.value += (t.value && !/\s$/.test(t.value) ? ' ' : '') + d.v; t.focus(); };
  KP.actions['ko.add'] = function () {
    var txt = document.getElementById('cc-text').value.trim(), n = +document.getElementById('cc-n').value, t = document.getElementById('cc-type').value;
    if (txt.length < 4) { KP.toast('Écris d\'abord le texte de la carte'); return; }
    KP.state.custom.push({ id: 'c' + Date.now(), t: t, x: txt + (n ? ' En jeu : {g:' + n + '}.' : ''), win: t === 'duel' || t === 'mini' });
    KP.toast('Carte ajoutée au paquet'); KP.render();
  };
  KP.actions['ko.del'] = function (d) { KP.state.custom = KP.state.custom.filter(function (c) { return c.id !== d.id; }); KP.render(); };
})();
