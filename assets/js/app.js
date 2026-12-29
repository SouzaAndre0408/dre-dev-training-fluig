/* Roteador, página de aula e eventos da interface. */
(function () {
  var P = FA.progress, G = FA.game, E = FA.esc, S = FA.store;
  var st = function () { return S.state; };
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var main = $('#main');
  var helped = {};     // aulas em que dica ou solução foi aberta, nesta sessão


  /* ---------- página de aula ---------- */
  function sec(n, title, body) {
    if (!body) return '';
    return '<section class="card step" id="s' + n + '"><h2><span class="num">' + n + '</span>' + title + '</h2>' + body + '</section>';
  }
  var quickMin = function (l) { return Math.max(15, Math.round(l.min * 0.4 / 5) * 5); };
  function lessonBody(l, s, parts) {
    var quick = s.prefs.mode !== 'completo', n = 0;
    var box = function (p) { n++; return sec(n, p[0], p[1]); };
    var bar = '<div class="mode" role="group" aria-label="Ritmo da aula"><button type="button" data-action="mode" data-mode="rapido" aria-pressed="' + quick + '">' + FA.icon('bolt') + 'Rápido · ~' + quickMin(l) + ' min</button>' +
      '<button type="button" data-action="mode" data-mode="completo" aria-pressed="' + !quick + '">' + FA.icon('book') + 'Completo · ~' + l.min + ' min</button></div>';
    var has = function (p) { return !!p[1]; };
    if (!quick) return bar + parts.filter(has).map(box).join('');
    var main = parts.filter(function (p) { return has(p) && p[2]; }).map(box).join('');
    var extra = parts.filter(function (p) { return has(p) && !p[2]; }).map(box).join('');
    return bar + main + '<details class="deeper"' + (deeperOpen ? ' open' : '') + '><summary>Aprofundar: situação real, erros comuns, anotações e links</summary>' + extra + '</details>';
  }
  var deeperOpen = false;
  var REPO = 'https://github.com/SouzaAndre0408/dre-dev-training-fluig';
  /* abre um aviso no GitHub já com o nome da aula; nada do progresso de quem estuda vai no endereço */
  function reportar(l) {
    var corpo = 'Aula: ' + l.title + ' (' + l.id + ')\n\nO que está errado:\n\n\nO que você esperava:\n\n\nNavegador ou celular:\n\n(Não inclua senhas, tokens, endereços internos nem dados de clientes.)';
    return '<p class="reportar">Achou algo errado nesta aula? <a href="' + REPO + '/issues/new?title=' + encodeURIComponent('Erro na aula ' + l.id + ': ' + l.title) + '&amp;body=' + encodeURIComponent(corpo) + '" target="_blank" rel="noopener noreferrer">Encontrou um erro? ↗</a><small>Abre o GitHub e precisa de uma conta.</small></p>';
  }
  function codeDoc(c, lesson, k) {
    return '<div class="code-doc"><dl class="meta"><div><dt>Arquivo</dt><dd>' + E(c.f) + '</dd></div><div><dt>Onde fica</dt><dd>' + E(c.p) + '</dd></div><div><dt>Linguagem</dt><dd>' + E(c.ln || { js: 'JavaScript', html: 'HTML', css: 'CSS', sql: 'SQL', txt: 'Texto' }[c.l]) + '</dd></div></dl>' +
      FA.explicaCodigo(c, lesson, k) + FA.codeBlock(c.c, c.l, c.f) + FA.funcoesDe(c) + '<h4>Parte por parte</h4><ul>' + c.e.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' +
      '<dl class="meta wide"><div><dt>Dependências</dt><dd>' + c.dep + '</dd></div><div><dt>Resultado esperado</dt><dd>' + c.res + '</dd></div><div><dt>Como testar</dt><dd>' + c.test + '</dd></div><div><dt>Erros comuns</dt><dd>' + c.err + '</dd></div></dl></div>';
  }
  /* botões e texto de conclusão, conforme o que ainda falta */
  function conclusao(l) {
    var feita = !!st().done[l.id], b = feita ? null : P.bloqueio(l);
    var falta = !b ? '' : b.tipo === 'quiz' ? 'Para concluir, acerte pelo menos ' + P.MINIMO + '% no quiz desta aula (seção Fixação).'
      : 'Você pode ler à vontade. Para concluir aulas deste nível, seja aprovada antes na <a href="#/avaliacao/' + b.nivel.id + '">avaliação do nível ' + b.nivel.nome + '</a>.';
    return {
      topo: '<button type="button" class="btn done-btn' + (feita ? ' is-done' : b ? ' is-locked' : ' primary') + '" data-action="done" aria-pressed="' + feita + '">' + (feita ? '✓ Concluída' : b ? FA.icon('lock') + 'Concluir aula' : 'Concluir aula') + '</button>',
      fim: '<section class="finish' + (feita ? ' is-done' : '') + '"><div><h2>' + (feita ? '✓ Aula concluída' : b ? 'Falta pouco para concluir' : 'Terminou esta aula?') + '</h2><p>' + (feita ? 'Siga para a próxima quando quiser.' : b ? falta : 'Marque para somar XP e atualizar o seu progresso.') + '</p></div>' +
        '<button type="button" class="btn ' + (feita ? '' : b ? 'is-locked big' : 'primary big') + '" data-action="done">' + (feita ? 'Desmarcar' : b ? FA.icon('lock') + 'Marcar como concluída' : 'Marcar como concluída') + '</button></section>'
    };
  }
  /* depois de corrigir o quiz, libera os botões sem redesenhar a aula (o retorno das respostas fica na tela) */
  function atualizarConclusao(id) {
    var c = conclusao(FA.byId(FA.lessons, id)), topo = $('.done-btn', main), fim = $('.finish', main);
    if (topo) topo.outerHTML = c.topo;
    if (fim) fim.outerHTML = c.fim;
  }
  function lessonPage(id) {
    var l = FA.byId(FA.lessons, id); if (!l) return null;
    var i = FA.lessons.indexOf(l), prev = FA.lessons[i - 1], next = FA.lessons[i + 1], m = FA.byId(FA.modules, l.mod), s = st();
    var checks = l.checklist.map(function (c, k) {
      var key = id + '.' + k;
      return '<li><label><input type="checkbox" data-input="check" data-key="' + key + '"' + (s.checks[key] ? ' checked' : '') + '><span>' + c + '</span></label></li>';
    }).join('');
    var gab = FA.gabaritos[id];
    var pre = (l.pre || []).map(function (x) { var y = FA.byId(FA.lessons, x); return '<a href="#/aula/' + x + '">' + E(y.title) + '</a>'; }).join(', ') || 'nenhum';
    var isDone = !!s.done[id];
    return '<article class="lesson" data-lesson="' + id + '">' +
      '<nav class="crumbs" aria-label="Você está em"><a href="#/nivel/' + l.level + '">Nível ' + FA.byId(FA.levels, l.level).nome + '</a> › ' + E(m.title) + '</nav>' +
      '<header class="page-head lesson-head"><div class="title-row"><h1>' + E(l.title) + '</h1><div class="head-actions">' +
      '<button type="button" class="btn icon-fav" data-action="fav" aria-pressed="' + !!s.favs[id] + '" title="' + (s.favs[id] ? 'Tirar dos favoritos' : 'Favoritar') + '" aria-label="Favoritar aula">' + (s.favs[id] ? '★' : '☆') + '</button>' +
      conclusao(l).topo + '</div></div>' +
      '<div class="chips"><span>Aula ' + (i + 1) + ' de ' + FA.lessons.length + '</span><span>Dificuldade: ' + ['básica', 'intermediária', 'avançada'][l.diff - 1] + '</span><span>Pré-requisitos: ' + pre + '</span></div></header>' +
      lessonBody(l, s, [
        ['Objetivo', '<p class="goal">' + l.goal + '</p>', 1],
        ['Entenda', l.explain, 1],
        ['Veja', l.visual, 1],
        ['Situação real', l.example, 0],
        ['Código comentado', (l.code || []).map(function (c, k) { return codeDoc(c, id, k); }).join(''), 1],
        ['Onde e como pesquisar', l.research, 0],
        ['Exercício guiado no LAB', '<ol class="guided">' + l.guided.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ol>' +
          '<p class="callout ok"><strong>Deu certo quando:</strong> ' + gab.ok + '</p>' +
          '<div class="guided-note"><label for="gd">Suas anotações do exercício</label><textarea id="gd" rows="5" data-input="guided-note" data-key="' + id + '" placeholder="Escreva aqui o que você fez, o que encontrou e as dúvidas que ficaram.">' + E(s.checks['guided.' + id] || '') + '</textarea>' +
          '<small class="hint">Salva sozinho enquanto você digita. Não anote senhas nem dados pessoais.</small></div>', 1],
        ['Desafio individual', FA.pratica.desafio(l, s), 1],
        ['Fixação', FA.quizzes.render(l.quiz, id, s.drafts[id] || (s.quiz[id] || {}).answers) + (s.quiz[id] ? '<p class="hint">Melhor resultado: ' + s.quiz[id].best + '% em ' + s.quiz[id].tries + ' tentativa(s).</p>' : ''), 1],
        ['Checklist: eu já sei', '<ul class="checks">' + checks + '</ul>', 0],
        ['Erros comuns deste assunto', FA.errosDe(l.mod), 0],
        ['Minhas anotações', FA.notes.panel(id), 0],
        ['Aprenda mais — documentação e aulas complementares', '<ul class="refs">' + l.src.map(FA.linkCard).join('') + '</ul>', 0]
      ]) +
      conclusao(l).fim +
      /* só depois de concluir: para ninguém pular de aula sem marcar a atual */
      '<section class="card step depois"><h2>Próxima etapa</h2>' + (next ? '<p>Em <strong>' + E(next.title) + '</strong> você vai ' + next.goal.charAt(0).toLowerCase() + next.goal.slice(1) + '</p>' : '<p>Você chegou ao fim das aulas. Finalize o <a href="#/projeto/pr3">Projeto 03</a> e a <a href="#/avaliacao/senior">avaliação Sênior</a>.</p>') + '</section>' +
      '<nav class="pager">' + (prev ? '<a class="btn" href="#/aula/' + prev.id + '">← ' + E(prev.title) + '</a>' : '<span></span>') + (next ? '<a class="btn primary" href="#/aula/' + next.id + '">' + E(next.title) + ' →</a>' : '<span></span>') + '</nav>' + reportar(l) + '</article>';
  }

  /* ---------- roteador ---------- */
  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    try { return decodeURIComponent(h); } catch (e) { return h; } // endereço digitado pela metade não pode travar o app
  }
  FA.render = function (keepScroll) {
    var r = route(), parts = r.split('/'), name = parts[0], arg = parts.slice(1).join('/'), html;
    var y = window.scrollY;
    if (name === 'aula') {
      html = lessonPage(arg);
      if (html && st().last !== arg) { st().last = arg; S.save(); }
    } else if (name === 'busca') {
      var res = FA.search(arg);
      html = '<header class="page-head"><h1>Busca: “' + E(arg) + '”</h1><p>' + res.length + ' resultado(s)</p></header><ul class="list card">' + res.map(function (x) {
        return '<li><a class="row" href="' + E(x.href) + '"><span class="tag">' + x.type + '</span><span class="grow">' + E(x.title) + '<small>' + E(x.snippet) + '…</small></span></a></li>';
      }).join('') + '</ul>' + (res.length ? '' : '<p class="empty">Tente outra palavra, ou o nome de um método, como setEnabled.</p>');
    } else if (Object.prototype.hasOwnProperty.call(FA.pages, name)) html = FA.pages[name](arg);
    main.innerHTML = html || '<header class="page-head"><h1>Página não encontrada</h1></header><a class="btn" href="#/">Voltar ao Dashboard</a>';
    if (FA.pratica.numerarTudo) FA.pratica.numerarTudo();
    chrome();
    var doNivel = name === 'aula' ? FA.byId(FA.modules, (FA.byId(FA.lessons, arg) || {}).mod) : null;
    var nivel = name === 'nivel' || name === 'avaliacao' ? arg : doNivel && doNivel.level;
    if (nivel) main.setAttribute('data-lv', nivel); else main.removeAttribute('data-lv');
    main.setAttribute('data-page', name || 'painel');
    if (!keepScroll) contar();
    var h1 = $('h1', main);
    document.title = (r && h1 ? h1.textContent + ' · ' : '') + 'DRE.dev · Training Fluig';
    window.scrollTo(0, keepScroll ? y : 0);
    main.classList.remove('enter'); if (!keepScroll) { void main.offsetWidth; main.classList.add('enter'); }
  };
  /* números do painel sobem até o valor real */
  function contar() {
    if (FA.reduced()) return;
    [].forEach.call(main.querySelectorAll('[data-conta]'), function (el) {
      var fim = +el.getAttribute('data-conta'), ini = null;
      if (!fim) return;
      el.textContent = 0;
      requestAnimationFrame(function passo(t) {
        ini = ini || t;
        var k = Math.min(1, (t - ini) / 900);
        el.textContent = Math.round(fim * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(passo);
      });
    });
  }
  function chrome() {
    $('#sidebar').innerHTML = FA.sidebar(route());
    var n = P.count(FA.lessons);
    var pc = P.pct(n, FA.lessons.length);
    var tp = $('#topProgress');
    if (!tp.firstChild) tp.innerHTML = FA.ring(0, 'topo') + '<span class="tb-text"><strong></strong><small>aulas concluídas</small></span>';
    var fill = tp.querySelector('.aro-fill');
    requestAnimationFrame(function () { fill.style.opacity = pc ? 1 : 0; fill.style.strokeDashoffset = 100 - pc; });
    tp.querySelector('.aro-txt').textContent = pc + '%';
    tp.querySelector('strong').textContent = n + ' de ' + FA.lessons.length;
    tp.setAttribute('aria-label', 'Progresso geral ' + pc + '%: ' + n + ' de ' + FA.lessons.length + ' aulas concluídas. Abrir a trilha');
    var item = $('#sidebar [aria-current]'), where = $('#where');
    where.innerHTML = item ? '<span class="tb-ico" aria-hidden="true">' + item.querySelector('.ico').outerHTML + '</span><span class="tb-text"><small>' + item.closest('.side-group').querySelector('p').textContent + '</small><strong>' + item.querySelector('.grow').textContent + '</strong></span>' : '';
    document.documentElement.style.fontSize = (Number(st().prefs.fontScale) || 1) * 100 + '%';
  }

  function applyTheme() { FA.applyTheme(st().prefs); }
  function announceAchievements() {
    G.check().forEach(G.achievement);
  }
  function menu(open) {
    document.body.classList.toggle('menu-open', open);
    $('#menuBtn').setAttribute('aria-expanded', String(open));
  }
  FA.atualizarMenu = function () { chrome(); };
  var lessonId = function (el) { var a = el.closest('[data-lesson]'); return a && a.getAttribute('data-lesson'); };

  /* ---------- ações (delegação de eventos) ---------- */
  var actions = {
    mode: function (btn) { st().prefs.mode = btn.getAttribute('data-mode'); S.save(); FA.render(true); },
    'review-next': function () { FA.render(); },
    'resume-hide': function () { var r = $('#resume'); if (r) r.remove(); },
    'resume-top': function () { window.scrollTo(0, 0); var r = $('#resume'); if (r) r.remove(); },
    copy: function (btn) {
      var text = btn.closest('.code').querySelector('code').textContent;
      var done = function () { btn.textContent = 'Copiado ✓'; setTimeout(function () { btn.textContent = 'Copiar'; }, 1600); };
      var fallback = function () {
        var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
        var ok = document.execCommand('copy'); t.remove();
        if (ok) done(); else FA.toast('Selecione o código e use Ctrl+C.', 'err');
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    },
    fav: function () {
      var id = route().split('/')[1];
      if (st().favs[id]) delete st().favs[id]; else st().favs[id] = true;
      S.save(); FA.render(true);
    },
    done: function () {
      var id = route().split('/')[1], l = FA.byId(FA.lessons, id);
      if (st().done[id]) {
        delete st().done[id]; FA.quizzes.invalidar(id); S.log('Aula reaberta: ' + l.title); S.save(); FA.render(true);
        FA.toast('Aula reaberta. Para concluir de novo, refaça o quiz.'); return;
      }
      var b = P.bloqueio(l);
      if (b) {
        if (b.tipo === 'quiz') {
          FA.toast('Acerte pelo menos ' + P.MINIMO + '% no quiz para concluir esta aula.', 'err');
          var quiz = $('form.quiz', main);
          if (quiz) quiz.scrollIntoView({ behavior: FA.reduced() ? 'auto' : 'smooth', block: 'center' });
        } else FA.toast('Primeiro seja aprovada na avaliação do nível ' + b.nivel.nome + '.', 'err');
        return;
      }
      st().done[id] = new Date().toISOString(); S.log('Aula concluída: ' + l.title); S.save();
      var m = P.module(l.mod), nxt = P.next();
      FA.render(true); announceAchievements();
      if (m.done === m.total && !st().checks['festa.' + l.mod]) { // a festa do módulo acontece uma vez só
        st().checks['festa.' + l.mod] = true; S.save();
        G.celebrate('🏅 Módulo concluído!', '<p>Você fechou <strong>' + E(FA.byId(FA.modules, l.mod).title) + '</strong>. ' + (nxt ? 'Próximo módulo liberado.' : '') + '</p>' + (nxt ? '<p>A seguir: ' + E(nxt.title) + '</p>' : ''));
      } else {
        G.confetti(); G.sound('small');
        FA.notify.show({ icon: FA.icon('target'), title: 'Aula concluída!', xp: 10, text: 'Mandou bem. Siga para a próxima.' });
      }
    },
    'challenge-done': function (btn) {
      var id = lessonId(btn), text = $('#ch').value.trim();
      if (FA.gabaritos[id].tests.some(function (_, k) { return !st().checks['test.' + id + '.' + k]; })) { FA.toast('Marque todos os testes que passaram. Se algum não passa, use as dicas.', 'err'); $('.testes input', main).focus(); return; }
      if (text.length < 40) { FA.toast('Cole o código ou descreva o que fez (mínimo 40 caracteres).', 'err'); $('#ch').focus(); return; }
      registrarDesafio(id, text); S.save(); FA.render(true); G.confetti(); announceAchievements();
    },
    'challenge-peek': function (btn) {
      if (!btn.getAttribute('data-confirm')) { btn.setAttribute('data-confirm', '1'); btn.textContent = 'Confirmar: ver a solução (conta como com ajuda)'; return; }
      var id = lessonId(btn);
      st().checks['peek.' + id] = true; st().checks['help.' + id] = true; st().checks['seen.' + id] = 'com'; S.save(); FA.render(true);
    },
    'ch-run': function (btn) {
      var id = lessonId(btn), l = FA.byId(FA.lessons, id), code = $('#ch').value;
      btn.disabled = true;
      FA.pratica.executar(id, code, function (res) {
        btn.disabled = false;
        var art = $('article[data-lesson="' + id + '"]', main);
        if (!art) return;
        var novo = false;
        if (!res.passou && !res.erro) st().checks['fail.' + id] = true;
        if (res.passou) {
          delete st().checks['fail.' + id];
          if (!st().challenge[id]) { registrarDesafio(id, code); novo = true; } else st().challenge[id].text = code;
        }
        st().checks['draft.' + id] = code; S.save();
        $('.apos', art).innerHTML = FA.pratica.depois(l, st());
        if (novo) { chrome(); G.confetti(); announceAchievements(); }
      });
    },
    'peek-ask': function (btn) { btn.hidden = true; btn.nextElementSibling.hidden = false; },
    'peek-cancel': function (btn) { var a = btn.closest('.aviso'); a.hidden = true; a.previousElementSibling.hidden = false; },
    'challenge-peek': function (btn) {
      var id = lessonId(btn);
      st().checks['peek.' + id] = true; st().checks['help.' + id] = true; st().checks['seen.' + id] = 'com'; S.save();
      if (FA.gabaritos[id].run) $('.apos', main).innerHTML = FA.pratica.depois(FA.byId(FA.lessons, id), st()); else FA.render(true);
    },
    'challenge-undo': function (btn) {
      var id = lessonId(btn);
      st().checks['seen.' + id] = st().challenge[id].noHelp ? 'sem' : 'com';
      st().checks['draft.' + id] = st().challenge[id].text; delete st().challenge[id]; S.save(); FA.render(true);
    },
    'note-new': function (btn) {
      var lid = btn.getAttribute('data-lesson') || btn.closest('.notes').getAttribute('data-lesson');
      var n = FA.notes.create(lid); FA.render(true);
      var t = document.getElementById('n-' + n.id); if (t) t.focus();
    },
    'note-fav': function (btn) { FA.notes.toggleFav(btn.closest('[data-note]').getAttribute('data-note')); FA.render(true); },
    'note-del': function (btn) {
      var id = btn.closest('[data-note]').getAttribute('data-note'), n = FA.notes.find(id);
      if (n.text.trim() && !confirm('Excluir esta anotação? Não dá para desfazer.')) return;
      FA.notes.remove(id); FA.render(true);
    },
    'project-done': function (btn) {
      var id = btn.closest('[data-project]').getAttribute('data-project'), p = FA.byId(FA.projects, id), s = st().projects[id] || {};
      var falta = faltaNoProjeto(p, s);
      if (falta.ruim) { FA.toast('Faltam ' + falta.tarefas + ' tarefa(s) ou o texto de evidências/decisões está curto.', 'err'); return; }
      s.done = new Date().toISOString(); S.log('Projeto finalizado: ' + p.title); S.save(); FA.render(true); announceAchievements();
      G.celebrate('🎉 Projeto finalizado!', '<p><strong>' + E(p.title) + '</strong></p><p>Competências desenvolvidas:</p><ul class="skills">' + p.skills.map(function (k) { return '<li>✓ ' + E(k) + '</li>'; }).join('') + '</ul><p><strong>Próximo objetivo:</strong> ' + E(p.next) + '</p>');
    },
    'project-undo': function (btn) {
      delete st().projects[btn.closest('[data-project]').getAttribute('data-project')].done; S.save(); FA.render(true);
    },
    'exam-finish': function (btn) {
      var level = btn.closest('[data-exam]').getAttribute('data-exam');
      var form = $('form.quiz', main), qs = FA.quizzes.examQuestions(level), ex = exam(level);
      var missing = qs.filter(function (q) { return !form.querySelector('[data-q="' + q.id + '"] input:checked'); }).length;
      if (missing) { FA.toast('Responda as ' + missing + ' pergunta(s) restantes da Parte 1.', 'err'); return; }
      ex.answers = {}; qs.forEach(function (q) { ex.answers[q.id] = Number(form.querySelector('[data-q="' + q.id + '"] input:checked').value); });
      Object.assign(ex, FA.quizzes.examScore(level, ex), { date: new Date().toISOString() });
      delete st().drafts['exam.' + level];
      S.log('Avaliação ' + level + ': ' + ex.final); S.save(); FA.render(); announceAchievements(); if (ex.approved) G.confetti();
    },
    'party-replay': function (btn) { G.list.filter(function (a) { return a.id === btn.getAttribute('data-id'); }).forEach(G.achievement); },
    goto: function (btn) {
      var alvo = document.getElementById(btn.getAttribute('data-target'));
      if (alvo) alvo.scrollIntoView({ behavior: FA.reduced() ? 'auto' : 'smooth', block: 'start' });
    },
    motion: function (btn) { st().prefs.motion = btn.getAttribute('data-value') === 'on' ? 'on' : null; S.save(); applyTheme(); FA.render(true); },
    skin: function (btn) {
      var t = FA.theme(btn.getAttribute('data-skin-id'));
      st().prefs.skin = t.id; st().prefs.theme = t.base; S.save(); applyTheme(); FA.render(true);
    },
    'party-test': function () { G.achievement(G.list[0]); },
    export: function () {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([S.export()], { type: 'application/json' }));
      a.download = 'dredev-training-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      FA.toast('Backup gerado.');
    },
    restore: function () {
      if (!confirm('Voltar aos dados de antes da última importação ou limpeza? Os dados atuais serão substituídos.')) return;
      if (S.restorePrevious()) { applyTheme(); FA.render(); FA.toast('Dados restaurados.'); }
    },
    reset: function () {
      if (!confirm('Apagar progresso, notas e respostas? Exporte um backup antes, se quiser guardá-los.')) return;
      S.reset(); FA.render(); FA.toast('Progresso apagado. Há um botão para restaurar.');
    }
  };
  function registrarDesafio(id, text) {
    var visto = st().checks['seen.' + id];
    var noHelp = visto ? visto === 'sem' : !helped[id] && !st().checks['help.' + id];
    st().checks['seen.' + id] = noHelp ? 'sem' : 'com';
    st().challenge[id] = { text: text, date: new Date().toISOString(), noHelp: noHelp };
    S.log('Desafio registrado: ' + FA.byId(FA.lessons, id).title);
  }
  function faltaNoProjeto(p, s) {
    var total = p.phases.reduce(function (a, f) { return a + f.tasks.length; }, 0);
    var feitas = Object.keys(s.tasks || {}).filter(function (k) { return s.tasks[k]; }).length;
    return { tarefas: total - feitas, ruim: feitas < total || String(s.evidence || '').trim().length < 80 || String(s.reflection || '').trim().length < 80 };
  }
  /* troca o "feito ✓ / Reabrir" pelo botão de registrar, sem redesenhar (quem está digitando não perde o cursor) */
  function voltarBotao(acaoFeita, acaoNova, texto, aviso) {
    var b = $('[data-action="' + acaoFeita + '"]', main);
    if (b) {
      if (b.previousElementSibling && b.previousElementSibling.classList.contains('callout')) b.previousElementSibling.remove();
      b.setAttribute('data-action', acaoNova); b.className = 'btn primary'; b.textContent = texto;
    }
    FA.toast(aviso, 'err');
  }
  function conferirProjeto(el) {
    var id = el.closest('[data-project]').getAttribute('data-project'), s = st().projects[id];
    if (!s || !s.done || !faltaNoProjeto(FA.byId(FA.projects, id), s).ruim) return;
    delete s.done; S.save();
    voltarBotao('project-undo', 'project-done', 'Finalizar projeto', 'Projeto reaberto: falta tarefa ou texto para finalizar.');
  }
  function exam(level) { return st().exams[level] = st().exams[level] || { answers: {}, rubric: {}, evidence: {} }; }
  function project(el) { var id = el.closest('[data-project]').getAttribute('data-project'); var p = st().projects[id] = st().projects[id] || {}; p.tasks = p.tasks || {}; return p; }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-action]');
    if (b && actions[b.getAttribute('data-action')]) actions[b.getAttribute('data-action')](b);
    if (e.target.closest('#sidebar a') || e.target.id === 'scrim') menu(false);
  });

  document.addEventListener('toggle', function (e) {
    var d = e.target.closest && e.target.closest('[data-help]');
    if (d && d.open) { var id = d.getAttribute('data-help'); helped[id] = true; st().checks['help.' + id] = true; S.save(); }
  }, true);

  document.addEventListener('input', function (e) {
    var t = e.target, kind = t.getAttribute('data-input'), key = t.getAttribute('data-key');
    if (kind === 'note') FA.notes.update(t.closest('[data-note]').getAttribute('data-note'), t.value);
    else if (kind === 'guided-note') { if (t.value) st().checks['guided.' + key] = t.value; else delete st().checks['guided.' + key]; S.save(); }
    else if (kind === 'challenge-draft') { if (!st().challenge[key] || FA.gabaritos[key].run) { st().checks['draft.' + key] = t.value; if (st().challenge[key]) st().challenge[key].text = t.value; S.save(); } else {
      st().challenge[key].text = t.value;
      if (t.value.trim().length < 40) {
        st().checks['draft.' + key] = t.value; delete st().challenge[key];
        st().checks['seen.' + key] = st().checks['seen.' + key] || 'com';
        voltarBotao('challenge-undo', 'challenge-done', 'Registrar desafio feito', 'Desafio reaberto: o relato ficou com menos de 40 caracteres.');
      }
      S.save();
    } }
    else if (kind === 'pfield') { project(t)[key] = t.value; S.save(); conferirProjeto(t); }
    else if (kind === 'exam-ev') { exam(t.closest('[data-exam]').getAttribute('data-exam')).evidence[key] = t.value; S.save(); }
    else if (kind === 'pref') { st().prefs[key] = key === 'fontScale' ? Number(t.value) : t.value; S.save(); chrome(); }
    else if (kind === 'filter') {
      var q = t.value.toLowerCase();
      main.querySelectorAll('.filterable').forEach(function (el) {
        var area = el.querySelector('textarea');
        el.hidden = (el.textContent + (area ? area.value : '')).toLowerCase().indexOf(q) < 0;
      });
      main.querySelectorAll('.code-group').forEach(function (g) { g.hidden = !g.querySelector('.filterable:not([hidden])'); });
    }
  });

  document.addEventListener('change', function (e) {
    var t = e.target, kind = t.getAttribute('data-input'), key = t.getAttribute('data-key');
    if (kind === 'check') { if (t.checked) st().checks[key] = true; else delete st().checks[key]; S.save(); }
    else if (t.type === 'radio' && t.closest('form.quiz')) {
      var f = t.closest('form.quiz'), qid = f.getAttribute('data-quiz'), dk = qid === 'exam' ? 'exam.' + f.closest('[data-exam]').getAttribute('data-exam') : qid;
      var q = t.closest('[data-q]').getAttribute('data-q');
      (st().drafts[dk] = st().drafts[dk] || Object.assign({}, (qid === 'exam' ? exam(dk.slice(5)).answers : (st().quiz[qid] || {}).answers)))[q] = Number(t.value); S.save();
    }
    else if (kind === 'ptask') { project(t).tasks[key] = t.checked; S.save(); conferirProjeto(t); }
    else if (kind === 'exam-rub') { exam(t.closest('[data-exam]').getAttribute('data-exam')).rubric[key] = Number(t.value); S.save(); }
    else if (kind === 'import' && t.files[0]) {
      var file = t.files[0]; t.value = '';
      if (file.size > 5e6) { FA.toast('Arquivo grande demais para ser um backup.', 'err'); return; }
      var reader = new FileReader();
      reader.onload = function () {
        var r = S.validate(reader.result);
        if (!r.ok) { FA.toast(r.error, 'err'); return; }
        if (!confirm('Substituir os dados atuais pelo backup (' + r.summary + ')?')) return;
        S.replace(r.data); applyTheme(); FA.render(); FA.toast('Backup importado.');
      };
      reader.readAsText(file);
    }
  });

  document.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    if (f.id === 'searchForm') { var q = $('#q').value.trim(); if (q) { FA.live.close(); location.hash = '#/busca/' + encodeURIComponent(q); } return; }
    if (!f.matches('form.quiz')) return;
    var id = f.getAttribute('data-quiz'), isExam = id === 'exam';
    if (id === 'revisao') { FA.review.corrigir(f); return; }
    var level = isExam && f.closest('[data-exam]').getAttribute('data-exam');
    var qs = isExam ? FA.quizzes.examQuestions(level) : FA.byId(FA.lessons, id).quiz;
    if (f.querySelectorAll('input:checked').length < qs.length) { FA.toast('Responda todas as perguntas antes de corrigir.', 'err'); return; }
    delete st().drafts[isExam ? 'exam.' + level : id];
    var r = FA.quizzes.grade(f, qs);
    var pct = Math.round(r.right / r.total * 100);
    $('.quiz-result', f).textContent = r.right + ' de ' + r.total + ' (' + pct + '%)' + (pct >= 70 ? ' — muito bem!' : ' — releia a explicação e tente de novo.');
    if (isExam) { st().drafts['exam.' + level] = r.answers; S.save(); } // o diagnóstico só muda em "Gerar diagnóstico"
    else { qs.forEach(function (q) { if (r.answers[q.id] !== q.a) FA.review.errou(q.id); }); if (r.right < r.total) $('.quiz-result', f).textContent += ' As erradas voltam na Revisão dos erros.'; FA.quizzes.saveLesson(id, r);
      if (P.quizValido(id)) G.sound('small');
      else if (st().done[id]) { delete st().done[id]; S.save(); FA.toast('Aula reaberta: esta tentativa ficou abaixo de ' + P.MINIMO + '%.', 'err'); }
      atualizarConclusao(id); announceAchievements(); chrome(); }
  });
  document.addEventListener('reset', function (e) {
    if (!e.target.matches('form.quiz')) return;
    var f = e.target, id = f.getAttribute('data-quiz');
    if (id === 'exam') {
      var level = f.closest('[data-exam]').getAttribute('data-exam'), ex = exam(level);
      if (ex.approved && !confirm('Refazer a prova anula a aprovação atual deste nível até você gerar um novo diagnóstico. Continuar?')) { e.preventDefault(); return; }
      var tinha = !!ex.date;
      ex.answers = {}; ex.approved = false; delete ex.date; delete st().drafts['exam.' + level];
      S.save();
      if (tinha) { FA.render(true); FA.toast('Prova zerada. Responda e gere o diagnóstico de novo.'); return; }
    } else if (FA.byId(FA.lessons, id)) {
      var reaberta = !!st().done[id];
      delete st().done[id]; FA.quizzes.invalidar(id); S.save(); atualizarConclusao(id); chrome();
      if (reaberta) FA.toast('Aula reaberta. Corrija o quiz para concluir de novo.');
    }
    setTimeout(function () {
      f.querySelectorAll('input').forEach(function (i) { i.checked = false; });
      f.querySelectorAll('fieldset').forEach(function (s) { s.classList.remove('ok', 'bad'); var fb = s.querySelector('.feedback'); if (fb) fb.hidden = true; });
      $('.quiz-result', f).textContent = '';
    }, 0);
  });

  /* luz que acompanha o mouse nos cartões */
  document.addEventListener('pointermove', function (e) {
    var c = e.target.closest && e.target.closest('.card, .stage');
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    c.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
  $('#menuBtn').addEventListener('click', function () { menu(!document.body.classList.contains('menu-open')); });
  matchMedia('(prefers-color-scheme: light)').addEventListener('change', applyTheme);
  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); $('#q').focus(); }
    if (e.key === 'Escape') menu(false);
    var el = e.target;
    if (e.key === 'Tab' && !e.shiftKey && !e.ctrlKey && !e.altKey && el.classList && el.classList.contains('code-input')) {
      e.preventDefault();
      el.setRangeText('    ', el.selectionStart, el.selectionEnd, 'end');
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }
  });
  $('.skip').addEventListener('click', function (e) { e.preventDefault(); main.focus(); });
  /* ---------- onde você parou ---------- */
  var timer, restoring = false;
  function remember() {
    if (restoring || !/^#\/(aula|projeto|avaliacao|configurar|erros)/.test(location.hash)) return;
    var d = $('.deeper');
    st().pos = { hash: location.hash, y: Math.round(window.scrollY), deeper: !!(d && d.open), date: new Date().toISOString() };
    S.save(true);
  }
  window.addEventListener('scroll', function () { clearTimeout(timer); timer = setTimeout(remember, 300); }, { passive: true });
  window.addEventListener('pagehide', remember);
  window.addEventListener('hashchange', function () { clearTimeout(timer); menu(false); deeperOpen = false; FA.render(); remember(); main.focus({ preventScroll: true }); });
  document.addEventListener('toggle', function (e) { if (e.target.classList && e.target.classList.contains('deeper')) { deeperOpen = e.target.open; remember(); } }, true);

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  var pos = st().pos, voltar = pos.hash && (!location.hash || location.hash === '#/' || location.hash === pos.hash);
  restoring = true;
  if (voltar) { history.replaceState(null, '', pos.hash); deeperOpen = !!pos.deeper; }
  G.check();
  FA.render();
  if (voltar) {
    var note = document.createElement('div');
    note.id = 'resume'; note.className = 'resume'; note.setAttribute('role', 'status');
    note.innerHTML = '<span>' + FA.icon('pin') + ' Você voltou exatamente de onde parou (' + new Date(pos.date).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }) + ').</span><span><button type="button" class="link" data-action="resume-top">Ir ao topo</button><button type="button" class="link" data-action="resume-hide">Fechar</button></span>';
    main.parentNode.insertBefore(note, main);
    setTimeout(function () { window.scrollTo(0, pos.y); setTimeout(function () { restoring = false; }, 500); }, 60);
  } else restoring = false;
  if (st().prefs.design !== 2) { st().prefs.design = 2; st().prefs.skin = 'nova'; st().prefs.theme = 'dark'; S.save(true); applyTheme(); }
  FA.autosave.start();
})();
