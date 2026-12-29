/* Como saber se fez certo: critérios de teste, modelo esperado e exercícios que rodam na tela.
   ok    = sinal de que o exercício guiado deu certo
   tests = o que testar antes de entregar o desafio
   model = código ou estrutura esperada (aparece só depois da entrega)
   names = nomes e funções recomendados, e o porquê */
(function () {
  var G = FA.gabaritos = {};
  var def = function (id, ok, tests, names, model, lang) { G[id] = { ok: ok, tests: tests, names: names || [], model: model || '', lang: lang || 'js' }; };

  def('j01', 'Você consegue explicar com as suas palavras para que serve cada área que achou no portal.',
    ['O desenho tem campos, responsável por etapa e pelo menos uma lista consultada', 'A regra de servidor continua valendo mesmo se alguém mexer na tela', 'Outra pessoa entende o fluxo só olhando o papel'],
    ['Separe <strong>regra</strong> (servidor, não pode ser burlada) de <strong>ajuda de tela</strong> (navegador, só facilita).']);
  def('j14', 'O formulário exportado aparece na área de Documentos do Fluig, e o servidor LAB aparece na aba Fluig Servers.',
    ['O campo novo aparece ao abrir o formulário no portal', 'A versão do formulário aumentou', 'Sei dizer quando usar “Manter versão atual” e quando criar nova'],
    ['Servidor com nome que diz o ambiente (<code>LAB</code>, <code>HOM</code>, <code>PRD</code>), para não exportar no lugar errado.']);
  def('j02', 'O projeto ACADEMY abre no Eclipse, o servidor está cadastrado e o VS Code sugere <code>DatasetFactory</code> ao digitar.',
    ['O roteiro tem pelo menos 4 verificações', 'Executei o roteiro uma vez do começo ao fim', 'O roteiro obriga a conferir o servidor de destino antes de exportar'],
    ['Escreva o roteiro como perguntas de sim ou não: é mais difícil pular uma.']);
  def('j03', 'O preview mostra os campos alinhados no computador e empilhados na largura de celular.',
    [],
    ['<code>dataEntrega</code> e <code>localEntrega</code>: nome em camelCase, igual em <code>id</code> e <code>name</code>.', '<code>label for</code> ligado ao <code>id</code>.'],
    '<div class="panel panel-default">\n  <div class="panel-heading"><h3 class="panel-title">Entrega</h3></div>\n  <div class="panel-body">\n    <div class="row">\n      <div class="form-group col-md-4">\n        <label for="dataEntrega">Data desejada</label>\n        <input type="date" class="form-control" id="dataEntrega" name="dataEntrega">\n      </div>\n      <div class="form-group col-md-8">\n        <label for="localEntrega">Local</label>\n        <input type="text" class="form-control" id="localEntrega" name="localEntrega">\n      </div>\n    </div>\n  </div>\n</div>', 'html');
  def('j04', 'No Console, <code>"10" + 5</code> dá <code>"105"</code> e <code>Number("10") + 5</code> dá <code>15</code>, e você sabe explicar a diferença.',
    [],
    ['<code>paraMoeda</code>: verbo que diz o resultado.'],
    'function paraMoeda(numero) {\n    var formato = new Intl.NumberFormat("pt-BR", {\n        style: "currency",\n        currency: "BRL"\n    });\n\n    return formato.format(Number(numero) || 0);\n}');
  /* testado no Fluig: o motor do servidor (Rhino) não tem Intl */
  G.j04.servidor = 'function paraMoeda(numero) {\n    var partes = (Number(numero) || 0).toFixed(2).split(".");\n    var milhar = partes[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".");\n\n    return "R$ " + milhar + "," + partes[1];\n}';
  def('j05', 'O erro proposital apareceu no Console com arquivo e linha, e sumiu depois da correção.',
    ['Anotei a mensagem exata dos dois erros', 'Sei dizer qual veio do servidor e qual do navegador', 'Os dois erros foram corrigidos e testei de novo'],
    ['Registre sempre nesta ordem: <strong>mensagem exata, onde apareceu, causa, correção</strong>.']);
  def('j06', 'O registro criado aparece no dataset do formulário com <code>solicitante</code> e <code>dataAbertura</code> preenchidos.',
    [],
    ['Evento <code>displayFields(form, customHTML)</code>.', '<code>form.getFormMode()</code> devolve <code>ADD</code>, <code>MOD</code> ou <code>VIEW</code>.', 'Id <code>avisoConsulta</code> no aviso: mais simples do que injetar script.'],
    '// no HTML: <div id="avisoConsulta" class="alert alert-info">Somente consulta</div>\nfunction displayFields(form, customHTML) {\n    form.setVisibleById("avisoConsulta", form.getFormMode() == "VIEW");\n}');
  def('j07', 'Em cada atividade, só os campos previstos na sua matriz aparecem e podem ser editados.',
    [],
    ['<code>displayFields</code> cuida do que <strong>aparece</strong>; <code>enableFields</code> cuida do que <strong>se edita</strong>.', 'Guarde o número da atividade em uma variável com nome: <code>var APROVACAO = 5;</code>'],
    'function displayFields(form, customHTML) {\n    var atividade = getValue("WKNumState"); // 5 = aprovação (use o número do seu diagrama)\n    form.setVisibleById("painelAprovacao", atividade == 5 || form.getValue("parecer") != "");\n}\n\nfunction enableFields(form) {\n    form.setEnabled("parecer", getValue("WKNumState") == 5);\n}');
  def('j08', 'O envio é bloqueado com mensagem clara nos cenários errados, mesmo que você altere o HTML pelo F12.',
    [],
    ['Evento <code>validateForm(form)</code>: a regra fica no servidor.', 'Bloqueie com <code>throw</code> e uma mensagem que diz o que fazer.', 'Datas no formato <code>yyyy-MM-dd</code> podem ser comparadas como texto.'],
    'function validateForm(form) {\n    var urgencia = String(form.getValue("urgencia"));\n    var dataDesejada = String(form.getValue("dataDesejada") || "");\n\n    if (urgencia == "alta") {\n        if (dataDesejada == "") throw "Informe a data desejada para urgência alta.";\n        var hoje = new java.text.SimpleDateFormat("yyyy-MM-dd").format(new java.util.Date());\n        if (dataDesejada < String(hoje)) throw "A data desejada não pode ser anterior a hoje.";\n    }\n}');
  def('j09', 'O registro consultado mostra as 3 linhas, com os campos terminando em <code>___1</code>, <code>___2</code> e <code>___3</code>.',
    [],
    ['<code>input[name^="qtdItem___"]</code> pega todas as linhas.', 'Use <code>$(document).on</code>, porque as linhas nascem depois.'],
    'function calcularTotal() {\n    var soma = 0;\n    $(\'input[name^="qtdItem___"]\').each(function () {\n        soma += parseInt(this.value, 10) || 0;\n    });\n    $("#totalUnidades").text(soma);\n}\n\n$(document).on("input", \'input[name^="qtdItem___"]\', calcularTotal);');
  def('j10', 'O zoom lista os itens que você cadastrou e o Console mostra o objeto escolhido.',
    [],
    ['<code>setSelectedZoomItem</code> é o nome que o Fluig chama: não mude.', 'Confira <code>item.inputId</code> antes de preencher.', 'Use <code>readonly</code>, não <code>disabled</code>.'],
    'function setSelectedZoomItem(item) {\n    if (item.inputId == "equipamento") {\n        $("#codigoEquipamento").val(item.codigo);\n    }\n}');
  def('j11', 'O processo vai do início ao fim passando por cada responsável, e os números das atividades batem com os seus eventos.',
    ['Escolhendo devolver, a tarefa volta para quem abriu', 'Depois de corrigir, ela retorna ao gestor', 'A decisão anterior não aparece preenchida na nova aprovação'],
    ['Atividades com verbo: <strong>Solicitar, Aprovar, Corrigir, Entregar</strong>.', 'Corrigir usa o mecanismo <em>executor da atividade inicial</em>.']);
  def('j12', 'No fluxo completo, os campos gravados pelos eventos aparecem preenchidos na solicitação.',
    [],
    ['<code>hAPI.getCardValue</code> e <code>hAPI.setCardValue</code> em evento de processo.', '<code>getValue("WKUser")</code> identifica quem decidiu.'],
    'function beforeTaskSave(colleagueId, nextSequenceId, userList) {\n    var decisao = String(hAPI.getCardValue("decisao") || "");\n    if (decisao == "") return;\n\n    var agora = new java.text.SimpleDateFormat("dd/MM/yyyy HH:mm").format(new java.util.Date());\n    var linha = agora + " | " + getValue("WKUser") + " | " + decisao + " | " + hAPI.getCardValue("parecer");\n    var atual = String(hAPI.getCardValue("historico") || "");\n\n    hAPI.setCardValue("historico", atual + (atual ? "\\n" : "") + linha);\n}');
  def('j13', 'Os 6 cenários têm resultado anotado, e quem não tem permissão não consegue iniciar o processo.',
    ['Abri uma solicitação antes de publicar a versão nova', 'Ela foi aprovada depois da publicação sem erro', 'Uma solicitação nova usa o campo novo'],
    ['Campo obrigatório novo precisa estar condicionado à atividade de abertura.']);

  def('p01', 'O dataset aparece no Painel de Controle com as colunas e linhas, e o zoom mostra os nomes.',
    [],
    ['Prefixo <code>ds_</code> no nome: <code>ds_prazos</code>.', 'Colunas em maiúsculas: <code>URGENCIA</code>, <code>DIAS</code>.', '<code>DatasetBuilder.newDataset()</code>, <code>addColumn</code>, <code>addRow</code>.'],
    'function createDataset(fields, constraints, sortFields) {\n    var dataset = DatasetBuilder.newDataset();\n    dataset.addColumn("URGENCIA");\n    dataset.addColumn("DIAS");\n    dataset.addRow(["baixa", "5"]);\n    dataset.addRow(["media", "3"]);\n    dataset.addRow(["alta", "1"]);\n    return dataset;\n}');
  def('p02', 'Ao trocar a filial, o zoom de centro de custo passa a mostrar só os centros dela.',
    [],
    ['<code>removedZoomItem</code> e <code>reloadZoomFilterValues</code>: nomes definidos pelo Fluig.'],
    'function removedZoomItem(item) {\n    if (item.inputId == "filial") {\n        window["centroCusto"].clear();\n        reloadZoomFilterValues("centroCusto", "FILIAL,");\n    }\n}');
  def('p13', 'O log mostra o SQL com <code>?</code> no lugar dos valores, e a lista de valores na mesma ordem.',
    [],
    ['<code>constraint.initialValue</code> e <code>constraint.finalValue</code>.', 'Cada <code>?</code> empurra um valor na mesma ordem.']);
  def('p03', 'Mudando o parâmetro no formulário, o log mostra o valor novo sem você alterar o código.',
    [],
    ['Nome do parâmetro em maiúsculas: <code>PRAZO_MAX_DIAS</code>.', 'Converta com <code>parseInt(valor, 10)</code> e teste <code>isNaN</code>.']);
  def('p04', 'Você tem no caderno a ordem real dos eventos, tirada do log do seu LAB.',
    ['Cada regra tem um evento e uma justificativa', 'A regra que bloqueia está em um evento before', 'O e-mail só sai depois que a etapa foi efetivada', 'Removi os logs de teste'],
    ['<strong>before</strong> impede; <strong>after</strong> só reage.']);
  def('p05', 'Os valores de fronteira (abaixo, igual e acima de cada limite) seguem o caminho certo.',
    [],
    ['<code>calcularAlcada</code>, <code>limiteGestor</code>, <code>limiteDiretoria</code>: o nome diz o que é.', 'Compare primeiro com o maior limite.']);
  def('p06', 'A tarefa de aprovação cai para o gestor certo nos três cenários.',
    [],
    ['A segurança é aplicada <strong>dentro</strong> do dataset, nunca pelo filtro que vem do cliente.', '<code>getValue("WKUser")</code> identifica quem consulta.']);
  def('p07', 'Trocando o endpoint aparece o 404 no log, e o usuário vê uma mensagem compreensível.',
    [],
    ['Coluna <code>TIPO_ERRO</code> com os valores <code>NEGOCIO</code> e <code>TECNICO</code>.']);
  def('p08', 'Os três cenários (OK, erro de negócio e erro técnico) seguem caminhos diferentes.',
    ['A solução usa uma chave que não muda entre as tentativas', 'Repetir o envio não cria um segundo título', 'Previ o caso em que o destino não aceita a chave'],
    ['Chave de idempotência = número da solicitação (<code>getValue("WKNumProces")</code>).']);
  def('p09', 'A consulta roda no banco de teste e devolve um total por pedido.',
    [],
    ['Apelidos curtos e claros: <code>p</code> pedido, <code>c</code> cliente, <code>i</code> item.'],
    'SELECT p.numero, c.nome, SUM(i.quantidade * i.valor) AS total\nFROM pedido p\nINNER JOIN cliente c ON c.id = p.cliente_id\nINNER JOIN item i ON i.pedido_id = p.numero\nWHERE p.status = \'ABERTO\'\nGROUP BY p.numero, c.nome\nORDER BY total DESC', 'sql');
  def('p10', 'A widget aparece na página de teste e lista as solicitações.',
    [],
    ['<code>this.linhas</code> guarda o resultado; <code>desenhar(filtro)</code> mostra.', 'Use <code>.text()</code>, nunca HTML montado com dado do usuário.']);
  def('p11', 'O achado mais grave do seu formulário foi corrigido e testado.',
    ['Encontrei a injeção de HTML (XSS)', 'Encontrei a credencial exposta no JavaScript', 'Encontrei o dado pessoal no log', 'Escrevi a correção de cada um'],
    ['<code>textContent</code> no lugar de <code>innerHTML</code>.', 'Credencial fica no serviço cadastrado, no servidor.']);
  def('p12', 'Seu registro tem sintoma, causa, correção e prevenção, e a causa foi comprovada.',
    ['Escrevi a hipótese antes de mexer', 'Testei com um usuário comum', 'Disse como evitar que aconteça de novo'],
    ['Uma hipótese por vez, cada uma com a forma de confirmar ou descartar.']);

  def('s01', 'Suas duas ADRs dizem a decisão, a alternativa descartada e o motivo.',
    ['TI, RH e gestor trabalham em paralelo e há uma junção', 'Cada uma das três escolhas tem a alternativa descartada', 'Disse quem pode ver os dados pessoais'],
    ['ADR curta: <strong>contexto, decisão, alternativas, consequência</strong>.']);
  def('s02', 'Com a resposta perdida simulada, o rastreio mostra o que aconteceu e nada é duplicado.',
    ['A proposta consulta antes de criar', 'Disse qual risco sobra', 'Há uma conciliação para achar duplicados'],
    ['Campos de rastreio: <code>idExterno</code>, <code>statusIntegracao</code>, <code>dataUltimaTentativa</code>.']);
  def('s03', 'Você tem o tempo antes e depois, medido do mesmo jeito.',
    ['A lista começa medindo, não mudando código', 'Cada item diz como será medido', 'As correções estão em ordem de ganho'],
    ['Ordem: <strong>rede, dataset, origem, volume, renderização</strong>.']);
  def('s04', 'O repositório tem um commit por prática e você conseguiu voltar um dataset de versão.',
    ['O plano tem passos em ordem e teste de fumaça', 'Há um critério objetivo para desistir e voltar', 'Listei o que não volta e como tratar'],
    ['Mensagem de commit que diz o que mudou e por quê.']);
  def('s05', 'A duplicação sumiu e os dois lugares usam o mesmo código.',
    ['Cobre login, processos, datasets e integrações', 'Cada item tem responsável e evidência', 'Outra pessoa conseguiria executar sem perguntar'],
    ['Convenção escrita: prefixo <code>ds_</code>, <code>mec_</code> e nomes em camelCase para campos.']);
  def('s06', 'A linha do tempo pode ser remontada só com o log, sem dados pessoais nele.',
    ['O relatório tem impacto com número', 'A causa explica por que duplicou', 'A prevenção pode ser testada'],
    ['Log em uma linha: <strong>processo, etapa, chave, resultado, tempo</strong>.']);

  /* ---------- aulas com conferência automática (simulação, não é o Fluig) ----------
     nota = o que a simulação espera · starter = esqueleto · setup = imitações · cases = { nome, run | re | teste, expect } */
  var hoje = 'var java = { text: { SimpleDateFormat: function () { this.format = function () { return "2026-05-10"; }; } }, util: { Date: function () {} } };';
  var formMock = 'function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }';
  var dsMock = 'var ConstraintType = { MUST: 1, SHOULD: 2, MUST_NOT: 3 };' +
    'var DatasetBuilder = { newDataset: function () { var c = [], r = []; return { colunas: c, linhas: r, rowsCount: 0, addColumn: function (n) { c.push(String(n)); }, addRow: function (l) { r.push(l.map(String)); this.rowsCount = r.length; }, getValue: function (i, n) { return r[i][c.indexOf(n)]; } }; } };' +
    'function tabela(colunas, linhas) { return { rowsCount: linhas.length, values: linhas, getValue: function (i, n) { return linhas[i][n]; } }; }';
  var roda = function (id, o) {
    if (o.model) G[id].model = o.model;
    G[id].lang = o.lang || 'js';
    G[id].run = o;
  };
  var caso = function (nome, run, expect, global) { return { nome: nome, run: run, expect: expect, global: global }; };

  roda('j03', {
    lang: 'html', arquivo: 'entrega.html',
    nota: 'Cole o HTML do painel. A conferência olha a estrutura; o alinhamento você confirma no preview.',
    starter: '<div class="panel panel-default">\n\n</div>',
    cases: [
      { nome: 'Painel com título', teste: function (d) { return !!d.querySelector('.panel .panel-heading') && /entrega/i.test(d.querySelector('.panel-heading').textContent); } },
      { nome: 'Data e local com name e id', teste: function (d) { return !!d.querySelector('input[type="date"][id][name]') && !!d.querySelector('input:not([type="date"])[id][name], select[id][name], textarea[id][name]'); } },
      { nome: 'Rótulos ligados aos campos', teste: function (d) { var c = d.querySelectorAll('input[id], select[id], textarea[id]'); return c.length >= 2 && Array.prototype.every.call(c, function (x) { return !!d.querySelector('label[for="' + x.id + '"]'); }); } },
      { nome: 'Campos com o estilo do Style Guide', teste: function (d) { var c = d.querySelectorAll('input, select, textarea'); return c.length >= 2 && Array.prototype.every.call(c, function (x) { return x.classList.contains('form-control'); }); } },
      { nome: 'Mesma linha no computador, empilhado no celular', teste: function (d) {
        return Array.prototype.some.call(d.querySelectorAll('.row'), function (linha) {
          var cols = Array.prototype.filter.call(linha.children, function (c) { return /(^|\s)col-(md|sm)-\d+/.test(c.className) && c.querySelector('input, select, textarea'); });
          var soma = cols.reduce(function (t, c) { return t + Number(/col-(?:md|sm)-(\d+)/.exec(c.className)[1]); }, 0);
          return cols.length >= 2 && soma <= 12 && !/(^|\s)col-xs-(?!12)/.test(cols.map(function (c) { return c.className; }).join(' '));
        });
      } }
    ]
  });
  roda('j04', {
    arquivo: 'util-numero.js', server: true,
    nota: 'Escreva a função paraMoeda(numero).',
    starter: 'function paraMoeda(numero) {\n\n}',
    setup: '',
    cases: [
      caso('paraMoeda(0)', 'return paraMoeda(0);', 'R$ 0,00'),
      caso('paraMoeda(5.5)', 'return paraMoeda(5.5);', 'R$ 5,50'),
      caso('paraMoeda(1234.5)', 'return paraMoeda(1234.5);', 'R$ 1.234,50'),
      caso('paraMoeda(1000000)', 'return paraMoeda(1000000);', 'R$ 1.000.000,00')
    ]
  });
  var modoCaso = function (modo) {
    return 'var html = ""; var f = novoForm({}, "' + modo + '"); displayFields(f, { append: function (t) { html += t; } });' +
      'var v = Object.keys(f.visivel); return (v.length ? f.visivel[v[0]] : /setVisible/.test(String(displayFields)) ? false : html !== "") ? "aparece" : "não aparece";';
  };
  roda('j06', {
    arquivo: 'displayFields.js', server: true,
    nota: 'Escreva o displayFields. O aviso pode ser um elemento com id (setVisibleById) ou incluído pelo customHTML. Nos modos ADD e MOD o aviso não aparece.',
    starter: 'function displayFields(form, customHTML) {\n\n}',
    setup: formMock,
    cases: [caso('Modo VIEW', modoCaso('VIEW'), 'aparece'), caso('Modo ADD', modoCaso('ADD'), 'não aparece'), caso('Modo MOD', modoCaso('MOD'), 'não aparece')]
  });
  var visivelEm = function (valores) { return 'var f = novoForm(' + valores + '); displayFields(f, { append: function () {} }); var v = Object.keys(f.visivel); return v.length ? !!f.visivel[v[0]] : "nada foi definido";'; };
  roda('j07', {
    arquivo: 'eventos-formulario.js', server: true,
    nota: 'Escreva displayFields e enableFields. Na simulação, a aprovação é a atividade 5 e o campo é parecer.',
    starter: 'function displayFields(form, customHTML) {\n\n}\n\nfunction enableFields(form) {\n\n}',
    setup: formMock,
    cases: [
      caso('Na abertura, parecer escondido', visivelEm('{}'), false, { WKNumState: '4' }),
      caso('Na aprovação, parecer aparece', visivelEm('{}'), true, { WKNumState: '5' }),
      caso('Depois, continua aparecendo', visivelEm('{ parecer: "ok" }'), true, { WKNumState: '7' }),
      caso('Na aprovação, pode editar', 'var f = novoForm({}); enableFields(f); return f.ativo.parecer;', true, { WKNumState: '5' }),
      caso('Depois, bloqueado', 'var f = novoForm({ parecer: "ok" }); enableFields(f); return f.ativo.parecer;', false, { WKNumState: '7' })
    ]
  });
  var tentar = 'function tentar(v) { try { validateForm(novoForm(v)); return "envia"; } catch (e) { if (e instanceof Error) throw e; return "bloqueia"; } }';
  roda('j08', {
    arquivo: 'validateForm.js', server: true,
    nota: 'Escreva o validateForm com os campos urgencia e dataDesejada. Na simulação, hoje é 2026-05-10. A data de hoje é aceita; com urgência baixa, a data não é obrigatória.',
    starter: 'function validateForm(form) {\n\n}',
    setup: hoje + formMock + tentar,
    cases: [
      caso('Alta sem data', 'return tentar({ urgencia: "alta" });', 'bloqueia'),
      caso('Alta com data de ontem', 'return tentar({ urgencia: "alta", dataDesejada: "2026-05-09" });', 'bloqueia'),
      caso('Alta com a data de hoje', 'return tentar({ urgencia: "alta", dataDesejada: "2026-05-10" });', 'envia'),
      caso('Baixa sem data', 'return tentar({ urgencia: "baixa" });', 'envia')
    ]
  });
  var jq = 'var linhas = [], total = null, ouvintes = [], document = {};' +
    'function $(x) { if (typeof x === "function") { x(); return; } var item = x && x.value !== undefined ? x : null; var api = {' +
    'each: function (f) { linhas.forEach(function (v, i) { var el = { value: v }; f.call(el, i, el); }); return api; },' +
    'val: function (v) { if (v === undefined) return item ? item.value : total; total = v; return api; },' +
    'text: function (v) { if (v === undefined) return total; total = v; return api; }, html: function (v) { total = v; return api; },' +
    'on: function (ev, sel, f) { ouvintes.push(typeof sel === "function" ? sel : f); return api; } }; return api; }' +
    'function digitar(v) { linhas = v; ouvintes.forEach(function (f) { f.call({ value: "" }); }); return total === null ? "total não atualizou" : String(total); }';
  roda('j09', {
    arquivo: 'total-itens.js',
    nota: 'Some os campos cujo name começa com qtdItem___ e escreva o total em #totalUnidades, atualizando ao digitar.',
    starter: 'function calcularTotal() {\n\n}\n\n$(document).on("input", \'input[name^="qtdItem___"]\', calcularTotal);',
    setup: jq,
    cases: [
      caso('Duas linhas: 2 e 3', 'return digitar(["2", "3"]);', '5'),
      caso('Uma linha excluída', 'digitar(["2", "3"]); return digitar(["2"]);', '2'),
      caso('Linha vazia não quebra', 'return digitar(["2", "", "4"]);', '6')
    ]
  });
  var zoom = 'var campos = {}; function $(s) { var a = { val: function (v) { if (v === undefined) return campos[s]; campos[s] = v; return a; } }; return a; }';
  roda('j10', {
    arquivo: 'setSelectedZoomItem.js',
    nota: 'O zoom se chama equipamento, o item tem a propriedade codigo e o campo de destino é codigoEquipamento.',
    starter: 'function setSelectedZoomItem(item) {\n\n}',
    setup: zoom,
    cases: [
      caso('Escolher equipamento preenche o código', 'setSelectedZoomItem({ inputId: "equipamento", codigo: "NB-01" }); return String(campos["#codigoEquipamento"]);', 'NB-01'),
      caso('Outro zoom não sobrescreve', 'campos["#codigoEquipamento"] = "NB-01"; setSelectedZoomItem({ inputId: "fornecedor", codigo: "F-9" }); return String(campos["#codigoEquipamento"]);', 'NB-01')
    ]
  });
  roda('j12', {
    arquivo: 'beforeTaskSave.js', server: true,
    nota: 'Use os campos decisao, parecer e historico. Sem apagar o que já existe no histórico.',
    starter: 'function beforeTaskSave(colleagueId, nextSequenceId, userList) {\n\n}',
    setup: hoje + 'var card = {}; var hAPI = { getCardValue: function (n) { return card[n] === undefined ? "" : card[n]; }, setCardValue: function (n, v) { card[n] = v; } };',
    cases: [
      caso('Grava data, pessoa, decisão e parecer', 'card = { decisao: "aprovado", parecer: "de acordo" }; beforeTaskSave(); var h = String(card.historico || ""); var falta = [["data", "2026"], ["pessoa", "maria"], ["decisão", "aprovado"], ["parecer", "de acordo"]].filter(function (p) { return h.indexOf(p[1]) < 0; }).map(function (p) { return p[0]; }); return falta.length ? "falta: " + falta.join(", ") : "completa";', 'completa', { WKUser: 'maria' }),
      caso('A linha anterior continua lá', 'card = { historico: "linha antiga", decisao: "aprovado", parecer: "ok" }; beforeTaskSave(); return String(card.historico).indexOf("linha antiga") >= 0 && String(card.historico).indexOf("aprovado") >= 0 ? "mantida" : "apagada ou sem a nova";', 'mantida', { WKUser: 'maria' })
    ]
  });
  roda('p01', {
    arquivo: 'ds_prazos.js', server: true,
    nota: 'Crie o createDataset com as colunas URGENCIA e DIAS e uma linha para cada urgência. São três linhas: baixa, média e alta.',
    starter: 'function createDataset(fields, constraints, sortFields) {\n    var dataset = DatasetBuilder.newDataset();\n\n    return dataset;\n}',
    setup: dsMock,
    cases: [
      caso('Colunas URGENCIA e DIAS', 'var c = createDataset().colunas; return c.indexOf("URGENCIA") >= 0 && c.indexOf("DIAS") >= 0 ? "presentes" : "colunas: " + c.join(",");', 'presentes'),
      caso('Três linhas', 'return createDataset().linhas.length;', 3)
    ]
  });
  var zoomFiltro = 'var limpou = false; var window = { centroCusto: { clear: function () { limpou = true; } } }; function reloadZoomFilterValues() {}';
  roda('p02', {
    arquivo: 'removedZoomItem.js',
    nota: 'O zoom principal se chama filial e o dependente centroCusto.',
    starter: 'function removedZoomItem(item) {\n\n}',
    setup: zoomFiltro,
    cases: [
      caso('Remover a filial limpa o centro', 'removedZoomItem({ inputId: "filial" }); return limpou;', true),
      caso('Remover outro zoom não limpa', 'removedZoomItem({ inputId: "fornecedor" }); return limpou;', false)
    ]
  });
  var consulta = function (filtro) { return 'var q = montarConsulta([' + filtro + ']); var n = (q.sql.match(/\\?/g) || []).length; return n + " ? e " + q.valores.length + " valor(es)" + (q.sql.indexOf("2026") >= 0 ? ", valor dentro do SQL" : "");'; };
  roda('p13', {
    arquivo: 'montarConsulta.js', server: true,
    nota: 'Escreva montarConsulta(constraints), que devolve { sql: "...", valores: [...] }. O filtro de datas chega com fieldName DATA. Use um ? para cada data preenchida: sem filtro, nenhum; só a inicial, um; as duas, dois.',
    starter: 'function montarConsulta(constraints) {\n    var sql = "SELECT codigo, nome FROM centro_custo WHERE 1 = 1";\n    var valores = [];\n\n    return { sql: sql, valores: valores };\n}',
    model: 'function montarConsulta(constraints) {\n    var sql = "SELECT codigo, nome FROM centro_custo WHERE 1 = 1";\n    var valores = [];\n\n    for (var i = 0; constraints != null && i < constraints.length; i++) {\n        var c = constraints[i];\n        if (c.fieldName != "DATA") continue;\n        if (c.initialValue) {\n            sql += " AND data_criacao >= ?";\n            valores.push(String(c.initialValue));\n        }\n        if (c.finalValue) {\n            sql += " AND data_criacao <= ?";\n            valores.push(String(c.finalValue));\n        }\n    }\n    return { sql: sql, valores: valores };\n}',
    setup: '',
    cases: [
      caso('Sem filtro', consulta(''), '0 ? e 0 valor(es)'),
      caso('Data inicial e final', consulta('{ fieldName: "DATA", initialValue: "2026-01-01", finalValue: "2026-01-31" }'), '2 ? e 2 valor(es)'),
      caso('Só a data inicial', consulta('{ fieldName: "DATA", initialValue: "2026-01-01", finalValue: "" }'), '1 ? e 1 valor(es)')
    ]
  });
  var param = function (linhas) { return 'linhasParam = ' + linhas + '; var v = lerPrazoMaximo(); '; };
  roda('p03', {
    arquivo: 'parametro.js', server: true,
    nota: 'Escreva lerPrazoMaximo(), que lê o parâmetro PRAZO_MAX_DIAS (coluna valor) e devolve um número. Se o parâmetro não existir ou não for número, devolva um padrão maior que zero, à sua escolha.',
    starter: 'function lerPrazoMaximo() {\n\n}',
    model: 'function lerPrazoMaximo() {\n    var filtro = DatasetFactory.createConstraint("chave", "PRAZO_MAX_DIAS", "PRAZO_MAX_DIAS", ConstraintType.MUST);\n    var ds = DatasetFactory.getDataset("DS_DO_FORM_PARAMETROS", null, [filtro], null);\n    var valor = ds.rowsCount > 0 ? parseInt(ds.getValue(0, "valor"), 10) : NaN;\n\n    return isNaN(valor) ? 30 : valor; // 30: o padrão que você justificar\n}',
    setup: dsMock + 'var linhasParam = []; var DatasetFactory = { createConstraint: function () { return {}; }, getDataset: function () { return tabela(["valor"], linhasParam); } };',
    cases: [
      caso('Parâmetro cadastrado com 10', param('[{ valor: "10" }]') + 'return v;', 10),
      caso('Sem parâmetro usa um padrão', param('[]') + 'return typeof v === "number" && v > 0 ? "padrão ok" : String(v);', 'padrão ok'),
      caso('Valor inválido usa um padrão', param('[{ valor: "abc" }]') + 'return typeof v === "number" && v > 0 ? "padrão ok" : String(v);', 'padrão ok')
    ]
  });
  roda('p05', {
    arquivo: 'alcada.js', server: true,
    nota: 'Escreva definirNivel(total, limiteGestor, limiteDiretoria): devolve GESTOR, DIRETORIA ou PRESIDENCIA. Limites invertidos geram erro. Valor igual ao limite fica no nível de baixo.',
    starter: 'function definirNivel(total, limiteGestor, limiteDiretoria) {\n\n}',
    model: 'function definirNivel(total, limiteGestor, limiteDiretoria) {\n    if (limiteDiretoria <= limiteGestor) throw "Limites de alçada mal configurados.";\n    if (total > limiteDiretoria) return "PRESIDENCIA";\n    if (total > limiteGestor) return "DIRETORIA";\n    return "GESTOR";\n}',
    setup: '',
    cases: [
      caso('500 com limites 1000 e 5000', 'return definirNivel(500, 1000, 5000);', 'GESTOR'),
      caso('Igual ao primeiro limite', 'return definirNivel(1000, 1000, 5000);', 'GESTOR'),
      caso('3000', 'return definirNivel(3000, 1000, 5000);', 'DIRETORIA'),
      caso('9000', 'return definirNivel(9000, 1000, 5000);', 'PRESIDENCIA'),
      caso('Limites invertidos', 'try { definirNivel(10, 5000, 1000); return "aceitou"; } catch (e) { if (e instanceof Error) throw e; return "erro"; }', 'erro')
    ]
  });
  var solicit = dsMock + 'var auditor = false; var DatasetFactory = { createConstraint: function (campo, ini, fim) { return { fieldName: campo, initialValue: ini }; }, getDataset: function (nome, f, c) {' +
    'if (nome === "colleagueGroup") return tabela([], auditor ? [{}] : []);' +
    'var todas = [{ NUMERO: "1", SOLICITANTE: "maria" }, { NUMERO: "2", SOLICITANTE: "joao" }];' +
    '(c || []).forEach(function (x) { if (x.fieldName === "SOLICITANTE") todas = todas.filter(function (l) { return l.SOLICITANTE === x.initialValue; }); }); return tabela([], todas); } };' +
    'function ver(filtros) { return createDataset(null, filtros || null, null).linhas.map(function (l) { return l[0]; }).join(",") || "nenhuma"; }';
  roda('p06', {
    arquivo: 'ds_minhas_solicitacoes.js', server: true,
    nota: 'As solicitações vêm de ds_solicitacoes (NUMERO, SOLICITANTE). Devolva essas duas colunas. O grupo de auditoria é AUDITORIA, consultado em colleagueGroup.',
    starter: 'function createDataset(fields, constraints, sortFields) {\n    var dataset = DatasetBuilder.newDataset();\n    dataset.addColumn("NUMERO");\n    dataset.addColumn("SOLICITANTE");\n\n    return dataset;\n}',
    model: 'function createDataset(fields, constraints, sortFields) {\n    var dataset = DatasetBuilder.newDataset();\n    dataset.addColumn("NUMERO");\n    dataset.addColumn("SOLICITANTE");\n\n    var usuario = String(getValue("WKUser"));\n    var grupos = DatasetFactory.getDataset("colleagueGroup", null, [\n        DatasetFactory.createConstraint("colleagueGroupPK.colleagueId", usuario, usuario, ConstraintType.MUST),\n        DatasetFactory.createConstraint("colleagueGroupPK.groupId", "AUDITORIA", "AUDITORIA", ConstraintType.MUST)\n    ], null);\n\n    var filtros = [];\n    if (grupos.rowsCount == 0) {\n        filtros.push(DatasetFactory.createConstraint("SOLICITANTE", usuario, usuario, ConstraintType.MUST));\n    }\n\n    var todas = DatasetFactory.getDataset("ds_solicitacoes", null, filtros, null);\n    for (var i = 0; i < todas.rowsCount; i++) {\n        dataset.addRow([todas.getValue(i, "NUMERO"), todas.getValue(i, "SOLICITANTE")]);\n    }\n    return dataset;\n}',
    setup: solicit,
    cases: [
      caso('Usuário comum vê só as suas', 'return ver();', '1', { WKUser: 'maria' }),
      caso('Auditor vê todas', 'auditor = true; return ver();', '1,2', { WKUser: 'maria' }),
      caso('Filtro da tela não libera dados alheios', 'var r = ver([{ fieldName: "SOLICITANTE", initialValue: "joao" }]); return r.indexOf("2") < 0 ? "protegido" : "vazou";', 'protegido', { WKUser: 'maria' })
    ]
  });
  roda('p07', {
    arquivo: 'tipoDeErro.js', server: true,
    nota: 'Escreva tipoDeErro(status): devolve NEGOCIO para 4xx, TECNICO para 5xx e texto vazio para sucesso.',
    starter: 'function tipoDeErro(status) {\n\n}',
    model: 'function tipoDeErro(status) {\n    if (status >= 500) return "TECNICO";\n    if (status >= 400) return "NEGOCIO";\n    return "";\n}',
    setup: '',
    cases: [
      caso('400', 'return tipoDeErro(400);', 'NEGOCIO'), caso('404', 'return tipoDeErro(404);', 'NEGOCIO'),
      caso('500', 'return tipoDeErro(500);', 'TECNICO'), caso('503', 'return tipoDeErro(503);', 'TECNICO'),
      caso('200', 'return tipoDeErro(200);', '')
    ]
  });
  /* apelidos usados na consulta: "FROM pedido p" → p vale pedido */
  var apelidos = function (q) {
    var mapa = { pedido: 'pedido', cliente: 'cliente', item: 'item' };
    q.replace(/\b(?:FROM|JOIN)\s+(pedido|cliente|item)\s+(?:AS\s+)?(?!ON\b|INNER\b|LEFT\b|JOIN\b|WHERE\b|GROUP\b)(\w+)/gi, function (_, tabela, ap) { mapa[ap.toLowerCase()] = tabela.toLowerCase(); });
    return mapa;
  };
  var ligado = function (q, a, b) {
    var mapa = apelidos(q), achou = false;
    q.replace(/\b(\w+)\.(\w+)\s*=\s*(\w+)\.(\w+)/g, function (_, t1, c1, t2, c2) {
      var x = mapa[t1.toLowerCase()] + '.' + c1.toLowerCase(), y = mapa[t2.toLowerCase()] + '.' + c2.toLowerCase();
      if ((x === a.join('.') && y === b.join('.')) || (y === a.join('.') && x === b.join('.'))) achou = true;
    });
    return achou;
  };
  /* calcula a expressão do SUM com números de teste: soma errada não passa */
  var somaCerta = function (q) {
    var m = /\bSUM\s*\(((?:[^()]|\([^()]*\))*)\)/i.exec(q);
    if (!m) return false;
    var expr = m[1].replace(/\b(?:\w+\.)?quantidade\b/gi, '7').replace(/\b(?:\w+\.)?valor\b/gi, '13');
    return /^[\d\s*+\-\/().]+$/.test(expr) && /7/.test(expr) && new Function('return (' + expr + ');')() === 91;
  };
  roda('p09', {
    lang: 'sql', arquivo: 'consulta.sql',
    nota: 'Tabelas: pedido (numero, cliente_id, status), cliente (id, nome), item (pedido_id, quantidade, valor). A conferência olha a estrutura; o resultado você confirma no banco de teste.',
    starter: 'SELECT\n\nFROM pedido p',
    cases: [
      { nome: 'Soma quantidade × valor', teste: somaCerta },
      { nome: 'Cliente ligado pela chave certa', teste: function (q) { return ligado(q, ['cliente', 'id'], ['pedido', 'cliente_id']); } },
      { nome: 'Item ligado pela chave certa', teste: function (q) { return ligado(q, ['item', 'pedido_id'], ['pedido', 'numero']); } },
      { nome: 'Agrupa por pedido', teste: function (q) { return /\bGROUP\s+BY\b[\s\S]*\bnumero\b/i.test(q); } }
    ]
  });
  roda('p10', {
    arquivo: 'filtrarLista.js',
    nota: 'Escreva filtrarLista(linhas, filtro): devolve as linhas cujo NOME contém o texto, sem diferenciar maiúsculas. O desenhar da widget usa essa função.',
    starter: 'function filtrarLista(linhas, filtro) {\n\n}',
    model: 'function filtrarLista(linhas, filtro) {\n    var termo = String(filtro).toLowerCase();\n\n    return linhas.filter(function (linha) {\n        return linha.NOME.toLowerCase().indexOf(termo) >= 0;\n    });\n}',
    setup: 'var linhas = [{ NOME: "Financeiro" }, { NOME: "Tecnologia" }, { NOME: "Administrativo" }];' +
      'function nomes(t) { return filtrarLista(linhas, t).map(function (l) { return l.NOME; }).join(", ") || "nenhuma"; }',
    cases: [
      caso('Busca "tec"', 'return nomes("tec");', 'Tecnologia'),
      caso('Maiúsculas não importam', 'return nomes("FIN");', 'Financeiro'),
      caso('Busca vazia mostra tudo', 'return nomes("");', 'Financeiro, Tecnologia, Administrativo'),
      caso('Sem resultado', 'return nomes("xyz");', 'nenhuma')
    ]
  });
  /* o que o site chama para testar: aparece travado no fim do editor, para se saber de onde vêm os resultados */
  var chamadas = {
    j04: [
      '// Testes: o site chama a sua função com estes valores',
      'console.log(paraMoeda(0));        // R$ 0,00',
      'console.log(paraMoeda(5.5));      // R$ 5,50',
      'console.log(paraMoeda(1234.5));   // R$ 1.234,50',
      'console.log(paraMoeda(1000000));  // R$ 1.000.000,00'
    ],
    j06: [
      '// Quem chama é o Fluig, ao abrir o formulário. O site simula:',
      '//   modo "VIEW" → o aviso aparece',
      '//   modo "ADD"  → o aviso não aparece',
      '//   modo "MOD"  → o aviso não aparece'
    ],
    j07: [
      '// Quem chama é o Fluig. O site simula getValue("WKNumState"):',
      '//   "4" abertura  → parecer escondido',
      '//   "5" aprovação → parecer visível e editável',
      '//   "7" depois    → parecer visível e bloqueado'
    ],
    j08: [
      '// Quem chama é o Fluig, ao enviar. O site simula (hoje = 2026-05-10):',
      '//   "alta" sem dataDesejada       → bloqueia (throw)',
      '//   "alta" com "2026-05-09"       → bloqueia',
      '//   "alta" com "2026-05-10"       → envia',
      '//   "baixa" sem dataDesejada      → envia'
    ],
    j09: [
      '// Testes: o site preenche as linhas e digita nos campos',
      '//   quantidades "2" e "3"         → total 5',
      '//   uma linha excluída, fica "2"  → total 2',
      '//   "2", vazia e "4"              → total 6'
    ],
    j10: [
      '// Quem chama é o zoom, ao escolher um item. O site faz:',
      'setSelectedZoomItem({ inputId: "equipamento", codigo: "NB-01" }); // preenche',
      'setSelectedZoomItem({ inputId: "fornecedor", codigo: "F-9" });    // não muda'
    ],
    j12: [
      '// Quem chama é o Fluig, ao enviar a tarefa. O site simula a usuária "maria",',
      '// com decisao e parecer preenchidos, e confere o campo historico:',
      '//   tem data, pessoa, decisão e parecer',
      '//   a linha que já existia continua lá'
    ],
    p01: [
      '// Quem chama é o Fluig, ao consultar o dataset. O site faz:',
      'createDataset();  // confere as colunas URGENCIA e DIAS e as 3 linhas'
    ],
    p02: [
      '// Quem chama é o zoom, ao remover um item. O site faz:',
      'removedZoomItem({ inputId: "filial" });      // limpa o centroCusto',
      'removedZoomItem({ inputId: "fornecedor" });  // não limpa'
    ],
    p13: [
      '// Testes: o site chama com três filtros diferentes',
      'montarConsulta([]);  // nenhum ? no SQL',
      'montarConsulta([{ fieldName: "DATA", initialValue: "2026-01-01",',
      '                  finalValue: "2026-01-31" }]);  // dois ?',
      'montarConsulta([{ fieldName: "DATA", initialValue: "2026-01-01",',
      '                  finalValue: "" }]);            // um ?'
    ],
    p03: [
      '// Testes: o site muda o parâmetro cadastrado e chama a função',
      'lerPrazoMaximo();  // parâmetro "10"    → 10',
      'lerPrazoMaximo();  // sem parâmetro     → um padrão maior que zero',
      'lerPrazoMaximo();  // parâmetro "abc"   → um padrão maior que zero'
    ],
    p05: [
      '// Testes: total, limite do gestor e limite da diretoria',
      'console.log(definirNivel(500, 1000, 5000));   // GESTOR',
      'console.log(definirNivel(1000, 1000, 5000));  // GESTOR',
      'console.log(definirNivel(3000, 1000, 5000));  // DIRETORIA',
      'console.log(definirNivel(9000, 1000, 5000));  // PRESIDENCIA',
      'definirNivel(10, 5000, 1000);                 // limites invertidos: erro'
    ],
    p06: [
      '// Quem chama é o Fluig. O site simula a usuária "maria" consultando:',
      '//   usuária comum            → só as solicitações dela',
      '//   no grupo AUDITORIA       → todas',
      '//   filtrando SOLICITANTE "joao" → nada de outra pessoa'
    ],
    p07: [
      '// Testes: o site chama a sua função com estes status',
      'console.log(tipoDeErro(400));  // NEGOCIO',
      'console.log(tipoDeErro(404));  // NEGOCIO',
      'console.log(tipoDeErro(500));  // TECNICO',
      'console.log(tipoDeErro(503));  // TECNICO',
      'console.log(tipoDeErro(200));  // (vazio)'
    ],
    p10: [
      '// Testes: o site chama com uma lista de departamentos',
      '//   linhas = Financeiro, Tecnologia, Administrativo',
      'filtrarLista(linhas, "tec");  // só Tecnologia',
      'filtrarLista(linhas, "FIN");  // só Financeiro',
      'filtrarLista(linhas, "");     // todos',
      'filtrarLista(linhas, "xyz");  // nenhum'
    ]
  };
  Object.keys(chamadas).forEach(function (id) { G[id].chamadas = chamadas[id].join('\n'); });
})();
