/* Páginas: Configurar no Fluig, Erros comuns e O que falta. */
(function () {
  var E = FA.esc, P = FA.progress, pages = FA.pages;
  var st = function () { return FA.store.state; };
  var head = function (t, s) { return '<header class="page-head"><h1>' + t + '</h1><p>' + s + '</p></header>'; };

  pages.configurar = function (id) {
    var t = id && FA.byId(FA.config, id);
    if (!t) {
      return head('Configurar no Fluig', 'O que se faz dentro da plataforma: integrações, grupos, GED e mais.') + FA.configAviso +
        '<div class="track">' + FA.config.map(function (x) {
          return '<article class="card level"><h2>' + x.icon + ' ' + x.titulo + '</h2><p>' + x.resumo + '</p><a class="btn" href="#/configurar/' + x.id + '">Ver passo a passo</a></article>';
        }).join('') + '</div>';
    }
    return head(t.icon + ' ' + t.titulo, t.resumo) + '<article class="lesson">' + FA.configAviso +
      '<section class="card"><h2>Passo a passo</h2><ol class="guided">' + t.passos.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol></section>' +
      '<section class="card"><h2>Como é a tela</h2>' + t.visual + '</section>' +
      (t.codigo ? '<section class="card"><h2>Como o código usa</h2>' + FA.codeBlock(t.codigo, 'js', 'datasets/ds_fornecedores.js') + '</section>' : '') +
      '<section class="card"><h2>Erros comuns</h2><ul>' + t.erros.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></section>' +
      '<a class="btn" href="#/configurar">← Todos os guias</a></article>';
  };

  pages.erros = function () {
    return head('Erros comuns', 'O errado, o que você veria e o certo. Vale a pena voltar aqui quando algo “não funciona e não dá erro”.') +
      '<label class="sr-only" for="ef">Filtrar erros</label><input id="ef" class="filter" type="search" data-input="filter" placeholder="Filtrar: jQuery, filho, senha…">' +
      FA.erros.map(function (x) { return FA.erroCard(x); }).join('');
  };

  pages.pendencias = function () {
    var s = st(), feitas = FA.lessons.filter(function (l) { return s.done[l.id]; });
    var ultima = FA.lessons.reduce(function (a, l, i) { return s.done[l.id] ? i : a; }, -1);
    var link = function (l) { return '<li><a class="row" href="#/aula/' + l.id + '"><span class="state" aria-hidden="true">○</span><span class="grow">' + E(l.title) + '</span></a></li>'; };
    var bloco = function (t, ls, vazio) {
      return '<section class="card"><div class="card-head"><h2>' + t + '</h2><span class="tag">' + ls.length + '</span></div>' + (ls.length ? '<ul class="list">' + ls.map(link).join('') + '</ul>' : '<p class="empty">' + vazio + '</p>') + '</section>';
    };
    var checks = function (l) { return l.checklist.filter(function (_, k) { return !s.checks[l.id + '.' + k]; }).length; };
    var projetos = FA.projects.filter(function (p) { return !P.projectDone(p.id) && P.level(p.level).done === P.level(p.level).total; });
    return head('O que falta', 'Conferência automática para nada ficar para trás.') +
      bloco('Aulas puladas', FA.lessons.filter(function (l, i) { return !s.done[l.id] && i < ultima; }), 'Nenhuma aula pulada.') +
      bloco('Concluídas sem quiz aprovado (70%)', feitas.filter(function (l) { return !P.quizPassed(l.id); }), 'Tudo certo nos quizzes.') +
      bloco('Concluídas sem o desafio prático', feitas.filter(function (l) { return !s.challenge[l.id]; }), 'Todos os desafios registrados.') +
      bloco('Concluídas com checklist incompleto', feitas.filter(checks), 'Checklists completos.') +
      (projetos.length ? '<section class="card"><h2>Projetos já liberados e não finalizados</h2><ul>' + projetos.map(function (p) { return '<li><a href="#/projeto/' + p.id + '">' + E(p.title) + '</a></li>'; }).join('') + '</ul></section>' : '');
  };
})();
