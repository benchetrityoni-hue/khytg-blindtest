/* KHYTG Blind Test — site autonome. La musique est jouée par Spotify (compte Premium) :
   soit dans ce navigateur (Web Playback SDK), soit sur un appareil Spotify déjà ouvert (téléphone, enceinte…). */
(function () {
  'use strict';
  var LISTS = window.BLINDTEST_LISTS, CATS = Object.keys(LISTS).filter(function (k) { return !LISTS[k].quote; });
  var SCOPES = 'streaming user-read-email user-read-private user-read-playback-state user-modify-playback-state playlist-read-private playlist-read-collaborative';
  /* Adresse de retour toujours identique, quelle que soit la façon dont la page a été ouverte (avec ou sans index.html, avec ou sans / final). */
  var REDIRECT = location.origin + location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  var COLORS = ['#ff4d8d', '#2de2e6', '#ffd23f', '#9b6bff', '#5dfc8a', '#ff8a3d', '#6fa8ff', '#ff6bd6'];
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ls = { get: function (k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }, del: function (k) { try { localStorage.removeItem(k); } catch (e) { } } };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  function toast(t) { var e = document.createElement('div'); e.className = 'toast'; e.textContent = t; $('toasts').appendChild(e); setTimeout(function () { e.remove(); }, 3500); }

  /* ---------- État ---------- */
  var S = ls.get('kbt-state', null) || {};
  /* Même site que KHYTG Party : on reprend ses joueurs et on lui renvoie les points. */
  var PKEY = 'khytg-party-v1', party = ls.get(PKEY, null);
  if (party && party.players && party.players.length) S.players = party.players.map(function (p) { return { id: p.id, name: p.name, on: (party.out || []).indexOf(p.id) < 0, score: p.score || 0 }; });
  function partyPoint(id) {
    var st = ls.get(PKEY, null), p = st && st.players && st.players.find(function (x) { return x.id === id; }); if (!p) return;
    p.score = (p.score || 0) + 1; st.byGame = st.byGame || {}; st.byGame.bt = st.byGame.bt || {}; st.byGame.bt[id] = (st.byGame.bt[id] || 0) + 1; ls.set(PKEY, st);
  }
  if (!S.players) S.players = ['Klyde', 'Hugo', 'Yoni', 'Tom', 'Gab'].map(function (n, i) { return { id: 'p' + (i + 1), name: n, on: true, score: 0 }; });
  if (S.opts && !S.opts.v2) { S.opts.v2 = 1; S.opts.cats = null; S.opts.src = 'cats'; }
  S.opts = Object.assign({ v2: 1, src: 'cats', cats: null, n: 10, dur: 20, mode: 'teams', pl: '' }, S.opts || {});
  S.opts.cats = (S.opts.cats || CATS.slice()).filter(function (c) { return CATS.indexOf(c) >= 0; }); if (!S.opts.cats.length) S.opts.cats = [CATS[0]];
  if (!S.phase) S.phase = 'setup';
  var save = function () { ls.set('kbt-state', S); };
  var active = function () { return S.players.filter(function (p) { return p.on; }); };
  var P = function (id) { return S.players.find(function (p) { return p.id === id; }); };
  var col = function (p) { return COLORS[S.players.indexOf(p) % COLORS.length]; };

  /* ---------- Connexion Spotify (PKCE, sans serveur) ---------- */
  var cid = function () { return window.SPOTIFY_CLIENT_ID || ls.get('kbt-cid', ''); };
  var tok = ls.get('kbt-tok', null), me = null;
  function b64(buf) { return btoa(String.fromCharCode.apply(null, new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function login() {
    var v = b64(crypto.getRandomValues(new Uint8Array(48)));
    ls.set('kbt-ver', v);
    crypto.subtle.digest('SHA-256', new TextEncoder().encode(v)).then(function (h) {
      location.href = 'https://accounts.spotify.com/authorize?' + new URLSearchParams({ response_type: 'code', client_id: cid(), scope: SCOPES, code_challenge_method: 'S256', code_challenge: b64(h), redirect_uri: REDIRECT });
    });
  }
  function tokenReq(params) {
    return fetch('https://accounts.spotify.com/api/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(Object.assign({ client_id: cid() }, params)) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error_description || j.error || 'Connexion refusée'); return j; }); })
      .then(function (j) { tok = { a: j.access_token, r: j.refresh_token || (tok && tok.r), exp: Date.now() + (j.expires_in - 60) * 1000 }; ls.set('kbt-tok', tok); return tok.a; });
  }
  var refreshing = null;
  function token() {
    if (!tok) return Promise.reject(new Error('Non connecté'));
    if (Date.now() < tok.exp) return Promise.resolve(tok.a);
    if (!refreshing) refreshing = tokenReq({ grant_type: 'refresh_token', refresh_token: tok.r }).finally(function () { refreshing = null; });
    return refreshing;
  }
  function logout() { tok = null; me = null; ls.del('kbt-tok'); render(); }
  function api(method, path, body, retry) {
    return token().then(function (t) {
      return fetch('https://api.spotify.com/v1' + path, { method: method, headers: Object.assign({ Authorization: 'Bearer ' + t }, body ? { 'Content-Type': 'application/json' } : {}), body: body ? JSON.stringify(body) : undefined });
    }).then(function (r) {
      if (r.status === 401 && !retry) { tok.exp = 0; return api(method, path, body, true); }
      return r.text().then(function (txt) {
        var j = null; try { j = txt ? JSON.parse(txt) : null; } catch (e) { }
        if (!r.ok) { var er = new Error((j && j.error && (j.error.message || j.error)) || ('Erreur Spotify ' + r.status)); er.status = r.status; throw er; }
        return j;
      });
    });
  }

  /* ---------- Lecture ---------- */
  var player = null, sdkId = null, devices = [], stopTimer = null;
  function loadSdk() {
    if (player || document.getElementById('sp-sdk')) return;
    window.onSpotifyWebPlaybackSDKReady = function () {
      player = new window.Spotify.Player({ name: 'KHYTG Blind Test (ce navigateur)', getOAuthToken: function (cb) { token().then(cb, function () { }); }, volume: 0.9 });
      player.addListener('ready', function (e) { sdkId = e.device_id; if (!S.dev) { S.dev = sdkId; S.devName = 'Ce navigateur'; } refreshDevices(); });
      player.addListener('not_ready', function () { sdkId = null; });
      ['initialization_error', 'authentication_error', 'account_error'].forEach(function (ev) { player.addListener(ev, function (e) { console.warn(ev, e && e.message); if (ev === 'account_error') toast('La lecture dans le navigateur demande Spotify Premium'); }); });
      player.connect();
    };
    var s = document.createElement('script'); s.id = 'sp-sdk'; s.src = 'https://sdk.scdn.co/spotify-player.js'; document.head.appendChild(s);
  }
  function refreshDevices() {
    return api('GET', '/me/player/devices').then(function (j) {
      devices = (j && j.devices) || [];
      if (sdkId && !devices.some(function (d) { return d.id === sdkId; })) devices.unshift({ id: sdkId, name: 'KHYTG Blind Test (ce navigateur)', type: 'Computer' });
      if (S.dev && !devices.some(function (d) { return d.id === S.dev; })) { var same = devices.find(function (d) { return d.name === S.devName; }); S.dev = same ? same.id : (sdkId || (devices[0] && devices[0].id) || null); }
      if (!S.dev && devices[0]) S.dev = devices[0].id;
      var d = devices.find(function (x) { return x.id === S.dev; }); if (d) S.devName = d.name;
      save(); if (S.phase === 'setup') render();
    }, function () { });
  }
  function unlock() { try { if (!audio.src) { audio.muted = true; var pr = audio.play(); if (pr) pr.catch(function () { }); audio.pause(); audio.muted = false; } } catch (e) { } try { if (player && player.activateElement) player.activateElement(); } catch (e) { } }
  function playAt(uri, pos, ms) {
    clearTimeout(stopTimer);
    var stopLater = function () { if (ms) stopTimer = setTimeout(function () { pause(); if (S.cur) { S.cur.playing = false; paintPlay(); } }, ms + 600); };
    if (S.cur && S.cur.file != null) {
      if (!FILES[S.cur.file]) return Promise.reject(new Error('Fichiers à recharger : rechoisis ton dossier'));
      if (audio.src !== FILES[S.cur.file].url) audio.src = FILES[S.cur.file].url;
      var go = function () { audio.currentTime = pos / 1000; return audio.play(); };
      return (audio.readyState >= 1 ? go() : new Promise(function (r) { audio.onloadedmetadata = r; }).then(go)).then(stopLater);
    }
    if (!S.dev) return Promise.reject(new Error('Choisis d\'abord où jouer le son'));
    return api('PUT', '/me/player/play?device_id=' + encodeURIComponent(S.dev), { uris: [uri], position_ms: pos }).then(function () {
      if (ms) stopTimer = setTimeout(function () { pause(); if (S.cur) { S.cur.playing = false; paintPlay(); } }, ms + 600);
    });
  }
  function pause() { clearTimeout(stopTimer); audio.pause(); if (!tok) return Promise.resolve(); return api('PUT', '/me/player/pause?device_id=' + encodeURIComponent(S.dev || '')).catch(function () { }); }

  /* ---------- Fichiers audio du dossier choisi (rien n'est envoyé sur internet) ---------- */
  var FILES = [], audio = new Audio();
  function folders() { var f = []; FILES.forEach(function (x) { if (f.indexOf(x.folder) < 0) f.push(x.folder); }); return f; }
  /* Les fichiers choisis sont gardés dans le navigateur (IndexedDB) pour ne pas les rechoisir à chaque fois. */
  function idb() { return new Promise(function (res, rej) { var r = indexedDB.open('kbt-files', 1); r.onupgradeneeded = function () { r.result.createObjectStore('f'); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; }); }
  function idbPut(key, val) { idb().then(function (d) { d.transaction('f', 'readwrite').objectStore('f').put(val, key); }).catch(function () { }); }
  function idbLoad() {
    return idb().then(function (d) { return new Promise(function (res) { var out = [], c = d.transaction('f').objectStore('f').openCursor(); c.onsuccess = function () { var cur = c.result; if (!cur) return res(out); out.push(cur.value); cur.continue(); }; c.onerror = function () { res(out); }; }); })
      .then(function (l) { l.forEach(function (x) { if (x && x.blob && !FILES.some(function (f) { return f.name === x.name && f.folder === x.folder; })) FILES.push({ name: x.name, folder: x.folder, url: URL.createObjectURL(x.blob) }); }); if (l.length) { var fo = folders(); S.opts.fcats = (S.opts.fcats || []).filter(function (c) { return fo.indexOf(c) >= 0; }); if (!S.opts.fcats.length) S.opts.fcats = fo; render(); } }).catch(function () { });
  }
  function idbClear() { idb().then(function (d) { d.transaction('f', 'readwrite').objectStore('f').clear(); }).catch(function () { }); FILES = []; S.opts.fcats = []; }
  function addFiles(list) {
    var n = 0;
    Array.prototype.forEach.call(list, function (f) {
      if (!/\.(mp3|m4a|aac|wav|ogg|opus|flac)$/i.test(f.name)) return;
      var parts = (f.webkitRelativePath || '').split('/'), folder = parts.length > 1 ? parts[parts.length - 2] : 'Mes fichiers';
      if (FILES.some(function (x) { return x.name === f.name && x.folder === folder; })) return;
      FILES.push({ name: f.name, folder: folder, url: URL.createObjectURL(f) }); idbPut(folder + '/' + f.name, { name: f.name, folder: folder, blob: f }); n++;
    });
    S.opts.fcats = folders(); toast(n ? n + ' morceaux ajoutés' : 'Aucun fichier audio trouvé'); save(); render();
  }
  function fileLen(it) {
    return new Promise(function (res) {
      var a = new Audio(), done = function (ok) { res(ok ? Object.assign(it, { len: Math.max(1000, (a.duration || 90) * 1000) }) : null); };
      a.preload = 'metadata'; a.onloadedmetadata = function () { done(true); }; a.onerror = function () { console.warn('illisible', FILES[it.file].name, a.error && a.error.message); done(false); }; setTimeout(function () { done(isFinite(a.duration)); }, 4000);
      a.src = FILES[it.file].url;
    });
  }

  /* ---------- Trouver les morceaux ---------- */
  function queryFor(cat, t) {
    var extra = t[1] || '';
    if (extra.indexOf(' — ') >= 0) { var p = extra.split(' — '); return (/^Thème principal/i.test(p[0]) ? t[0] + ' theme' : p[0]) + ' ' + p[1]; }
    if (cat === 'cartoons') return t[0] + ' générique';
    return t[0] + (extra ? ' ' + extra : '') + (cat === 'anime' ? ' opening' : ' theme');
  }
  function resolve(item) {
    if (item.file != null) return FILES[item.file] ? fileLen(item) : Promise.resolve(null);
    if (item.uri) return Promise.resolve(item);
    return api('GET', '/search?type=track&limit=5&q=' + encodeURIComponent(item.q)).then(function (j) {
      var its = (j && j.tracks && j.tracks.items || []).filter(Boolean), nz = function (x) { return String(x).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, ''); };
      var want = nz((item.extra || '').split(' — ')[0]).slice(0, 6), who = nz((item.extra || '').split(' — ')[1] || '').slice(0, 6);
      var tr = (who && its.find(function (t) { return (t.artists || []).some(function (a) { return nz(a.name).indexOf(who) >= 0; }); })) || (want && its.find(function (t) { return nz(t.name).indexOf(want) >= 0; })) || its[0];
      if (!tr) return null;
      return Object.assign(item, trackInfo(tr));
    });
  }
  function trackInfo(tr) {
    return { uri: tr.uri, title: tr.name, artists: (tr.artists || []).map(function (a) { return a.name; }).join(', '), img: tr.album && tr.album.images && tr.album.images[0] ? tr.album.images[0].url : '', len: tr.duration_ms || 180000 };
  }
  function playlistId(s) { var m = String(s).match(/playlist[/:]([A-Za-z0-9]+)/); return m ? m[1] : null; }
  function loadPlaylist(id) {
    var out = [];
    var page = function (path, off, alt) {
      return api('GET', '/playlists/' + id + '/' + path + '?limit=50&offset=' + off).then(function (j) {
        ((j && j.items) || []).forEach(function (it) { var tr = it && (it.item || it.track); if (tr && tr.uri && tr.uri.indexOf('spotify:track:') === 0) out.push(Object.assign({ ans: tr.name, bonus: '', la: 'Titre' }, trackInfo(tr), { extra: (tr.artists || []).map(function (a) { return a.name; }).join(', ') })); });
        if (j && j.next && out.length < 400) return page(path, off + 50);
        return out;
      }, function (e) { if (alt) return page(alt, off); throw e; });
    };
    return page('items', 0, 'tracks');
  }
  function buildQueue() {
    var o = S.opts;
    if (o.src === 'files') {
      var l = []; FILES.forEach(function (f, i) { if (o.fcats.indexOf(f.folder) >= 0) l.push({ file: i, ans: window.kbtAnswer(f.name), extra: '', title: f.name, artists: f.folder, la: 'Titre de l\'œuvre', cat: '📁 ' + f.folder }); });
      if (!l.length) return Promise.reject(new Error('Choisis d\'abord ton dossier de musiques'));
      return Promise.resolve(shuffle(l));
    }
    if (o.src === 'pl') {
      var id = playlistId(o.pl); if (!id) return Promise.reject(new Error('Colle le lien d\'une playlist Spotify'));
      return loadPlaylist(id).then(function (l) { if (!l.length) throw new Error('Playlist vide ou illisible'); return shuffle(l); });
    }
    var seen = ls.get('kbt-seen', []), all = [];
    o.cats.forEach(function (c) { LISTS[c].tracks.forEach(function (t) { all.push({ key: c + '|' + t[0] + '|' + t[1], ans: t[0], extra: t[1] || '', la: LISTS[c].la, cat: LISTS[c].emoji + ' ' + LISTS[c].name, q: queryFor(c, t) }); }); });
    var fresh = all.filter(function (x) { return seen.indexOf(x.key) < 0; });
    if (fresh.length < o.n) { ls.set('kbt-seen', []); fresh = all; }
    return Promise.resolve(shuffle(fresh));
  }

  /* ---------- Partie ---------- */
  function drawTeams() { var ids = shuffle(active().map(function (p) { return p.id; })), h = Math.floor(ids.length / 2); S.teams = [ids.slice(0, h), ids.slice(h)]; }
  function syncTeams() {
    if (!S.teams) return; var ids = active().map(function (p) { return p.id; });
    S.teams = S.teams.map(function (t) { return t.filter(function (id) { return ids.indexOf(id) >= 0; }); });
    ids.forEach(function (id) { if (S.teams[0].indexOf(id) < 0 && S.teams[1].indexOf(id) < 0) (S.teams[0].length <= S.teams[1].length ? S.teams[0] : S.teams[1]).push(id); });
  }
  function start() {
    if (active().length < 2) { toast('Il faut au moins 2 joueurs'); return; }
    unlock(); busy('Préparation de la partie…');
    buildQueue().then(function (q) {
      S.queue = q; S.qi = 0; S.i = 0; S.pts = {}; S.cur = null; S.teams = null;
      if (S.opts.mode === 'teams') { drawTeams(); S.phase = 'teams'; save(); render(); } else nextQ();
    }, fail);
  }
  function fail(e) { toast(e && e.message ? e.message : 'Erreur'); if (S.phase !== 'setup' && !S.cur) S.phase = 'setup'; render(); }
  function busy(t) { $('app').innerHTML = '<p class="center mute">' + esc(t) + '</p>'; }
  function nextQ() {
    if (S.i >= S.opts.n || S.qi >= S.queue.length) { pause(); S.phase = 'end'; S.cur = null; save(); render(); return; }
    busy('Morceau suivant…');
    var item = S.queue[S.qi++];
    resolve(item).then(function (it) {
      if (!it) { console.warn('saute', JSON.stringify(item)); return nextQ(); }
      if (it.key) { var seen = ls.get('kbt-seen', []); seen.push(it.key); ls.set('kbt-seen', seen); }
      var max = Math.max(0, it.len - S.opts.dur * 1000 - 5000);
      S.i++; S.cur = Object.assign({}, it, { pos: Math.floor(max * (0.15 + Math.random() * 0.5)), found: [], playing: false, moved: false });
      S.phase = 'q'; save(); render(); listen();
    }, fail);
  }
  function listen(more) {
    var c = S.cur; if (!c) return;
    var ms = S.opts.dur * 1000 + (more || 0);
    playAt(c.uri, c.pos, ms).then(function () { c.playing = true; c.ms = ms; paintPlay(); }, function (e) {
      toast(e.status === 404 ? 'Appareil introuvable : ouvre Spotify dessus ou choisis-en un autre' : e.status === 403 ? 'Spotify refuse la lecture (Premium requis)' : e.message); c.playing = false; paintPlay();
    });
  }
  function reveal() { var c = S.cur; S.phase = 'reveal'; save(); render(); playAt(c.uri, c.pos, 0).catch(function () { }); }
  function validate() {
    var c = S.cur, f = c.found, act = active().map(function (p) { return p.id; });
    f.forEach(function (id) { var p = P(id); if (p) { p.score++; S.pts[id] = (S.pts[id] || 0) + 1; partyPoint(id); } });
    if (S.teams && f.length >= 2 && f.length < act.length) { S.teams = [f.slice(), act.filter(function (id) { return f.indexOf(id) < 0; })]; toast('🔀 Nouvelles équipes !'); }
    save(); nextQ();
  }

  /* ---------- Écrans ---------- */
  function seg(key, items) { return '<div class="seg">' + items.map(function (it) { return '<button class="' + (S.opts[key] === it[0] ? 'on' : '') + '" data-act="opt" data-k="' + key + '" data-v="' + esc(JSON.stringify(it[0])) + '">' + it[1] + '</button>'; }).join('') + '</div>'; }
  function teamsHtml() {
    if (!S.teams) return '';
    return '<div class="teams">' + S.teams.map(function (t, i) {
      return '<div class="team"><b>' + (i ? '🔵 Bleus' : '🔴 Rouges') + '</b><span class="tot">' + t.reduce(function (s, id) { return s + (S.pts[id] || 0); }, 0) + '</span>' +
        t.map(function (id) { var p = P(id); return p ? '<div style="color:' + col(p) + '">' + esc(p.name) + ' · ' + (S.pts[id] || 0) + '</div>' : ''; }).join('') + '</div>';
    }).join('') + '</div>';
  }
  function head() { return '<div class="row"><span class="label grow">Question ' + S.i + ' / ' + S.opts.n + '</span><button class="btn sm ghost" data-act="quit">Arrêter</button></div>'; }
  function paintPlay() {
    var c = S.cur, box = $('play'); if (!box || !c) return;
    box.innerHTML = '<div class="disc' + (c.playing ? ' spin' : '') + '">💿</div><div class="bar"><i' + (c.playing ? ' class="run" style="--d:' + (c.ms / 1000) + 's"' : ' style="transform:scaleX(0)"') + '></i></div>' +
      '<p class="center mute small">' + (c.playing ? 'Extrait en cours…' : 'Extrait terminé.') + '</p>';
  }
  var screens = {
    connect: function () {
      var h = '<h2>Connexion à Spotify</h2>';
      if (!cid()) {
        h += '<div class="card"><p>À faire une seule fois, par le propriétaire du compte Spotify Premium :</p><ol class="steps">' +
          '<li>Ouvre <a href="https://developer.spotify.com/dashboard" target="_blank" rel="noopener">developer.spotify.com/dashboard</a> et connecte-toi.</li>' +
          '<li>« Create app ». Nom : KHYTG Blind Test. Dans « Redirect URIs », colle exactement :<br><code>' + esc(REDIRECT) + '</code></li>' +
          '<li>Coche « Web API » et « Web Playback SDK », puis enregistre.</li>' +
          '<li>Copie le « Client ID » et colle-le ici :</li></ol>' +
          '<input type="text" id="cid" placeholder="Client ID (32 caractères)" autocomplete="off"><button class="btn primary wide" data-act="cid">Enregistrer</button></div>';
      } else {
        h += '<div class="card"><p>Connecte le compte Spotify Premium qui jouera la musique.</p><button class="btn primary wide" data-act="login">Se connecter à Spotify</button>' +
          (window.SPOTIFY_CLIENT_ID ? '' : '<button class="btn sm ghost" data-act="nocid">Changer de Client ID</button>') + '</div>';
      }
      return h + '<div class="card"><p>Pas envie de Spotify ? Le site peut jouer directement vos fichiers MP3.</p><button class="btn wide" data-act="nosp">📁 Jouer avec mes fichiers, sans Spotify</button></div>';
    },
    setup: function () {
      var o = S.opts, h = '<h2>Réglages</h2>';
      if (tok && o.src !== 'files') h += '<div class="card"><span class="label">Où joue le son ?</span>' + (devices.length ? '<div class="seg">' + devices.map(function (d) {
        return '<button class="' + (S.dev === d.id ? 'on' : '') + '" data-act="dev" data-id="' + esc(d.id) + '">' + (d.id === sdkId ? '🌐 ' : '📱 ') + esc(d.name) + '</button>';
      }).join('') + '</div>' : '<p class="mute small">Aucun appareil pour l\'instant. Ouvre Spotify sur ton téléphone ou attends quelques secondes.</p>') +
        '<button class="btn sm ghost" data-act="devs">Actualiser les appareils</button><p class="small mute">Sur téléphone, le plus fiable : ouvre l\'appli Spotify, puis choisis-la ici.</p></div>';
      h += '<div class="card"><span class="label">Qui joue ? (' + active().length + ')</span><div class="pgrid">' + S.players.map(function (p) {
        return '<button class="pbtn ' + (p.on ? 'on' : 'off') + '" style="--c:' + col(p) + '" data-act="who" data-id="' + p.id + '">' + esc(p.name) + '</button>';
      }).join('') + '</div><div class="row"><input type="text" id="np" class="grow" style="width:auto" maxlength="14" placeholder="Ajouter un joueur"><button class="btn sm" data-act="addp">Ajouter</button></div></div>';
      h += '<div class="card"><span class="label">Mode</span>' + seg('mode', [['teams', '🔀 Équipes mouvantes'], ['solo', '👤 Chacun pour soi']]) +
        '<p class="small mute">' + (o.mode === 'teams' ? 'Équipes tirées au sort. Quand plusieurs joueurs trouvent en même temps, ils font équipe contre les autres. Les points restent individuels.' : 'Un point par bonne réponse.') + '</p></div>';
      h += '<div class="card"><span class="label">Musique</span>' + seg('src', tok ? [['cats', '🎧 Spotify, tout automatique'], ['files', '📁 Mes fichiers'], ['pl', '🔗 Une playlist précise']] : [['files', '📁 Mes fichiers']]);
      if (o.src === 'files') h += '<p class="small">' + (FILES.length ? '<b>' + FILES.length + ' morceaux chargés.</b>' : 'Choisis le dossier qui contient tes musiques (par exemple « BlindTest », avec ses sous-dossiers Anime, Dessin_Anime, Film).') + '</p>' +
        (FILES.length ? '<div class="seg">' + folders().map(function (f) { return '<button class="' + (o.fcats.indexOf(f) >= 0 ? 'on' : '') + '" data-act="fcat" data-c="' + esc(f) + '">📁 ' + esc(f) + ' (' + FILES.filter(function (x) { return x.folder === f; }).length + ')</button>'; }).join('') + '</div>' : '') +
        '<div class="row"><label class="btn sm grow center">📂 Choisir un dossier<input type="file" id="dir" webkitdirectory multiple hidden></label><label class="btn sm grow center">🎵 Choisir des fichiers<input type="file" id="fl" multiple accept="audio/*,.mp3,.m4a,.flac" hidden></label></div>' +
        '<p class="small mute">Les fichiers restent sur cet appareil et sont gardés en mémoire pour la prochaine fois. Sur téléphone, utilise « Choisir des fichiers » et sélectionne-les tous d\'un coup.</p>' + (FILES.length ? '<button class="btn sm ghost" data-act="wipe">Oublier ces morceaux</button>' : '');
      else
      if (o.src === 'cats') h += '<p class="small mute">Choisis les thèmes : le site pioche au hasard dedans, trouve les morceaux sur Spotify et lance les extraits tout seul.</p><div class="seg">' + CATS.map(function (c) { return '<button class="' + (o.cats.indexOf(c) >= 0 ? 'on' : '') + '" data-act="cat" data-c="' + c + '">' + LISTS[c].emoji + ' ' + esc(LISTS[c].name) + '</button>'; }).join('') + '</div><button class="btn sm ghost" data-act="allcats">' + (o.cats.length === CATS.length ? 'Tout décocher sauf un' : '🎲 Tous les thèmes') + '</button>';
      else h += '<input type="text" id="pl" placeholder="Lien de la playlist (open.spotify.com/playlist/…)" value="' + esc(o.pl) + '"><p class="small mute">La réponse à trouver sera le titre du morceau. Les playlists créées par Spotify lui-même ne sont pas lisibles.</p>';
      h += '<span class="label">Questions</span>' + seg('n', [[5, '5'], [10, '10'], [15, '15'], [20, '20']]) + '<span class="label">Durée de l\'extrait</span>' + seg('dur', [[10, '10 s'], [20, '20 s'], [30, '30 s']]) + '</div>';
      return h + '<button class="btn primary wide" data-act="start">Lancer le blind test</button><button class="btn sm ghost" data-act="zero">Remettre les scores à zéro</button>' + (tok ? '<button class="btn sm ghost" data-act="logout">Se déconnecter de Spotify</button>' : '<button class="btn sm ghost" data-act="sp">Connecter Spotify</button>');
    },
    teams: function () {
      return '<h2>Les équipes de départ</h2><p class="mute">Elles bougeront pendant la partie.</p>' + teamsHtml() +
        '<button class="btn primary wide" data-act="go">C\'est parti</button><button class="btn wide" data-act="redraw">🎲 Retirer au sort</button>';
    },
    q: function () {
      var c = S.cur;
      return head() + teamsHtml() + '<div class="card"><span class="label">' + esc(c.cat || 'Playlist') + ' · à trouver : ' + esc(c.la) + '</span><div id="play"></div>' +
        '<div class="row"><button class="btn grow" data-act="again">🔁 Réécouter</button><button class="btn grow" data-act="more">➕ 10 s de plus</button></div></div>' +
        '<button class="btn primary wide" data-act="reveal">Révéler la réponse</button><button class="btn sm ghost" data-act="skip">Mauvais morceau ou introuvable : en tirer un autre</button>';
    },
    reveal: function () {
      var c = S.cur;
      return head() + '<div class="card answer">' + (c.img ? '<img src="' + esc(c.img) + '" alt="">' : '') + '<p class="big">' + esc(c.ans) + '</p>' +
        '<p class="mute">' + esc(c.extra || '') + '</p><p class="small mute">' + (c.file != null ? 'Fichier : ' : 'Sur Spotify : ') + esc(c.title) + ' · ' + esc(c.artists) + '</p></div>' +
        '<div class="card"><span class="label">Qui a trouvé ? (+1 point)</span><div class="pgrid">' + active().map(function (p) {
          return '<button class="pbtn' + (c.found.indexOf(p.id) >= 0 ? ' on' : '') + '" style="--c:' + col(p) + '" data-act="pick" data-id="' + p.id + '">' + esc(p.name) + '</button>';
        }).join('') + '</div>' + (S.teams ? '<p class="small mute">Plusieurs joueurs cochés = ils forment une équipe contre les autres.</p>' : '') + '</div>' +
        '<button class="btn primary wide" data-act="valid">' + (S.i >= S.opts.n ? 'Valider et voir le classement' : 'Valider et morceau suivant') + '</button>';
    },
    end: function () {
      var r = active().slice().sort(function (a, b) { return (S.pts[b.id] || 0) - (S.pts[a.id] || 0); });
      return '<h2>Classement</h2>' + teamsHtml() + '<div class="rank">' + r.map(function (p, i) { return '<div><span style="color:' + col(p) + '">' + (i + 1) + '. ' + esc(p.name) + '</span><span>' + (S.pts[p.id] || 0) + ' pt' + ((S.pts[p.id] || 0) > 1 ? 's' : '') + ' <span class="mute small">(total ' + p.score + ')</span></span></div>'; }).join('') + '</div>' +
        '<button class="btn primary wide" data-act="start">Rejouer</button><button class="btn wide" data-act="home">Réglages</button>';
    }
  };
  function render() {
    var scr = !tok && !S.noSp ? 'connect' : S.phase;
    if (!tok) S.opts.src = 'files';
    if (!S.opts.fcats) S.opts.fcats = [];
    if (S.cur && S.cur.file != null && !FILES[S.cur.file] && filesReady) { S.cur = null; S.phase = scr === 'connect' ? S.phase : 'setup'; }
    if (scr !== 'connect' && scr !== 'setup' && scr !== 'end' && !S.cur && scr !== 'teams') scr = S.phase = 'setup';
    $('who').textContent = tok && me ? '🟢 ' + (me.display_name || 'Spotify') : '';
    $('app').innerHTML = (screens[scr] || screens.setup)();
    if (scr === 'q') paintPlay();
  }

  var acts = {
    cid: function () { var v = $('cid').value.trim(); if (!/^[0-9a-f]{32}$/i.test(v)) { toast('Le Client ID fait 32 caractères (chiffres et lettres a-f)'); return; } ls.set('kbt-cid', v); render(); },
    nocid: function () { ls.del('kbt-cid'); render(); },
    login: login, logout: logout,
    nosp: function () { S.noSp = true; S.opts.src = 'files'; S.phase = 'setup'; },
    sp: function () { S.noSp = false; },
    wipe: idbClear,
    fcat: function (d) { var a = S.opts.fcats, i = a.indexOf(d.c); if (i >= 0) { if (a.length > 1) a.splice(i, 1); } else a.push(d.c); },
    opt: function (d) { S.opts[d.k] = JSON.parse(d.v); },
    allcats: function () { S.opts.cats = S.opts.cats.length === CATS.length ? [CATS[0]] : CATS.slice(); },
    cat: function (d) { var a = S.opts.cats, i = a.indexOf(d.c); if (i >= 0) { if (a.length > 1) a.splice(i, 1); } else a.push(d.c); },
    who: function (d) { var p = P(d.id); if (p.on && active().length <= 2) { toast('Il faut au moins 2 joueurs'); return; } p.on = !p.on; },
    addp: function () { var n = $('np').value.trim(); if (!n) return; S.players.push({ id: 'p' + Date.now(), name: n, on: true, score: 0 }); },
    dev: function (d) { S.dev = d.id; var x = devices.find(function (v) { return v.id === d.id; }); S.devName = x ? x.name : ''; unlock(); },
    devs: function () { refreshDevices().then(function () { toast(devices.length + ' appareil(s) trouvé(s)'); }); },
    zero: function () { S.players.forEach(function (p) { p.score = 0; }); toast('Scores remis à zéro'); },
    start: function () { var pl = $('pl'); if (pl) S.opts.pl = pl.value.trim(); save(); start(); return true; },
    redraw: drawTeams,
    go: function () { unlock(); nextQ(); return true; },
    again: function () { unlock(); listen(); return true; },
    more: function () { unlock(); S.cur.pos = Math.max(0, S.cur.pos); listen(10000); return true; },
    reveal: function () { reveal(); return true; },
    skip: function () { S.i--; nextQ(); return true; },
    pick: function (d) { var f = S.cur.found, i = f.indexOf(d.id); if (i >= 0) f.splice(i, 1); else f.push(d.id); },
    valid: function () { validate(); return true; },
    quit: function () { pause(); S.phase = 'setup'; S.cur = null; },
    home: function () { S.phase = 'setup'; }
  };
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el || !acts[el.dataset.act]) return;
    var pl = $('pl'); if (pl) S.opts.pl = pl.value.trim();
    var self = acts[el.dataset.act](el.dataset);
    if (!self) { syncTeams(); save(); render(); }
  });

  document.addEventListener('change', function (e) { if (e.target.id === 'dir' || e.target.id === 'fl') addFiles(e.target.files); });

  /* ---------- Démarrage ---------- */
  var filesReady = false; idbLoad().then(function () { filesReady = true; render(); });
  function boot() { render(); api('GET', '/me').then(function (j) { me = j; render(); loadSdk(); refreshDevices(); }, function () { tok = null; ls.del('kbt-tok'); render(); }); }
  var qs = new URLSearchParams(location.search);
  if (qs.get('code')) {
    history.replaceState(null, '', REDIRECT); busy('Connexion à Spotify…');
    tokenReq({ grant_type: 'authorization_code', code: qs.get('code'), redirect_uri: REDIRECT, code_verifier: ls.get('kbt-ver', '') }).then(boot, function (e) { toast(e.message); render(); });
  } else { if (qs.get('error')) { history.replaceState(null, '', REDIRECT); toast('Connexion annulée'); } if (tok) boot(); else render(); }
})();
