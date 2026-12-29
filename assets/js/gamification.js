/* XP e conquistas. O XP é recalculado do estado: desmarcar uma aula devolve o XP, e não dá para acumular clicando. */
(function () {
  var G = FA.game = {}, P = FA.progress;
  var st = function () { return FA.store.state; };
  var keys = function (o) { return Object.keys(o); };

  G.xp = function () {
    var s = st(), xp = 0;
    FA.lessons.forEach(function (l) {
      if (s.done[l.id]) xp += 10;
      if (P.quizPassed(l.id)) xp += 40;
      if (s.challenge[l.id]) xp += 60 + (s.challenge[l.id].noHelp ? 20 : 0);
    });
    FA.bugs.forEach(function (b) { if (s.challenge[b.id]) xp += 30; });
    FA.projects.forEach(function (p) { if (P.projectDone(p.id)) xp += 300; });
    FA.levels.forEach(function (v) { if ((s.exams[v.id] || {}).approved) xp += 200; });
    return xp;
  };
  G.rank = function () {
    var x = G.xp(), r = [[0, 'Exploradora'], [300, 'Aprendiz'], [900, 'Construtora'], [2000, 'Desenvolvedora'], [3500, 'Especialista'], [5000, 'Arquiteta']];
    var i = 0; while (i + 1 < r.length && x >= r[i + 1][0]) i++;
    return { nome: r[i][1], base: r[i][0], prox: r[i + 1] ? r[i + 1][0] : null };
  };

  function modDone(id) { var p = P.module(id); return p.total > 0 && p.done === p.total; }
  function hasQuizIn(mods) { return FA.lessons.filter(function (l) { return mods.indexOf(l.mod) >= 0; }).every(function (l) { return P.quizPassed(l.id); }); }

  G.list = [
    { id: 'primeira', icon: '👣', nome: 'Primeira aula concluída', como: 'Concluir qualquer aula', ok: function () { return keys(st().done).length > 0; } },
    { id: 'exercicio', icon: '✅', nome: 'Primeiro exercício resolvido', como: 'Atingir 70% em um questionário', ok: function () { return FA.lessons.some(function (l) { return P.quizPassed(l.id); }); } },
    { id: 'implementacao', icon: '🛠️', nome: 'Primeira implementação no Fluig', como: 'Registrar um desafio feito no ambiente', ok: function () { return keys(st().challenge).length > 0; } },
    { id: 'semajuda', icon: '🦸‍♀️', nome: 'Primeiro desafio sem ajuda', como: 'Entregar um desafio sem abrir dica nem solução', ok: function () { return keys(st().challenge).some(function (k) { return st().challenge[k].noHelp; }); } },
    { id: 'formularios', icon: '📝', nome: 'Mão nos formulários', como: 'Concluir o módulo de formulários', ok: function () { return modDone('j-form'); } },
    { id: 'processos', icon: '🔀', nome: 'Dominando os processos', como: 'Concluir os módulos de processos (Junior e Pleno) com os quizzes aprovados', ok: function () { return modDone('j-proc') && modDone('p-regras') && hasQuizIn(['j-proc', 'p-regras']); } },
    { id: 'datasets', icon: '🗃️', nome: 'Mestre dos datasets', como: 'Concluir o módulo de datasets com quizzes aprovados e 3 desafios', ok: function () {
      return modDone('p-data') && hasQuizIn(['p-data']) && FA.lessons.filter(function (l) { return l.mod === 'p-data' && st().challenge[l.id]; }).length >= 3; } },
    { id: 'investigadora', icon: '🔎', nome: 'Investigadora de erros', como: 'Entregar os desafios das aulas de depuração e diagnóstico', ok: function () { return ['j05', 'p12', 's06'].every(function (i) { return st().challenge[i]; }); } },
    { id: 'projeto1', icon: '🥇', nome: 'Primeiro projeto finalizado', como: 'Finalizar o Projeto 01', ok: function () { return P.projectDone('pr1'); } },
    { id: 'projeto3', icon: '🏆', nome: 'Três projetos entregues', como: 'Finalizar os três projetos', ok: function () { return FA.projects.filter(function (p) { return !p.extra; }).every(function (p) { return P.projectDone(p.id); }); } }
  ].concat(FA.levels.map(function (v) {
    return { id: 'nivel-' + v.id, icon: '🎓', nome: 'Nível ' + v.nome + ' aprovado', como: 'Ser aprovada na avaliação do nível ' + v.nome, ok: function () { return !!(st().exams[v.id] || {}).approved; } };
  }));

  /* registra conquistas novas e devolve a lista delas; conquista ganha não é retirada */
  G.check = function () {
    var novas = G.list.filter(function (a) { return !st().achievements[a.id] && a.ok(); });
    novas.forEach(function (a) { st().achievements[a.id] = new Date().toISOString(); FA.store.log('Conquista: ' + a.nome); });
    if (novas.length) FA.store.save();
    return novas;
  };

  var calmo = function () { return FA.reduced(); };
  G.confetti = function (qtd) {
    if (calmo()) return;
    var box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    var cores = ['--primary', '--secondary', '--highlight', '--highlight-2', '--success', '--warning'].map(function (v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); });
    for (var i = 0; i < (qtd || 60); i++) {
      var p = document.createElement('i');
      p.style.cssText = 'left:' + Math.random() * 100 + '%;background:' + cores[i % 5] + ';animation-delay:' + (Math.random() * (qtd ? 1.2 : 0.4)) + 's;--dx:' + (Math.random() * 160 - 80) + 'px';
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 3600);
  };
  /* explosões de estrelas em pontos da tela */
  function fogos() {
    if (calmo()) return;
    var box = document.createElement('div'); box.className = 'fireworks'; box.setAttribute('aria-hidden', 'true');
    [[18, 30, 0], [82, 26, .35], [28, 72, .7], [74, 70, 1.05]].forEach(function (c) {
      for (var i = 0; i < 14; i++) {
        var p = document.createElement('i'), a = i / 14 * Math.PI * 2;
        p.textContent = ['✦', '★', '✨', '●'][i % 4];
        p.style.cssText = 'left:' + c[0] + '%;top:' + c[1] + '%;--x:' + Math.round(Math.cos(a) * 130) + 'px;--y:' + Math.round(Math.sin(a) * 130) + 'px;animation-delay:' + c[2] + 's;color:hsl(' + (i * 26) + ',95%,65%)';
        box.appendChild(p);
      }
    });
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 2800);
  }

  /* som feito na hora pelo navegador, sem arquivo de áudio */
  var audio = null;
  G.sound = function (tipo) {
    if (st().prefs.sound === false) return;
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    try {
      audio = audio || new Ctx();
      if (audio.state === 'suspended') audio.resume();
      var notas = tipo === 'win'
        ? [[523, 0, .14], [659, .13, .14], [784, .26, .14], [1047, .4, .22], [784, .64, .12], [1047, .78, .7], [1319, .78, .7]]
        : [[659, 0, .12], [988, .11, .28]];
      notas.forEach(function (n) {
        var o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + n[1];
        o.type = 'triangle'; o.frequency.value = n[0];
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + .02); g.gain.exponentialRampToValueAtTime(0.0001, t + n[2]);
        o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + n[2] + .05);
      });
    } catch (e) {}
  };

  /* comemorações entram numa fila: duas conquistas no mesmo clique aparecem uma depois da outra */
  var fila = [], aberta = false, antes = null;
  function proxima() {
    var o = document.getElementById('overlay');
    var item = fila.shift();
    if (!item) { aberta = false; o.hidden = true; o.innerHTML = ''; document.removeEventListener('keydown', tecla); if (antes && antes.focus) antes.focus(); return; }
    o.innerHTML = '<div class="modal celebrate party" role="dialog" aria-modal="true" aria-labelledby="celT">' + item + '<div class="toolbar"><button type="button" class="btn primary" id="celOk">Continuar' + (fila.length ? ' (+' + fila.length + ')' : '') + '</button><button type="button" class="btn" id="celSom">' + (st().prefs.sound === false ? '🔇 Som desligado' : '🔊 Som ligado') + '</button></div></div>';
    o.hidden = false;
    var ok = document.getElementById('celOk'), som = document.getElementById('celSom');
    ok.onclick = proxima;
    som.onclick = function () {
      st().prefs.sound = st().prefs.sound === false; FA.store.save();
      som.textContent = st().prefs.sound === false ? '🔇 Som desligado' : '🔊 Som ligado';
      G.sound('win');
    };
    ok.focus();
    G.sound('win'); G.confetti(150); fogos();
  }
  function tecla(e) {
    if (e.key === 'Escape') proxima();
    if (e.key === 'Tab') {
      e.preventDefault();
      var ok = document.getElementById('celOk'), som = document.getElementById('celSom');
      (document.activeElement === ok ? som : ok).focus();
    }
  }
  function enfileirar(html) {
    fila.push(html);
    if (!aberta) { aberta = true; antes = document.activeElement; document.addEventListener('keydown', tecla); proxima(); }
    else { var ok = document.getElementById('celOk'); if (ok) ok.textContent = 'Continuar (+' + fila.length + ')'; }
  }

  /* tudo o que um mesmo clique desbloqueia sai em UMA janela só */
  var lote = [];
  function juntar(item) {
    if (!lote.length) setTimeout(montar, 0);
    lote.push(item);
  }
  function montar() {
    var itens = lote, festas = itens.filter(function (x) { return !x.a; }), novas = itens.filter(function (x) { return x.a; }).map(function (x) { return x.a; });
    lote = [];
    var medalha = function (i) { return '<div class="medal" aria-hidden="true"><span>' + i + '</span></div>'; };
    var placar = function () { return '<p class="party-stats"><b>' + Object.keys(st().achievements).length + '/' + G.list.length + '</b> conquistas · <b>' + G.xp() + ' XP</b> · ' + G.rank().nome + '</p>'; };
    var lista = function () {
      return '<ul class="party-lista">' + novas.map(function (a) { return '<li><b aria-hidden="true">' + a.icon + '</b><span><strong>' + a.nome + '</strong><small>' + a.como + '</small></span></li>'; }).join('') + '</ul>';
    };
    if (festas.length) {
      enfileirar(medalha('🏅') + '<h2 id="celT">' + festas[0].titulo + '</h2>' + festas.map(function (x) { return x.html; }).join('') +
        (novas.length ? '<p class="party-kicker">' + (novas.length > 1 ? 'Conquistas desbloqueadas' : 'Conquista desbloqueada') + '</p>' + lista() + placar() : ''));
    } else if (novas.length === 1) {
      enfileirar('<p class="party-kicker">Conquista desbloqueada!</p>' + medalha(novas[0].icon) + '<h2 id="celT">' + novas[0].nome + '</h2><p>' + novas[0].como + '</p>' + placar());
    } else {
      enfileirar(medalha('🏆') + '<h2 id="celT">' + novas.length + ' conquistas de uma vez!</h2>' + lista() + placar());
    }
  }
  G.celebrate = function (titulo, html) { juntar({ titulo: titulo, html: html }); };
  G.achievement = function (a) { juntar({ a: a }); };
})();
