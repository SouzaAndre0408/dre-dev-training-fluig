/* Busca global, sem acentos e sem servidor. */
(function () {
  var index;
  var norm = function (s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };

  function build() {
    index = [];
    function add(type, title, href, text) { index.push({ type: type, title: title, href: href, text: text, nt: norm(title), nx: norm(text) }); }
    FA.lessons.forEach(function (l) {
      add('Aula', l.title, '#/aula/' + l.id, FA.plain([l.goal, l.explain, l.visual, l.example, l.research, (l.guided || []).join(' '), (l.challenge || {}).text].join(' ')));
      (l.code || []).forEach(function (c) { add('Código', c.f + ' · ' + l.title, '#/aula/' + l.id, c.c + ' ' + (c.err || '')); });
    });
    FA.codes.forEach(function (c) { add('Código', c.title, '#/codigos', c.theme + ' ' + c.c); });
    FA.projects.forEach(function (p) { add('Projeto', p.title, '#/projeto/' + p.id, FA.plain(JSON.stringify([p.intro, p.phases, p.accept]))); });
    FA.research.forEach(function (r) { add('Pesquisa', r.q, '#/docs', r.steps.join(' ') + ' ' + r.terms); });
    Object.keys(FA.links).forEach(function (k) { var x = FA.links[k]; add('Link', x.title, '#/docs', x.subject + ' ' + x.author + ' ' + x.why); });
  }

  FA.search = function (query) {
    if (!index) build();
    var words = norm(query).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    var notes = FA.store.state.notes.map(function (n) {
      return { type: 'Sua nota', title: n.text.slice(0, 60) || '(vazia)', href: '#/aula/' + n.lesson, text: n.text, nt: '', nx: norm(n.text) };
    });
    return index.concat(notes).map(function (d) {
      var score = 0;
      for (var i = 0; i < words.length; i++) {
        var inT = d.nt.indexOf(words[i]) >= 0, inX = d.nx.indexOf(words[i]) >= 0;
        if (!inT && !inX) return null;
        score += (inT ? 10 : 0) + (inX ? 1 : 0);
      }
      var pos = Math.max(0, d.nx.indexOf(words[0]) - 60);
      return { type: d.type, title: d.title, href: d.href, snippet: d.text.slice(pos, pos + 170), score: score + (d.type === 'Aula' ? 2 : 0) };
    }).filter(Boolean).sort(function (a, b) { return b.score - a.score; }).slice(0, 40);
  };
})();
