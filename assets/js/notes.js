/* Caderno: várias anotações por aula, salvamento automático, favoritos e busca. */
(function () {
  var N = FA.notes = {};
  var st = function () { return FA.store.state; };
  var when = function (iso) { return new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }); };
  N.of = function (lesson) { return st().notes.filter(function (n) { return n.lesson === lesson; }); };

  N.card = function (n, showLesson) {
    var l = FA.byId(FA.lessons, n.lesson);
    return '<article class="note" data-note="' + FA.esc(n.id) + '">' +
      (showLesson ? '<a class="note-src" href="#/aula/' + FA.esc(n.lesson) + '">' + (l ? FA.esc(l.title) : 'Anotação geral') + '</a>' : '') +
      '<label class="sr-only" for="n-' + FA.esc(n.id) + '">Texto da anotação</label>' +
      '<textarea id="n-' + FA.esc(n.id) + '" data-input="note" rows="3" placeholder="Dúvida, descoberta, erro que você resolveu…">' + FA.esc(n.text) + '</textarea>' +
      '<div class="note-foot"><small>Salva sozinha · ' + when(n.updated) + '</small>' +
      '<button type="button" class="link" data-action="note-fav" aria-pressed="' + !!n.fav + '">' + (n.fav ? '★ Favorita' : '☆ Favoritar') + '</button>' +
      '<button type="button" class="link danger" data-action="note-del">Excluir</button></div></article>';
  };
  N.panel = function (lesson) {
    return '<div class="notes" data-lesson="' + lesson + '">' + N.of(lesson).map(function (n) { return N.card(n); }).join('') +
      '<button type="button" class="btn" data-action="note-new">+ Nova anotação</button></div>';
  };
  N.create = function (lesson) {
    var now = new Date().toISOString();
    var n = { id: 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), lesson: lesson, text: '', fav: false, created: now, updated: now };
    st().notes.unshift(n); FA.store.save(); return n;
  };
  N.find = function (id) { return st().notes.filter(function (n) { return n.id === id; })[0]; };
  N.update = function (id, text) { var n = N.find(id); if (n) { n.text = text; n.updated = new Date().toISOString(); FA.store.save(); } };
  N.toggleFav = function (id) { var n = N.find(id); if (n) { n.fav = !n.fav; FA.store.save(); } return n; };
  N.remove = function (id) { st().notes = st().notes.filter(function (n) { return n.id !== id; }); FA.store.save(); };
})();
