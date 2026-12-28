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
    ['Na largura de celular (F12) os dois campos ficam um embaixo do outro', 'Todo campo tem <code>name</code> e o valor continua lá depois de salvar', 'Clicar no rótulo coloca o cursor no campo'],
    ['<code>dataEntrega</code> e <code>localEntrega</code>: nome em camelCase, igual em <code>id</code> e <code>name</code>.', '<code>label for</code> ligado ao <code>id</code>.'],
    '<div class="panel panel-default">\n  <div class="panel-heading"><h3 class="panel-title">Entrega</h3></div>\n  <div class="panel-body">\n    <div class="row">\n      <div class="form-group col-md-4">\n        <label for="dataEntrega">Data desejada</label>\n        <input type="date" class="form-control" id="dataEntrega" name="dataEntrega">\n      </div>\n      <div class="form-group col-md-8">\n        <label for="localEntrega">Local</label>\n        <input type="text" class="form-control" id="localEntrega" name="localEntrega">\n      </div>\n    </div>\n  </div>\n</div>', 'html');
  def('j04', 'No Console, <code>"10" + 5</code> dá <code>"105"</code> e <code>Number("10") + 5</code> dá <code>15</code>, e você sabe explicar a diferença.',
    ['<code>paraMoeda(0)</code> devolve <code>R$ 0,00</code>', '<code>paraMoeda(5.5)</code> devolve <code>R$ 5,50</code>', '<code>paraMoeda(1000000)</code> devolve <code>R$ 1.000.000,00</code>'],
    ['<code>paraMoeda</code>: verbo que diz o resultado.', '<code>Intl.NumberFormat</code> já cuida do “R$”, do ponto de milhar e da vírgula.', 'Em evento ou dataset (servidor, Rhino), o <code>Intl</code> pode não funcionar: ali monte o texto com <code>toFixed(2)</code>.'],
    'function paraMoeda(numero) {\n    var formato = new Intl.NumberFormat("pt-BR", {\n        style: "currency",\n        currency: "BRL"\n    });\n\n    return formato.format(Number(numero) || 0);\n}');
  def('j05', 'O erro proposital apareceu no Console com arquivo e linha, e sumiu depois da correção.',
    ['Anotei a mensagem exata dos dois erros', 'Sei dizer qual veio do servidor e qual do navegador', 'Os dois erros foram corrigidos e testei de novo'],
    ['Registre sempre nesta ordem: <strong>mensagem exata, onde apareceu, causa, correção</strong>.']);
  def('j06', 'O registro criado aparece no dataset do formulário com <code>solicitante</code> e <code>dataAbertura</code> preenchidos.',
    ['No modo VIEW o aviso aparece', 'No modo ADD e no MOD o aviso não aparece', 'Não apareceu erro no Console'],
    ['Evento <code>displayFields(form, customHTML)</code>.', '<code>form.getFormMode()</code> devolve <code>ADD</code>, <code>MOD</code> ou <code>VIEW</code>.', 'Id <code>avisoConsulta</code> no aviso: mais simples do que injetar script.'],
    '// no HTML: <div id="avisoConsulta" class="alert alert-info">Somente consulta</div>\nfunction displayFields(form, customHTML) {\n    form.setVisibleById("avisoConsulta", form.getFormMode() == "VIEW");\n}');
  def('j07', 'Em cada atividade, só os campos previstos na sua matriz aparecem e podem ser editados.',
    ['Na abertura o campo parecer está escondido', 'Na aprovação ele aparece e pode ser editado', 'Depois da aprovação ele aparece, mas bloqueado'],
    ['<code>displayFields</code> cuida do que <strong>aparece</strong>; <code>enableFields</code> cuida do que <strong>se edita</strong>.', 'Guarde o número da atividade em uma variável com nome: <code>var APROVACAO = 5;</code>'],
    'function displayFields(form, customHTML) {\n    var atividade = getValue("WKNumState"); // 5 = aprovação (use o número do seu diagrama)\n    form.setVisibleById("painelAprovacao", atividade == 5 || form.getValue("parecer") != "");\n}\n\nfunction enableFields(form) {\n    form.setEnabled("parecer", getValue("WKNumState") == 5);\n}');
  def('j08', 'O envio é bloqueado com mensagem clara nos cenários errados, mesmo que você altere o HTML pelo F12.',
    ['Urgência alta sem data: não envia', 'Urgência alta com data de ontem: não envia', 'Urgência alta com a data de hoje: envia', 'Urgência baixa sem data: envia'],
    ['Evento <code>validateForm(form)</code>: a regra fica no servidor.', 'Bloqueie com <code>throw</code> e uma mensagem que diz o que fazer.', 'Datas no formato <code>yyyy-MM-dd</code> podem ser comparadas como texto.'],
    'function validateForm(form) {\n    var urgencia = String(form.getValue("urgencia"));\n    var dataDesejada = String(form.getValue("dataDesejada") || "");\n\n    if (urgencia == "alta") {\n        if (dataDesejada == "") throw "Informe a data desejada para urgência alta.";\n        var hoje = new java.text.SimpleDateFormat("yyyy-MM-dd").format(new java.util.Date());\n        if (dataDesejada < String(hoje)) throw "A data desejada não pode ser anterior a hoje.";\n    }\n}');
  def('j09', 'O registro consultado mostra as 3 linhas, com os campos terminando em <code>___1</code>, <code>___2</code> e <code>___3</code>.',
    ['O total muda ao digitar uma quantidade', 'O total muda ao excluir uma linha', 'Linha nova entra na conta'],
    ['<code>input[name^="qtdItem___"]</code> pega todas as linhas.', 'Use <code>$(document).on</code>, porque as linhas nascem depois.'],
    'function calcularTotal() {\n    var soma = 0;\n    $(\'input[name^="qtdItem___"]\').each(function () {\n        soma += parseInt(this.value, 10) || 0;\n    });\n    $("#totalUnidades").text(soma);\n}\n\n$(document).on("input", \'input[name^="qtdItem___"]\', calcularTotal);');
  def('j10', 'O zoom lista os itens que você cadastrou e o Console mostra o objeto escolhido.',
    ['Ao escolher o equipamento o código é preenchido', 'O campo código não pode ser digitado', 'Depois de salvar e reabrir o código continua lá'],
    ['<code>setSelectedZoomItem</code> é o nome que o Fluig chama: não mude.', 'Confira <code>item.inputId</code> antes de preencher.', 'Use <code>readonly</code>, não <code>disabled</code>.'],
    'function setSelectedZoomItem(item) {\n    if (item.inputId == "equipamento") {\n        $("#codigoEquipamento").val(item.codigo);\n    }\n}');
  def('j11', 'O processo vai do início ao fim passando por cada responsável, e os números das atividades batem com os seus eventos.',
    ['Escolhendo devolver, a tarefa volta para quem abriu', 'Depois de corrigir, ela retorna ao gestor', 'A decisão anterior não aparece preenchida na nova aprovação'],
    ['Atividades com verbo: <strong>Solicitar, Aprovar, Corrigir, Entregar</strong>.', 'Corrigir usa o mecanismo <em>executor da atividade inicial</em>.']);
  def('j12', 'No fluxo completo, os campos gravados pelos eventos aparecem preenchidos na solicitação.',
    ['Cada decisão acrescenta uma linha, sem apagar as anteriores', 'A linha tem data, pessoa, decisão e parecer', 'O campo não pode ser editado na tela'],
    ['<code>hAPI.getCardValue</code> e <code>hAPI.setCardValue</code> em evento de processo.', '<code>getValue("WKUser")</code> identifica quem decidiu.'],
    'function beforeTaskSave(colleagueId, nextSequenceId, userList) {\n    var decisao = String(hAPI.getCardValue("decisao") || "");\n    if (decisao == "") return;\n\n    var agora = new java.text.SimpleDateFormat("dd/MM/yyyy HH:mm").format(new java.util.Date());\n    var linha = agora + " | " + getValue("WKUser") + " | " + decisao + " | " + hAPI.getCardValue("parecer");\n    var atual = String(hAPI.getCardValue("historico") || "");\n\n    hAPI.setCardValue("historico", atual + (atual ? "\\n" : "") + linha);\n}');
  def('j13', 'Os 6 cenários têm resultado anotado, e quem não tem permissão não consegue iniciar o processo.',
    ['Abri uma solicitação antes de publicar a versão nova', 'Ela foi aprovada depois da publicação sem erro', 'Uma solicitação nova usa o campo novo'],
    ['Campo obrigatório novo precisa estar condicionado à atividade de abertura.']);

  def('p01', 'O dataset aparece no Painel de Controle com as colunas e linhas, e o zoom mostra os nomes.',
    ['Consultando o dataset aparecem as 3 urgências', 'O prazo calculado muda conforme a urgência', 'Urgência sem cadastro gera mensagem de erro, não prazo zero'],
    ['Prefixo <code>ds_</code> no nome: <code>ds_prazos</code>.', 'Colunas em maiúsculas: <code>URGENCIA</code>, <code>DIAS</code>.', '<code>DatasetBuilder.newDataset()</code>, <code>addColumn</code>, <code>addRow</code>.'],
    'function createDataset(fields, constraints, sortFields) {\n    var dataset = DatasetBuilder.newDataset();\n    dataset.addColumn("URGENCIA");\n    dataset.addColumn("DIAS");\n    dataset.addRow(["baixa", "5"]);\n    dataset.addRow(["media", "3"]);\n    dataset.addRow(["alta", "1"]);\n    return dataset;\n}');
  def('p02', 'Ao trocar a filial, o zoom de centro de custo passa a mostrar só os centros dela.',
    ['Removendo a filial o centro de custo é limpo', 'Trocando a filial não sobra o centro antigo', 'O servidor recusa um centro que não é da filial'],
    ['<code>removedZoomItem</code> e <code>reloadZoomFilterValues</code>: nomes definidos pelo Fluig.'],
    'function removedZoomItem(item) {\n    if (item.inputId == "filial") {\n        window["centroCusto"].clear();\n        reloadZoomFilterValues("centroCusto", "FILIAL,");\n    }\n}');
  def('p13', 'O log mostra o SQL com <code>?</code> no lugar dos valores, e a lista de valores na mesma ordem.',
    ['Sem constraint o SQL não tem filtro de data', 'Com as duas datas aparecem dois <code>?</code> e dois valores', 'Nenhum valor digitado aparece dentro do texto do SQL'],
    ['<code>constraint.initialValue</code> e <code>constraint.finalValue</code>.', 'Cada <code>?</code> empurra um valor na mesma ordem.'],
    'if (c.fieldName == "DATA") {\n    if (c.initialValue) {\n        sql += " AND data_criacao >= ?";\n        valores.push(String(c.initialValue));\n    }\n    if (c.finalValue) {\n        sql += " AND data_criacao <= ?";\n        valores.push(String(c.finalValue));\n    }\n}');
  def('p03', 'Mudando o parâmetro no formulário, o log mostra o valor novo sem você alterar o código.',
    ['Alterei o parâmetro e a validação mudou junto', 'Apagando o parâmetro vale o padrão escolhido', 'Escrevi por que escolhi esse padrão'],
    ['Nome do parâmetro em maiúsculas: <code>PRAZO_MAX_DIAS</code>.', 'Converta com <code>parseInt(valor, 10)</code> e teste <code>isNaN</code>.'],
    'var PADRAO_PRAZO = 30; // o mais restritivo que ainda permite trabalhar\n\nfunction lerPrazoMaximo() {\n    var filtro = DatasetFactory.createConstraint("chave", "PRAZO_MAX_DIAS", "PRAZO_MAX_DIAS", ConstraintType.MUST);\n    var ds = DatasetFactory.getDataset("PARAMETROS", null, [filtro], null);\n    var valor = ds.rowsCount > 0 ? parseInt(ds.getValue(0, "valor"), 10) : NaN;\n    return isNaN(valor) ? PADRAO_PRAZO : valor;\n}');
  def('p04', 'Você tem no caderno a ordem real dos eventos, tirada do log do seu LAB.',
    ['Cada regra tem um evento e uma justificativa', 'A regra que bloqueia está em um evento before', 'O e-mail só sai depois que a etapa foi efetivada', 'Removi os logs de teste'],
    ['<strong>before</strong> impede; <strong>after</strong> só reage.']);
  def('p05', 'Os valores de fronteira (abaixo, igual e acima de cada limite) seguem o caminho certo.',
    ['Um valor acima do segundo limite vai para PRESIDENCIA', 'Valor igual ao limite segue a regra que documentei', 'Com limite2 menor ou igual a limite1 o envio falha com mensagem'],
    ['<code>calcularAlcada</code>, <code>limiteGestor</code>, <code>limiteDiretoria</code>: o nome diz o que é.', 'Compare primeiro com o maior limite.'],
    'function calcularAlcada(total, limiteGestor, limiteDiretoria) {\n    if (limiteDiretoria <= limiteGestor) throw "Limites de alçada mal configurados.";\n    if (total > limiteDiretoria) return "PRESIDENCIA";\n    if (total > limiteGestor) return "DIRETORIA";\n    return "GESTOR";\n}');
  def('p06', 'A tarefa de aprovação cai para o gestor certo nos três cenários.',
    ['Usuário comum só vê as próprias solicitações', 'Usuário do grupo de auditoria vê todas', 'Passar outro solicitante no filtro não libera os dados dele'],
    ['A segurança é aplicada <strong>dentro</strong> do dataset, nunca pelo filtro que vem do cliente.', '<code>getValue("WKUser")</code> identifica quem consulta.'],
    'var usuario = String(getValue("WKUser"));\nvar filtros = [\n    DatasetFactory.createConstraint("colleagueGroupPK.colleagueId", usuario, usuario, ConstraintType.MUST),\n    DatasetFactory.createConstraint("colleagueGroupPK.groupId", "AUDITORIA", "AUDITORIA", ConstraintType.MUST)\n];\nvar grupos = DatasetFactory.getDataset("colleagueGroup", null, filtros, null);\nvar ehAuditor = grupos.rowsCount > 0;\n// se não for auditor, filtre por usuario antes de devolver as linhas');
  def('p07', 'Trocando o endpoint aparece o 404 no log, e o usuário vê uma mensagem compreensível.',
    ['Um erro 4xx devolve <code>TIPO_ERRO</code> = NEGOCIO', 'Um erro 5xx ou queda devolve TECNICO', 'Usuário, senha e token não aparecem no código nem no log'],
    ['Coluna <code>TIPO_ERRO</code> com os valores <code>NEGOCIO</code> e <code>TECNICO</code>.'],
    'var status = parseInt(resposta.getStatusCode(), 10);\nif (status >= 400 && status < 500) {\n    dataset.addRow(["NEGOCIO", "Dado recusado pelo sistema de destino."]);\n} else if (status >= 500) {\n    dataset.addRow(["TECNICO", "Serviço fora do ar."]);\n}\n// no catch: também é TECNICO');
  def('p08', 'Os três cenários (OK, erro de negócio e erro técnico) seguem caminhos diferentes.',
    ['A solução usa uma chave que não muda entre as tentativas', 'Repetir o envio não cria um segundo título', 'Previ o caso em que o destino não aceita a chave'],
    ['Chave de idempotência = número da solicitação (<code>getValue("WKNumProces")</code>).']);
  def('p09', 'A consulta roda no banco de teste e devolve um total por pedido.',
    ['Cada pedido aparece uma única vez', 'Conferi o total de um pedido na mão', 'Sei explicar o JOIN, o WHERE e o GROUP BY'],
    ['Apelidos curtos e claros: <code>p</code> pedido, <code>c</code> cliente, <code>i</code> item.'],
    'SELECT p.numero, c.nome, SUM(i.quantidade * i.valor) AS total\nFROM pedido p\nINNER JOIN cliente c ON c.id = p.cliente_id\nINNER JOIN item i ON i.pedido_id = p.numero\nWHERE p.status = \'ABERTO\'\nGROUP BY p.numero, c.nome\nORDER BY total DESC', 'sql');
  def('p10', 'A widget aparece na página de teste e lista as solicitações.',
    ['Digitar filtra sem nova chamada na aba Network', 'Apagar a busca mostra tudo de novo', 'Texto com <code>&lt;b&gt;</code> aparece como texto, sem virar negrito'],
    ['<code>this.linhas</code> guarda o resultado; <code>desenhar(filtro)</code> mostra.', 'Use <code>.text()</code>, nunca HTML montado com dado do usuário.'],
    'desenhar: function (filtro) {\n    var termo = String(filtro || "").toLowerCase();\n    var lista = this.DOM.find(".lista").empty();\n    this.linhas.filter(function (linha) {\n        return String(linha.titulo).toLowerCase().indexOf(termo) >= 0;\n    }).forEach(function (linha) {\n        lista.append($("<li>").text(linha.titulo));\n    });\n}');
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

  /* ---------- exercícios que rodam na tela (simulação, não é o Fluig) ----------
     starter = ponto de partida · setup = o que a simulação fornece · cases = { nome, run, expect } */
  var hoje = 'var java = { text: { SimpleDateFormat: function () { this.format = function () { return "2026-05-10"; }; } }, util: { Date: function () {} } };';
  var formMock = 'function novoForm(valores) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return "MOD"; } }; }';

  G.j04.run = {
    intro: 'Escreva <code>paraMoeda(numero)</code>.',
    server: true,
    starter: 'function paraMoeda(numero) {\n    // devolva no formato R$ 1.234,50\n\n}',
    setup: '',
    cases: [
      { nome: 'paraMoeda(0)', run: 'return paraMoeda(0);', expect: 'R$ 0,00' },
      { nome: 'paraMoeda(5.5)', run: 'return paraMoeda(5.5);', expect: 'R$ 5,50' },
      { nome: 'paraMoeda(1234.5)', run: 'return paraMoeda(1234.5);', expect: 'R$ 1.234,50' },
      { nome: 'paraMoeda(1000000)', run: 'return paraMoeda(1000000);', expect: 'R$ 1.000.000,00' }
    ]
  };
  G.j07.run = {
    intro: 'Escreva o <code>enableFields</code>: o campo <code>parecer</code> só pode ser editado na atividade 5 (aprovação).',
    server: true,
    starter: 'function enableFields(form) {\n    var atividade = parseInt(getValue("WKNumState"), 10);\n\n}',
    setup: formMock,
    cases: [
      { nome: 'Na abertura (atividade 4)', run: 'var f = novoForm({}); enableFields(f); return f.ativo.parecer;', expect: false, global: { WKNumState: '4' } },
      { nome: 'Na aprovação (atividade 5)', run: 'var f = novoForm({}); enableFields(f); return f.ativo.parecer;', expect: true, global: { WKNumState: '5' } },
      { nome: 'Depois (atividade 7)', run: 'var f = novoForm({}); enableFields(f); return f.ativo.parecer;', expect: false, global: { WKNumState: '7' } }
    ]
  };
  G.j08.run = {
    intro: 'Escreva o <code>validateForm</code>: com <code>urgencia</code> “alta”, <code>dataDesejada</code> é obrigatória e não pode ser anterior a hoje. Na simulação, hoje é 2026-05-10.',
    server: true,
    starter: 'function validateForm(form) {\n    var urgencia = String(form.getValue("urgencia"));\n    var hoje = new java.text.SimpleDateFormat("yyyy-MM-dd").format(new java.util.Date());\n\n}',
    setup: hoje + formMock + 'function tentar(v) { try { validateForm(novoForm(v)); return "envia"; } catch (e) { if (e instanceof Error) throw e; return "bloqueia"; } }',
    cases: [
      { nome: 'Alta sem data', run: 'return tentar({ urgencia: "alta" });', expect: 'bloqueia' },
      { nome: 'Alta com data de ontem', run: 'return tentar({ urgencia: "alta", dataDesejada: "2026-05-09" });', expect: 'bloqueia' },
      { nome: 'Alta com a data de hoje', run: 'return tentar({ urgencia: "alta", dataDesejada: "2026-05-10" });', expect: 'envia' },
      { nome: 'Baixa sem data', run: 'return tentar({ urgencia: "baixa" });', expect: 'envia' }
    ]
  };
  G.j12.run = {
    intro: 'Escreva o <code>beforeTaskSave</code>: acrescente ao campo <code>historico</code> uma linha <code>data | usuario | decisao | parecer</code>, sem apagar as anteriores. Sem decisão, não grave nada. Formate a data com <code>SimpleDateFormat</code> (na simulação ela devolve 2026-05-10).',
    server: true,
    entrega: [
      { nome: 'Uma decisão gera uma linha completa', run: 'card = { decisao: "aprovado", parecer: "de acordo" }; beforeTaskSave(); var h = String(card.historico || ""); var falta = [["data", "2026"], ["pessoa", "maria"], ["decisão", "aprovado"], ["parecer", "de acordo"]].filter(function (p) { return h.indexOf(p[1]) < 0; }).map(function (p) { return p[0]; }); return falta.length ? "falta: " + falta.join(", ") : "completa";', expect: 'completa', global: { WKUser: 'maria' } },
      { nome: 'A linha anterior continua lá', run: 'card = { historico: "linha antiga", decisao: "aprovado", parecer: "ok" }; beforeTaskSave(); return String(card.historico).indexOf("linha antiga") >= 0 ? "mantida" : "apagada";', expect: 'mantida', global: { WKUser: 'maria' } }
    ],
    starter: 'function beforeTaskSave(colleagueId, nextSequenceId, userList) {\n    var atual = String(hAPI.getCardValue("historico") || "");\n\n}',
    setup: hoje + 'var card = {}; var hAPI = { getCardValue: function (n) { return card[n] === undefined ? "" : card[n]; }, setCardValue: function (n, v) { card[n] = v; } };',
    cases: [
      { nome: 'Primeira decisão', run: 'card = { decisao: "aprovado", parecer: "ok" }; beforeTaskSave(); return card.historico;', expect: '2026-05-10 | maria | aprovado | ok', global: { WKUser: 'maria' } },
      { nome: 'Segunda decisão mantém a primeira', run: 'card = { historico: "joao | devolvido | corrigir", decisao: "aprovado", parecer: "ok" }; beforeTaskSave(); return card.historico;', expect: 'joao | devolvido | corrigir\n2026-05-10 | maria | aprovado | ok', global: { WKUser: 'maria' } },
      { nome: 'Sem decisão não grava', run: 'card = {}; beforeTaskSave(); return String(card.historico || "");', expect: '', global: { WKUser: 'maria' } }
    ]
  };
  G.p01.run = {
    intro: 'Crie o <code>createDataset</code> com as colunas <code>URGENCIA</code> e <code>DIAS</code> e três linhas: baixa 5, media 3, alta 1.',
    server: true,
    entrega: [
      { nome: 'Colunas URGENCIA e DIAS', run: 'var c = createDataset().colunas; return c.indexOf("URGENCIA") >= 0 && c.indexOf("DIAS") >= 0 ? "presentes" : "colunas: " + c.join(",");', expect: 'presentes' },
      { nome: 'Uma linha por urgência (3)', run: 'return createDataset().linhas.length;', expect: 3 }
    ],
    starter: 'function createDataset(fields, constraints, sortFields) {\n    var dataset = DatasetBuilder.newDataset();\n\n    return dataset;\n}',
    setup: 'var DatasetBuilder = { newDataset: function () { var c = [], r = []; return { colunas: c, linhas: r, addColumn: function (n) { c.push(String(n)); }, addRow: function (l) { r.push(l.map(String)); } }; } };',
    cases: [
      { nome: 'Colunas', run: 'return createDataset().colunas.join(",");', expect: 'URGENCIA,DIAS' },
      { nome: 'Quantidade de linhas', run: 'return createDataset().linhas.length;', expect: 3 },
      { nome: 'Prazos por urgência', run: 'return createDataset().linhas.map(function (l) { return l.join("="); }).sort().join(" ");', expect: 'alta=1 baixa=5 media=3' }
    ]
  };
})();
