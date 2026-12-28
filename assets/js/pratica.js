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
      try { ok = !!(doc ? c.teste(doc) : c.teste ? c.teste(limpo) : c.re.test(limpo)); } catch (e) {}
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
  function editor(id, arquivo, lang, code, starter) {
    return '<div class="vsc" data-lang="' + lang + '"><div class="vsc-tabs"><span class="vsc-tab"><b aria-hidden="true">' + E(TIPOS[lang][0]) + '</b>' + arquivo + '</span></div>' +
      '<div class="vsc-body">' + corpoDoEditor(id, lang, code, starter) + '</div>' +
      '<div class="vsc-status" aria-hidden="true"><span class="vsc-pos">Ln 1, Col 1</span><span>Espaços: 4</span><span>UTF-8</span><span>' + TIPOS[lang][1] + '</span></div></div>';
  }
  /* nas aulas de JavaScript o nome da função já vem pronto: só o miolo é editável */
  var mascarar = function (code) { return code.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, function (x) { return x.replace(/[^\n]/g, ' '); }); };
  /* o que está dentro de "function nome(...) { }"; null se a função não aparecer no texto */
  P.miolo = function (code, nome) {
    var limpo = mascarar(code), m = new RegExp('function\\s+' + nome + '\\s*\\([^)]*\\)\\s*\\{').exec(limpo);
    if (!m) return null;
    var ini = m.index + m[0].length, abertas = 1, i = ini;
    for (; i < limpo.length; i++) {
      if (limpo[i] === '{') abertas++;
      else if (limpo[i] === '}' && !--abertas) break;
    }
    return code.slice(ini, i).replace(/^[ \t]*\n/, '').replace(/\s+$/, '');
  };
  /* separa o esqueleto em linhas fixas e miolos editáveis */
  P.partes = function (starter) {
    var partes = [], corpo = null, nome = '';
    starter.split('\n').forEach(function (linha) {
      var m = /^function\s+(\w+)/.exec(linha);
      if (corpo === null && m) { nome = m[1]; partes.push({ fixa: linha }); corpo = []; }
      else if (corpo !== null && linha === '}') { partes.push({ nome: nome, corpo: corpo.join('\n') }, { fixa: linha }); corpo = null; }
      else if (corpo !== null) corpo.push(linha);
      else partes.push({ fixa: linha });
    });
    return partes;
  };
  P.montar = function (partes, corpos) {
    var i = 0;
    return partes.map(function (p) { return p.fixa !== undefined ? p.fixa : corpos[i++]; }).join('\n');
  };
  function numerar(vsc) {
    var n = 0;
    vsc.querySelectorAll('.vsc-linha').forEach(function (bloco) {
      var t = bloco.querySelector('textarea'), qtd = t ? t.value.split('\n').length : 1;
      bloco.querySelector('.vsc-nums').textContent = Array.apply(null, Array(qtd)).map(function () { return ++n; }).join('\n');
    });
  }
  function area(lang, texto, atributos) {
    return '<div class="vsc-linha"><pre class="vsc-nums" aria-hidden="true"></pre><div class="vsc-area">' +
      '<pre class="vsc-hl" aria-hidden="true">' + (atributos ? colorir(texto, lang) : FA.highlight(texto || ' ', lang)) + '</pre>' +
      (atributos ? '<textarea class="code-input vsc-input" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" ' + atributos + '>' + E(texto) + '</textarea>' : '') + '</div></div>';
  }
  function corpoDoEditor(id, lang, code, starter) {
    if (lang !== 'js') return area(lang, code, 'id="ch" aria-label="Seu código" data-input="challenge-draft" data-key="' + id + '"');
    var partes = P.partes(starter), corpos = [];
    var html = partes.map(function (p) {
      if (p.fixa !== undefined) return area(lang, p.fixa).replace('vsc-linha', 'vsc-linha fixa');
      var salvo = P.miolo(code, p.nome), texto = salvo === null || !salvo.trim() ? p.corpo : salvo;
      corpos.push(texto);
      return area(lang, texto, 'aria-label="Lógica da função ' + p.nome + '" data-parte="' + p.nome + '" placeholder="    // escreva a lógica aqui"');
    }).join('');
    return html + '<textarea id="ch" hidden data-input="challenge-draft" data-key="' + id + '">' + E(P.montar(partes, corpos)) + '</textarea>';
  }
  /* junta os miolos no campo escondido, que é o que o app salva e confere */
  function sincronizar(vsc) {
    var ch = vsc.querySelector('#ch[hidden]');
    if (!ch) return;
    var partes = P.partes(FA.gabaritos[ch.getAttribute('data-key')].run.starter);
    ch.value = P.montar(partes, Array.prototype.map.call(vsc.querySelectorAll('textarea[data-parte]'), function (t) { return t.value; }));
    ch.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function posicao(t) {
    var antes = t.value.slice(0, t.selectionStart).split('\n');
    var acima = 0;
    Array.prototype.some.call(t.closest('.vsc').querySelectorAll('.vsc-linha'), function (b) {
      if (b.contains(t)) return true;
      var x = b.querySelector('textarea'); acima += x ? x.value.split('\n').length : 1; return false;
    });
    t.closest('.vsc').querySelector('.vsc-pos').textContent = 'Ln ' + (acima + antes.length) + ', Col ' + (antes[antes.length - 1].length + 1);
  }
  var doEditor = function (e) { return e.target.classList && e.target.classList.contains('vsc-input'); };
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('input', function (e) {
      if (!doEditor(e)) return;
      var t = e.target, box = t.closest('.vsc');
      t.parentNode.querySelector('.vsc-hl').innerHTML = colorir(t.value, box.getAttribute('data-lang'));
      numerar(box);
      posicao(t);
      if (t.hasAttribute('data-parte')) sincronizar(box);
    });
    /* colou a função inteira? fica só o miolo, porque o nome já está escrito */
    document.addEventListener('paste', function (e) {
      if (!doEditor(e) || !e.target.hasAttribute('data-parte') || !e.clipboardData) return;
      var miolo = P.miolo(e.clipboardData.getData('text').replace(/\r/g, ''), e.target.getAttribute('data-parte'));
      if (miolo === null) return;
      e.preventDefault();
      e.target.value = miolo;
      e.target.dispatchEvent(new Event('input', { bubbles: true }));
      FA.toast('Colado só o conteúdo da função: o nome já está escrito.');
    });
    P.numerarTudo = function () { document.querySelectorAll('.vsc').forEach(numerar); };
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
    if (res.intl) msg += ' Atenção: no servidor do Fluig (evento ou dataset) o Intl não existe e o toLocaleString pode não formatar.';
    return msg;
  }
  /* aviso antes de mostrar a solução sem ter acertado */
  function espiar() {
    return '<div class="espiar"><button type="button" class="btn" data-action="peek-ask">Ver a solução</button>' +
      '<div class="aviso" hidden><p><strong>Tem certeza?</strong> Se abrir agora, o desafio conta como feito com ajuda e rende menos XP.</p>' +
      '<div class="lab-actions"><button type="button" class="btn primary" data-action="challenge-peek">Mostrar a solução</button><button type="button" class="btn" data-action="peek-cancel">Continuar tentando</button></div></div></div>';
  }
  function solucao(l, g, passo) { return bloco(passo, 'Como poderia ter ficado', solucaoCorpo(l, g), 'solucao'); }
  function solucaoCorpo(l, g) {
    var texto = l.challenge.solution;
    if (g.model) texto = texto.replace(/<div class="code">[\s\S]*?<\/pre><\/div>/g, ''); // o modelo formatado substitui o resumido
    return texto +
      (g.model ? FA.codeBlock(g.model, g.lang, (g.run && g.run.arquivo) || 'modelo') : '') +
      (g.servidor ? '<h4>No servidor (evento ou dataset)</h4>' + FA.codeBlock(g.servidor, g.lang, 'versão para o Rhino') : '') +
      (g.names.length ? '<h4>Nomes e funções recomendados</h4><ul>' + g.names.map(function (n) { return '<li>' + n + '</li>'; }).join('') + '</ul>' : '') +
      '<p class="hint">Não precisa ficar igual. Compare: passa nos mesmos testes? Os nomes explicam o que fazem?</p>';
  }
  /* ---------- layout novo (piloto): depois de validado, vale para toda aula com código ---------- */
  var NOVO = { j04: true };
  var SVG = function (d) { return '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var IC = {
    dica: SVG('<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.300 1 2.100V18h6v-1.200c0-.8.4-1.600 1-2.100A7 7 0 0 0 12 2z"/>'),
    codigo: SVG('<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'),
    teste: SVG('<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11"/>'),
    ideia: SVG('<path d="M12 3l2.6 5.3 5.9.9-4.200 4.100 1 5.800L12 16.400 6.700 19.100l1-5.800L3.500 9.200l5.900-.9z"/>'),
    ok: SVG('<path d="M5 12.5 10 17l9-10"/>'),
    nao: SVG('<path d="M6 6l12 12M18 6 6 18"/>'),
    info: SVG('<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>'),
    copiar: SVG('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/>')
  };
  function cartao(icone, titulo, sub, corpo, selo, classe) {
    return '<section class="cartao' + (classe ? ' ' + classe : '') + '"><header><span class="cartao-ico">' + icone + '</span><div><h3>' + titulo + '</h3>' +
      (sub ? '<p>' + sub + '</p>' : '') + '</div>' + (selo || '') + '</header>' + corpo + '</section>';
  }
  function conferenciaNova(l, s) {
    var id = l.id, run = FA.gabaritos[id].run, res = P.ultimo[id], saved = s.challenge[id], livre = P.liberada(id, s);
    var feitos = res && res.casos ? res.casos.filter(function (c) { return c.ok; }).length : 0;
    var total = run.cases.length, passou = !!(res && res.passou), falhou = !!(res && !res.passou), pct = Math.round(feitos / total * 100);
    var estado = passou || (!res && saved) ? 'ok' : falhou ? 'bad' : 'espera';
    /* o mesmo erro em todos os casos é um erro no código: aparece uma vez só, no placar */
    var quebrou = '';
    if (falhou && res.casos && res.casos.length && res.casos.every(function (c) { return !c.ok && c.got === res.casos[0].got && /^\w*Error\b/.test(c.got); })) quebrou = res.casos[0].got;
    var titulo = passou ? 'Todos os testes passaram!' : falhou ? (res.erro || quebrou ? 'O código não executou' : 'Ainda não passou') : saved ? 'Desafio registrado' : 'Pronto para conferir';
    var texto = passou ? 'Passou nos ' + total + ' casos. Desafio registrado' + (saved && saved.noHelp ? ' sem ajuda' : '') + '. Agora teste no LAB.'
      : falhou ? (res.erro || (quebrou ? 'Há um erro de escrita no código (' + quebrou + '). Confira parênteses, chaves, vírgulas e aspas.' : 'Veja nos cartões o que veio diferente, ajuste e confira de novo.'))
        : saved ? 'Clique em Conferir para rodar os testes de novo.' : 'Escreva a lógica e clique em Conferir meu código.';
    var avisos = [];
    if (res && res.es6) avisos.push('há let, const, arrow ou crase. Em Fluig anterior ao 2.0, eventos e datasets só aceitam ES5.');
    if (res && res.intl) avisos.push('no navegador funciona, mas no servidor do Fluig (evento ou dataset) o Intl não existe e o toLocaleString pode não formatar.');
    var placar = '<div class="placar ' + estado + '"><span class="placar-ico">' + (estado === 'bad' ? IC.nao : IC.ok) + '</span>' +
      '<div class="placar-txt" role="status"><strong class="lab-status">' + E(titulo) + '</strong><span>' + E(texto) + '</span></div>' +
      '<div class="medidor"><span><b>Progresso dos testes</b><em>' + feitos + ' de ' + total + '</em></span><i><u style="width:' + pct + '%"></u></i></div></div>' +
      avisos.map(function (a) { return '<p class="alerta">' + IC.info + '<span><b>Atenção:</b> ' + E(a) + '</span></p>'; }).join('');
    var cards = '<ul class="casos">' + run.cases.map(function (c, i) {
      var r = res && res.casos && res.casos[i], cls = r ? (r.ok ? 'ok' : 'bad') : 'espera';
      var obtido = !r ? '—' : quebrou ? 'não executou' : r.got === '' ? '(vazio)' : r.got;
      return '<li class="' + cls + '"><div class="caso-topo"><strong>' + E(c.nome) + '</strong>' +
        '<span>' + (r ? (r.ok ? 'Aprovado' : 'Revisar') : 'Aguardando') + '</span></div>' +
        '<dl><div class="esperado"><dt>Esperado</dt><dd>' + E(mostra(c.expect)) + '</dd></div>' +
        '<div class="obtido"><dt>Obtido</dt><dd>' + E(obtido) + '</dd></div></dl></li>';
    }).join('') + '</ul>';
    return cartao(IC.teste, 'Conferência', 'O seu resultado ao lado do esperado.', placar + cards + (!livre && (falhou || s.checks['fail.' + id]) ? espiar() : ''), '', estado) +
      (livre ? cartao(IC.ideia, 'Como poderia ter ficado', 'Uma forma de resolver. A sua pode ser diferente.', solucaoCorpo(l, FA.gabaritos[id])) : '');
  }
  function desafioNovo(l, s) {
    var id = l.id, ch = l.challenge, g = FA.gabaritos[id], saved = s.challenge[id];
    var escrito = (saved && saved.text) || s.checks['draft.' + id] || s.checks['run.' + id] || '';
    var dicas = ch.hints.map(function (h, k) {
      return '<details data-help="' + id + '"><summary><span class="dica-ico">' + IC.dica + '</span><span><strong>Dica ' + (k + 1) + '</strong><small>Clique para ver</small></span></summary><p>' + h + '</p></details>';
    }).join('');
    var janela = editor(id, g.run.arquivo, g.lang, escrito || g.run.starter, g.run.starter)
      .replace('<div class="vsc-tabs">', '<div class="vsc-tabs"><span class="vsc-bolas" aria-hidden="true"><i></i><i></i><i></i></span>')
      .replace('</span></div><div class="vsc-body">', '</span><button type="button" class="vsc-copiar" data-copiar title="Copiar código" aria-label="Copiar código">' + IC.copiar + '</button></div><div class="vsc-body">');
    return '<div class="desafio v2"><p class="enunciado">' + ch.text + '</p><div class="dicas">' + dicas + '</div>' +
      cartao(IC.codigo, 'Seu código', E(g.run.nota) + ' O nome já está escrito: digite só a lógica.', janela +
        '<div class="rodape"><button type="button" class="btn primary" data-action="ch-run">▶ Conferir meu código</button>' +
        '<small class="hint">Ctrl+Enter confere · Tab recua · Sem código de cliente nem dados reais</small></div>') +
      '<div class="apos">' + P.depois(l, s) + '</div></div>';
  }
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-copiar]');
    if (!b) return;
    var texto = b.closest('.vsc').querySelector('#ch').value;
    var ok = function () { FA.toast('Código copiado.'); };
    var antigo = function () {
      var t = document.createElement('textarea'); t.value = texto; document.body.appendChild(t); t.select();
      var deu = document.execCommand('copy'); t.remove();
      if (deu) ok(); else FA.toast('Selecione o código e use Ctrl+C.', 'err');
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texto).then(ok, antigo); else antigo();
  });

  /* conferência e solução: redesenhadas sozinhas, sem mexer no editor de quem está digitando */
  P.depois = function (l, s) {
    if (NOVO[l.id]) return conferenciaNova(l, s);
    var id = l.id, g = FA.gabaritos[id], res = P.ultimo[id], saved = s.challenge[id], livre = P.liberada(id, s);
    var falhou = !!s.checks['fail.' + id] || !!(res && !res.passou);
    return bloco(2, 'Conferência', '<p class="lab-status' + (res && res.passou ? ' ok' : '') + '" role="status">' + E(mensagem(res, saved)) + '</p>' + casos(g.run, res) +
      (!livre && falhou ? espiar() : '')) + (livre ? solucao(l, g, 3) : '');
  };

  P.desafio = function (l, s) {
    if (NOVO[l.id]) return desafioNovo(l, s);
    var id = l.id, ch = l.challenge, g = FA.gabaritos[id], saved = s.challenge[id], livre = P.liberada(id, s);
    var escrito = (saved && saved.text) || s.checks['draft.' + id] || s.checks['run.' + id] || '';
    var topo = '<div class="desafio"><p class="enunciado">' + ch.text + '</p><div class="dicas">' +
      ch.hints.map(function (h, k) { return '<details data-help="' + id + '"><summary>Dica ' + (k + 1) + '</summary><p>' + h + '</p></details>'; }).join('') + '</div>';

    if (g.run) {
      return topo + bloco(1, 'Seu código', '<p class="nota">' + E(g.run.nota) + (g.lang === 'js' ? ' <strong>O nome da função já está escrito: digite só a lógica.</strong>' : '') + '</p>' + editor(id, g.run.arquivo, g.lang, escrito || g.run.starter, g.run.starter) +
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
