/* Prática: desafio com conferência automática do código e solução liberada depois. */
(function () {
  var E = FA.esc;
  var P = FA.pratica = { ultimo: {} };

  /* roda os casos em JavaScript. Fica isolada porque o texto dela vai para o Web Worker (e o validar.js a usa também). */
  P.avaliar = function (dados) {
    var saida = [];
    var prelude = 'var __g = __globais || {};' +
      'function getValue(k) { return __g[k] === undefined ? null : __g[k]; }' +
      'var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };';
    /* toLocaleString e Intl usam espaço não separável ("R$\u00a05,50"): na tela é igual ao espaço comum */
    var texto = function (v) { return v === undefined ? 'undefined' : typeof v === 'string' ? v.replace(/[\u00a0\u202f]/g, ' ') : JSON.stringify(v); };
    dados.cases.forEach(function (c) {
      try {
        var fn = new Function('__globais', prelude + '\n' + (dados.setup || '') + '\n' + dados.code + '\n;' + c.run);
        var r = fn(c.global);
        var ok = typeof c.expect === 'boolean' ? r === c.expect : texto(r) === String(c.expect);
        saida.push({ ok: ok, got: texto(r) });
      } catch (e) {
        saida.push({ ok: false, got: (e && e.name ? e.name + ': ' + e.message : 'throw ' + e) });
      }
    });
    return saida;
  };
  /* SQL e HTML não são executados: a conferência olha a estrutura */
  P.avaliarEstrutura = function (code, run) {
    var doc = run.lang === 'html' ? new DOMParser().parseFromString(code, 'text/html') : null;
    var limpo = doc ? '' : String(code).replace(/\/\*[\s\S]*?\*\/|--[^\n]*/g, ' ');
    return run.cases.map(function (c) {
      var ok = false;
      try { ok = !!(doc ? c.teste(doc) : c.re.test(limpo)); } catch (e) {}
      return { ok: ok, got: ok ? 'presente' : 'não encontrado' };
    });
  };
  /* Fluig anterior ao 2.0 não aceita ES6 em evento e dataset */
  P.usaES6 = function (code) {
    var limpo = String(code).replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, '""');
    return /(^|[^.\w$])(let|const)\s+[\w$\[{]|=>|`/.test(limpo);
  };

  /* executa em um Worker: sem acesso à página e com limite de tempo (laço infinito não trava o site) */
  function rodar(dados, fim) {
    var url, w, relogio;
    var acabar = function (r) { clearTimeout(relogio); if (w) w.terminate(); if (url) URL.revokeObjectURL(url); fim(r); };
    try {
      url = URL.createObjectURL(new Blob(['self.fetch = self.XMLHttpRequest = self.WebSocket = self.importScripts = undefined;' +
        'var avaliar = ' + P.avaliar.toString() + ';self.onmessage = function (e) { self.postMessage(avaliar(e.data)); };'], { type: 'text/javascript' }));
      w = new Worker(url);
    } catch (e) { acabar({ erro: 'Este navegador não permitiu executar o código. Abra o site publicado ou o servidor local.' }); return; }
    w.onmessage = function (e) { acabar({ casos: e.data }); };
    w.onerror = function (e) { e.preventDefault(); acabar({ erro: 'Não foi possível executar: ' + e.message }); };
    relogio = setTimeout(function () { acabar({ erro: 'O código demorou demais. Confira se há um laço que nunca termina.' }); }, 2500);
    w.postMessage(dados);
  }
  P.executar = function (id, code, fim) {
    var r = FA.gabaritos[id].run;
    var entregar = function (res) {
      if (res.casos) res.passou = res.casos.every(function (c) { return c.ok; });
      res.es6 = r.server && P.usaES6(code);
      res.intl = r.server && /\.toLocaleString\s*\(|\bIntl\./.test(code);
      P.ultimo[id] = res; fim(res);
    };
    if (r.lang === 'html' || r.lang === 'sql') entregar({ casos: P.avaliarEstrutura(code, r) });
    else rodar({ code: code, setup: r.setup, cases: r.cases.map(function (c) { return { run: c.run, expect: c.expect, global: c.global }; }) }, entregar);
  };

  /* ---------- editor com cara de VS Code ----------
     O texto é digitado em um textarea transparente; atrás dele um <pre> mostra o mesmo texto colorido. */
  var TIPOS = { js: ['JS', 'JavaScript (ES5)'], html: ['<>', 'HTML'], sql: ['SQL', 'SQL'] };
  var colorir = function (code, lang) { return FA.highlight(code, lang) + '\n '; };
  var numeros = function (code) { return code.split('\n').map(function (_, i) { return i + 1; }).join('\n'); };
  function editor(id, arquivo, lang, code) {
    return '<div class="vsc" data-lang="' + lang + '"><div class="vsc-tabs"><span class="vsc-tab"><b aria-hidden="true">' + E(TIPOS[lang][0]) + '</b>' + arquivo + '</span></div>' +
      '<div class="vsc-body"><pre class="vsc-nums" aria-hidden="true">' + numeros(code) + '</pre><div class="vsc-area">' +
      '<pre class="vsc-hl" aria-hidden="true">' + colorir(code, lang) + '</pre>' +
      '<textarea id="ch" class="code-input vsc-input" aria-label="Seu código" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" data-input="challenge-draft" data-key="' + id + '">' + E(code) + '</textarea></div></div>' +
      '<div class="vsc-status" aria-hidden="true"><span class="vsc-pos">Ln 1, Col 1</span><span>Espaços: 4</span><span>UTF-8</span><span>' + TIPOS[lang][1] + '</span></div></div>';
  }
  function posicao(t) {
    var antes = t.value.slice(0, t.selectionStart).split('\n');
    t.closest('.vsc').querySelector('.vsc-pos').textContent = 'Ln ' + antes.length + ', Col ' + (antes[antes.length - 1].length + 1);
  }
  var doEditor = function (e) { return e.target.classList && e.target.classList.contains('vsc-input'); };
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('input', function (e) {
      if (!doEditor(e)) return;
      var t = e.target, box = t.closest('.vsc');
      box.querySelector('.vsc-hl').innerHTML = colorir(t.value, box.getAttribute('data-lang'));
      box.querySelector('.vsc-nums').textContent = numeros(t.value);
      posicao(t);
    });
    ['keyup', 'click', 'focusin'].forEach(function (ev) { document.addEventListener(ev, function (e) { if (doEditor(e)) posicao(e.target); }); });
    /* o textarea acompanha o tamanho do texto; quem rola é a caixa de fora */
    document.addEventListener('scroll', function (e) { if (doEditor(e)) e.target.scrollTop = e.target.scrollLeft = 0; }, true);
    document.addEventListener('keydown', function (e) {
      if (!doEditor(e) || e.key !== 'Enter' || e.altKey || e.shiftKey) return;
      var t = e.target;
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) { t.closest('.desafio').querySelector('[data-action="ch-run"]').click(); return; }
      var linha = t.value.slice(0, t.selectionStart).split('\n').pop();
      var recuo = /^ */.exec(linha)[0] + (/[{[(]\s*$/.test(linha) ? '    ' : '');
      t.setRangeText('\n' + recuo, t.selectionStart, t.selectionEnd, 'end');
      t.dispatchEvent(new Event('input', { bubbles: true }));
    });
  }

  /* ---------- desafio ---------- */
  P.liberada = function (id, s) { return !!(s.challenge[id] || s.checks['seen.' + id] || s.checks['peek.' + id]); };
  var mostra = function (v) { return v === '' ? '(vazio)' : v === undefined ? 'presente' : String(v); };
  function bloco(passo, titulo, corpo, classe) {
    return '<section class="bloco' + (classe ? ' ' + classe : '') + '"><h3><span class="passo">' + passo + '</span>' + titulo + '</h3>' + corpo + '</section>';
  }
  function casos(run, res) {
    return '<ul class="lab-casos">' + run.cases.map(function (c, i) {
      var r = res && res.casos && res.casos[i];
      return '<li class="' + (r ? (r.ok ? 'ok' : 'bad') : '') + '"><strong>' + E(c.nome) + '</strong><span>esperado: <code>' + E(mostra(c.expect)) + '</code></span>' +
        (r ? '<span>' + (r.ok ? '✓' : '✗') + ' obtido: <code>' + E(r.got === '' ? '(vazio)' : r.got) + '</code></span>' : '') + '</li>';
    }).join('') + '</ul>';
  }
  function mensagem(res, saved) {
    if (!res) return saved ? '✓ Desafio registrado. Pode conferir de novo quando quiser.' : 'Ainda não conferido.';
    if (res.erro) return res.erro;
    var certos = res.casos.filter(function (c) { return c.ok; }).length;
    var msg = res.passou ? 'Passou nos ' + certos + ' casos. Desafio registrado' + (saved && saved.noHelp ? ' sem ajuda' : '') + '. Agora teste no LAB.'
      : certos + ' de ' + res.casos.length + ' casos passaram. Ajuste o código e confira de novo.';
    if (res.es6) msg += ' Atenção: há let, const, arrow ou crase. Em Fluig anterior ao 2.0, eventos e datasets só aceitam ES5.';
    if (res.intl) msg += ' Atenção: Intl e toLocaleString funcionam no navegador, mas no servidor do Fluig (Rhino) podem não formatar.';
    return msg;
  }
  /* aviso antes de mostrar a solução sem ter acertado */
  function espiar() {
    return '<div class="espiar"><button type="button" class="btn" data-action="peek-ask">Ver a solução</button>' +
      '<div class="aviso" hidden><p><strong>Tem certeza?</strong> Se abrir agora, o desafio conta como feito com ajuda e rende menos XP.</p>' +
      '<div class="lab-actions"><button type="button" class="btn primary" data-action="challenge-peek">Mostrar a solução</button><button type="button" class="btn" data-action="peek-cancel">Continuar tentando</button></div></div></div>';
  }
  function solucao(l, g, passo) {
    var texto = l.challenge.solution;
    if (g.model) texto = texto.replace(/<div class="code">[\s\S]*?<\/pre><\/div>/g, ''); // o modelo formatado substitui o resumido
    return bloco(passo, 'Como poderia ter ficado', texto +
      (g.model ? FA.codeBlock(g.model, g.lang, (g.run && g.run.arquivo) || 'modelo') : '') +
      (g.names.length ? '<h4>Nomes e funções recomendados</h4><ul>' + g.names.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="hint">Não precisa ficar igual. Compare: passa nos mesmos testes? Os nomes explicam o que fazem?</p>', 'solucao');
  }
  /* conferência e solução: redesenhadas sozinhas, sem mexer no editor de quem está digitando */
  P.depois = function (l, s) {
    var id = l.id, g = FA.gabaritos[id], res = P.ultimo[id], saved = s.challenge[id], livre = P.liberada(id, s);
    var falhou = !!s.checks['fail.' + id] || !!(res && !res.passou);
    return bloco(2, 'Conferência', '<p class="lab-status' + (res && res.passou ? ' ok' : '') + '" role="status">' + E(mensagem(res, saved)) + '</p>' + casos(g.run, res) +
      (!livre && falhou ? espiar() : '')) + (livre ? solucao(l, g, 3) : '');
  };

  P.desafio = function (l, s) {
    var id = l.id, ch = l.challenge, g = FA.gabaritos[id], saved = s.challenge[id], livre = P.liberada(id, s);
    var escrito = (saved && saved.text) || s.checks['draft.' + id] || s.checks['run.' + id] || '';
    var topo = '<div class="desafio"><p class="enunciado">' + ch.text + '</p><div class="dicas">' +
      ch.hints.map(function (h, k) { return '<details data-help="' + id + '"><summary>Dica ' + (k + 1) + '</summary><p>' + h + '</p></details>'; }).join('') + '</div>';

    if (g.run) {
      return topo + bloco(1, 'Seu código', '<p class="nota">' + E(g.run.nota) + '</p>' + editor(id, g.run.arquivo, g.lang, escrito || g.run.starter) +
        '<div class="lab-actions"><button type="button" class="btn primary" data-action="ch-run">▶ Conferir meu código</button></div>' +
        '<small class="hint">Tab recua a linha; Shift+Tab sai do campo; Ctrl+Enter confere. Não cole código de cliente nem dados reais. A conferência é uma simulação.</small>') +
        '<div class="apos">' + P.depois(l, s) + '</div></div>';
    }

    var testes = g.tests.map(function (t, k) {
      var key = 'test.' + id + '.' + k;
      return '<li><label><input type="checkbox" data-input="check" data-key="' + key + '"' + (s.checks[key] ? ' checked' : '') + '><span>' + t + '</span></label></li>';
    }).join('');
    return topo + bloco(1, 'Como saber se deu certo', '<p class="nota">Aqui não há código para conferir sozinho. Teste no ambiente e marque o que passou.</p><ul class="checks testes">' + testes + '</ul>') +
      bloco(2, 'Sua entrega', '<label for="ch">Descreva o que você configurou e o que aconteceu</label>' +
        '<textarea id="ch" rows="6" data-input="challenge-draft" data-key="' + id + '">' + E(escrito) + '</textarea>' +
        '<small class="hint">Sem senhas ou dados reais.</small>' +
        (saved ? '<p class="callout ok">✓ Desafio registrado' + (saved.noHelp ? ' sem ajuda' : '') + '</p><div class="lab-actions"><button type="button" class="btn" data-action="challenge-undo">Reabrir</button></div>'
          : '<div class="lab-actions"><button type="button" class="btn primary" data-action="challenge-done">' + (livre ? 'Registrar desafio feito' : 'Entregar e ver a solução') + '</button></div>' +
            (livre ? '' : '<small class="hint">Marque todos os testes e escreva ao menos 40 caracteres.</small>' + espiar()))) +
      (livre ? solucao(l, g, 3) : '') + '</div>';
  };
})();
