/* Menu lateral e páginas. */
(function () {
  var P = FA.progress, G = FA.game, E = FA.esc;
  var st = function () { return FA.store.state; };
  var date = function (iso) { return new Date(iso).toLocaleDateString('pt-BR'); };
  /* concluída, em andamento (aberta por último, com quiz, desafio ou anotação) ou não iniciada */
  var situacao = function (l) {
    var s = st();
    if (s.done[l.id]) return 'done';
    return s.last === l.id || s.quiz[l.id] || s.challenge[l.id] || s.notes.some(function (n) { return n.lesson === l.id && n.text; }) ? 'doing' : 'todo';
  };
  var SIT = { done: ['check', 'Concluída'], doing: ['progress', 'Em andamento'], todo: ['circle', 'Não iniciada'] };
  var lessonLink = function (l, extra) {
    var k = situacao(l), prox = P.next(), eh = prox && prox.id === l.id;
    return '<li><a href="#/aula/' + l.id + '" class="row ' + k + (eh ? ' next' : '') + '"><span class="state" aria-hidden="true">' + FA.icon(SIT[k][0]) + '</span><span class="grow">' + E(l.title) +
      '<small>' + l.min + ' min · ' + ['Básica', 'Intermediária', 'Avançada'][l.diff - 1] + '</small></span>' + (st().favs[l.id] ? '<span class="fav-mark" title="Favorita">' + FA.icon('star') + '</span>' : '') +
      (extra || eh || k !== 'todo' ? '<span class="tags">' + (extra || '') + (eh ? '<span class="tag prox">Próxima</span>' : '') + (k !== 'todo' ? '<span class="tag sit">' + SIT[k][1] + '</span>' : '') + '</span>' : '') + '</a></li>';
  };
  var h = function (title, sub) { return '<header class="page-head"><h1>' + title + '</h1>' + (sub ? '<p>' + sub + '</p>' : '') + '</header>'; };
  var empty = function (t) { return '<p class="empty">' + t + '</p>'; };

  var MENU = [
    ['Início', [['', 'home', 'Dashboard'], ['trilha', 'map', 'Minha trilha'], ['pendencias', 'list', 'O que falta']]],
    ['Níveis', [['nivel/junior', 'sprout', 'Nível Junior'], ['nivel/pleno', 'rocket', 'Nível Pleno'], ['nivel/senior', 'compass', 'Nível Sênior']]],
    ['Praticar', [['projetos', 'puzzle', 'Projetos práticos'], ['avaliacoes', 'target', 'Exercícios e avaliações'], ['bugs', 'code', 'Ache o erro'], ['revisao', 'repeat', 'Revisão'], ['erros', 'bug', 'Erros comuns']]],
    ['Consultar', [['configurar', 'wrench', 'Configurar no Fluig'], ['codigos', 'code', 'Biblioteca de códigos'], ['docs', 'book', 'Documentação']]],
    ['Meu espaço', [['caderno', 'notebook', 'Meu caderno'], ['favoritos', 'star', 'Favoritos'], ['conquistas', 'medal', 'Minhas conquistas'], ['config', 'settings', 'Configurações']]]
  ];
  /* em que item do menu a tela atual se encaixa (uma aula pertence ao seu nível) */
  function secao(route) {
    var p = route.split('/');
    if (p[0] === 'aula') { var l = FA.byId(FA.lessons, p[1]); return l ? 'nivel/' + l.level : ''; }
    if (p[0] === 'projeto') return 'projetos';
    if (p[0] === 'avaliacao') return 'avaliacoes';
    return p[0] === 'nivel' ? p[0] + '/' + p[1] : p[0];
  }
  FA.sidebar = function (route) {
    var atual = secao(route);
    return '<a class="brand" href="#/" aria-label="DRE.dev Training Fluig, início"><svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true"><defs><linearGradient id="g" x2="1" y2="1"><stop style="stop-color:var(--g1)"/><stop offset=".55" style="stop-color:var(--g2)"/><stop offset="1" style="stop-color:var(--g3)"/></linearGradient></defs><rect width="40" height="40" rx="11" fill="url(#g)"/><path d="M11 10h8c7 0 11 4 11 10s-4 10-11 10h-8z" fill="none" style="stroke:var(--on-primary)" stroke-width="3.2" stroke-linejoin="round"/><path d="M15 16l4 4-4 4" fill="none" style="stroke:var(--on-primary)" stroke-opacity=".8" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="brand-txt"><strong>DRE<em>.dev</em></strong><small>TRAINING FLUIG</small></span></a><nav>' +
      MENU.map(function (g) {
        return '<div class="side-group"><p>' + g[0] + '</p><ul>' + g[1].map(function (m) {
          var extra = '';
          var nv = m[0].indexOf('nivel/') === 0 ? m[0].slice(6) : '';
          if (nv) { var q = P.level(nv); extra = '<small class="count">' + q.done + '/' + q.total + '</small><i class="mini" aria-hidden="true"><i style="width:' + P.pct(q.done, q.total) + '%"></i></i>'; }
          if (m[0] === 'revisao') { var nr = FA.review.paraHoje(); if (nr) extra = '<small class="count alerta">' + nr + '</small>'; }
          return '<li><a href="#/' + m[0] + '"' + (nv ? ' class="nv-' + nv + '"' : '') + (atual === m[0] ? ' aria-current="page"' : '') + '>' + FA.icon(m[1]) + '<span class="grow">' + m[2] + '</span>' + extra + '</a></li>';
        }).join('') + '</ul></div>';
      }).join('') + '</nav><div class="side-foot"><p class="assinatura"><span>Developed by</span><strong>André Souza</strong><em>DRE.dev</em></p></div>';
  };

  var pages = FA.pages = {};

  /* atividade real: aulas concluídas em cada um dos últimos 14 dias */
  function ritmo(done) {
    var dias = [], hoje = new Date();
    for (var i = 13; i >= 0; i--) {
      var d = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() - i);
      dias.push({ d: d, n: Object.keys(done).filter(function (k) { return new Date(done[k]).toDateString() === d.toDateString(); }).length });
    }
    var max = Math.max.apply(null, dias.map(function (x) { return x.n; }).concat(1));
    var total = dias.reduce(function (s, x) { return s + x.n; }, 0);
    var dm = function (d) { return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); };
    return '<section class="card painel ritmo"><div class="card-head"><h2>' + FA.icon('bolt') + 'Seu ritmo</h2><span class="conta">' + total + (total === 1 ? ' aula' : ' aulas') + ' em 14 dias</span></div><ol class="colunas">' +
      dias.map(function (x, i) {
        var txt = dm(x.d) + ': ' + x.n + (x.n === 1 ? ' aula' : ' aulas');
        return '<li class="' + (x.n ? 'tem' : '') + (i === 13 ? ' hoje' : '') + '" style="--h:' + Math.round(x.n / max * 100) + '%;--i:' + i + '" title="' + txt + '"><b aria-hidden="true">' + (x.n || '') + '</b><i></i><small aria-hidden="true">' + (i === 13 ? 'hoje' : ('0' + x.d.getDate()).slice(-2)) + '</small><span class="sr-only">' + txt + '</span></li>';
      }).join('') + '</ol>' + (total ? '' : empty('Conclua uma aula e a primeira barra aparece aqui.')) + '</section>';
  }
  function raioX() {
    var grupos = FA.levels.map(function (v) {
      var total = P.level(v.id);
      return '<div class="rx-grupo lv-' + v.id + '"><h3><span>Nível ' + v.nome + '</span><small>' + total.done + ' de ' + total.total + ' aulas</small></h3><ul class="rx-lista">' +
        FA.modules.filter(function (m) { return m.level === v.id; }).map(function (m) {
          var q = P.module(m.id), pc = P.pct(q.done, q.total);
          return '<li style="--i:' + FA.modules.indexOf(m) + '"><a class="rx' + (pc === 100 ? ' cheio' : '') + '" href="#/nivel/' + v.id + '" title="' + q.done + ' de ' + q.total + ' aulas concluídas"><span class="nome">' + E(m.title) + '</span><span class="trilho" aria-hidden="true"><i style="width:' + pc + '%"></i></span><b class="pc">' + pc + '%</b><span class="sr-only">, ' + q.done + ' de ' + q.total + ' aulas</span></a></li>';
        }).join('') + '</ul></div>';
    }).join('');
    return '<section class="card painel raiox"><div class="card-head"><h2>' + FA.icon('map') + 'Raio-X dos módulos</h2><a href="#/trilha">ver trilha</a></div>' + grupos + '</section>';
  }

  pages[''] = function () {
    var s = st(), next = P.next(), all = P.count(FA.lessons), total = FA.lessons.length, pc = P.pct(all, total);
    var proj = FA.projects.filter(function (p) { return P.projectDone(p.id); }).length;
    var last = s.last && FA.byId(FA.lessons, s.last);
    var nome = s.prefs.name.trim();
    var nivel = FA.byId(FA.levels, next ? next.level : 'senior'), pn = P.level(nivel.id);
    var challenges = FA.lessons.filter(function (l) { return s.done[l.id] && l.challenge && !s.challenge[l.id]; }).slice(0, 4);
    var notes = s.notes.filter(function (n) { return n.text; }).slice().sort(function (a, b) { return b.updated.localeCompare(a.updated); }).slice(0, 3);
    var favs = FA.lessons.filter(function (l) { return s.favs[l.id]; }).slice(0, 4);
    var got = G.list.filter(function (a) { return s.achievements[a.id]; });
    var upcoming = FA.lessons.filter(function (l) { return !s.done[l.id]; }).slice(0, 4);
    var card = function (cor, icone, t, body, href) { return '<section class="card painel p-' + cor + '"><div class="card-head"><h2><span class="p-ico">' + FA.icon(icone) + '</span>' + t + '</h2>' + (href ? '<a href="' + href + '">ver tudo</a>' : '') + '</div>' + body + '</section>'; };
    var vazio = function (icone, t) { return '<div class="vazio"><span>' + FA.icon(icone) + '</span>' + empty(t) + '</div>'; };
    var stat = function (cor, icone, v, resto, l, parte) {
      return '<div class="stat s-' + cor + '"><span class="s-ico">' + FA.icon(icone) + '</span><strong><em data-conta="' + v + '">' + v + '</em>' + resto + '</strong><span class="s-nome">' + l + '</span>' +
        (parte === null ? '' : '<span class="s-barra" aria-hidden="true"><i style="width:' + parte + '%"></i></span>') + '</div>';
    };
    var ex = P.exercises();
    return FA.autosave.notice() + '<section class="hero painel-hero lv-' + nivel.id + '"><div><p class="hello">' + (nome ? 'Olá, ' + E(nome) + '!' : 'Olá! <a href="#/config">Como posso te chamar?</a>') + '</p>' +
      '<h1>' + (next ? 'Um conceito por vez, direto para o ambiente.' : 'Trilha completa. Agora é consolidar com os projetos.') + '</h1>' +
      '<p class="chips"><span class="chip">' + nivel.icon + ' Nível ' + nivel.nome + ' · ' + pn.done + ' de ' + pn.total + '</span><span class="chip ouro">' + FA.icon('trophy') + got.length + (got.length === 1 ? ' conquista' : ' conquistas') + '</span></p>' +
      '<p>' + (next ? 'Próxima: <strong>' + E(next.title) + '</strong> · ' + (s.prefs.mode === 'completo' ? next.min : Math.max(15, Math.round(next.min * 0.4 / 5) * 5)) + ' min' : 'Todas as aulas foram concluídas.') + '</p>' +
      '<a class="btn primary big" href="' + (next ? '#/aula/' + next.id : '#/projetos') + '">CONTINUAR APRENDENDO →</a></div>' +
      '<div class="orbita" role="img" aria-label="Progresso geral ' + pc + '%"><i></i><i></i>' + FA.ring(pc, 'giga', '<b>' + pc + '%</b><small>' + all + ' de ' + total + ' aulas</small>') + '</div></section>' +
      /* o que se usa todo dia vem antes dos números e gráficos */
      '<div class="grid retomar">' +
      card('a', 'pin', 'Continue de onde parou', last ? '<ul class="list">' + lessonLink(last) + '</ul>' : vazio('pin', 'Você ainda não abriu nenhuma aula.')) +
      card('b', 'rocket', 'Próximas etapas', '<ul class="list">' + upcoming.map(function (l) { return lessonLink(l); }).join('') + '</ul>', '#/trilha') +
      '</div>' +
      '<div class="stats">' + stat('a', 'check', all, '/' + total, 'aulas concluídas', pc) + stat('b', 'code', ex, '', 'exercícios feitos', null) + stat('c', 'puzzle', proj, '/' + FA.projects.length, 'projetos', P.pct(proj, FA.projects.length)) +
      stat('d', 'trophy', got.length, '/' + G.list.length, 'conquistas', P.pct(got.length, G.list.length)) + (P.hours() >= 0.05 ? '<div class="stat s-e"><span class="s-ico">' + FA.icon('bolt') + '</span><strong>' + P.hours().toFixed(1).replace('.', ',') + ' h</strong><span class="s-nome">de estudo ativo</span></div>' : '') + '</div>' +
      '<div class="analise">' + ritmo(s.done) + raioX() + '</div>' +
      '<section class="track">' + FA.levels.map(function (v) {
        var p = P.level(v.id);
        return '<article class="card level lv-' + v.id + '"><div class="level-top"><h2>' + v.icon + ' ' + v.nome + '</h2>' + FA.ring(P.pct(p.done, p.total)) + '</div><p>' + v.lema + '</p>' + P.bar(p.done, p.total, 'Nível ' + v.nome) + '<small>' + p.done + ' de ' + p.total + ' aulas</small><ul>' +
          FA.modules.filter(function (m) { return m.level === v.id; }).map(function (m) { var q = P.module(m.id); return '<li class="' + (q.done === q.total ? 'ok' : '') + '"><span>' + FA.icon(q.done === q.total ? 'check' : 'circle') + E(m.title) + '</span><span class="qtd">' + q.done + '/' + q.total + '</span></li>'; }).join('') +
          '</ul><a class="btn" href="#/nivel/' + v.id + '">Abrir nível</a></article>';
      }).join('') + '</section><div class="grid">' +
      card('c', 'target', 'Desafios disponíveis', challenges.length ? '<ul class="list">' + challenges.map(function (l) { return lessonLink(l); }).join('') + '</ul>' : vazio('target', 'Conclua uma aula para liberar desafios aqui.'), '#/avaliacoes') +
      card('d', 'notebook', 'Últimas anotações', notes.length ? '<ul class="list">' + notes.map(function (n) { return '<li><a class="row" href="#/aula/' + E(n.lesson) + '"><span class="grow">' + E(n.text.slice(0, 90)) + '<small>' + date(n.updated) + '</small></span></a></li>'; }).join('') + '</ul>' : vazio('notebook', 'Suas anotações aparecem aqui.'), '#/caderno') +
      card('e', 'star', 'Favoritos', favs.length ? '<ul class="list">' + favs.map(function (l) { return lessonLink(l); }).join('') + '</ul>' : vazio('star', 'Use ☆ no topo de uma aula.'), '#/favoritos') +
      card('d', 'medal', 'Conquistas desbloqueadas', got.length ? '<div class="badges">' + got.slice(-6).map(function (a) { return '<span class="badge" title="' + E(a.nome) + '"><b aria-hidden="true">' + a.icon + '</b>' + E(a.nome) + '</span>'; }).join('') + '</div>' : vazio('medal', 'A primeira chega com a primeira aula concluída.'), '#/conquistas') +
      '</div>';
  };

  function levelBlock(v, tag) {
    return FA.modules.filter(function (m) { return m.level === v.id; }).map(function (m) {
      var p = P.module(m.id), open = P.unlocked(m.id), falta = p.total - p.done, pc = P.pct(p.done, p.total);
      var aulas = FA.lessons.filter(function (l) { return l.mod === m.id; });
      var k = !falta ? 'done' : aulas.some(function (l) { return situacao(l) !== 'todo'; }) ? 'doing' : open ? 'todo' : 'locked';
      var selo = { done: ['trophy', 'Concluído'], doing: ['bolt', 'Em andamento'], todo: ['spark', 'Pronto para começar'], locked: ['lock', 'Após o anterior'] }[k];
      var ordem = FA.modules.indexOf(m);
      return '<section class="card module hue-' + ordem % 4 + ' is-' + k + '"><div class="module-side"><span class="module-num">Módulo ' + ('0' + (ordem + 1)).slice(-2) + '</span><' + tag + '>' + E(m.title) + '</' + tag + '><p class="module-desc">' + m.desc + '</p>' +
        '<div class="module-meter">' + FA.ring(pc) + '<p><strong>' + p.done + ' de ' + p.total + '</strong> aulas concluídas<small>' + (falta ? (falta === 1 ? 'Falta 1' : 'Faltam ' + falta) : 'Módulo completo') + '</small></p></div>' +
        '<span class="selo"' + (k === 'locked' ? ' title="Recomendado após concluir o módulo anterior. A leitura é livre."' : '') + '>' + FA.icon(selo[0]) + selo[1] + '</span></div>' +
        '<div class="module-main"><ul class="list">' + aulas.map(function (l) { return lessonLink(l); }).join('') + '</ul></div></section>';
    }).join('');
  }
  var cta = function (href, icone, titulo, detalhe, feito) {
    return '<a class="card project-cta' + (feito ? ' is-done' : '') + '" href="' + href + '"><span class="lvl-ico">' + FA.icon(feito ? 'check' : icone) + '</span><span class="grow"><strong>' + titulo + '</strong><small>' + detalhe + '</small></span>' + FA.icon('arrow', 'go') + '</a>';
  };
  function fechamento(v) {
    var pr = FA.projects.filter(function (p) { return p.level === v.id; })[0], fim = P.projectDone(pr.id), aprov = (st().exams[v.id] || {}).approved;
    return '<div class="ctas">' + cta('#/projeto/' + pr.id, 'puzzle', E(pr.title), 'Projeto prático · ' + pr.time + (fim ? ' · finalizado' : ''), fim) +
      cta('#/avaliacao/' + v.id, 'target', 'Avaliação do nível ' + v.nome, aprov ? 'Aprovada' : 'Avaliação e diagnóstico do nível', aprov) + '</div>';
  }
  /* a frase muda conforme o progresso real */
  function incentivo(feitas, total) {
    if (!feitas) return 'Tudo começa pela primeira aula. São poucos minutos.';
    if (feitas === total) return 'Trilha completa! Agora consolide com os projetos.';
    var pc = feitas / total, v = FA.byId(FA.levels, P.next().level), falta = P.level(v.id).total - P.level(v.id).done;
    var frase = pc < .25 ? 'Bom começo, o ritmo já apareceu.' : pc < .5 ? 'Você está ganhando tração.' : pc < .75 ? 'Mais da metade vencida!' : 'Reta final, falta pouco.';
    return frase + ' ' + (falta === 1 ? 'Falta 1 aula' : 'Faltam ' + falta + ' aulas') + ' para fechar o nível ' + v.nome + '.';
  }

  pages.trilha = function () {
    var min = FA.lessons.reduce(function (a, l) { return a + l.min; }, 0);
    var next = P.next(), aqui = next && next.level, n = P.count(FA.lessons), total = FA.lessons.length, pc = P.pct(n, total);
    var medalhas = G.list.filter(function (a) { return st().achievements[a.id]; });
    var hero = '<section class="trail-hero"><div class="hero-text"><p class="kicker">' + FA.icon('spark') + 'DRE.dev · Next Generation Learning</p><h1>Minha trilha</h1>' +
      '<p class="lead">A ordem recomendada, do primeiro formulário à arquitetura.</p><p class="boost">' + incentivo(n, total) + '</p>' +
      (next ? '<a class="next-up" href="#/aula/' + next.id + '"><span class="play">' + FA.icon('arrow') + '</span><span><small>Próxima aula · ' + next.min + ' min</small><strong>' + E(next.title) + '</strong></span></a>' : '') + '</div>' +
      '<div class="hero-ring">' + FA.ring(pc, 'giga', '<b>' + pc + '%</b><small>' + n + ' de ' + total + ' aulas</small>') +
      '<a class="medals" href="#/conquistas">' + FA.icon('trophy') + '<span><b>' + medalhas.length + '</b> de ' + G.list.length + ' conquistas</span></a></div>' +
      '<p class="facts"><span>' + FA.icon('bolt') + 'Cerca de ' + Math.round(min * 0.4 / 60) + ' h no modo Rápido</span><span>' + FA.icon('book') + Math.round(min / 60) + ' h no Completo (estimativas)</span><span>' + FA.icon('puzzle') + 'Três projetos: 30 a 50 h</span><span>' + FA.icon('lock') + 'Leitura livre: concluir exige 70% no quiz e a avaliação do nível anterior</span></p></section>';
    var jornada = '<div class="journey">' + FA.levels.map(function (v) {
      var p = P.level(v.id);
      return '<button type="button" class="card stage lv-' + v.id + (v.id === aqui ? ' here' : '') + '" data-action="goto" data-target="nivel-' + v.id + '">' + FA.ring(P.pct(p.done, p.total), '', v.icon) +
        '<span class="stage-text"><strong>' + v.nome + '</strong><small>' + p.done + ' de ' + p.total + ' aulas · ' + P.pct(p.done, p.total) + '%</small>' + (v.id === aqui ? '<span class="here-tag">Você está aqui</span>' : p.done === p.total ? '<span class="here-tag ok">Nível concluído</span>' : '') + '</span></button>';
    }).join('') + '</div>';
    return hero + jornada + FA.levels.map(function (v) {
      var p = P.level(v.id);
      return '<section class="level-sec lv-' + v.id + '" id="nivel-' + v.id + '"><header class="level-head"><span class="lvl-ico big">' + v.icon + '</span><div class="grow"><h2>Nível ' + v.nome + '</h2><p>' + v.lema + '</p></div><span class="level-badge">' + p.done + '/' + p.total + '</span></header>' +
        levelBlock(v, 'h3') + fechamento(v) + '</section>';
    }).join('');
  };

  pages.nivel = function (id) {
    var v = FA.byId(FA.levels, id); if (!v) return null;
    var p = P.level(id);
    return h(v.icon + ' Nível ' + v.nome, v.lema + ' · ' + p.done + ' de ' + p.total + ' aulas').replace('</header>', '<div class="lv-bar lv-' + id + '">' + P.bar(p.done, p.total, 'Nível ' + v.nome) + '</div></header>') +
      (id === 'senior' ? '<p class="callout warn"><strong>Honestidade:</strong> este nível é um exercício de raciocínio e maturidade técnica. Não é certificação nem substitui anos de experiência.</p>' : '') +
      '<div class="level-sec lv-' + id + '">' + levelBlock(v, 'h2') + fechamento(v) + '</div>';
  };

  pages.projetos = function () {
    return h('Projetos práticos', 'Três projetos pequenos, em sequência, e um desafio completo no LAB.') + '<div class="track">' + FA.projects.map(function (p) {
      var saved = st().projects[p.id] || {}, total = 0, done = 0;
      p.phases.forEach(function (f, i) { f.tasks.forEach(function (_, j) { total++; if ((saved.tasks || {})[i + '.' + j]) done++; }); });
      return '<article class="card level"><h2>' + E(p.title) + '</h2><p>' + p.summary + '</p>' + P.bar(done, total, p.title) + '<small>' + done + ' de ' + total + ' tarefas · ' + p.time + (saved.done ? ' · ✓ finalizado' : '') + '</small><a class="btn primary" href="#/projeto/' + p.id + '">Abrir projeto</a></article>';
    }).join('') + '</div>';
  };

  pages.projeto = function (id) {
    var p = FA.byId(FA.projects, id); if (!p) return null;
    var s = st().projects[id] || {}, tasks = s.tasks || {};
    return h(E(p.title), p.summary + ' · ' + p.time) + '<article class="lesson" data-project="' + id + '"><section class="card">' + p.intro + '</section>' +
      p.phases.map(function (f, i) {
        return '<section class="card"><h2>Fase ' + (i + 1) + ' · ' + f.title + '</h2>' + (f.html || '') + '<ul class="checks">' + f.tasks.map(function (t, j) {
          return '<li><label><input type="checkbox" data-input="ptask" data-key="' + i + '.' + j + '"' + (tasks[i + '.' + j] ? ' checked' : '') + '><span>' + t + '</span></label></li>';
        }).join('') + '</ul></section>';
      }).join('') +
      '<section class="card"><h2>Critérios de aceite e cenários de teste</h2>' + FA.table(['Cenário', 'Resultado esperado'], p.accept) + '</section>' +
      '<section class="card"><h2>Entrega</h2><label for="pe">Evidências (número de solicitações de teste, o que funcionou, o que falhou)</label><textarea id="pe" rows="5" data-input="pfield" data-key="evidence">' + E(s.evidence || '') + '</textarea>' +
      '<label for="pr">Decisões técnicas e justificativas</label><textarea id="pr" rows="5" data-input="pfield" data-key="reflection">' + E(s.reflection || '') + '</textarea>' +
      '<p class="hint">Para finalizar: todas as tarefas marcadas e pelo menos 80 caracteres em cada campo.</p>' +
      (s.done ? '<p class="callout ok">✓ Finalizado em ' + date(s.done) + '</p><button type="button" class="btn" data-action="project-undo">Reabrir projeto</button>' : '<button type="button" class="btn primary" data-action="project-done">Finalizar projeto</button>') + '</section></article>';
  };

  pages.codigos = function () {
    var groups = {};
    FA.codes.forEach(function (c) { (groups[c.theme] = groups[c.theme] || []).push(c); });
    FA.lessons.forEach(function (l) { (l.code || []).forEach(function (c) { var t = FA.byId(FA.modules, l.mod).title; (groups[t] = groups[t] || []).push({ title: c.f, l: c.l, c: c.c, where: c.p, lesson: l.id }); }); });
    return h('Biblioteca de códigos', 'Fragmentos por tema. Os das aulas têm a explicação completa no link. Teste no LAB antes de levar para um projeto real.') +
      '<label class="sr-only" for="cf">Filtrar</label><input id="cf" class="filter" type="search" data-input="filter" placeholder="Filtrar: validateForm, zoom, REST…">' +
      Object.keys(groups).map(function (t) {
        return '<section class="code-group"><h2 class="sep">' + E(t) + '</h2>' + groups[t].map(function (c) {
          return '<details class="card filterable"><summary><strong>' + E(c.title) + '</strong><small>' + E(c.where || '') + '</small></summary>' + FA.codeBlock(c.c, c.l, c.title) + (c.note ? '<p>' + c.note + '</p>' : '') + (c.lesson ? '<a href="#/aula/' + c.lesson + '">Ver explicação na aula →</a>' : '') + '</details>';
        }).join('') + '</section>';
      }).join('');
  };

  FA.linkCard = function (k) {
    var x = FA.links[k]; if (!x) return '';
    return '<li class="ref filterable"><span class="tag tag-' + x.tag + '">' + { oficial: 'Documentação oficial', video: 'Aula em vídeo', tutorial: 'Tutorial', discussao: 'Discussão técnica', extra: 'Conteúdo complementar' }[x.tag] + '</span>' +
      '<a href="' + x.url + '" target="_blank" rel="noopener noreferrer">' + E(x.title) + ' ↗</a><small>' + E(x.author) + ' · ' + x.lang + ' · ' + E(x.subject) + '</small><p>' + E(x.why) + '</p></li>';
  };

  pages.docs = function () {
    return h('Documentação e pesquisas', 'Saber procurar vale mais que decorar.') +
      '<section class="card"><h2>Método de investigação em 10 passos</h2>' + FA.D.flow([['1. Esperado', 'o que deveria acontecer'], ['2. Onde', 'tela, evento, atividade'], ['3. Mensagem', 'copie o erro inteiro'], ['4. Logs', 'F12 e server.log'], ['5. Documentação', 'TDN, api, style'], ['6. Comparar', 'sample oficial'], ['7. Versão', 'vale no seu LAB?'], ['8. Corrigir', 'uma mudança por vez'], ['9. Testar', 'o caso e os vizinhos'], ['10. Registrar', 'no caderno']], 'Siga na ordem. Pular o passo 3 é a causa mais comum de horas perdidas.') + '</section>' +
      '<section class="card"><h2>Usando IA sem cair em armadilha</h2><ul><li><strong>Dê contexto:</strong> versão do Fluig, onde o código roda (navegador ou servidor), mensagem de erro completa e o trecho mínimo.</li><li><strong>Nunca cole</strong> senha, token, URL interna, CPF ou dados de cliente.</li><li><strong>Desconfie de método bonito demais:</strong> confirme cada método em <code>fluig.d.ts</code>, no TDN ou em um sample oficial. IA inventa nomes.</li><li><strong>Peça a explicação, não só o código.</strong> Se você não sabe explicar a linha, ela não está pronta.</li><li><strong>Teste</strong> o caminho feliz e o de erro antes de acreditar.</li></ul></section>' +
      '<h2 class="sep">Consultas guiadas</h2>' + FA.research.map(function (r) {
        return '<details class="card"><summary><strong>' + E(r.q) + '</strong></summary><ol>' + r.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol><p><strong>Termos de busca:</strong> <code>' + E(r.terms) + '</code></p></details>';
      }).join('') +
      '<h2 class="sep">Links</h2><p class="hint">Links externos precisam de internet e abrem em nova aba. Os endereços responderam em 22/12/2026. O ano no título de um vídeo é o da publicação.</p><ul class="refs">' + Object.keys(FA.links).map(FA.linkCard).join('') + '</ul>';
  };

  pages.caderno = function () {
    return h('Meu caderno', 'Todas as suas anotações, organizadas por aula.') +
      '<div class="toolbar"><label class="sr-only" for="nf">Pesquisar nas notas</label><input id="nf" class="filter" type="search" data-input="filter" placeholder="Pesquisar nas minhas notas…"><button type="button" class="btn primary" data-action="note-new" data-lesson="geral">+ Nota geral</button></div>' +
      (st().notes.length ? '<div class="notes" data-lesson="geral">' + st().notes.slice().sort(function (a, b) { return (b.fav - a.fav) || a.lesson.localeCompare(b.lesson); }).map(function (n) { return '<div class="filterable">' + FA.notes.card(n, true) + '</div>'; }).join('') + '</div>' : empty('Nenhuma anotação ainda. Cada aula tem seu próprio caderno.'));
  };

  pages.favoritos = function () {
    var ls = FA.lessons.filter(function (l) { return st().favs[l.id]; }), ns = st().notes.filter(function (n) { return n.fav; });
    return h('Favoritos') + '<section class="card"><h2>Aulas</h2>' + (ls.length ? '<ul class="list">' + ls.map(function (l) { return lessonLink(l); }).join('') + '</ul>' : empty('Marque com ☆ no topo da aula.')) + '</section>' +
      '<section class="card"><h2>Observações favoritas</h2>' + (ns.length ? '<div class="notes">' + ns.map(function (n) { return FA.notes.card(n, true); }).join('') + '</div>' : empty('Favorite uma anotação no caderno.')) + '</section>';
  };

  pages.avaliacoes = function () {
    return h('Exercícios e avaliações', 'Quiz mede entendimento; desafio e projeto medem capacidade. A prática pesa mais.') +
      '<div class="track">' + FA.levels.map(function (v) {
        var e = st().exams[v.id] || {};
        return '<article class="card level lv-' + v.id + '"><h2>' + v.icon + ' Avaliação ' + v.nome + '</h2><p>Teoria 30% · prática 70%</p><small>' + (e.date ? 'Nota ' + e.final + ' · ' + (e.approved ? '✓ aprovada' : 'ainda não aprovada') : 'Não realizada') + '</small><a class="btn" href="#/avaliacao/' + v.id + '">Abrir</a></article>';
      }).join('') + '</div><h2 class="sep">Exercícios por aula</h2><section class="card"><ul class="list">' + FA.lessons.map(function (l) {
        var q = st().quiz[l.id], c = st().challenge[l.id];
        return lessonLink(l, '<span class="tag">quiz ' + (q ? q.best + '%' : '—') + '</span><span class="tag">desafio ' + (c ? '✓' : '—') + '</span>');
      }).join('') + '</ul></section>';
  };

  pages.avaliacao = function (level) {
    var v = FA.byId(FA.levels, level); if (!v) return null;
    var e = st().exams[level] || {}, qs = FA.quizzes.examQuestions(level), diag = '';
    if (e.date) {
      var mods = FA.modules.filter(function (m) { return m.level === level; }).map(function (m) {
        var sub = qs.filter(function (q) { return q.mod === m.id; }), ok = sub.filter(function (q) { return e.answers[q.id] === q.a; }).length;
        return { m: m, pct: P.pct(ok, sub.length) };
      });
      var weak = FA.rubric.filter(function (c) { return Number(e.rubric[c.id] || 0) < 2 || String(e.evidence[c.id] || '').trim().length < 30; });
      var list = function (a) { return a.length ? '<ul>' + a.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '<p>Nada por aqui.</p>'; };
      diag = '<section class="card diag ' + (e.approved ? 'ok' : 'warn') + '"><h2>Diagnóstico · nota ' + e.final + ' ' + (e.approved ? '— aprovada ✓' : '— ainda não') + '</h2><p>Teoria ' + e.teoria + '% · Prática ' + e.pratica + '% (autoavaliação com evidência)</p>' +
        '<h3>O que você já domina</h3>' + list(mods.filter(function (x) { return x.pct >= 70; }).map(function (x) { return E(x.m.title); }).concat(FA.rubric.filter(function (c) { return weak.indexOf(c) < 0; }).map(function (c) { return c.nome; }))) +
        '<h3>O que revisar</h3>' + list(mods.filter(function (x) { return x.pct < 70; }).map(function (x) { return E(x.m.title) + ' (' + x.pct + '% na teoria)'; })) +
        '<h3>O que ainda apresenta dificuldade ou precisa ser demonstrado</h3>' + list(weak.map(function (c) { return c.nome + ': ' + c.prova; })) + '</section>';
    }
    return h('Avaliação · Nível ' + v.nome, 'Aprovação: nota final ≥ 70, pelo menos 70% na teoria e nenhuma competência prática sem evidência. A aprovação libera a conclusão das aulas do nível seguinte. O quiz não revela a resposta certa: quem erra relê a explicação e tenta de novo.') + diag +
      '<article class="lesson" data-exam="' + level + '"><section class="card"><h2>Parte 1 · Teoria e leitura de código (30%)</h2>' + FA.quizzes.render(qs, 'exam', st().drafts['exam.' + level] || e.answers) + '</section>' +
      '<section class="card"><h2>Parte 2 · Prática (70%)</h2><p>Avalie-se com rigor. Sem evidência de pelo menos 30 caracteres, a competência não pontua. Se puder, peça a alguém que já trabalha com Fluig para revisar.</p>' +
      FA.rubric.map(function (c) {
        var g = String((e.rubric || {})[c.id] || 0);
        return '<fieldset class="rub"><legend>' + c.nome + '</legend><p>' + c.prova + '</p><label class="sr-only" for="ev-' + c.id + '">Evidência de ' + c.nome + '</label><textarea id="ev-' + c.id + '" rows="2" data-input="exam-ev" data-key="' + c.id + '">' + E((e.evidence || {})[c.id] || '') + '</textarea>' +
          '<label>Nível <select data-input="exam-rub" data-key="' + c.id + '">' + [['0', 'Ainda não consigo'], ['1', 'Consigo com ajuda'], ['2', 'Consigo sozinha']].map(function (o) { return '<option value="' + o[0] + '"' + (g === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></label></fieldset>';
      }).join('') + '<button type="button" class="btn primary" data-action="exam-finish">Gerar diagnóstico</button></section></article>';
  };

  pages.conquistas = function () {
    var r = G.rank(), x = G.xp(), s = st();
    return h('Minhas conquistas', r.nome + ' · ' + x + ' XP') + (r.prox ? P.bar(x - r.base, r.prox - r.base, 'Próximo patamar') + '<p class="hint">Faltam ' + (r.prox - x) + ' XP para o próximo patamar. Dias com estudo registrado: ' + P.studyDays() + '.</p>' : '') +
      '<div class="ach">' + G.list.map(function (a) {
        var d = s.achievements[a.id];
        return '<article class="card ' + (d ? 'got' : 'locked') + '"><b aria-hidden="true">' + (d ? a.icon : FA.icon('lock')) + '</b><h3>' + E(a.nome) + '</h3><p>' + E(a.como) + '</p><small>' + (d ? '✓ Desbloqueada em ' + date(d) : 'Bloqueada') + '</small>' + (d ? '<button type="button" class="btn" data-action="party-replay" data-id="' + a.id + '">▶ Rever comemoração</button>' : '') + '</article>';
      }).join('') + '</div><section class="card"><h2>Como o XP é ganho</h2><p>Aula concluída 10 · quiz com 70% ou mais 40 · desafio registrado 60 (+20 sem ajuda) · projeto 300 · avaliação aprovada 200. Marcar e desmarcar não acumula.</p></section>' +
      '<section class="card"><h2>Histórico de atividades</h2>' + (s.activity.length ? '<ul class="history">' + s.activity.slice(0, 40).map(function (a) { return '<li><small>' + new Date(a.date).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) + '</small> ' + E(a.text) + '</li>'; }).join('') + '</ul>' : empty('Ainda sem atividades.')) + '</section>';
  };

  pages.config = function () {
    var p = st().prefs;
    var atualTema = FA.themeOf(p).id;
    var cartaoTema = function (t) {
      var sel = t.id === atualTema;
      return '<button type="button" class="theme-card" data-action="skin" data-skin-id="' + t.id + '" aria-pressed="' + sel + '">' +
        '<span class="preview" data-skin="' + t.id + '" aria-hidden="true"><span class="pv-side"><i class="on"></i><i></i><i></i><i></i></span><span class="pv-main"><span class="pv-top"><i></i><b></b></span><span class="pv-card"><i></i><i></i><span class="pv-bar"><i></i></span><em></em></span></span></span>' +
        '<span class="theme-name"><strong>' + t.nome + '</strong></span><small>' + t.desc + '</small>' +
        '<span class="swatches" aria-hidden="true">' + [t.fundo, t.primaria, t.secundaria, t.destaque, t.destaque2].map(function (c) { return '<i style="background:' + c + '"></i>'; }).join('') + '</span>' +
        (sel ? '<span class="chosen">' + FA.icon('check') + 'Selecionado</span>' : '') + '</button>';
    };
    var grupoTema = function (base, titulo, frase) {
      var lista = FA.themes.filter(function (t) { return t.base === base; });
      return '<div class="theme-group" role="group" aria-label="' + titulo + '"><h3>' + titulo + ' <span class="tag">' + lista.length + '</span></h3><p class="hint">' + frase + '</p><div class="theme-grid">' + lista.map(cartaoTema).join('') + '</div></div>';
    };
    var temas = '<section class="card theme-picker"><h2>Tema</h2><p class="hint">Clique para aplicar na hora. A escolha é salva sozinha.</p>' +
      grupoTema('dark', '🌙 Dark', 'Fundo escuro, para estudar à noite ou em ambiente com pouca luz.') +
      grupoTema('light', '☀️ Light', 'Fundo claro, para estudar durante o dia.') + '</section>';
    var semAnim = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches, ligada = p.motion === 'on';
    var botao = function (v, txt, sel) { return '<button type="button" data-action="motion" data-value="' + v + '" aria-pressed="' + sel + '">' + txt + '</button>'; };
    var animacoes = '<section class="card"><h2>Animações</h2><p class="hint">' + (semAnim
        ? 'O seu Windows está com os efeitos de animação desligados. Seguindo o Windows, o app fica parado.'
        : 'O seu sistema permite animações.') + '</p><div class="mode" role="group" aria-label="Animações">' + botao('sistema', 'Seguir o Windows', !ligada) + botao('on', 'Sempre ligadas', ligada) + '</div></section>';
    return h('Configurações') + '<section class="card"><h2>Perfil e aparência</h2>' +
      '<label for="pn">Seu nome (para a saudação)</label><input id="pn" data-input="pref" data-key="name" value="' + E(p.name) + '" maxlength="40">' +
      '<label for="pv">Versão do seu Fluig LAB (veja a aula “Ambiente”)</label><input id="pv" data-input="pref" data-key="fluigVersion" value="' + E(p.fluigVersion) + '" placeholder="ex.: 1.8.2 ou 2.0.0" maxlength="40">' +
      '<label for="pf">Tamanho do texto</label><select id="pf" data-input="pref" data-key="fontScale">' + [[1, 'Normal'], [1.1, 'Maior'], [1.2, 'Bem maior']].map(function (o) { return '<option value="' + o[0] + '"' + (Number(p.fontScale) === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select><p><button type="button" class="btn" data-action="party-test">Testar comemoração e som</button></p></section>' + temas + animacoes +
      FA.autosave.card() + '<section class="card"><h2>Backup dos seus dados</h2><p>Uma cópia avulsa, para guardar ou levar a outro computador. Sem o salvamento em arquivo ativado, limpar os dados do navegador apaga tudo.</p>' +
      '<div class="toolbar"><button type="button" class="btn primary" data-action="export">Exportar backup (.json)</button><label class="btn file">Importar backup<input type="file" accept="application/json,.json" data-input="import" class="sr-only"></label>' +
      (FA.store.hasPrevious() ? '<button type="button" class="btn" data-action="restore">Restaurar dados anteriores à última troca</button>' : '') + '</div></section>' +
      '<section class="card"><h2>Zona de cuidado</h2><button type="button" class="btn danger" data-action="reset">Apagar meu progresso</button></section>';
  };
})();
