/* Cálculos de progresso, sempre derivados do estado salvo. */
(function () {
  var P = FA.progress = {};
  var st = function () { return FA.store.state; };
  P.pct = function (a, b) { return b ? Math.round(a / b * 100) : 0; };
  P.lessonsOf = function (filter) { return FA.lessons.filter(filter); };
  P.count = function (list) { return list.filter(function (l) { return st().done[l.id]; }).length; };
  P.module = function (id) { var l = P.lessonsOf(function (x) { return x.mod === id; }); return { done: P.count(l), total: l.length }; };
  P.level = function (id) { var l = P.lessonsOf(function (x) { return x.level === id; }); return { done: P.count(l), total: l.length }; };
  P.next = function () { return FA.lessons.filter(function (l) { return !st().done[l.id]; })[0] || null; };
  P.quizPassed = function (id) { var q = st().quiz[id]; return !!q && q.best >= 70; };
  P.challengeDone = function (id) { return !!st().challenge[id]; };
  P.projectDone = function (id) { return !!(st().projects[id] || {}).done; };
  P.exercises = function () { return Object.keys(st().quiz).length + Object.keys(st().challenge).length; };
  P.hours = function () {
    var s = st().seconds, t = 0; Object.keys(s).forEach(function (k) { t += Number(s[k]) || 0; });
    return t / 3600;
  };
  P.studyDays = function () { var s = st().seconds; return Object.keys(s).filter(function (k) { return s[k] >= 60; }).length; };
  /* um módulo está "liberado" quando o anterior foi concluído. É só visual: nada fica trancado. */
  P.unlocked = function (modId) {
    var i = FA.modules.map(function (m) { return m.id; }).indexOf(modId);
    if (i <= 0) return true;
    var p = P.module(FA.modules[i - 1].id);
    return p.done === p.total;
  };
  P.bar = function (done, total, label) {
    var p = P.pct(done, total);
    return '<div class="bar" role="progressbar" aria-label="' + FA.esc(label) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"><span style="width:' + p + '%"></span></div>';
  };

  /* tempo de estudo: só conta com a aba visível, numa aula ou projeto, e com interação recente */
  var lastInput = Date.now();
  ['keydown', 'pointerdown', 'scroll', 'mousemove'].forEach(function (ev) {
    document.addEventListener(ev, function () { lastInput = Date.now(); }, { passive: true, capture: true });
  });
  setInterval(function () {
    if (document.hidden || Date.now() - lastInput > 120000 || !/^#\/(aula|projeto|avaliacao)\//.test(location.hash)) return;
    var d = new Date(), k = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
    st().seconds[k] = (st().seconds[k] || 0) + 15;
    FA.store.save(true); // contagem de tempo: grava sem avisar
  }, 15000);
})();
