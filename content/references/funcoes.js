/* "Onde roda, quem chama, o que é cada nome": montado a partir do próprio código exibido.
   Só entram nomes reais da API (conferidos em fluig.d.ts e nos samples oficiais). */
(function () {
  var E = function (s) { return FA.esc(s); };

  /* funções com NOME FIXO: você escreve, o Fluig chama */
  var EVENTOS = {
    displayFields: ['servidor', 'O Fluig chama toda vez que o formulário é montado, antes de aparecer na tela.'],
    enableFields: ['servidor', 'O Fluig chama ao montar o formulário, para decidir o que pode ser editado.'],
    validateForm: ['servidor', 'O Fluig chama quando a pessoa clica em Salvar ou Enviar. Um <code>throw</code> impede a gravação.'],
    beforeTaskSave: ['servidor', 'O Fluig chama antes de gravar a movimentação da solicitação. Um <code>throw</code> cancela o envio.'],
    beforeStateEntry: ['servidor', 'O Fluig chama antes de a solicitação entrar em uma atividade.'],
    createDataset: ['servidor', 'O Fluig chama sempre que alguém consulta este dataset (zoom, formulário, script ou tela de datasets).'],
    'servicetaskN': ['servidor', 'O Fluig chama quando a solicitação chega na atividade de serviço. O número no nome é o número da atividade no diagrama.'],
    resolve: ['servidor', 'O Fluig chama para descobrir quem vai receber a tarefa (mecanismo customizado).'],
    setSelectedZoomItem: ['navegador', 'O Fluig chama na tela quando a pessoa escolhe um item em um campo zoom.'],
    'SuperWidget.extend': ['navegador', 'O portal cria a widget e chama <code>init</code> quando ela aparece na página.']
  };

  /* [expressão que procura no código, nome exibido, origem, explicação] */
  var API = [
    [/\bgetValue\("WK/, 'getValue("WK…")', 'Fluig', 'Lê um dado da solicitação atual: usuário, empresa, número, atividade. Só no servidor.'],
    [/\bform\.getValue\(/, 'form.getValue("campo")', 'Fluig', 'Lê o valor de um campo do formulário (evento de formulário).'],
    [/\bform\.setValue\(/, 'form.setValue("campo", valor)', 'Fluig', 'Escreve em um campo do formulário.'],
    [/\bform\.getFormMode\(/, 'form.getFormMode()', 'Fluig', 'Diz o modo: ADD (novo), MOD (editando) ou VIEW (só leitura).'],
    [/\bform\.setEnabled\(/, 'form.setEnabled("campo", false)', 'Fluig', 'Libera ou bloqueia a edição de um campo.'],
    [/\bform\.setShowDisabledFields\(/, 'form.setShowDisabledFields(true)', 'Fluig', 'Mantém visíveis os campos bloqueados.'],
    [/\bform\.setVisibleById\(/, 'form.setVisibleById("id", condição)', 'Fluig', 'Mostra ou esconde um elemento pelo id.'],
    [/\bform\.getChildrenIndexes\(/, 'form.getChildrenIndexes("tabela")', 'Fluig', 'Lista os números das linhas de uma tabela pai e filho.'],
    [/\bcustomHTML\.append\(/, 'customHTML.append(…)', 'Fluig', 'Envia um trecho de HTML/script do servidor para a tela.'],
    [/\bhAPI\.getCardValue\(/, 'hAPI.getCardValue("campo")', 'Fluig', 'Lê um campo do formulário dentro de um script de processo.'],
    [/\bhAPI\.setCardValue\(/, 'hAPI.setCardValue("campo", valor)', 'Fluig', 'Grava um campo do formulário dentro de um script de processo.'],
    [/\bhAPI\.getChildrenIndexes\(/, 'hAPI.getChildrenIndexes("tabela")', 'Fluig', 'Lista as linhas da tabela pai e filho, no script de processo.'],
    [/\bhAPI\.listAttachments\(/, 'hAPI.listAttachments()', 'Fluig', 'Devolve os anexos da solicitação. Use .size() para contar.'],
    [/\bhAPI\.addCardChild\(/, 'hAPI.addCardChild("tabela", mapa)', 'Fluig', 'Acrescenta uma linha na tabela pai e filho pelo servidor.'],
    [/\bDatasetFactory\.createConstraint\(/, 'DatasetFactory.createConstraint(…)', 'Fluig', 'Cria um filtro: campo, valor inicial, valor final e tipo (MUST = obrigatório).'],
    [/\bDatasetFactory\.getDataset\(/, 'DatasetFactory.getDataset(nome, campos, filtros, ordem)', 'Fluig', 'Consulta um dataset. No servidor use rowsCount e getValue; no navegador use .values.'],
    [/\bDatasetBuilder\.newDataset\(/, 'DatasetBuilder.newDataset()', 'Fluig', 'Cria a tabela vazia que o seu dataset vai devolver.'],
    [/\.addColumn\(/, 'addColumn / addRow', 'Fluig', 'Define as colunas e acrescenta linhas no dataset que você está montando.'],
    [/\blog\.(info|warn|error)\(/, 'log.info / log.warn / log.error', 'Fluig', 'Escreve no log do servidor (server.log). É o "console.log" do lado servidor.'],
    [/\bfluigAPI\.getAuthorizeClientService\(/, 'fluigAPI.getAuthorizeClientService().invoke(…)', 'Fluig', 'Chama um serviço REST cadastrado no Painel de Controle. URL e senha ficam lá, não no código.'],
    [/\bDatasetFactory\b[\s\S]*\$\(|\$\([\s\S]*\bDatasetFactory\b/, 'vcXMLRPC.js', 'Fluig', 'Para usar DatasetFactory no navegador, o HTML do formulário precisa carregar /webdesk/vcXMLRPC.js.'],
    [/\bFLUIGC\.toast\(/, 'FLUIGC.toast({…})', 'Fluig', 'Aviso pequeno na tela, do Style Guide. Só no navegador.'],
    [/\bFLUIGC\.message\.confirm\(/, 'FLUIGC.message.confirm({…})', 'Fluig', 'Caixa de confirmação do Style Guide. Só no navegador.'],
    [/\bwdkAddChild\(/, 'wdkAddChild("tabela")', 'Fluig', 'Acrescenta uma linha na tabela pai e filho pela tela e devolve o número dela.'],
    [/\breloadZoomFilterValues\(/, 'reloadZoomFilterValues("campo", "COLUNA,valor")', 'Fluig', 'Refaz o filtro de outro zoom do formulário.'],
    [/\bWCMAPI\.getServerURL\(/, 'WCMAPI.getServerURL()', 'Fluig', 'Endereço do portal atual, na tela.'],
    [/\$\(|\$\.ajax/, '$(…)', 'jQuery', 'Biblioteca de tela. Só existe no navegador; no servidor dá erro.'],
    [/\bjava\.|javax\./, 'java.… / javax.…', 'Java', 'Classe Java chamada de dentro do script. Só no servidor.'],
    [/\bJSON\./, 'JSON.stringify / JSON.parse', 'JavaScript', 'Transforma objeto em texto e texto em objeto.']
  ];

  /* blocos que não têm evento no código: onde rodam e quem dispara */
  var MANUAL = {
    'j02.0': ['ferramenta', 'Ninguém chama: é a configuração que o VS Code lê para dar autocomplete.'],
    'j03.0': ['navegador', 'O portal desenha este HTML quando alguém abre o formulário.'],
    'j09.0': ['navegador', 'HTML do formulário. O Fluig cria os botões de linha por causa do atributo tablename.'],
    'j10.zoom': ['navegador', 'HTML do formulário. O Fluig transforma o campo em uma busca.'],
    'j11.0': ['servidor', 'Não é um arquivo: digite esta expressão nas propriedades do gateway. O Fluig a avalia para escolher o caminho.'],
    'j13.0': ['ferramenta', 'Não é código: roteiro que você preenche enquanto testa.'],
    'p10.0': ['navegador', 'Modelo da tela da widget. O portal monta este HTML na página.'],
    's01.0': ['ferramenta', 'Não é código: registro escrito de uma decisão técnica.'],
    's04.0': ['ferramenta', 'Não é código: plano para publicar e voltar atrás.']
  };

  var BADGE = { servidor: '🖥️ Roda no SERVIDOR', navegador: '🌐 Roda no NAVEGADOR', ferramenta: '📄 Não é executado pelo Fluig' };

  function declaradas(code) {
    var out = [], re = /function\s+([A-Za-z_]\w*)\s*\(/g, m;
    while ((m = re.exec(code))) if (out.indexOf(m[1]) < 0) out.push(m[1]);
    return out;
  }
  function evento(nome) { return /^servicetask\d+$/.test(nome) ? EVENTOS.servicetaskN : (EVENTOS.hasOwnProperty(nome) ? EVENTOS[nome] : null); }

  function contexto(c, lesson, k) {
    var nomes = declaradas(c.c), achados = [];
    nomes.forEach(function (n) { if (evento(n)) achados.push([n, evento(n)]); });
    if (/SuperWidget\.extend/.test(c.c)) achados.push(['SuperWidget.extend', EVENTOS['SuperWidget.extend']]);
    if (achados.length) return { run: achados[0][1][0], quem: achados.map(function (a) { return '<li><code>' + E(a[0]) + '</code>: ' + a[1][1] + '</li>'; }).join('') };
    var man = c.run ? [c.run, c.who] : MANUAL[lesson + '.' + (c.zoom ? 'zoom' : k)];
    if (man) return { run: man[0], quem: '<li>' + man[1] + '</li>' };
    var tela = /\$\(|FLUIGC|wdkAddChild|document\./.test(c.c) || c.l === 'html' || c.l === 'css';
    var quem = /document\)\.ready/.test(c.c) ? '<li><strong>A própria tela:</strong> o bloco <code>$(document).ready</code> roda quando o formulário termina de carregar e liga as funções aos campos. Elas não têm nome reservado do Fluig.</li>'
      : (/onclick=/.test(c.c) ? '<li><strong>O clique de um botão</strong> do seu HTML. O nome da função é seu.</li>' : '<li>Nenhuma função daqui tem nome reservado: ela só roda quando outra parte do seu código chama.</li>');
    return { run: tela ? 'navegador' : 'servidor', quem: quem };
  }

  FA.explicaCodigo = function (c, lesson, k) {
    var x = contexto(c, lesson, k);
    return '<div class="runs ' + x.run + '"><strong>' + BADGE[x.run] + '</strong><span>Quem executa:</span><ul>' + x.quem + '</ul></div>';
  };

  FA.funcoesDe = function (c) {
    if (c.l !== 'js') return '';
    var linhas = [];
    declaradas(c.c).forEach(function (n) {
      linhas.push(evento(n) ? ['<code>' + E(n) + '</code>', 'fluig', 'Fluig · nome fixo', 'Não mude o nome: é por ele que o Fluig encontra a função.']
        : ['<code>' + E(n) + '</code>', 'sua', 'Sua função', 'Você inventou o nome. Ela só roda onde o código a chama.']);
    });
    API.forEach(function (a) {
      if (a[0].test(c.c)) linhas.push(['<code>' + E(a[1]) + '</code>', a[2].toLowerCase(), a[2] === 'Fluig' ? 'Do Fluig' : a[2], E(a[3])]);
    });
    if (!linhas.length) return '';
    return '<div class="fns"><h4>Os nomes que aparecem neste código</h4><ul>' + linhas.map(function (l) {
      return '<li>' + l[0] + '<span class="who who-' + l[1] + '">' + l[2] + '</span><p>' + l[3] + '</p></li>';
    }).join('') + '</ul></div>';
  };
})();
