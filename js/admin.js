/* MODE ADMIN de Khytg'olo — voir toutes les cartes, filtrer, trier, donner un avis et laisser un commentaire.
   Les avis sont gardés sur l'appareil et, quand c'est possible, dans la base de l'artefact (collection "avis")
   pour que Claude puisse les lire et adapter les cartes. */
(function () {
  var KP = window.KP, esc = KP.esc;
  var db = null, dbState = 'wait', chains = {};
  var f = { t: '', p: '', l: '', v: '', q: '', s: 'deck', th: '' };
  var VERD = { ok: ['👍', 'Garder'], edit: ['✏️', 'À modifier'], del: ['🗑', 'Supprimer'] };
  var PACK = { b: 'Thèmes du groupe', c: 'Classiques', k: 'Perso' }, LVL = ['Soft', 'Normal', 'Hardcore'];
  function rv() { var s = KP.state; s.review = s.review || {}; return s.review; }
  function types() { return KP.games.ko.TYPES; }
  function TH() { return KP.games.ko.THS; }
  function cards() { return KP.games.ko.cards(); }
  function isOpen() { return KP.state && KP.state.screen === 'ko' && KP.g('ko').phase === 'admin'; }

  /* ---------- Synchronisation avec la base de l'artefact ---------- */
  function status() {
    var e = document.getElementById('adm-sync'); if (!e) return;
    e.textContent = dbState === 'ok' ? '☁️ Tes retours sont enregistrés : Claude peut les lire.' : dbState === 'wait' ? '⏳ Connexion à l\'enregistrement…' : '📱 Retours gardés sur cet appareil. Utilise « Copier mes retours » pour les envoyer à Claude.';
  }
  function push(id) {
    if (!db) return;
    var run = function () {
      var e = rv()[id], ref = db.doc('avis/' + id);
      if (!e) return ref.delete();
      var c = cards().find(function (x) { return x.id === id; });
      return ref.set({ id: id, v: e.v || '', n: e.n || '', idea: !!e.idea, t: c ? c.t : '', x: c ? c.x : '', ans: c && c.ans ? c.ans : '', at: Date.now() });
    };
    chains[id] = (chains[id] || Promise.resolve()).then(run).then(function () { if (dbState !== 'ok') { dbState = 'ok'; status(); } }, function () { dbState = 'local'; status(); });
  }
  function pull() {
    var done = false, to = setTimeout(function () { if (!done) { dbState = 'local'; status(); } }, 10000);
    db.collection('avis').get().then(function (snap) {
      done = true; clearTimeout(to);
      var seen = {}, r = rv();
      (snap.docs || []).forEach(function (d) { var x = d.data(); if (x && x.id) { seen[x.id] = 1; r[x.id] = { v: x.v || '', n: x.n || '', idea: !!x.idea }; } });
      if (!(snap.metadata && snap.metadata.fromCache)) Object.keys(r).forEach(function (id) { if (!seen[id]) push(id); });
      dbState = 'ok'; KP.save(); if (isOpen()) KP.render();
    }, function () { done = true; clearTimeout(to); dbState = 'local'; status(); });
  }
  try {
    var ready = function (fn) { if (KP.state) fn(); else setTimeout(function () { ready(fn); }, 100); };
    if (window.claude && window.claude.use) window.claude.use('db').then(function (d) { ready(function () { db = d; if (d) pull(); else { dbState = 'local'; status(); } }); }, function () { dbState = 'local'; status(); });
    else dbState = 'local';
  } catch (e) { dbState = 'local'; }

  function setEntry(id, patch) {
    var r = rv(), e = Object.assign({ v: '', n: '' }, r[id] || {}, patch);
    if (!e.v && !e.n) delete r[id]; else r[id] = e;
    KP.save(); push(id);
  }

  /* ---------- Affichage ---------- */
  function show(x) {
    return esc(x).replace(/\{(a|b|c)\}/g, function (m, k) { return '<i class="ph">Joueur ' + k.toUpperCase() + '</i>'; })
      .replace(/\{(boit|bois|boivent|buvez|distribue|g):(\d+)\}/g, function (m, v, n) { return '<b class="sip">' + ({ g: '' }[v] === '' ? '' : v + ' ') + KP.plural(+n, 'gorgée') + '</b>'; });
  }
  function counts() {
    var r = rv(), c = { ok: 0, edit: 0, del: 0, note: 0 }, all = cards();
    all.forEach(function (x) { var e = r[x.id]; if (e) { if (c[e.v] !== undefined) c[e.v]++; if (e.n) c.note++; } });
    return { all: all.length, c: c };
  }
  function countsHtml() {
    var k = counts();
    return '<b>' + k.all + '</b> cartes · 👍 ' + k.c.ok + ' · ✏️ ' + k.c.edit + ' · 🗑 ' + k.c.del + ' · 💬 ' + k.c.note;
  }
  function filtered() {
    var r = rv(), q = f.q.toLowerCase(), order = { ok: 1, edit: 2, del: 3 };
    var list = cards().map(function (c, i) { return { c: c, i: i, e: r[c.id] || {} }; }).filter(function (it) {
      var c = it.c, e = it.e;
      if (f.t && c.t !== f.t) return false;
      if (f.p && c.p !== f.p) return false;
      if (f.th && c.th !== f.th) return false;
      if (f.l !== '' && (c.l || 0) !== +f.l) return false;
      if (f.v === 'none' && (e.v || e.n)) return false;
      if (f.v === 'note' && !e.n) return false;
      if (VERD[f.v] && e.v !== f.v) return false;
      if (q && (c.x + ' ' + (c.ans || '') + ' ' + (c.ok || []).join(' ') + ' ' + (c.bomb || '') + ' ' + (e.n || '')).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    var by = {
      type: function (a, b) { return a.c.t.localeCompare(b.c.t) || a.i - b.i; },
      level: function (a, b) { return (b.c.l || 0) - (a.c.l || 0) || a.i - b.i; },
      verdict: function (a, b) { return (order[b.e.v] || 0) - (order[a.e.v] || 0) || a.i - b.i; },
      long: function (a, b) { return b.c.x.length - a.c.x.length; },
      az: function (a, b) { return a.c.x.localeCompare(b.c.x); }
    }[f.s];
    if (by) list.sort(by);
    return list;
  }
  function rowHtml(it) {
    var c = it.c, e = it.e, ty = types()[c.t] || ['?', '', 'var(--line)'];
    return '<div class="arow' + (e.v ? ' v-' + e.v : '') + '" data-id="' + c.id + '"><div class="ameta"><span class="tag" style="background:' + ty[2] + ';color:#14092b">' + ty[1] + ' ' + ty[0] + '</span>' +
      (c.th && TH()[c.th] ? '<span class="tag">' + TH()[c.th][0] + ' ' + TH()[c.th][1] + '</span>' : '<span class="tag">' + PACK[c.p] + '</span>') + (c.l ? '<span class="tag">' + LVL[c.l] + '</span>' : '') + (c.timer ? '<span class="tag">⏱ ' + c.timer + ' s</span>' : '') + (c.dur ? '<span class="tag">dure ' + c.dur + ' cartes</span>' : '') + '</div>' +
      '<p class="atxt">' + show(c.x) + '</p>' + (c.ans ? '<p class="small mute">Réponse : ' + esc(c.ans) + '</p>' : '') + (c.ok ? '<p class="small mute">✅ ' + esc(c.ok.join(', ')) + '<br>💣 ' + esc(c.bomb) + '</p>' : '') +
      '<div class="averd">' + Object.keys(VERD).map(function (v) { return '<button class="' + (e.v === v ? 'on' : '') + '" data-act="adm.v" data-id="' + c.id + '" data-v="' + v + '">' + VERD[v][0] + ' ' + VERD[v][1] + '</button>'; }).join('') + '</div>' +
      '<input type="text" id="n-' + c.id + '" data-chg="adm.note" data-id="' + c.id + '" maxlength="300" placeholder="Commentaire pour Claude (facultatif)" value="' + esc(e.n || '') + '"></div>';
  }
  function paintList() {
    var box = document.getElementById('adm-list'); if (!box) return;
    var list = filtered();
    box.innerHTML = list.length ? list.map(rowHtml).join('') : '<p class="note">Aucune carte ne correspond à ces filtres.</p>';
    var n = document.getElementById('adm-n'); if (n) n.textContent = list.length + ' affichée' + (list.length > 1 ? 's' : '');
  }
  function paintCounts() { var e = document.getElementById('adm-counts'); if (e) e.innerHTML = countsHtml(); }
  function sel(id, key, items) {
    return '<select id="' + id + '" data-chg="adm.f" data-k="' + key + '" aria-label="' + items[0][1] + '">' + items.map(function (it) { return '<option value="' + it[0] + '"' + (String(f[key]) === String(it[0]) ? ' selected' : '') + '>' + it[1] + '</option>'; }).join('') + '</select>';
  }
  function ideas() { var r = rv(); return Object.keys(r).filter(function (id) { return r[id].idea; }); }

  KP.adminScreen = function () {
    var T = types(), r = rv();
    var h = '<h2>Mode admin</h2><p class="mute">Toutes les cartes de Khytg\'olo. Donne ton avis, laisse un commentaire, et Claude adaptera le paquet. Une carte marquée 🗑 ne sort déjà plus en jeu.</p>' +
      '<div class="card"><p id="adm-counts">' + countsHtml() + '</p><p class="small mute" id="adm-sync"></p>' +
      '<div class="row"><button class="btn sm grow" data-act="adm.copy">📋 Copier mes retours</button><button class="btn sm ghost" data-act="adm.reset">Tout effacer</button></div>' +
      '<textarea id="adm-out" readonly hidden aria-label="Mes retours"></textarea></div>';
    h += '<div class="card"><span class="label">Idée de nouvelle carte ou remarque générale</span><textarea id="adm-idea" maxlength="400" placeholder="Ex. : plus de cartes sur One Piece, moins de pompes, une carte sur la fois où Tom…"></textarea>' +
      '<button class="btn sm" data-act="adm.idea">Ajouter cette remarque</button>' +
      (ideas().length ? '<div class="clist">' + ideas().map(function (id) { return '<div><span>💡 ' + esc(r[id].n) + '</span><button class="btn sm icon ghost" data-act="adm.unidea" data-id="' + id + '" aria-label="Supprimer">✕</button></div>'; }).join('') + '</div>' : '') + '</div>';
    h += '<div class="card"><span class="label">Filtrer et trier</span><input type="text" id="adm-q" data-inp="adm.q" placeholder="Chercher un mot…" value="' + esc(f.q) + '" aria-label="Chercher"><div class="afilt">' +
      sel('adm-t', 't', [['', 'Tous les types']].concat(Object.keys(T).filter(function (t) { return t !== 'fin'; }).map(function (t) { return [t, T[t][1] + ' ' + T[t][0]]; }))) +
      sel('adm-th', 'th', [['', 'Tous les thèmes']].concat(Object.keys(TH()).map(function (k) { return [k, TH()[k][0] + ' ' + TH()[k][1]]; }))) +
      sel('adm-p', 'p', [['', 'Tous les paquets'], ['b', 'Thèmes du groupe'], ['c', 'Classiques'], ['k', 'Perso']]) +
      sel('adm-l', 'l', [['', 'Tous les niveaux'], [0, 'Soft'], [1, 'Normal'], [2, 'Hardcore']]) +
      sel('adm-v', 'v', [['', 'Tous les avis'], ['none', 'Sans avis'], ['ok', '👍 À garder'], ['edit', '✏️ À modifier'], ['del', '🗑 À supprimer'], ['note', '💬 Avec commentaire']]) +
      sel('adm-s', 's', [['deck', 'Tri : ordre du paquet'], ['type', 'Tri : par type'], ['level', 'Tri : les plus hard d\'abord'], ['verdict', 'Tri : par avis'], ['long', 'Tri : les plus longues'], ['az', 'Tri : alphabétique']]) +
      '</div><p class="small mute" id="adm-n"></p></div>';
    return h + '<div id="adm-list" class="alist"></div><button class="btn primary wide" data-act="adm.close">Retour à Khytg\'olo</button>';
  };
  KP.mounts.ko = function () { if (isOpen()) { paintList(); status(); } };

  /* ---------- Actions ---------- */
  KP.actions['adm.open'] = function () { KP.g('ko').phase = 'admin'; KP.render(); window.scrollTo(0, 0); };
  KP.actions['adm.close'] = function () { KP.g('ko').phase = 'setup'; KP.render(); window.scrollTo(0, 0); };
  KP.actions['adm.v'] = function (d, el) {
    var cur = (rv()[d.id] || {}).v, v = cur === d.v ? '' : d.v, row = el.closest('.arow');
    setEntry(d.id, { v: v });
    row.className = 'arow' + (v ? ' v-' + v : '');
    row.querySelectorAll('.averd button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === v); });
    paintCounts();
  };
  KP.inputs['adm.note'] = function (d, el) { setEntry(d.id, { n: el.value.trim() }); paintCounts(); };
  KP.inputs['adm.f'] = function (d, el) { f[d.k] = el.value; paintList(); };
  KP.inputs['adm.q'] = function (d, el) { f.q = el.value; paintList(); };
  KP.actions['adm.idea'] = function () {
    var t = document.getElementById('adm-idea').value.trim(); if (t.length < 3) { KP.toast('Écris d\'abord ta remarque'); return; }
    var id = 'idea' + Date.now(); rv()[id] = { v: '', n: t, idea: true }; KP.save(); push(id); KP.toast('Remarque ajoutée'); KP.render();
  };
  KP.actions['adm.unidea'] = function (d) { delete rv()[d.id]; KP.save(); push(d.id); KP.render(); };
  KP.actions['adm.reset'] = function () {
    KP.confirm('Effacer tous les avis et commentaires ?', 'Tout effacer', function () { var r = rv(), ids = Object.keys(r); KP.state.review = {}; KP.save(); ids.forEach(push); });
  };
  KP.reviewText = function () {
    var r = rv(), T = types(), out = [], all = cards();
    ideas().forEach(function (id) { out.push('[IDÉE] ' + r[id].n); });
    all.forEach(function (c) { var e = r[c.id]; if (!e || (!e.v && !e.n)) return; out.push('[' + (e.v ? VERD[e.v][1].toUpperCase() : 'COMMENTAIRE') + '] (' + (T[c.t] || ['?'])[0] + ') ' + c.x + (c.ans ? ' (réponse : ' + c.ans + ')' : '') + (e.n ? ' → ' + e.n : '')); });
    return out.length ? 'Mes retours sur les cartes Khytg\'olo :\n' + out.join('\n') : '';
  };
  KP.actions['adm.copy'] = function () {
    var t = KP.reviewText(), box = document.getElementById('adm-out');
    if (!t) { KP.toast('Aucun retour à copier pour l\'instant'); return; }
    var fallback = function () { box.hidden = false; box.value = t; box.focus(); box.select(); KP.toast('Sélectionne le texte et copie-le'); };
    try { navigator.clipboard.writeText(t).then(function () { KP.toast('Retours copiés : colle-les dans la conversation avec Claude'); }, fallback); } catch (e) { fallback(); }
  };
})();
