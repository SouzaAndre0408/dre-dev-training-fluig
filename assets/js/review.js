/* Revisão dos erros: o que você errou nos quizzes volta em 1, 3 e 7 dias, até fixar. */
(function () {
  var R = FA.review = {};
  var st = function () { return FA.store.state; };
  var ESPERA = [1, 3, 7]; // dias até a próxima vez, conforme quantos acertos já teve
  var dia = function (mais) {
    var d = new Date(); d.setDate(d.getDate() + (mais || 0));
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  };
  var br = function (k) { return k.split('-').reverse().join('/'); };

  function perguntas() {
    var out = [];
    FA.lessons.forEach(function (l) { l.quiz.forEach(function (q) { out.push({ q: q, l: l }); }); });
    return out;
  }
  /* quem já tinha errado antes de esta tela existir também entra (para hoje) */
  function sincronizar() {
    perguntas().forEach(function (x) {
      var feito = st().quiz[x.l.id], resp = feito && feito.answers;
      if (resp && resp[x.q.id] !== undefined && resp[x.q.id] !== x.q.a && !st().review[x.q.id]) st().review[x.q.id] = { stage: 0, due: dia(0) };
    });
  }
  /* chamado pela correção do quiz da aula: errou, entra (ou volta) para a fila */
  R.errou = function (id) { st().review[id] = { stage: 0, due: dia(1) }; };

  function pendentes() {
    sincronizar();
    return perguntas().filter(function (x) { var e = st().review[x.q.id]; return e && e.stage < ESPERA.length; });
  }
  function deHoje(lista) { var h = dia(0); return lista.filter(function (x) { return String(st().review[x.q.id].due) <= h; }); }
  R.paraHoje = function () { return deHoje(pendentes()).length; };

  var LOTE = 10, atual = { ids: [], adiantada: false };
  FA.pages.revisao = function (arg) {
    var todas = pendentes(), hoje = deHoje(todas), adiantada = arg === 'agora';
    var lista = (adiantada ? todas : hoje).slice(0, LOTE);
    var fixadas = Object.keys(st().review).filter(function (k) { return st().review[k].stage >= ESPERA.length; }).length;
    var topo = '<header class="page-head"><h1>Revisão dos erros</h1><p>' + hoje.length + ' para hoje · ' + todas.length + ' em revisão · ' + fixadas + ' já fixadas</p></header>';
    atual = { ids: lista.map(function (x) { return x.q.id; }), adiantada: adiantada };
    if (!lista.length) {
      var proxima = todas.map(function (x) { return st().review[x.q.id].due; }).sort()[0];
      return topo + '<section class="card"><h2>' + (todas.length ? 'Nada para hoje' : 'Nenhum erro para revisar') + '</h2><p>' + (todas.length
        ? 'A próxima revisão é em ' + br(proxima) + '. Se quiser, adiante agora.'
        : 'Quando você errar uma pergunta no quiz de uma aula, ela aparece aqui no dia seguinte, depois 3 e 7 dias após cada acerto.') + '</p>' +
        (todas.length ? '<a class="btn primary" href="#/revisao/agora">Revisar agora mesmo</a>' : '<a class="btn primary" href="#/trilha">Ir para a trilha</a>') + '</section>';
    }
    /* o nome da aula vai logo abaixo do enunciado, fora do <legend> (senão a borda cruza o texto) */
    var de = {};
    lista.forEach(function (x) { de[x.q.id] = x.l; });
    var quiz = FA.quizzes.render(lista.map(function (x) { return x.q; }), 'revisao')
      .replace('<button type="reset" class="btn">Refazer</button>', '')
      .replace(/(<fieldset data-q="([^"]+)">[\s\S]*?<\/legend>)/g, function (tudo, inicio, id) {
        return inicio + '<small class="de-aula">Aula: <a href="#/aula/' + de[id].id + '">' + FA.esc(de[id].title) + '</a></small>';
      });
    return topo + '<article class="lesson"><section class="card"><h2>' + (adiantada ? 'Revisão adiantada' : 'Para hoje') + '</h2>' + quiz + '</section></article>';
  };

  R.corrigir = function (form) {
    if (form.getAttribute('data-feito')) return;
    var todas = perguntas();
    var qs = atual.ids.map(function (id) { return todas.filter(function (x) { return x.q.id === id; })[0].q; });
    if (form.querySelectorAll('input:checked').length < qs.length) { FA.toast('Responda todas as perguntas antes de corrigir.', 'err'); return; }
    var r = FA.quizzes.grade(form, qs, true);
    qs.forEach(function (q) {
      var e = st().review[q.id];
      if (r.answers[q.id] !== q.a) R.errou(q.id);
      else if (e.due <= dia(0)) { e.stage++; e.due = dia(ESPERA[e.stage] || 0); } // adiantar um acerto não encurta o prazo
    });
    delete st().drafts.revisao;
    FA.store.log('Revisão: ' + r.right + ' de ' + r.total);
    FA.store.save();
    form.setAttribute('data-feito', '1');
    form.querySelectorAll('input, [type="submit"]').forEach(function (el) { el.disabled = true; });
    form.querySelector('.quiz-result').textContent = r.right + ' de ' + r.total + ' certas.';
    form.querySelector('.quiz-foot').insertAdjacentHTML('beforeend', '<button type="button" class="btn primary" data-action="review-next">Continuar</button>');
    FA.atualizarMenu();
  };
})();
