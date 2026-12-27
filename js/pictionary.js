/* PICTIONARY — dessin tactile sur un seul écran. Les mots sont dans data-pictionary.js. */
(function () {
  var KP = window.KP, esc = KP.esc, W = window.PICTIONARY_WORDS;
  var MODES = {
    classic: ['Classique', '✏️', 'Dessine normalement, les autres crient leurs idées.'],
    weak: ['Main faible', '🤚', 'Dessine avec ta mauvaise main. Pas de triche.'],
    blind: ['Yeux fermés', '🙈', "L'encre est invisible pendant que tu dessines. On découvre le résultat à la fin."],
    nolift: ['Sans lever le doigt', '☝️', 'Si tu lèves le doigt, tout s\'efface et tu recommences.'],
    one: ['Un seul trait', '〰️', 'Tu as droit à un seul trait. Après, c\'est fini.'],
    relay: ['Dessin relais', '🔄', 'Deux dessinateurs se relaient toutes les 10 secondes sur le même dessin.'],
    ten: ['10 secondes chrono', '⚡', '10 secondes pour dessiner, puis les autres devinent.']
  };
  var HARD = { blind: 1, nolift: 1, one: 1, ten: 1 };
  var INK = ['#14092b', '#ff3b6b', '#1f8fff', '#16b55a', '#ff9a1f', '#8d4bff'];
  var SIZES = [3, 7, 14];
  var strokes = [], tool = { c: INK[0], w: SIZES[1], erase: false }, timerKey = '', lastTurn = -1, cv = null, ctx = null, cur = null;
  function G() { return KP.g('pi'); }
  function R() { KP.render(); window.scrollTo(0, 0); }

  KP.games.pi = {
    fresh: function () { return { phase: 'setup', opts: { mode: 'classic', cats: ['anime', 'films', 'objets', 'actions', 'persos', 'wtf'], dur: 60, turns: 1 } }; },
    start: function (over) {
      var g = G(), o = Object.assign({}, g.opts, over || {}), ids = KP.shuffle(KP.ids()), q = [];
      for (var t = 0; t < o.turns; t++) q = q.concat(ids);
      if (o.limit) q = q.slice(0, o.limit);
      g.run = { mode: o.mode, cats: o.cats, dur: o.dur }; g.queue = q; g.qi = 0; g.pts = {};
      setup(g); return true;
    }
  };
  function pickWord(g) {
    var seen = KP.state.seen.pi = KP.state.seen.pi || [], pool = [];
    g.run.cats.forEach(function (c) { W[c].words.forEach(function (w) { pool.push([c, w]); }); });
    var left = pool.filter(function (x) { return seen.indexOf(x[1]) < 0; });
    if (!left.length) { KP.state.seen.pi = seen = []; left = pool; }
    var x = KP.pick(left); seen.push(x[1]); return x;
  }
  function setup(g) {
    var drawer = g.queue[g.qi], mode = g.run.mode === 'random' ? KP.pick(Object.keys(MODES)) : g.run.mode, w = pickWord(g), ids = KP.ids();
    var partner = mode === 'relay' ? ids[(ids.indexOf(drawer) + 1) % ids.length] : null;
    g.cur = { drawer: drawer, partner: partner, mode: mode, cat: w[0], word: w[1], swapped: false, found: null, late: false, drunk: false };
    g.phase = 'pass'; strokes = []; timerKey = '';
  }
  function durOf(g) { return g.cur.mode === 'ten' ? 10 : g.run.dur; }
  function gain(g) { var h = HARD[g.cur.mode] ? 1 : 0; return { guess: 2 + h, draw: 1 + h }; }
  function modeTag(m) { return '<span class="tag">' + MODES[m][1] + ' ' + MODES[m][0] + '</span>'; }

  KP.screens.pi = function () {
    var g = G(), c = g.cur, h = '';
    if (g.phase !== 'setup' && g.phase !== 'end' && (!c || !KP.P(c.drawer))) g.phase = 'setup';
    switch (g.phase) {
      case 'pass':
        return '<div class="row"><span class="label grow">Dessin ' + (g.qi + 1) + ' / ' + g.queue.length + '</span>' + KP.quitBtn('pi') + '</div>' +
          '<div class="card hot center"><p class="mute">Au tour de</p><div class="bigname" style="--c:' + KP.P(c.drawer).color + '">' + KP.P(c.drawer).emoji + ' ' + esc(KP.P(c.drawer).name) + '</div>' +
          (c.partner ? '<p>en relais avec ' + KP.pl(c.partner) + '</p>' : '') + '<p>' + modeTag(c.mode) + '</p><p class="mute small">' + MODES[c.mode][2] + '</p></div>' +
          '<button class="btn primary wide" data-act="pi.word">Voir le mot en secret</button>';
      case 'word':
        return '<p class="center">' + KP.pl(c.drawer) + (c.partner ? ' et ' + KP.pl(c.partner) : '') + ', rien que pour ' + (c.partner ? 'vos' : 'tes') + ' yeux :</p>' +
          '<div class="secret"><p class="mute small">' + W[c.cat].emoji + ' ' + W[c.cat].name + '</p><div class="word">' + esc(c.word) + '</div></div>' +
          '<p class="center">' + modeTag(c.mode) + ' <span class="tag">⏱ ' + durOf(g) + ' s</span></p>' +
          '<button class="btn primary wide" data-act="pi.draw">C\'est parti, je dessine</button>' +
          '<button class="btn ghost wide" data-act="pi.swap"' + (c.swapped ? ' disabled' : '') + '>Changer de mot (une seule fois)</button>';
      case 'draw':
      case 'guess': {
        var drawing = g.phase === 'draw', locked = !drawing, m = c.mode;
        h = '<div class="row">' + (m === 'relay' ? '<span class="grow">Au crayon : <b id="pi-turn">' + KP.nm(c.drawer) + '</b></span>' : '<span class="grow">' + KP.pl(c.drawer) + ' dessine</span>') + modeTag(m) + '</div>';
        h += KP.timerHtml(drawing ? durOf(g) : 20, true);
        h += '<div class="cv-wrap"><canvas id="pc" aria-label="Zone de dessin"></canvas><div class="cv-msg" id="pi-msg"></div>' +
          (drawing && m === 'blind' ? '<div class="cv-veil">🙈 Encre invisible. Dessine, on verra bien.</div>' : '') + '</div>';
        if (drawing) {
          var simple = m === 'one' || m === 'nolift';
          h += '<div class="tools">' + INK.map(function (col) { return '<button class="sw' + (tool.c === col && !tool.erase ? ' on' : '') + '" style="--c:' + col + '" data-act="pi.col" data-v="' + col + '" aria-label="Couleur"></button>'; }).join('') + '</div>' +
            '<div class="tools">' + SIZES.map(function (s, i) { return '<button class="btn sm' + (tool.w === s ? ' on' : '') + '" data-act="pi.size" data-v="' + s + '">' + ['Fin', 'Moyen', 'Épais'][i] + '</button>'; }).join('') +
            (simple ? '' : '<button class="btn sm' + (tool.erase ? ' on' : '') + '" data-act="pi.erase">Gomme</button><button class="btn sm" data-act="pi.undo">↩ Annuler</button>') +
            '<button class="btn sm" data-act="pi.clear">🗑 Effacer</button></div>';
          h += '<div class="row"><button class="btn ok grow" data-act="pi.found">✅ Trouvé !</button>' +
            '<button class="btn hold"><span class="hl">👁 Mot</span><span class="hs">' + esc(c.word) + '</span></button>' +
            (m === 'blind' || m === 'ten' ? '<button class="btn" data-act="pi.stop">J\'ai fini</button>' : '') + '</div>';
        } else {
          h += '<p class="center big">Crayon posé. Alors, c\'est quoi ?</p><div class="row"><button class="btn ok grow" data-act="pi.found">✅ Trouvé !</button><button class="btn bad grow" data-act="pi.nobody">Personne ne trouve</button></div>';
        }
        return h;
      }
      case 'who': {
        var out = [c.drawer, c.partner];
        return '<h2>' + (c.late ? '⏰ Temps écoulé' : 'Qui a trouvé ?') + '</h2><p class="mute">Le mot était <b>' + esc(c.word) + '</b>. ' + (c.late ? 'Quelqu\'un l\'avait dit juste avant la sonnerie ?' : 'Touchez celui qui l\'a dit en premier.') + '</p>' +
          '<div class="pgrid">' + KP.active().filter(function (p) { return out.indexOf(p.id) < 0; }).map(function (p) { return KP.pbtn(p, 'pi.who'); }).join('') + '</div>' +
          '<button class="btn bad wide" data-act="pi.nobody">Personne 😬</button>';
      }
      case 'result': {
        var gn = gain(g), n = KP.scale(2);
        h = '<div class="card hot center"><p class="mute">Le mot était</p><div class="secret"><div class="word">' + esc(c.word) + '</div></div>';
        if (c.found) h += '<p class="big">' + KP.nm(c.found) + ' a trouvé : +' + gn.guess + '</p><p>' + KP.nm(c.drawer) + (c.partner ? ' et ' + KP.nm(c.partner) : '') + ' : +' + gn.draw + ' pour le dessin</p>';
        else h += '<p class="big">Personne n\'a trouvé.</p>' + (c.drunk ? '' : '<button class="btn" data-act="pi.drink">' + KP.sipWord() + ' ' + esc(KP.P(c.drawer).name) + ' : ' + KP.unit(n) + '</button>');
        h += '</div><button class="btn primary wide" data-act="pi.next">' + (g.qi + 1 >= g.queue.length ? 'Voir le classement' : 'Dessin suivant') + '</button>';
        return h;
      }
      case 'end':
        return '<h2>Les crayons sont rangés</h2><p class="mute">Points gagnés au Pictionary :</p>' + KP.rankHtml(function (p) { return (g.pts && g.pts[p.id]) || 0; }, false) +
          '<div class="row"><button class="btn grow" data-act="pi.start">Rejouer</button><button class="btn primary grow" data-act="pi.finish">Terminer</button></div>';
    }
    g.phase = 'setup';
    return '<h2>Pictionary</h2><p class="mute">Un dessinateur, un mot secret, et tout le monde qui crie des réponses.</p>' + KP.whoPlays(2) +
      '<div class="card">' + KP.field('Mode de jeu', KP.seg('pi', 'mode', Object.keys(MODES).map(function (k) { return [k, MODES[k][1] + ' ' + MODES[k][0]]; }).concat([['random', '🎲 Surprise à chaque tour']]))) +
      '<p class="small mute">' + (g.opts.mode === 'random' ? 'Un mode différent tiré au sort à chaque dessin.' : MODES[g.opts.mode][2]) + '</p>' +
      KP.field('Catégories', KP.multi('pi', 'cats', Object.keys(W).map(function (k) { return [k, W[k].emoji + ' ' + W[k].name]; }))) +
      KP.field('Temps par dessin', KP.seg('pi', 'dur', [[45, '45 s'], [60, '60 s'], [90, '90 s']])) +
      KP.field('Dessins par joueur', KP.seg('pi', 'turns', [[1, '1'], [2, '2'], [3, '3']])) + '</div>' +
      '<details><summary>Points</summary><ul><li>Celui qui trouve : +2. Le dessinateur : +1.</li><li>Modes difficiles (yeux fermés, un trait, sans lever, 10 secondes) : +1 de plus pour chacun.</li></ul></details>' +
      '<button class="btn primary wide" data-act="pi.start">Sortir les crayons</button>';
  };

  /* ---------- Canvas ---------- */
  function hidden() { var g = G(); return g.phase === 'draw' && g.cur.mode === 'blind'; }
  function seg(s, from) {
    var w = cv.width, h = cv.height, k = w / 400;
    ctx.strokeStyle = ctx.fillStyle = s.c; ctx.lineWidth = s.w * k; ctx.lineCap = ctx.lineJoin = 'round';
    if (s.pts.length === 1) { ctx.beginPath(); ctx.arc(s.pts[0][0] * w, s.pts[0][1] * h, s.w * k / 2, 0, 7); ctx.fill(); return; }
    ctx.beginPath(); var i0 = Math.max(0, from || 0); ctx.moveTo(s.pts[i0][0] * w, s.pts[i0][1] * h);
    for (var i = i0 + 1; i < s.pts.length; i++) ctx.lineTo(s.pts[i][0] * w, s.pts[i][1] * h);
    ctx.stroke();
  }
  function redraw() {
    if (!cv) return; ctx.fillStyle = '#f7f3ff'; ctx.fillRect(0, 0, cv.width, cv.height);
    if (hidden()) return; strokes.forEach(function (s) { seg(s, 0); });
  }
  function msg(t) { var e = document.getElementById('pi-msg'); if (e) { e.textContent = t; clearTimeout(msg.t); msg.t = setTimeout(function () { e.textContent = ''; }, 1800); } }
  function pos(e) { var r = cv.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]; }
  function down(e) {
    var g = G(); if (g.phase !== 'draw') return; e.preventDefault();
    if (g.cur.mode === 'one' && strokes.length >= 1) { msg('Un seul trait, c\'est terminé !'); return; }
    try { cv.setPointerCapture(e.pointerId); } catch (x) { }
    cur = { c: tool.erase ? '#f7f3ff' : tool.c, w: tool.erase ? 26 : tool.w, pts: [pos(e)] }; strokes.push(cur);
    if (!hidden()) seg(cur, 0);
  }
  function move(e) { if (!cur) return; e.preventDefault(); cur.pts.push(pos(e)); if (!hidden()) seg(cur, cur.pts.length - 2); }
  function up() {
    if (!cur) return; cur = null; var g = G();
    if (g.phase === 'draw' && g.cur.mode === 'nolift') { strokes = []; redraw(); msg('Doigt levé : tout s\'efface !'); KP.beep(300, 0.2); }
  }
  function endDraw() {
    var g = G(); KP.alarm();
    if (g.cur.mode === 'blind' || g.cur.mode === 'ten') { g.phase = 'guess'; } else { g.cur.late = true; g.phase = 'who'; }
    KP.render();
  }
  KP.mounts.pi = function () {
    var g = G(); cv = document.getElementById('pc'); cur = null;
    if (!cv) return;
    var r = cv.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.max(200, Math.round(r.width * d)); cv.height = Math.max(200, Math.round(r.height * d)); ctx = cv.getContext('2d'); redraw();
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move);
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    var key = g.phase + ':' + g.qi + ':' + g.cur.word;
    if (key !== timerKey || !KP.timer.active) {
      timerKey = key; lastTurn = 0;
      if (g.phase === 'draw') KP.timer.start(durOf(g), {
        onEnd: endDraw,
        onTick: g.cur.mode !== 'relay' ? null : function (el) {
          var t = Math.floor(el / 10) % 2; if (t === lastTurn) return; lastTurn = t; KP.beep(700, 0.25);
          var e = document.getElementById('pi-turn'); if (e) e.innerHTML = KP.nm(t ? g.cur.partner : g.cur.drawer); msg('Changement de dessinateur !');
        }
      });
      else KP.timer.start(20, { onEnd: function () { KP.alarm(); g.cur.late = true; g.phase = 'who'; KP.render(); } });
    }
  };
  window.addEventListener('resize', function () { if (KP.state && KP.state.screen === 'pi' && document.getElementById('pc')) { var k = timerKey; KP.mounts.pi(); timerKey = k; } });

  /* ---------- Actions ---------- */
  KP.actions['pi.start'] = function () { KP.games.pi.start(); R(); };
  KP.actions['pi.word'] = function () { G().phase = 'word'; R(); };
  KP.actions['pi.swap'] = function () { var g = G(), w = pickWord(g); g.cur.cat = w[0]; g.cur.word = w[1]; g.cur.swapped = true; KP.render(); };
  KP.actions['pi.draw'] = function () { strokes = []; tool = { c: INK[0], w: SIZES[1], erase: false }; timerKey = ''; G().phase = 'draw'; R(); };
  KP.actions['pi.col'] = function (d) { tool.c = d.v; tool.erase = false; paintTools(); };
  KP.actions['pi.size'] = function (d) { tool.w = +d.v; paintTools(); };
  KP.actions['pi.erase'] = function () { tool.erase = !tool.erase; paintTools(); };
  function paintTools() {
    document.querySelectorAll('.sw').forEach(function (b) { b.classList.toggle('on', b.dataset.v === tool.c && !tool.erase); });
    document.querySelectorAll('[data-act="pi.size"]').forEach(function (b) { b.classList.toggle('on', +b.dataset.v === tool.w); });
    var e = document.querySelector('[data-act="pi.erase"]'); if (e) e.classList.toggle('on', tool.erase);
  }
  KP.actions['pi.undo'] = function () { strokes.pop(); redraw(); };
  KP.actions['pi.clear'] = function () { strokes = []; redraw(); };
  KP.actions['pi.stop'] = function () { KP.timer.stop(); G().phase = 'guess'; KP.render(); };
  KP.actions['pi.found'] = function () { KP.timer.stop(); var g = G(); g.cur.late = false; g.phase = 'who'; R(); };
  function result(pid) {
    var g = G(), c = g.cur, gn = gain(g); KP.timer.stop(); c.found = pid || null;
    if (pid) {
      [[pid, gn.guess], [c.drawer, gn.draw], [c.partner, gn.draw]].forEach(function (x) { if (x[0]) { KP.addPoints(x[0], x[1], 'pi'); g.pts[x[0]] = (g.pts[x[0]] || 0) + x[1]; } });
    }
    g.phase = 'result'; R();
  }
  KP.actions['pi.who'] = function (d) { result(d.p); };
  KP.actions['pi.nobody'] = function () { result(null); };
  KP.actions['pi.drink'] = function () { var g = G(); g.cur.drunk = true; KP.state.assign[g.cur.drawer] = KP.scale(2); KP.applySips(); KP.render(); };
  KP.actions['pi.next'] = function () { var g = G(); g.qi++; if (g.qi >= g.queue.length) g.phase = 'end'; else setup(g); R(); };
  KP.actions['pi.finish'] = function () { KP.finishGame('pi'); };
})();
