/* Questionários e avaliação de nível. */
(function () {
  var Q = FA.quizzes = {};
  var st = function () { return FA.store.state; };

  /* ordem das alternativas embaralhada de forma estável por pergunta */
  function order(q) {
    var seed = 0; for (var i = 0; i < q.id.length; i++) seed = (seed * 31 + q.id.charCodeAt(i)) >>> 0;
    var a = q.opts.map(function (_, i) { return i; });
    for (var j = a.length - 1; j > 0; j--) { seed = (seed * 1103515245 + 12345) >>> 0; var k = (seed >>> 8) % (j + 1); var t = a[j]; a[j] = a[k]; a[k] = t; }
    return a;
  }

  Q.render = function (questions, formId, saved) {
    return '<form class="quiz" data-quiz="' + formId + '">' + questions.map(function (q, n) {
      return '<fieldset data-q="' + q.id + '"><legend><span class="qn">' + (n + 1) + '</span> ' + q.q + '</legend>' +
        (q.code ? FA.codeBlock(q.code, q.lang || 'js', 'Leia o código') : '') +
        order(q).map(function (i) {
          return '<label class="opt"><input type="radio" name="' + q.id + '" value="' + i + '"' + (saved && saved[q.id] === i ? ' checked' : '') + '><span>' + FA.esc(q.opts[i]) + '</span></label>';
        }).join('') + '<div class="feedback" hidden></div></fieldset>';
    }).join('') + '<div class="quiz-foot"><button type="submit" class="btn primary">Corrigir</button><button type="reset" class="btn">Refazer</button><p class="quiz-result" role="status"></p></div></form>';
  };

  /* corrige, mostra o retorno e devolve {right,total,answered,byMod,answers} */
  Q.grade = function (form, questions, showAnswer) {
    var r = { right: 0, total: questions.length, answered: 0, byMod: {}, answers: {} };
    questions.forEach(function (q) {
      var box = form.querySelector('[data-q="' + q.id + '"]');
      var sel = box.querySelector('input:checked');
      var fb = box.querySelector('.feedback');
      var v = sel ? Number(sel.value) : -1, ok = v === q.a;
      if (sel) { r.answered++; r.answers[q.id] = v; }
      if (ok) r.right++;
      var m = r.byMod[q.mod] = r.byMod[q.mod] || { right: 0, total: 0 };
      m.total++; if (ok) m.right++;
      box.classList.toggle('ok', ok); box.classList.toggle('bad', !ok);
      fb.hidden = false;
      fb.innerHTML = ok ? '<strong>✓ Correto.</strong> ' + q.why
        : '<strong>✗ ' + (sel ? 'Ainda não.' : 'Sem resposta.') + '</strong> ' + (showAnswer ? 'Resposta: <em>' + FA.esc(q.opts[q.a]) + '</em>. ' + q.why : (q.hint || 'Releia a explicação e tente de novo.'));
    });
    return r;
  };

  Q.saveLesson = function (lessonId, r) {
    var score = Math.round(r.right / r.total * 100);
    var prev = st().quiz[lessonId] || { tries: 0, best: 0 };
    st().quiz[lessonId] = { score: score, right: r.right, total: r.total, tries: prev.tries + 1, best: Math.max(prev.best, score), date: new Date().toISOString(), answers: r.answers, valido: score >= 70 };
    FA.store.log('Questionário: ' + FA.byId(FA.lessons, lessonId).title + ' (' + score + '%)');
    FA.store.save();
    return score;
  };

  /* apaga a tentativa atual (Refazer ou aula reaberta): o quiz precisa ser corrigido de novo. O melhor resultado fica. */
  Q.invalidar = function (lessonId) {
    var q = st().quiz[lessonId];
    if (q) { q.valido = false; q.answers = {}; }
    delete st().drafts[lessonId];
  };

  Q.examQuestions = function (level) {
    var out = [];
    FA.lessons.filter(function (l) { return l.level === level; }).forEach(function (l) { if (l.quiz[0]) out.push(l.quiz[l.quiz.length - 1]); });
    return out;
  };

  /* prática pesa 70%, teoria 30%. Aprovação: nota final >= 70, teoria >= 70 e nenhuma competência prática zerada. */
  Q.examScore = function (level, ex) {
    var qs = Q.examQuestions(level), right = qs.filter(function (q) { return (ex.answers || {})[q.id] === q.a; }).length;
    var crit = FA.rubric, pts = 0, zero = false;
    crit.forEach(function (c) {
      var g = Number((ex.rubric || {})[c.id] || 0);
      var ev = String((ex.evidence || {})[c.id] || '').trim();
      if (ev.length < 30) g = 0;           // sem evidência escrita, a competência não conta
      if (!g) zero = true;
      pts += g;
    });
    var teoria = qs.length ? right / qs.length * 100 : 0, pratica = pts / (crit.length * 2) * 100;
    var final = Math.round(teoria * 0.3 + pratica * 0.7);
    return { teoria: Math.round(teoria), pratica: Math.round(pratica), final: final, approved: final >= 70 && Math.round(teoria) >= 70 && !zero };
  };

  FA.rubric = [
    { id: 'fund', nome: 'Fundamentos', prova: 'Explique, sem consultar, onde roda cada trecho de um artefato seu.' },
    { id: 'impl', nome: 'Implementação', prova: 'Qual artefato você implementou no LAB neste nível e o que ele faz?' },
    { id: 'codigo', nome: 'Compreensão do código', prova: 'Escolha um evento seu e explique linha a linha o que decide.' },
    { id: 'pesq', nome: 'Autonomia na pesquisa', prova: 'Um problema que você resolveu pesquisando: o que procurou e onde achou.' },
    { id: 'teste', nome: 'Testes', prova: 'Que cenários você testou, incluindo os de erro?' },
    { id: 'erro', nome: 'Solução de erros', prova: 'Um erro real: mensagem, causa raiz e correção.' },
    { id: 'decisao', nome: 'Justificativa técnica', prova: 'Uma decisão que você tomou, a alternativa descartada e o porquê.' }
  ];
})();
