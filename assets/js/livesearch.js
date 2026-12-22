/* Busca ao vivo: os resultados aparecem a cada tecla, num painel sob o campo. */
(function () {
  var L = FA.live = {};
  var norm = function (s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
  var q = document.getElementById('q'), box = document.getElementById('results');
  var items = [], sel = -1;
  var ICONE = { Aula: 'book', 'Código': 'code', Projeto: 'puzzle', Pesquisa: 'search', Link: 'link', 'Sua nota': 'notebook' };

  function marca(text, words) {
    var n = norm(text), hits = [];
    words.forEach(function (w) { for (var i = n.indexOf(w); i >= 0; i = n.indexOf(w, i + w.length)) hits.push([i, i + w.length]); });
    hits.sort(function (a, b) { return a[0] - b[0]; });
    var out = '', at = 0;
    hits.forEach(function (h) { if (h[0] < at) return; out += FA.esc(text.slice(at, h[0])) + '<mark>' + FA.esc(text.slice(h[0], h[1])) + '</mark>'; at = h[1]; });
    return out + FA.esc(text.slice(at));
  }
  L.close = function () { box.hidden = true; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); sel = -1; };
  function open() {
    var text = q.value.trim();
    if (!text) { L.close(); return; }
    var all = FA.search(text), words = norm(text).split(/\s+/).filter(Boolean);
    items = all.slice(0, 8); sel = -1;
    box.innerHTML = items.length
      ? items.map(function (x, i) {
        return '<a role="option" aria-selected="false" id="res' + i + '" href="' + FA.esc(x.href) + '"><span class="res-ico" aria-hidden="true">' + FA.icon(ICONE[x.type]) + '</span><span class="res-txt"><b>' + marca(x.title, words) + '</b><small>' + marca(x.snippet.slice(0, 90), words) + '</small></span><span class="tag">' + x.type + '</span></a>';
      }).join('') + '<a class="res-all" href="#/busca/' + encodeURIComponent(text) + '">Ver todos os ' + all.length + ' resultados <kbd>Enter</kbd></a>'
      : '<p class="res-empty">Nada encontrado para <b>' + FA.esc(text) + '</b>.</p>';
    box.hidden = false; q.setAttribute('aria-expanded', 'true');
  }
  function move(d) {
    var list = box.querySelectorAll('[role="option"]');
    if (!list.length) return;
    sel = (sel + d + list.length + (sel < 0 && d < 0 ? 1 : 0)) % list.length;
    Array.prototype.forEach.call(list, function (a, i) { a.setAttribute('aria-selected', String(i === sel)); });
    q.setAttribute('aria-activedescendant', 'res' + sel);
    list[sel].scrollIntoView({ block: 'nearest' });
  }
  q.addEventListener('input', open);
  q.addEventListener('focus', open);
  q.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (box.hidden) open(); move(e.key === 'ArrowDown' ? 1 : -1); }
    else if (e.key === 'Escape') { if (!box.hidden) { e.preventDefault(); L.close(); } }
    else if (e.key === 'Enter' && sel >= 0 && items[sel]) { e.preventDefault(); var h = items[sel].href; L.close(); q.blur(); location.hash = h; }
  });
  box.addEventListener('click', function (e) { if (e.target.closest('a')) { L.close(); q.blur(); } });
  document.addEventListener('pointerdown', function (e) { if (!e.target.closest('#searchForm')) L.close(); });
  q.addEventListener('blur', function () { setTimeout(function () { if (!document.getElementById('searchForm').contains(document.activeElement)) L.close(); }, 150); });
  window.addEventListener('hashchange', function () { L.close(); if (location.hash.indexOf('#/busca') !== 0) q.value = ''; });
})();
