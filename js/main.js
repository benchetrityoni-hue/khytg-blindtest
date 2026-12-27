/* Démarrage : on reprend l'état gardé par la page (republication) ou par le navigateur (rechargement). */
(function () {
  var KP = window.KP, hot = window.claude && window.claude.hot;
  try {
    if (hot && hot.snapshot) hot.snapshot(function () { return KP.state; });
    if (hot && hot.ready) hot.ready(function (d) { KP.boot(d); }); else KP.boot(hot && hot.data);
  } catch (e) { }
  setTimeout(function () { KP.boot(null); }, 1200);
})();
