/* Persistência (LocalStorage) e backup em JSON. */
(function () {
  var KEY = 'fluigAcademy', PREV = 'fluigAcademy.antesDaImportacao', VERSION = 1;

  function empty() {
    return {
      app: 'fluig-academy', version: VERSION,
      prefs: { theme: null, name: '', fluigVersion: '', fontScale: 1, mode: 'rapido', sound: true, skin: null, design: 0, motion: null },
      pos: {},        // onde parou: {hash,y,date}
      drafts: {},     // alternativas marcadas e ainda não corrigidas
      updatedAt: '',
      done: {},       // lessonId: data ISO
      checks: {},     // chave: true
      quiz: {},       // lessonId: {score,total,date,tries,best}
      challenge: {},  // lessonId: {text,date,noHelp}
      notes: [],      // {id,lesson,text,fav,created,updated}
      favs: {},       // lessonId: true
      projects: {},   // projectId: {tasks:{},evidence:'',reflection:'',done:data}
      exams: {},      // levelId: {answers:{},rubric:{},evidence:{},date,score}
      achievements: {}, // id: data
      activity: [],   // {date,text}
      seconds: {},    // yyyy-mm-dd: segundos de estudo ativo
      review: {},     // perguntaId: {stage,due} para a revisão dos erros
      last: null
    };
  }

  function isObj(v) { return v && typeof v === 'object' && !Array.isArray(v); }

  var num = function (v) { return isFinite(Number(v)) ? Number(v) : 0; };
  var txt = function (v) { return typeof v === 'string' ? v : ''; };
  /* mantém só as entradas que são objetos e força número onde a tela espera número
     (um backup adulterado não pode injetar HTML nem quebrar uma página) */
  function entradas(mapa, numeros) {
    var out = {};
    Object.keys(mapa).forEach(function (k) {
      var x = mapa[k];
      if (!isObj(x)) return;
      (numeros || []).forEach(function (c) { if (c in x) x[c] = num(x[c]); });
      out[k] = x;
    });
    return out;
  }

  /* aceita só o que tem o tipo certo; o resto volta ao padrão */
  function normalize(raw) {
    var base = empty();
    if (!isObj(raw)) return base;
    Object.keys(base).forEach(function (k) {
      var b = base[k], v = raw[k];
      if (v === undefined) return;
      if (Array.isArray(b)) { if (Array.isArray(v)) base[k] = v.filter(isObj); }
      else if (isObj(b)) { if (isObj(v)) base[k] = Object.assign({}, b, v); }
      else if (k === 'last' || k === 'updatedAt') base[k] = typeof v === 'string' ? v : null;
    });
    base.notes = base.notes.filter(function (n) { return typeof n.id === 'string' && typeof n.text === 'string'; });
    base.notes.forEach(function (n) { n.lesson = txt(n.lesson) || 'geral'; n.fav = !!n.fav; n.created = txt(n.created); n.updated = txt(n.updated) || n.created; });
    base.quiz = entradas(base.quiz, ['score', 'right', 'total', 'tries', 'best']);
    base.exams = entradas(base.exams, ['final', 'teoria', 'pratica', 'score']);
    base.exams && Object.keys(base.exams).forEach(function (k) { var e = base.exams[k]; ['answers', 'rubric', 'evidence'].forEach(function (c) { if (!isObj(e[c])) e[c] = {}; }); });
    base.projects = entradas(base.projects);
    Object.keys(base.exams).forEach(function (k) { var x = base.exams[k]; if (x.approved && x.teoria !== undefined && x.teoria < 70) x.approved = false; });
    base.challenge = entradas(base.challenge);
    base.review = entradas(base.review, ['stage']);
    Object.keys(base.review).forEach(function (k) { base.review[k].due = txt(base.review[k].due); });
    Object.keys(base.seconds).forEach(function (k) { base.seconds[k] = num(base.seconds[k]); });
    if (base.pos.hash && !/^#\//.test(txt(base.pos.hash))) base.pos = {};
    return base;
  }

  var state, broken = false;
  try { state = normalize(JSON.parse(localStorage.getItem(KEY))); }
  catch (e) { state = empty(); broken = true; }

  /* meu-progresso/progresso.js: se for mais novo que o navegador (outro PC, dados limpos), ele vale */
  var arquivo = window.FA_ARQUIVO, doArquivo = false;
  if (isObj(arquivo) && arquivo.app === 'fluig-academy' && arquivo.version === VERSION && (String(arquivo.updatedAt || '') > state.updatedAt || (!state.updatedAt && !(state.pos && state.pos.hash)))) {
    try { if (state.updatedAt) localStorage.setItem(PREV, JSON.stringify(state)); } catch (e) {}
    state = normalize(arquivo); doArquivo = true;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  /* progresso trazido do index.html aberto direto */
  var trazido = location.protocol === 'http:' && /^#trazer=(.+)$/.exec(location.hash);
  if (trazido) {
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    try {
      var vindo = JSON.parse(decodeURIComponent(trazido[1]));
      var temAlgo = vindo.app === 'fluig-academy' && vindo.version === VERSION && (vindo.updatedAt || (vindo.pos && vindo.pos.hash));
      var aceitar = temAlgo && (!state.updatedAt || (String(vindo.updatedAt || '') > state.updatedAt &&
        window.confirm('Há progresso mais novo feito no index.html aberto direto. Trazer para cá?')));
      if (aceitar) {
        try { if (state.updatedAt) localStorage.setItem(PREV, JSON.stringify(state)); } catch (e) {}
        state = normalize(vindo);
        try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
      }
    } catch (e) {}
  }

  var S = FA.store = {
    fromFile: doArquivo,
    onsave: null,
    get state() { return state; },
    /* quiet: só a posição na tela mudou; não conta como progresso novo */
    save: function (quiet) {
      if (!quiet) state.updatedAt = new Date().toISOString();
      try { localStorage.setItem(KEY, JSON.stringify(state)); if (S.onsave) S.onsave(); return true; }
      catch (e) {
        if (!broken && FA.toast) FA.toast('Não foi possível salvar neste navegador. Exporte um backup em Configurações.', 'err');
        broken = true; return false;
      }
    },
    log: function (text) {
      state.activity.unshift({ date: new Date().toISOString(), text: text });
      state.activity.length = Math.min(state.activity.length, 200);
    },
    export: function () {
      return JSON.stringify(Object.assign({}, state, { exportedAt: new Date().toISOString() }), null, 2);
    },
    /* devolve {ok,error,data,summary} sem gravar nada */
    validate: function (text) {
      var d;
      try { d = JSON.parse(text); } catch (e) { return { ok: false, error: 'O arquivo não é um JSON válido.' }; }
      if (!isObj(d) || d.app !== 'fluig-academy') return { ok: false, error: 'Este arquivo não é um backup do DRE.dev Training Fluig.' };
      if (d.version !== VERSION) return { ok: false, error: 'Versão de backup não suportada: ' + d.version + ' (esperada ' + VERSION + ').' };
      var n = normalize(d);
      return { ok: true, data: n, summary: Object.keys(n.done).length + ' aulas concluídas, ' + n.notes.length + ' anotações' };
    },
    replace: function (data) {
      try { localStorage.setItem(PREV, JSON.stringify(state)); } catch (e) {}
      state = data; state.prefs.design = 2; return S.save();
    },
    hasPrevious: function () { try { return !!localStorage.getItem(PREV); } catch (e) { return false; } },
    restorePrevious: function () {
      try { state = normalize(JSON.parse(localStorage.getItem(PREV))); localStorage.removeItem(PREV); return S.save(); }
      catch (e) { return false; }
    },
    reset: function () {
      try { localStorage.setItem(PREV, JSON.stringify(state)); } catch (e) {}
      /* a aparência escolhida continua; sem "design" o app voltaria ao tema padrão na próxima abertura */
      var p = state.prefs; state = empty();
      ['theme', 'skin', 'design', 'motion', 'fontScale', 'sound'].forEach(function (k) { state.prefs[k] = p[k]; });
      return S.save();
    }
  };

  /* outra aba alterou os dados: recarrega o estado */
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY || !e.newValue) return;
    try { state = normalize(JSON.parse(e.newValue)); if (FA.render) FA.render(true); } catch (err) {}
  });
})();
