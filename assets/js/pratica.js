/* Prática: entrega do desafio com solução liberada depois, e exercícios que rodam na tela (simulação). */
(function () {
  var E = FA.esc;
  var P = FA.pratica = {};

  /* roda UM caso. Fica isolada porque o texto dela vai para o Web Worker (e o validar.js a usa também). */
  P.avaliar = function (dados) {
    var saida = [];
    var prelude = 'var __g = __globais || {};' +
      'function getValue(k) { return __g[k] === undefined ? null : __g[k]; }' +
      'var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };';
    /* toLocaleString e Intl usam espaço não separável ("R$\u00a05,50"): na tela é igual ao espaço comum */
    var texto = function (v) { return v === undefined ? 'undefined' : typeof v === 'string' ? v.replace(/[\u00a0\u202f]/g, ' ') : JSON.stringify(v); };
    dados.cases.forEach(function (c) {
      try {
        var fn = new Function('__globais', prelude + '\n' + dados.setup + '\n' + dados.code + '\n;' + c.run);
        var r = fn(c.global);
        var ok = typeof c.expect === 'boolean' ? r === c.expect : texto(r) === String(c.expect);
        saida.push({ ok: ok, got: texto(r) });
      } catch (e) {
        saida.push({ ok: false, got: (e && e.name ? e.name + ': ' + e.message : 'throw ' + e) });
      }
    });
    return saida;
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

  var mostra = function (v) { return v === '' ? '(vazio)' : String(v); };

  /* ---------- exercício na tela ---------- */
  P.laboratorio = function (l, s) {
    var g = FA.gabaritos[l.id], r = g && g.run;
    if (!r) return '';
    var key = 'run.' + l.id, code = s.checks[key] !== undefined ? s.checks[key] : r.starter;
    return '<div class="lab"><p>' + r.intro + '</p>' +
      '<div class="lab-grid"><div><label for="lab">Seu código</label>' +
      '<textarea id="lab" class="code-input" rows="14" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" data-input="run-code" data-key="' + l.id + '">' + E(code) + '</textarea>' +
      '<div class="lab-actions"><button type="button" class="btn primary" data-action="lab-run">▶ Executar</button> <button type="button" class="btn" data-action="lab-reset">Recomeçar</button></div>' +
      '<small class="hint">Tab recua a linha; Shift+Tab sai do campo. Não cole código de cliente nem dados reais: o texto é salvo no seu progresso.</small></div>' +
      '<div><p class="lab-titulo" id="labRes">Resultado esperado</p><ul class="lab-casos" aria-labelledby="labRes">' + r.cases.map(function (c) {
        return '<li><strong>' + E(c.nome) + '</strong><span>esperado: <code>' + E(mostra(c.expect)) + '</code></span><span class="obtido"></span></li>';
      }).join('') + '</ul><p class="lab-status" role="status"></p></div></div>' +
      '<p class="hint">Isto é uma <strong>simulação</strong> no navegador, não é o Fluig. Passar aqui não dispensa testar no LAB.</p></div>';
  };

  P.executar = function (l, box) {
    var r = FA.gabaritos[l.id].run, code = box.querySelector('.code-input').value;
    var status = box.querySelector('.lab-status'), itens = box.querySelectorAll('.lab-casos li');
    status.textContent = 'Executando…';
    rodar({ code: code, setup: r.setup, cases: r.cases }, function (res) {
      if (!box.isConnected) return;
      itens.forEach(function (li, i) {
        var c = res.casos && res.casos[i];
        li.className = c ? (c.ok ? 'ok' : 'bad') : '';
        li.querySelector('.obtido').innerHTML = c ? (c.ok ? '✓ obtido: ' : '✗ obtido: ') + '<code>' + E(mostra(c.got)) + '</code>' : '';
      });
      if (res.erro) { status.textContent = res.erro; return; }
      var certos = res.casos.filter(function (c) { return c.ok; }).length;
      var msg = certos === res.casos.length ? 'Todos os ' + certos + ' casos passaram. Agora teste no LAB.' : certos + ' de ' + res.casos.length + ' casos passaram.';
      if (r.server && P.usaES6(code)) msg += ' Atenção: há let, const, arrow ou crase. Em Fluig anterior ao 2.0, eventos e datasets só aceitam ES5.';
      if (r.server && /\.toLocaleString\s*\(|\bIntl\./.test(code)) msg += ' Atenção: toLocaleString com “pt-BR” funciona no navegador, mas no servidor do Fluig (Rhino) pode não formatar. Em evento ou dataset, monte o texto como no modelo.';
      status.textContent = msg;
      if (certos === res.casos.length) FA.game.sound('small');
    });
  };

  /* ---------- desafio: testar, entregar e só então ver a solução ---------- */
  P.liberada = function (id, s) { return !!(s.challenge[id] || s.checks['seen.' + id] || s.checks['peek.' + id]); };

  function solucao(l, g) {
    var texto = l.challenge.solution;
    if (g.model) texto = texto.replace(/<div class="code">[\s\S]*?<\/pre><\/div>/g, ''); // o modelo formatado substitui o resumido
    return '<div class="solucao"><h3>Solução esperada</h3>' + texto +
      (g.model ? FA.codeBlock(g.model, g.lang, 'modelo') : '') +
      (g.names.length ? '<h4>Nomes e funções recomendados</h4><ul>' + g.names.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="hint">Não precisa ficar igual. Compare: passa nos mesmos testes? Os nomes explicam o que fazem?</p></div>';
  }

  P.desafio = function (l, s) {
    var id = l.id, ch = l.challenge, g = FA.gabaritos[id], saved = s.challenge[id], livre = P.liberada(id, s);
    var texto = (saved && saved.text) || s.checks['draft.' + id] || '';
    var testes = g.tests.map(function (t, k) {
      var key = 'test.' + id + '.' + k;
      return '<li><label><input type="checkbox" data-input="check" data-key="' + key + '"' + (s.checks[key] ? ' checked' : '') + '><span>' + t + '</span></label></li>';
    }).join('');
    return '<p>' + ch.text + '</p>' +
      ch.hints.map(function (h, k) { return '<details data-help="' + id + '"><summary>Dica ' + (k + 1) + '</summary><p>' + h + '</p></details>'; }).join('') +
      '<h3>Como saber se deu certo</h3><p class="hint">Teste um por um e marque o que passou.</p><ul class="checks testes">' + testes + '</ul>' +
      '<div class="entrega' + (livre ? ' com-solucao' : '') + '"><div>' +
      '<label for="ch">Sua entrega: cole o código ou descreva o que configurou e o que aconteceu</label>' +
      '<textarea id="ch" class="code-input" rows="10" spellcheck="false" data-input="challenge-draft" data-key="' + id + '">' + E(texto) + '</textarea>' +
      '<small class="hint">Sem senhas, dados reais ou código de cliente.</small></div>' +
      (livre ? solucao(l, g) : '') + '</div>' +
      (saved ? '<p class="callout ok">✓ Desafio registrado' + (saved.noHelp ? ' sem ajuda' : '') + '</p><button type="button" class="btn" data-action="challenge-undo">Reabrir</button>'
        : '<div class="lab-actions"><button type="button" class="btn primary" data-action="challenge-done">' + (livre ? 'Registrar desafio feito' : 'Entregar e ver a solução') + '</button>' +
          (livre ? '' : ' <button type="button" class="btn" data-action="challenge-peek">Travei, quero ver</button>') + '</div>' +
          '<small class="hint">' + (livre ? 'Mínimo de 40 caracteres e todos os testes marcados.' : 'A solução abre quando você marcar todos os testes e escrever ao menos 40 caracteres.') + '</small>');
  };
})();
