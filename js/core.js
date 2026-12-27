/* KHYTG Party — socle commun : état, sauvegarde, joueurs, scores, chrono, navigation.
   Chaque jeu s'enregistre dans KP.games / KP.screens / KP.actions (voir les autres fichiers). */
window.KP = (function () {
  var KEY = 'khytg-party-v1';
  var COLORS = ['#ff4d8d', '#2de2e6', '#ffd23f', '#9b6bff', '#5dfc8a', '#ff8a3d', '#6fa8ff', '#ff6bd6', '#c6ff4d', '#ffffff', '#ff5d5d', '#7dffe0'];
  var EMOJIS = ['🦊', '⚡', '🐉', '🔥', '🍥', '🗡️', '👒', '🍙', '🐸', '🦁', '🐺', '👹', '🤖', '👑', '🍜', '🎧', '💀', '🌸', '🐼', '🦖'];
  var GAMES = {
    ko: { name: "Khytg'olo", emoji: '🍻', color: 'var(--pink)', tag: 'Cartes, défis et gorgées' },
    uc: { name: 'Undercover', emoji: '🕵️', color: 'var(--violet)', tag: 'Trouve les infiltrés' },
    pi: { name: 'Pictionary', emoji: '🎨', color: 'var(--cyan)', tag: 'Dessine, les autres devinent' },
    bt: { name: 'Blind test', emoji: '🎧', color: 'var(--yellow)', tag: 'Buzzers et points' }
  };
  var KP = { GAMES: GAMES, COLORS: COLORS, EMOJIS: EMOJIS, actions: {}, inputs: {}, screens: {}, mounts: {}, games: {}, state: null };
  var app = document.getElementById('app');
  var modal = null;

  /* ---------- Outils ---------- */
  KP.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  KP.rnd = function (n) { return Math.floor(Math.random() * n); };
  KP.pick = function (a) { return a[KP.rnd(a.length)]; };
  KP.shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = KP.rnd(i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  KP.plural = function (n, w) { return n + ' ' + w + (n > 1 ? 's' : ''); };
  KP.P = function (id) { return KP.state.players.find(function (p) { return p.id === id; }); };
  /* Joueurs présents : on peut cocher qui joue dans les réglages de chaque jeu. */
  KP.out = function () { var s = KP.state; if (!s.out) s.out = []; return s.out; };
  KP.active = function () { var o = KP.out(); return KP.state.players.filter(function (p) { return o.indexOf(p.id) < 0; }); };
  KP.ids = function () { return KP.active().map(function (p) { return p.id; }); };
  KP.whoPlays = function (min) {
    var o = KP.out(), n = KP.active().length;
    return '<div class="card"><span class="label">Qui joue ? (' + n + ' sur ' + KP.state.players.length + ')</span><div class="chips">' + KP.state.players.map(function (p) {
      return '<button class="chip who' + (o.indexOf(p.id) < 0 ? ' on' : '') + '" style="--c:' + p.color + '" data-act="who" data-p="' + p.id + '" data-min="' + (min || 2) + '">' + p.emoji + ' ' + KP.esc(p.name) + '</button>';
    }).join('') + '</div><p class="small mute">Touche un prénom pour le retirer ou le remettre. Valable pour tous les jeux.</p></div>';
  };
  KP.actions.who = function (d) {
    var o = KP.out(), i = o.indexOf(d.p), scr = KP.state.screen;
    if (i >= 0) o.splice(i, 1);
    else { if (KP.active().length <= +d.min) { KP.toast('Il faut au moins ' + d.min + ' joueurs pour ce jeu'); return; } o.push(d.p); }
    resetRuns(); KP.state.screen = scr; KP.render();
  };
  KP.pl = function (p) { if (typeof p === 'string') p = KP.P(p); return p ? '<span class="pl" style="--c:' + p.color + '">' + p.emoji + ' ' + KP.esc(p.name) + '</span>' : '<span class="pl">???</span>'; };
  KP.nm = function (p) { if (typeof p === 'string') p = KP.P(p); return p ? '<span class="nm" style="--c:' + p.color + '">' + KP.esc(p.name) + '</span>' : '???'; };
  KP.pbtn = function (p, act, extra, cls) {
    return '<button class="pbtn ' + (cls || '') + '" style="--c:' + p.color + '" data-act="' + act + '" data-p="' + p.id + '" ' + (extra || '') + '><span class="em">' + p.emoji + '</span>' + KP.esc(p.name) + '</button>';
  };

  /* ---------- État et sauvegarde ---------- */
  function fresh() {
    var names = ['Klyde', 'Hugo', 'Yoni', 'Tom', 'Gab'], em = ['🦊', '⚡', '🐉', '🔥', '🍥'];
    return {
      v: 1, screen: 'hub', nextId: 6,
      players: names.map(function (n, i) { return { id: 'p' + (i + 1), name: n, emoji: em[i], color: COLORS[i], score: 0, sips: 0 }; }),
      settings: { alcohol: true, intensity: 'normal' },
      byGame: {}, games: {}, seen: {}, custom: [], soiree: null, assign: {}
    };
  }
  function valid(d) { return d && d.v === 1 && Array.isArray(d.players) && d.players.length >= 3 && d.settings; }
  function load() { try { var d = JSON.parse(localStorage.getItem(KEY)); if (valid(d)) return d; } catch (e) { } return null; }
  KP.save = function () { try { localStorage.setItem(KEY, JSON.stringify(KP.state)); } catch (e) { } };
  KP.boot = function (hot) {
    if (KP.state) return;
    KP.state = valid(hot) ? hot : (load() || fresh());
    var s = KP.state; s.assign = s.assign || {}; s.custom = s.custom || []; s.seen = s.seen || {}; s.games = s.games || {}; s.byGame = s.byGame || {};
    KP.render();
  };
  /* État d'un jeu (créé au besoin) */
  KP.g = function (id) { var gs = KP.state.games; if (!gs[id]) gs[id] = KP.games[id].fresh(); return gs[id]; };

  /* ---------- Points et gorgées ---------- */
  KP.alcohol = function () { return KP.state.settings.alcohol; };
  KP.addPoints = function (pid, n, game) {
    var p = KP.P(pid); if (!p || !n) return; p.score += n;
    var b = KP.state.byGame; b[game] = b[game] || {}; b[game][pid] = (b[game][pid] || 0) + n;
  };
  /* Une gorgée = une gorgée au compteur ; en mode sans alcool, c'est aussi un point en moins. */
  KP.drink = function (pid, n) { var p = KP.P(pid); if (!p || !n) return; p.sips += n; if (!KP.alcohol()) KP.addPoints(pid, -n, 'pen'); };
  KP.scale = function (n) { var i = KP.state.settings.intensity; return i === 'soft' ? Math.max(1, Math.round(n * 0.6)) : i === 'hardcore' ? Math.ceil(n * 1.5) : n; };
  KP.unit = function (n) { return KP.alcohol() ? KP.plural(n, 'gorgée') : KP.plural(n, 'point') + ' en moins'; };
  var VERBS = { boit: ['boit', 'perd'], bois: ['bois', 'perds'], boivent: ['boivent', 'perdent'], buvez: ['buvez', 'perdez'], distribue: ['distribue', 'retire'], g: ['', ''] };
  KP.verb = function (v, n) {
    var a = KP.alcohol(), w = VERBS[v] || VERBS.g, head = a ? w[0] : w[1];
    var tail = a ? KP.plural(n, 'gorgée') : (v === 'g' ? KP.plural(n, 'point') + ' en moins' : v === 'distribue' ? KP.plural(n, 'point') + ' aux autres' : KP.plural(n, 'point'));
    return (head ? head + ' ' : '') + tail;
  };
  KP.sipWord = function () { return KP.alcohol() ? '🍺' : '📉'; };

  /* Panneau « qui boit ? » : on peut toujours choisir à la main qui prend et combien. */
  KP.sipPanel = function (n) {
    var s = KP.state, h = '<div class="sp">';
    KP.active().forEach(function (p) {
      var c = s.assign[p.id] || 0;
      h += '<div class="sp-row' + (c ? ' hot' : '') + '" data-row="' + p.id + '">' + KP.pl(p) +
        '<span class="tot">' + KP.sipWord() + ' ' + p.sips + '</span>' +
        '<button class="btn sm icon" data-act="sip.dec" data-p="' + p.id + '" aria-label="Moins">−</button><b class="cnt">' + c + '</b>' +
        '<button class="btn sm icon" data-act="sip.inc" data-p="' + p.id + '" aria-label="Plus">+</button></div>';
    });
    h += '</div><div class="row"><button class="btn sm grow" data-act="sip.rand" data-n="' + n + '">🎲 Au hasard +' + n + '</button>' +
      '<button class="btn sm grow" data-act="sip.all" data-n="' + n + '">Tout le monde +' + n + '</button>' +
      '<button class="btn sm ghost" data-act="sip.zero">Zéro</button></div>';
    return h;
  };
  function paintSips() {
    document.querySelectorAll('[data-row]').forEach(function (r) {
      var c = KP.state.assign[r.dataset.row] || 0; r.classList.toggle('hot', c > 0); r.querySelector('.cnt').textContent = c;
    });
    KP.save();
  }
  KP.actions['sip.inc'] = function (d) { var a = KP.state.assign; a[d.p] = (a[d.p] || 0) + 1; paintSips(); };
  KP.actions['sip.dec'] = function (d) { var a = KP.state.assign; a[d.p] = Math.max(0, (a[d.p] || 0) - 1); paintSips(); };
  KP.actions['sip.rand'] = function (d) { var p = KP.pick(KP.active()), a = KP.state.assign; a[p.id] = (a[p.id] || 0) + (+d.n); paintSips(); KP.toast('🎲 Le sort désigne ' + p.name); };
  KP.actions['sip.all'] = function (d) { var a = KP.state.assign; KP.active().forEach(function (p) { a[p.id] = (a[p.id] || 0) + (+d.n); }); paintSips(); };
  KP.actions['sip.zero'] = function () { KP.state.assign = {}; paintSips(); };
  KP.applySips = function () {
    var a = KP.state.assign, out = [];
    Object.keys(a).forEach(function (pid) { var p = KP.P(pid); if (p && a[pid] > 0) { KP.drink(pid, a[pid]); out.push(p.name + ' +' + a[pid]); } });
    KP.state.assign = {};
    if (out.length) KP.toast(KP.sipWord() + ' ' + out.join(' · '));
  };
  KP.gage = function () { KP.confirm('🎭 Gage : ' + KP.pick(window.KHYTG_GAGES), null, null, 'OK'); };
  KP.actions.gage = KP.gage;

  /* ---------- Chrono ---------- */
  KP.timer = (function () {
    var end = 0, total = 0, rem = 0, running = false, active = false, iv = null, onEnd = null, onTick = null;
    function left() { return !active ? 0 : running ? Math.max(0, (end - Date.now()) / 1000) : rem; }
    function paint() {
      var l = left();
      document.querySelectorAll('[data-timer]').forEach(function (e) { e.textContent = active ? Math.ceil(l) : (e.dataset.timer || '–'); });
      document.querySelectorAll('[data-timerbar]').forEach(function (e) { e.style.width = (active && total ? l / total * 100 : 100) + '%'; });
      document.body.classList.toggle('t-low', active && running && l <= 5);
    }
    function stop() { clearInterval(iv); iv = null; active = running = false; onEnd = onTick = null; document.body.classList.remove('t-low'); }
    function tick() {
      paint(); if (!running) return;
      if (onTick) onTick(total - left());
      if (left() <= 0) { var f = onEnd; stop(); paint(); if (f) f(); }
    }
    return {
      start: function (sec, o) { stop(); o = o || {}; total = rem = sec; end = Date.now() + sec * 1000; running = active = true; onEnd = o.onEnd; onTick = o.onTick; iv = setInterval(tick, 100); paint(); },
      pause: function () { if (running) { rem = left(); running = false; paint(); } },
      resume: function () { if (active && !running) { end = Date.now() + rem * 1000; running = true; } },
      stop: stop, paint: paint, left: left,
      elapsed: function () { return total - left(); },
      get active() { return active; }, get running() { return running; }
    };
  })();
  KP.timerHtml = function (sec, inline) {
    return '<div class="timer' + (inline ? ' inline' : '') + '"><span class="num" data-timer="' + sec + '">' + sec + '</span><div class="bar"><i data-timerbar></i></div></div>';
  };

  /* ---------- Son ---------- */
  var actx = null;
  function unlock() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume(); } catch (e) { } }
  KP.beep = function (f, d, type) {
    try {
      if (!actx) return; var o = actx.createOscillator(), g = actx.createGain(); d = d || 0.15;
      o.type = type || 'square'; o.frequency.value = f || 880; g.gain.value = 0.07; o.connect(g); g.connect(actx.destination);
      o.start(); g.gain.exponentialRampToValueAtTime(0.0001, actx.currentTime + d); o.stop(actx.currentTime + d + 0.02);
    } catch (e) { }
  };
  KP.alarm = function () { KP.beep(520, 0.18); setTimeout(function () { KP.beep(390, 0.35); }, 190); };

  /* ---------- Toasts et dialogue ---------- */
  KP.toast = function (msg) {
    var box = document.getElementById('toasts'), t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg; box.appendChild(t);
    while (box.children.length > 3) box.removeChild(box.firstChild);
    setTimeout(function () { t.remove(); }, 2600);
  };
  KP.confirm = function (text, yes, fn, no) { modal = { text: text, yes: yes, fn: fn, no: no || 'Annuler' }; KP.render(); };
  KP.actions['modal.yes'] = function () { var f = modal && modal.fn; modal = null; if (f) f(); KP.render(); };
  KP.actions['modal.no'] = function () { modal = null; KP.render(); };
  function modalHtml() {
    if (!modal) return '';
    return '<div class="modal" role="dialog" aria-modal="true"><div class="card"><p class="big">' + KP.esc(modal.text) + '</p><div class="row">' +
      '<button class="btn grow" data-act="modal.no">' + KP.esc(modal.no) + '</button>' +
      (modal.yes ? '<button class="btn primary grow" data-act="modal.yes">' + KP.esc(modal.yes) + '</button>' : '') + '</div></div></div>';
  }

  /* ---------- Rendu et navigation ---------- */
  function topbar() {
    var s = KP.state, scr = s.screen, g = GAMES[scr];
    var title = g ? g.emoji + ' ' + g.name : scr === 'players' ? '👥 Joueurs' : scr === 'scores' ? '🏆 Scores' : scr === 'soiree' ? '🎲 Soirée aléatoire' : '<i>KHYTG</i> Party';
    return '<header class="top">' +
      (scr !== 'hub' ? '<button class="btn sm" data-act="home" aria-label="Retour à l\'accueil">← Accueil</button>' : '') +
      '<span class="ttl">' + title + '</span>' +
      (scr === 'hub' ? '<span class="pill">' + (s.settings.alcohol ? '🍺' : '🧃') + ' ' + ({ soft: 'Soft', normal: 'Normal', hardcore: 'Hardcore' })[s.settings.intensity] + '</span>' : '') +
      (scr !== 'scores' ? '<button class="btn sm" data-act="go" data-s="scores" aria-label="Voir les scores">🏆</button>' : '') +
      '' + '</header>';
  }
  KP.render = function () {
    var s = KP.state.screen, fn = KP.screens[s] || KP.screens.hub;
    document.body.className = GAMES[s] ? 'g-' + s : '';
    app.innerHTML = topbar() + '<main class="main">' + fn() + '</main>' + modalHtml();
    if (KP.mounts[s]) KP.mounts[s]();
    KP.timer.paint(); KP.save();
  };
  KP.go = function (s) { KP.timer.stop(); if (KP.leave) KP.leave(); KP.state.assign = {}; KP.state.screen = s; KP.render(); window.scrollTo(0, 0); };
  KP.actions.go = function (d) { KP.go(d.s); };
  KP.actions.home = function () { KP.go(KP.state.soiree && GAMES[KP.state.screen] ? 'soiree' : 'hub'); };
  KP.actions.play = function (d) { if (d.g === 'bt') { KP.save(); location.href = 'blindtest/'; return; } KP.g(d.g); KP.go(d.g); };
  /* Le blind test vit sur sa propre page (blindtest/) : ici, juste de quoi garder les anciennes sauvegardes valides. */
  KP.games.bt = { fresh: function () { return { phase: 'setup', opts: {} }; } };
  /* Fin d'une partie : retour à la soirée aléatoire si elle est en cours, sinon à l'accueil. */
  KP.finishGame = function (id) {
    KP.g(id).phase = 'setup';
    var so = KP.state.soiree;
    if (so && so.plan[so.i] === id && so.playing) { so.i++; so.playing = false; KP.go('soiree'); } else KP.go('hub');
  };
  KP.quitBtn = function (id) { return '<button class="btn ghost sm" data-act="quit" data-g="' + id + '">Arrêter la partie</button>'; };
  KP.actions.quit = function (d) { KP.confirm('Arrêter cette partie ? Les points déjà gagnés sont gardés.', 'Arrêter', function () { KP.finishGame(d.g); }); };
  KP.inProgress = function (id) { var g = KP.state.games[id]; return !!(g && g.phase && g.phase !== 'setup' && g.phase !== 'edit' && g.phase !== 'admin'); };

  /* ---------- Réglages réutilisables des jeux ---------- */
  function ov(v) { return KP.esc(JSON.stringify(v)); }
  KP.seg = function (g, k, items) {
    var cur = KP.g(g).opts[k];
    return '<div class="seg">' + items.map(function (it) { return '<button class="' + (cur === it[0] ? 'on' : '') + '" data-act="opt" data-g="' + g + '" data-k="' + k + '" data-v="' + ov(it[0]) + '">' + it[1] + '</button>'; }).join('') + '</div>';
  };
  KP.multi = function (g, k, items) {
    var cur = KP.g(g).opts[k];
    return '<div class="seg">' + items.map(function (it) { return '<button class="' + (cur.indexOf(it[0]) >= 0 ? 'on' : '') + '" data-act="optm" data-g="' + g + '" data-k="' + k + '" data-v="' + ov(it[0]) + '">' + it[1] + '</button>'; }).join('') + '</div>';
  };
  KP.actions.opt = function (d) { var g = KP.g(d.g); g.opts[d.k] = JSON.parse(d.v); if (KP.games[d.g].fix) KP.games[d.g].fix(g, d.k); KP.render(); };
  KP.actions.optm = function (d) {
    var g = KP.g(d.g), a = g.opts[d.k], v = JSON.parse(d.v), i = a.indexOf(v);
    if (i >= 0) { if (a.length > 1) a.splice(i, 1); else KP.toast('Il en faut au moins un'); } else a.push(v);
    KP.render();
  };
  KP.field = function (label, html) { return '<div class="stack"><span class="label">' + label + '</span>' + html + '</div>'; };

  /* ---------- Accueil ---------- */
  KP.screens.hub = function () {
    var s = KP.state, h = '';
    var letters = 'KHYTG'.split(''), rot = [-5, 3, -2, 4, -3];
    h += '<section class="hero"><div class="logo" aria-label="KHYTG">' + letters.map(function (l, i) { return '<span style="--c:' + COLORS[i] + ';--r:' + rot[i] + 'deg">' + l + '</span>'; }).join('') + '</div>' +
      '<div class="logo2">PARTY</div><p class="mute small" style="margin-top:.5rem">' + s.players.map(function (p) { return KP.esc(p.name); }).join(' · ') + '</p></section>';
    h += '<section class="tiles">';
    Object.keys(GAMES).forEach(function (id) {
      var g = GAMES[id];
      h += '<button class="tile" style="--c:' + g.color + '" data-act="play" data-g="' + id + '">' + (KP.inProgress(id) ? '<span class="resume">Reprendre</span>' : '') +
        '<span class="em">' + g.emoji + '</span><b>' + g.name + '</b><small>' + g.tag + '</small></button>';
    });
    h += '<button class="tile wide" data-act="go" data-s="soiree"><b>🎲 Soirée aléatoire</b><small>' + (s.soiree ? 'Reprendre : manche ' + Math.min(s.soiree.i + 1, s.soiree.plan.length) + ' sur ' + s.soiree.plan.length : 'Des manches de jeux tirées au sort') + '</small></button></section>';
    h += '<section class="card">' +
      KP.field('Mode', '<div class="seg"><button class="' + (s.settings.alcohol ? 'on' : '') + '" data-act="set" data-k="alcohol" data-v="true">🍺 Avec alcool</button><button class="' + (!s.settings.alcohol ? 'on' : '') + '" data-act="set" data-k="alcohol" data-v="false">🧃 Sans alcool</button></div>') +
      KP.field('Intensité', '<div class="seg">' + [['soft', '😇 Soft'], ['normal', '😏 Normal'], ['hardcore', '😈 Hardcore']].map(function (it) { return '<button class="' + (s.settings.intensity === it[0] ? 'on' : '') + '" data-act="set" data-k="intensity" data-v="&quot;' + it[0] + '&quot;">' + it[1] + '</button>'; }).join('') + '</div>') +
      '<p class="small mute">' + (s.settings.alcohol ? 'Les pénalités se comptent en gorgées.' : 'Chaque gorgée devient un point en moins, ou un gage si tu préfères.') + ' ' +
      ({ soft: 'Soft : petites doses, cartes sages.', normal: 'Normal : le dosage de base.', hardcore: 'Hardcore : doses augmentées, toutes les cartes.' })[s.settings.intensity] + '</p></section>';
    h += '<div class="row"><button class="btn grow" data-act="go" data-s="players">👥 Joueurs (' + s.players.length + ')</button><button class="btn grow" data-act="go" data-s="scores">🏆 Scores</button></div>';
    h += '<p class="note">À consommer avec modération. Personne n\'est obligé de boire : tous les jeux marchent en mode sans alcool.<br>Site, version 1</p>';
    return h;
  };
  KP.actions.set = function (d) { KP.state.settings[d.k] = JSON.parse(d.v); KP.render(); };

  /* ---------- Joueurs ---------- */
  function resetRuns() { KP.state.games = Object.keys(KP.state.games).reduce(function (o, k) { var g = KP.state.games[k]; o[k] = KP.games[k].fresh(); if (g.opts) o[k].opts = g.opts; if (KP.games[k].fix) KP.games[k].fix(o[k]); return o; }, {}); KP.state.soiree = null; KP.state.assign = {}; }
  function anyRun() { return KP.state.soiree || Object.keys(GAMES).some(KP.inProgress); }
  KP.screens.players = function () {
    var s = KP.state, h = '<h2>Qui joue ce soir ?</h2><div class="card">';
    s.players.forEach(function (p) {
      h += '<div class="prow"><button class="btn icon" data-act="pl.emoji" data-p="' + p.id + '" aria-label="Changer l\'emoji">' + p.emoji + '</button>' +
        '<button class="dot" style="--c:' + p.color + '" data-act="pl.color" data-p="' + p.id + '" aria-label="Changer la couleur"></button>' +
        '<input type="text" id="name-' + p.id + '" data-inp="pl.name" data-p="' + p.id + '" maxlength="14" value="' + KP.esc(p.name) + '" aria-label="Prénom">' +
        '<button class="btn icon ghost" data-act="pl.del" data-p="' + p.id + '" aria-label="Retirer ce joueur"' + (s.players.length <= 3 ? ' disabled' : '') + '>✕</button></div>';
    });
    h += '<button class="btn wide" data-act="pl.add"' + (s.players.length >= 12 ? ' disabled' : '') + '>＋ Ajouter un invité</button></div>';
    h += '<p class="note">Touche l\'emoji ou la pastille pour les changer. De 3 à 12 joueurs.' + (anyRun() ? ' Ajouter ou retirer quelqu\'un relance les parties en cours (les scores restent).' : '') + '</p>';
    h += '<button class="btn primary wide" data-act="home">C\'est bon</button>';
    return h;
  };
  KP.inputs['pl.name'] = function (d, el) { var p = KP.P(d.p); if (p) { p.name = el.value.trim() || 'Joueur'; KP.save(); } };
  KP.actions['pl.emoji'] = function (d) { var p = KP.P(d.p); p.emoji = EMOJIS[(EMOJIS.indexOf(p.emoji) + 1) % EMOJIS.length]; KP.render(); };
  KP.actions['pl.color'] = function (d) { var p = KP.P(d.p); p.color = COLORS[(COLORS.indexOf(p.color) + 1) % COLORS.length]; KP.render(); };
  KP.actions['pl.add'] = function () {
    var s = KP.state, used = s.players.map(function (p) { return p.color; }), usedE = s.players.map(function (p) { return p.emoji; });
    var col = COLORS.filter(function (c) { return used.indexOf(c) < 0; })[0] || KP.pick(COLORS), em = EMOJIS.filter(function (e) { return usedE.indexOf(e) < 0; })[0] || KP.pick(EMOJIS);
    s.players.push({ id: 'p' + (s.nextId++), name: 'Invité ' + (s.players.length - 4 > 0 ? s.players.length - 4 : 1), emoji: em, color: col, score: 0, sips: 0 });
    resetRuns(); KP.render();
  };
  KP.actions['pl.del'] = function (d) {
    var p = KP.P(d.p);
    KP.confirm('Retirer ' + p.name + ' de la soirée ?', 'Retirer', function () { KP.state.players = KP.state.players.filter(function (x) { return x.id !== d.p; }); resetRuns(); });
  };

  /* ---------- Scores ---------- */
  KP.ranking = function (key) {
    return KP.state.players.slice().sort(function (a, b) { return key ? (b[key] - a[key]) : (b.score - a.score || a.sips - b.sips); });
  };
  KP.rankHtml = function (scoreOf, adjust) {
    var list = KP.state.players.map(function (p) { return { p: p, v: scoreOf(p) }; }).sort(function (a, b) { return b.v - a.v; });
    var best = list.length ? list[0].v : 0, h = '<div class="rank">';
    list.forEach(function (it, i) {
      var p = it.p, by = KP.state.byGame, parts = [];
      if (adjust) Object.keys(GAMES).concat(['pen', 'manuel']).forEach(function (g) { var v = by[g] && by[g][p.id]; if (v) parts.push((GAMES[g] ? GAMES[g].name : g === 'pen' ? 'Pénalités' : 'Manuel') + ' ' + (v > 0 ? '+' : '') + v); });
      h += '<div class="rk' + (it.v === best && best > 0 ? ' first' : '') + '"><span class="pos">' + (i + 1) + '</span><div>' + KP.pl(p) +
        '<div class="sub">' + KP.sipWord() + ' ' + (KP.alcohol() ? KP.plural(p.sips, 'gorgée') : KP.plural(p.sips, 'pénalité')) + (parts.length ? ' · ' + parts.join(' · ') : '') + '</div></div>' +
        '<div class="adj">' + (adjust ? '<button class="btn sm icon" data-act="sc.adj" data-p="' + p.id + '" data-n="-1" aria-label="Retirer un point">−</button>' : '') +
        '<span class="pts">' + it.v + '</span>' + (adjust ? '<button class="btn sm icon" data-act="sc.adj" data-p="' + p.id + '" data-n="1" aria-label="Ajouter un point">+</button>' : '') + '</div></div>';
    });
    return h + '</div>';
  };
  KP.screens.scores = function () {
    var h = '<h2>Classement de la soirée</h2>' + KP.rankHtml(function (p) { return p.score; }, true);
    h += '<p class="note">Les boutons − et + corrigent les points à la main.</p>';
    h += '<div class="row"><button class="btn grow" data-act="home">Retour</button><button class="btn grow bad" data-act="sc.new">Nouvelle soirée</button></div>';
    return h;
  };
  KP.actions['sc.adj'] = function (d) { KP.addPoints(d.p, +d.n, 'manuel'); KP.render(); };
  KP.actions['sc.new'] = function () {
    KP.confirm('Nouvelle soirée ? Les scores, les gorgées et les parties en cours repartent à zéro. Les joueurs et tes cartes perso sont gardés.', 'On remet à zéro', function () {
      var s = KP.state; s.players.forEach(function (p) { p.score = 0; p.sips = 0; });
      s.byGame = {}; s.seen = {}; resetRuns(); s.screen = 'hub';
    });
  };

  /* ---------- Événements ---------- */
  document.addEventListener('click', function (e) {
    unlock();
    var el = e.target.closest('[data-act]'); if (!el || el.disabled) return;
    var fn = KP.actions[el.dataset.act]; if (fn) fn(el.dataset, el, e);
  });
  document.addEventListener('input', function (e) { var el = e.target.closest('[data-inp]'); if (el && KP.inputs[el.dataset.inp]) KP.inputs[el.dataset.inp](el.dataset, el); });
  document.addEventListener('change', function (e) { var el = e.target.closest('[data-chg]'); if (el && KP.inputs[el.dataset.chg]) KP.inputs[el.dataset.chg](el.dataset, el); });
  function holdOff() { document.querySelectorAll('.holding').forEach(function (h) { h.classList.remove('holding'); }); }
  document.addEventListener('pointerdown', function (e) { var h = e.target.closest('.hold'); if (h) h.classList.add('holding'); });
  ['pointerup', 'pointercancel'].forEach(function (ev) { document.addEventListener(ev, holdOff); });
  document.addEventListener('contextmenu', function (e) { if (e.target.closest('.hold')) e.preventDefault(); });
  document.addEventListener('submit', function (e) { e.preventDefault(); });

  return KP;
})();
