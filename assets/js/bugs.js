/* Telas "Ache o erro". O editor e a conferência são os mesmos dos desafios das aulas. */
(function () {
  var st = function () { return FA.store.state; };
  var NIVEL = { junior: 'Junior', pleno: 'Pleno' };

  FA.pages.bugs = function () {
    var feitos = FA.bugs.filter(function (b) { return st().challenge[b.id]; }).length;
    return '<header class="page-head"><h1>Ache o erro</h1><p>Código pronto, com um defeito comum no Fluig. Leia o chamado, ache a causa e conserte. ' + feitos + ' de ' + FA.bugs.length + ' resolvidos.</p></header>' +
      '<ul class="list card">' + FA.bugs.map(function (b, i) {
        var ok = !!st().challenge[b.id];
        return '<li><a class="row" href="#/bug/' + b.id + '"><span class="tag">' + (ok ? '✓' : i + 1) + '</span><span class="grow">' + FA.esc(b.title) + '<small>Nível ' + NIVEL[b.nivel] + (ok ? ' · resolvido' : '') + '</small></span></a></li>';
      }).join('') + '</ul>';
  };

  FA.pages.bug = function (id) {
    var b = FA.byId(FA.bugs, id); if (!b) return null;
    var i = FA.bugs.indexOf(b), antes = FA.bugs[i - 1], depois = FA.bugs[i + 1];
    var link = function (x, classe, texto) { return '<a class="btn' + classe + '" href="#/bug/' + x.id + '">' + texto + '</a>'; };
    return '<article class="lesson" data-lesson="' + id + '"><nav class="crumbs" aria-label="Você está em"><a href="#/bugs">Ache o erro</a> › Chamado ' + (i + 1) + ' de ' + FA.bugs.length + '</nav>' +
      '<header class="page-head"><h1>' + FA.esc(b.title) + '</h1></header>' +
      '<section class="card step">' + FA.pratica.desafio(b, st()) + '</section>' +
      '<nav class="pager">' + (antes ? link(antes, '', '← ' + FA.esc(antes.title)) : '<span></span>') + (depois ? link(depois, ' primary', FA.esc(depois.title) + ' →') : '<a class="btn primary" href="#/bugs">Ver todos</a>') + '</nav></article>';
  };
})();
