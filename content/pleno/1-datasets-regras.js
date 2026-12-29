(function () {
var c = String.raw, D = FA.D;
FA.module({ id: 'p-data', level: 'pleno', title: 'Datasets', desc: 'Criar, filtrar e usar dados como camada de integração e configuração.' });
FA.module({ id: 'p-regras', level: 'pleno', title: 'Regras de negócio e permissões', desc: 'Eventos na ordem certa, alçada, atribuição e acesso.' });

FA.lesson({
  id: 'p01', mod: 'p-data', min: 65, diff: 2, pre: ['j10'], title: 'Dataset customizado (createDataset)',
  video: FA.D.video('p01', 'Passo a passo desta aula', 'Com narração e música, 54 segundos. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Escrever um dataset que devolve dados próprios e trata a própria falha.',
  explain: '<p>Um dataset customizado é um arquivo com a função <code>createDataset</code>, executada no servidor. Ele monta colunas e linhas. Quem consome (zoom, widget, evento) não precisa saber de onde os dados vieram: ERP, banco ou uma lista fixa.</p><p><strong>Quando usar:</strong> dados calculados ou externos. <strong>Quando evitar:</strong> um cadastro simples mantido por usuários — um formulário já vira dataset.</p>',
  visual: D.flow([['Consumidor', 'zoom / evento'], ['createDataset', 'seu código', 'hl'], ['Fonte', 'ERP, banco, lista'], ['Linhas', 'colunas + valores', 'ok']], 'O dataset é a fachada entre o Fluig e a fonte.'),
  example: '<p>A lista de centros de custo vem de outro sistema. O formulário não deve chamar esse sistema diretamente: chama o dataset.</p>',
  code: [{ f: 'ds_centros_custo.js', p: 'datasets/', l: 'js', c: c`
function createDataset(fields, constraints, sortFields) {
    var ds = DatasetBuilder.newDataset();
    ds.addColumn("CODIGO");
    ds.addColumn("NOME");
    ds.addColumn("ERRO");

    try {
        var base = [["100", "Administrativo"], ["200", "Financeiro"], ["300", "Tecnologia"]];
        for (var i = 0; i < base.length; i++) {
            ds.addRow([base[i][0], base[i][1], ""]);
        }
    } catch (e) {
        log.error("[ds_centros_custo] " + e);
        ds.addRow(["", "", "Não foi possível consultar os centros de custo."]);
    }
    return ds;
}`, e: ['<code>DatasetBuilder.newDataset()</code> cria a tabela.', 'Cada <code>addRow</code> segue a ordem das colunas.', 'A coluna <code>ERRO</code> permite ao consumidor distinguir “vazio” de “falhou”.', 'O nome do dataset é o nome do arquivo.'], dep: 'Nenhuma: os dados são fixos para você treinar.', res: 'Três linhas na consulta do dataset.', test: 'Exporte e consulte em Painel de Controle → Datasets.', err: 'Número de valores no <code>addRow</code> diferente do número de colunas. Nome de coluna com espaço ou acento.' }],
  research: '<p>TDN → Desenvolvimento de Datasets → Construção do Dataset Avançado.</p>',
  guided: ['Crie o dataset pelo Studio e cole o código.', 'Consulte no Painel.', 'Ligue um zoom do formulário a ele (displayKey NOME).'],
  challenge: { text: 'Crie <code>ds_prazos</code> com colunas URGENCIA e DIAS, e use-o em um evento para calcular o prazo de atendimento.', hints: ['Consuma com DatasetFactory.getDataset e percorra rowsCount.', 'O que fazer se a urgência não estiver na lista?'], solution: '<p>Três linhas (baixa/5, média/3, alta/1). No evento, procure a linha da urgência escolhida; se não achar, <strong>falhe com mensagem</strong> em vez de assumir zero dias.</p>' },
  quiz: [
    { q: 'Qual função um dataset customizado precisa ter?', opts: ['main', 'createDataset', 'onLoad', 'validateForm'], a: 1, why: 'É o ponto de entrada.' },
    { q: 'O que há de errado?', code: 'ds.addColumn("CODIGO");\nds.addColumn("NOME");\nds.addRow(["100"]);', opts: ['Nada', 'A linha tem menos valores que as colunas', 'addColumn não existe', 'Falta ponto e vírgula'], a: 1, why: 'Linha e colunas precisam casar.' },
    { q: 'O ERP caiu. Qual comportamento do dataset é melhor?', opts: ['Retornar vazio em silêncio', 'Registrar no log e devolver uma indicação de erro', 'Inventar dados', 'Travar em loop'], a: 1, why: 'Vazio silencioso leva a decisões erradas.' }],
  checklist: ['Criei e consultei um dataset', 'Diferencio vazio de erro', 'Sei quando um formulário-cadastro basta'],
  src: ['tdn-data', 'v-ds-tipos-2026', 'v-ds-adv', 'v-ds-estrutura-2026']
});

FA.lesson({
  id: 'p02', mod: 'p-data', min: 60, diff: 2, pre: ['p01'], title: 'Constraints, zoom filtrado e desempenho',
  video: FA.D.video('p02', 'Passo a passo desta aula', 'Com narração e música, 1 min 13 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Receber filtros, devolver só o necessário e filtrar um zoom por outro campo.',
  explain: '<p>As <strong>constraints</strong> chegam como lista no <code>createDataset</code>. Se você ignorá-las, o zoom pesquisa e nada muda. Filtre <strong>na origem</strong>: trazer tudo para filtrar depois é lento e pesa no sistema de origem.</p><ul><li><code>fieldName</code> e <code>initialValue</code> são o essencial.</li><li>Ignore campos técnicos como <code>sqlLimit</code>.</li><li>Busca parcial pode vir com <code>%</code>: trate.</li></ul>',
  visual: D.cols([['Ruim', ['Busca 50 mil linhas', 'Filtra em JavaScript', 'Zoom demora'], 'err'], ['Bom', ['Passa o filtro à fonte', 'Limita linhas', 'Zoom responde rápido'], 'ok']], 'Mesmo resultado, custo muito diferente.'),
  example: '<p>Depois de escolher a filial, o zoom de centro de custo deve mostrar só os daquela filial.</p>',
  code: [{ f: 'ds_centros_custo.js (leitura de filtros)', p: 'datasets/', l: 'js', c: c`
// O FLUIG chama esta função e entrega os filtros em "constraints"
function createDataset(fields, constraints, sortFields) {
    var ds = DatasetBuilder.newDataset();
    ds.addColumn("CODIGO");
    ds.addColumn("NOME");

    var filtros = lerFiltros(constraints);
    var base = [["100", "Administrativo"], ["200", "Financeiro"], ["300", "Tecnologia"]];

    for (var i = 0; i < base.length; i++) {
        if (combina(base[i][1], filtros["NOME"])) ds.addRow([base[i][0], base[i][1]]);
    }
    return ds;
}

// SUA função: transforma a lista de constraints em um objeto simples
function lerFiltros(constraints) {
    var filtros = {};
    if (constraints == null) return filtros;
    for (var i = 0; i < constraints.length; i++) {
        var campo = String(constraints[i].fieldName);
        if (campo == "sqlLimit") continue;
        filtros[campo] = String(constraints[i].initialValue).replace(/%/g, "");
    }
    return filtros;
}

// SUA função: sem filtro aceita tudo; com filtro procura o trecho no nome
function combina(nome, filtro) {
    if (!filtro) return true;
    return nome.toLowerCase().indexOf(filtro.toLowerCase()) >= 0;
}`, e: ['Transforma a lista em um objeto fácil de usar.', '<code>String()</code> converte o objeto Java.', '<code>combina</code> faz busca parcial sem diferenciar maiúsculas.'], dep: 'Dataset da aula anterior.', res: 'O zoom passa a filtrar pelo que é digitado.', test: 'Digite parte de um nome no zoom.', err: 'Comparar com <code>==</code> e não achar nada na busca parcial.' },
  { f: 'filtro entre zooms', p: 'Arquivo JS do formulário', l: 'js', c: c`
function setSelectedZoomItem(item) {
    if (item.inputId == "filial") {
        reloadZoomFilterValues("centroCusto", "FILIAL," + item.CODIGO);
    }
}`, e: ['Quando a filial é escolhida, recarrega o zoom dependente.', 'O segundo argumento é <code>coluna,valor</code>, que chega ao dataset como constraint.'], dep: 'Dois zooms: <code>filial</code> e <code>centroCusto</code>; o dataset deve ler a constraint FILIAL.', res: 'A lista de centros muda conforme a filial.', test: 'Alterne entre duas filiais.', err: 'Não limpar o centro de custo já escolhido quando a filial muda.' }],
  research: '<p>SAMPLES/projetos: <code>form-smart-zoom</code> e <code>form-smart-filter</code> são os exemplos oficiais.</p>',
  guided: ['Aplique <code>lerFiltros</code> no seu dataset.', 'Crie a coluna FILIAL.', 'Ligue os dois zooms.'],
  challenge: { text: 'Limpe o zoom dependente quando o principal for removido ou trocado.', hints: ['Existe a função removedZoomItem(item).', 'window[item.inputId] ajuda a acessar o componente de zoom.'], solution: FA.codeBlock('function removedZoomItem(item) {\n    if (item.inputId == "filial") {\n        window["centroCusto"].clear();\n        reloadZoomFilterValues("centroCusto", "FILIAL,");\n    }\n}', 'js') + '<p>Confira no LAB o comportamento do filtro vazio na sua versão. Valide também no servidor se o centro pertence à filial.</p>' },
  quiz: [
    { q: 'O zoom pesquisa, mas a lista nunca muda. Causa provável?', opts: ['Dataset ignora as constraints', 'Tema escuro', 'Falta gateway', 'Processo sem versão'], a: 0, why: 'O filtro chega, mas não é aplicado.' },
    { q: 'Onde filtrar 50 mil registros?', opts: ['No navegador', 'Na origem', 'No CSS', 'No zoom depois de carregar'], a: 1, why: 'Menos dados trafegados e processados.' },
    { q: 'O usuário troca a filial e o centro de custo antigo continua preenchido. Risco?', opts: ['Nenhum', 'Gravar combinação inválida', 'Erro de sintaxe', 'Perder o login'], a: 1, why: 'Limpe o dependente e valide no servidor.' }],
  checklist: ['Leio constraints', 'Filtro na origem', 'Sei encadear zooms'],
  src: ['tdn-data', 's-projetos', 'v-zoom']
});

FA.lesson({
  id: 'p13', mod: 'p-data', min: 55, diff: 3, pre: ['p02'], title: 'Filtro no banco: da constraint ao WHERE',
  video: FA.D.video('p13', 'Passo a passo desta aula', 'Com narração e música, 1 min 08 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Transformar constraints em WHERE parametrizado para o banco devolver só o que foi pedido.',
  explain: '<p>Filtrar no formulário, ou com um <code>if</code> depois de ler tudo, funciona na base de teste e <strong>trava quando a tabela cresce</strong>: o banco lê as linhas, a rede transporta e o servidor monta um dataset que quase todo é descartado. O filtro tem de ir <strong>junto com a consulta</strong>.</p><ol><li>Leia cada constraint.</li><li>Aceite só os campos de uma <strong>lista sua</strong>: o nome da coluna nunca vem de fora.</li><li>Monte o <code>WHERE</code> com <code>?</code> e entregue o valor pelo <code>PreparedStatement</code>.</li><li>Limite as linhas com <code>setMaxRows</code>.</li></ol><p class="callout warn">A constraint <strong>não vira SQL sozinha</strong> em dataset customizado. Se o seu código não a ler, ela é ignorada. E nunca concatene o valor no texto do SQL.</p><p>A fonte é uma API REST (Protheus, RM)? A ideia é a mesma: passe o filtro como parâmetro da chamada, em vez de baixar a lista inteira.</p>',
  visual: D.cols([['Filtrar depois', ['SELECT sem WHERE', '200 mil linhas viajam', 'JavaScript descarta quase tudo'], 'err'], ['Filtrar no banco', ['Constraint vira WHERE', 'Só as linhas pedidas', 'setMaxRows limita o resto'], 'ok']], 'O resultado na tela é igual; o trabalho do servidor não.'),
  example: '<p>O zoom de centro de custo abria na hora nos testes, com 40 registros. Em produção, com dezenas de milhares, cada busca demora e o dataset pesa no servidor. O formulário não mudou: só a quantidade de dados.</p>',
  code: [{ f: 'ds_centros_custo_banco.js', p: 'datasets/', l: 'js', c: c`
function createDataset(fields, constraints, sortFields) {
    var ds = DatasetBuilder.newDataset();
    ds.addColumn("CODIGO");
    ds.addColumn("NOME");
    ds.addColumn("ERRO");

    var consulta = montarConsulta(constraints);
    var conn = null, stmt = null, rs = null;
    try {
        var fonte = new javax.naming.InitialContext().lookup("java:/jdbc/BANCO_LEGADO");
        conn = fonte.getConnection();
        stmt = conn.prepareStatement(consulta.sql);
        for (var i = 0; i < consulta.valores.length; i++) {
            stmt.setString(i + 1, consulta.valores[i]);
        }
        stmt.setMaxRows(100);
        rs = stmt.executeQuery();
        while (rs.next()) {
            ds.addRow([String(rs.getString("codigo")), String(rs.getString("nome")), ""]);
        }
    } catch (e) {
        log.error("[ds_centros_custo_banco] " + e);
        ds.addRow(["", "", "Não foi possível consultar os centros de custo."]);
    } finally {
        if (rs != null) rs.close();
        if (stmt != null) stmt.close();
        if (conn != null) conn.close();
    }
    return ds;
}

// SUA função: transforma as constraints em WHERE, só com campos permitidos
function montarConsulta(constraints) {
    var colunas = { "CODIGO": "codigo", "NOME": "nome", "FILIAL": "filial" };
    var sql = "SELECT codigo, nome FROM centro_custo WHERE ativo = ?";
    var valores = ["S"];

    if (constraints != null) {
        for (var i = 0; i < constraints.length; i++) {
            var campo = String(constraints[i].fieldName);
            var valor = String(constraints[i].initialValue);
            if (!colunas.hasOwnProperty(campo) || valor == "") continue;

            if (campo == "NOME") {
                sql += " AND nome LIKE ?";
                valores.push("%" + valor.replace(/%/g, "") + "%");
            } else {
                sql += " AND " + colunas[campo] + " = ?";
                valores.push(valor);
            }
        }
    }
    return { sql: sql + " ORDER BY nome", valores: valores };
}`, e: ['<code>colunas</code> é a lista do que pode ser filtrado. <code>sqlLimit</code> e campos desconhecidos ficam de fora.', 'O nome da coluna sai da sua lista; o valor vai por <code>?</code>.', '<code>setMaxRows</code> segura o volume quando não vem filtro.', 'Este exemplo trata todo filtro como “E” e igualdade. Se quem consulta usar intervalo (<code>finalValue</code>), <code>SHOULD</code> ou <code>MUST_NOT</code>, trate esses casos também.'], dep: 'Datasource JDBC autorizado e usuário somente leitura. <code>BANCO_LEGADO</code>, a tabela e as colunas são de exemplo.', res: 'O banco devolve apenas as linhas pedidas, no máximo 100.', test: 'Consulte sem filtro, com FILIAL, com parte do nome e com um texto contendo aspas simples.', err: 'Concatenar o valor no SQL; usar o <code>fieldName</code> direto como nome de coluna; ler tudo e filtrar em um <code>if</code>.' }],
  research: '<p>TDN → “Datasets acessando banco de dados externo”. No banco, peça o plano de execução da consulta para ver se ela usa índice. A aula <a href="#/aula/p09">SOAP e banco de dados (JDBC)</a> detalha a conexão.</p>',
  guided: ['No seu dataset, escreva no log o SQL montado e os valores (sem dados pessoais).', 'Consulte com e sem constraint e compare.', 'Sem banco no LAB? Escreva só a <code>montarConsulta</code> e confira o SQL gerado no log.'],
  challenge: { text: 'Aceite um intervalo de datas: filtre DATA entre <code>initialValue</code> e <code>finalValue</code> sem concatenar.', hints: ['São dois <code>?</code> para a mesma coluna.', 'O que fazer se só um dos dois vier preenchido?'], solution: '<p>Acrescente <code>AND data_criacao &gt;= ?</code> quando houver valor inicial e <code>AND data_criacao &lt;= ?</code> quando houver valor final, empurrando cada valor na mesma ordem. Confirme o formato de data esperado pelo banco.</p>' },
  quiz: [
    { q: 'O zoom funciona no teste e fica lento em produção. O dataset lê a tabela inteira e filtra com <code>if</code>. Correção?', opts: ['Filtrar no formulário', 'Levar o filtro para o WHERE da consulta', 'Aumentar o zoom', 'Trocar o tema'], a: 1, why: 'O banco passa a devolver só o necessário.' },
    { q: 'Qual linha é perigosa?', code: 'sql += " AND nome = \'" + valor + "\'";', opts: ['Nenhuma', 'O valor é concatenado no SQL: permite injeção', 'Falta setMaxRows', 'sql não pode ser somada'], a: 1, why: 'Use ? e setString: o valor nunca vira comando.' },
    { q: 'O que fazer com o fieldName recebido na constraint?', opts: ['Usar direto como coluna', 'Aceitar só se estiver na sua lista de campos permitidos', 'Ignorar todas as constraints', 'Converter em maiúsculas e concatenar'], a: 1, why: 'Nome de coluna não aceita ?, então ele precisa vir de uma lista sua.' }],
  checklist: ['Levo o filtro para o banco', 'Uso lista de campos permitidos', 'Limito a quantidade de linhas'],
  src: ['tdn-sql', 'tdn-data', 'v-ds-tab']
});

FA.lesson({
  id: 'p03', mod: 'p-data', min: 55, diff: 2, pre: ['p02'], title: 'Configuração fora do código e dataset sincronizado',
  video: FA.D.video('p03', 'Passo a passo desta aula', 'Com narração e música, 1 min 35 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Tirar parâmetros de negócio do código e saber quando sincronizar um dataset.',
  explain: '<p>Alçada, prazo e grupos mudam. Se estão escritos no código, cada mudança é uma publicação. Coloque-os em um <strong>formulário de parâmetros</strong> (ou dataset de configuração) e leia de lá, com um valor padrão seguro.</p><p>Um dataset <strong>sincronizado</strong> guarda uma cópia no Fluig, atualizada por agendamento (<code>onSync</code>), útil para dados grandes que mudam pouco. Evite quando o dado precisa ser do instante (saldo, limite).</p>' + FA.table(['', 'Sob demanda', 'Sincronizado'], [['Atualidade', 'Do momento', 'Da última sincronização'], ['Depende da origem no ar', 'Sim', 'Não'], ['Uso', 'Saldo, status', 'Cadastros, mobile/offline']]),
  visual: D.flow([['Formulário PARAMETROS', 'chave e valor'], ['Dataset', 'lê a versão ativa', 'hl'], ['Eventos', 'usam o valor'], ['Padrão', 'se faltar', 'warn']], 'Configuração com plano B.'),
  example: '<p>O financeiro decide que o limite para aprovação da diretoria passa de 1.000 para 2.000. Com parâmetro, quem cuida do cadastro muda; sem parâmetro, você publica o processo.</p>',
  code: [{ f: 'ler parâmetro', p: 'workflow/scripts/ (copie a função no script que usar)', l: 'js', c: c`
// O FLUIG chama esta, antes de gravar a movimentação
function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    var limite = parseFloat(lerParametro("LIMITE_GESTOR", "1000"));
    log.info("limite do gestor em uso: " + limite);
}

// SUA função: lê um parâmetro cadastrado em um formulário
function lerParametro(chave, padrao) {
    try {
        var ativo = DatasetFactory.createConstraint("metadata#active", "true", "true", ConstraintType.MUST);
        var porChave = DatasetFactory.createConstraint("chave", chave, chave, ConstraintType.MUST);
        var ds = DatasetFactory.getDataset("DS_DO_FORM_PARAMETROS", null, [ativo, porChave], null);

        if (ds != null && ds.rowsCount > 0) {
            var valor = String(ds.getValue(0, "valor"));
            if (valor != "") return valor;
        }
        log.warn("Parâmetro " + chave + " ausente; usando " + padrao);
    } catch (e) {
        log.warn("Falha ao ler " + chave + ": " + e);
    }
    return padrao;
}`, e: ['<code>metadata#active</code> evita ler versões antigas do registro.', 'O padrão mantém o processo funcionando.', 'O <code>warn</code> deixa rastro de que o padrão foi usado.'], dep: 'Formulário de parâmetros com os campos <code>chave</code> e <code>valor</code>; ajuste o nome do dataset.', res: 'Devolve o valor cadastrado ou o padrão.', test: 'Apague o registro e confira o aviso no log.', err: 'Padrão permissivo (por exemplo, “sem limite”) quando a leitura falha. O padrão precisa ser o mais restritivo.' }],
  research: '<p>TDN → Datasets → Sincronização de datasets; <code>anderson.simoes/widget-dataset-sincronizado</code> no material de referência.</p>',
  guided: ['Crie o formulário <code>PARAMETROS</code>.', 'Cadastre <code>LIMITE_GESTOR = 1000</code>.', 'Leia o parâmetro no beforeTaskSave e registre no log.'],
  challenge: { text: 'Adicione o parâmetro PRAZO_MAX_DIAS e use-o na validação. Justifique o padrão que escolheu.', hints: ['Qual erro é pior: barrar demais ou deixar passar?'], solution: '<p>Leia no servidor (validateForm ou beforeTaskSave) e converta com <code>parseInt</code>. O padrão deve ser o mais restritivo que ainda permite trabalhar (ex.: 30). Escreva a justificativa: é isso que se cobra de um pleno.</p>' },
  quiz: [
    { q: 'Vantagem de parâmetros em cadastro?', opts: ['Mudar regra sem publicar código', 'Deixa o processo mais lento de propósito', 'Elimina testes', 'Dispensa permissão'], a: 0, why: 'A regra vira dado.' },
    { q: 'Para saldo disponível no momento da aprovação, use:', opts: ['Dataset sincronizado diário', 'Consulta sob demanda', 'Valor fixo', 'CSS'], a: 1, why: 'Precisa ser atual.' },
    { q: 'A leitura do limite falhou. Qual padrão é mais seguro?', opts: ['Sem limite', 'O limite mais restritivo, com aviso no log', 'Ignorar a regra', 'Aprovar tudo'], a: 1, why: 'Falha não pode afrouxar controle.' }],
  checklist: ['Uso metadata#active', 'Tenho padrão seguro', 'Sei quando sincronizar'],
  src: ['tdn-data', 's-datasets', 'v-ds-sync-2026']
});

FA.lesson({
  id: 'p04', mod: 'p-regras', min: 60, diff: 2, pre: ['j12'], title: 'A ordem dos eventos e before × after',
  video: FA.D.video('p04', 'Passo a passo desta aula', 'Com narração e música, 1 min 10 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Escolher o evento certo para cada regra.',
  explain: '<p>Ao enviar uma tarefa, pense em quatro blocos: <strong>entrar, validar, salvar, sair</strong>.</p>' + FA.table(['Bloco (criação com Enviar, segundo o TDN)', 'Eventos'], [['Entrar', 'beforeStateEntry · beforeTaskCreate · afterTaskCreate · afterStateEntry'], ['Validar', 'beforeSendData · validateAvailableStates'], ['Salvar', 'beforeTaskSave · afterTaskSave · beforeTaskComplete · afterTaskComplete'], ['Sair', 'beforeStateLeave · afterStateLeave · afterProcessCreate · onNotify']]) + '<p>Ao apenas <em>Salvar</em>, o fluxo é menor. Confirme a ordem no log do seu LAB: é o melhor exercício desta aula.</p><p class="callout warn">Não coloque consulta pesada em <code>validateAvailableStates</code>: ele roda inclusive ao visualizar.</p>',
  visual: D.cols([['before…', ['Ainda dá para barrar (throw)', 'Alterações persistem', 'Regras obrigatórias'], 'ok'], ['after…', ['Já aconteceu', 'Notificar, registrar', 'Não tentar desfazer'], 'warn']], 'A pergunta certa: “se falhar, quero impedir?”'),
  example: '<p>“Só pode ir ao financeiro com nota anexada”: é uma regra que impede, e depende da próxima atividade → <code>beforeTaskSave</code>.</p>',
  code: [{ f: 'beforeTaskSave (exigir anexo)', p: 'workflow/scripts/', l: 'js', c: c`
var FINANCEIRO = 9; // número do seu diagrama

function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    if (String(getValue("WKCompletTask")) != "true") return;

    if (parseInt(nextSequenceId, 10) == FINANCEIRO && hAPI.listAttachments().size() == 0) {
        throw "Anexe a nota fiscal antes de enviar ao financeiro.";
    }
}`, e: ['<code>nextSequenceId</code> é o destino.', '<code>hAPI.listAttachments()</code> devolve uma lista Java: use <code>size()</code>.', '<code>throw</code> cancela o envio e mostra a mensagem.'], dep: 'Processo com atividade do financeiro.', res: 'Sem anexo, não avança.', test: 'Com e sem anexo; e devolvendo (não deve exigir).', err: 'Exigir anexo também na devolução ou reprovação.' }],
  research: '<p>TDN → Eventos de Processos. Teste a ordem com <code>log.info</code> em cada evento.</p>',
  guided: ['Coloque um log com o nome do evento em 6 eventos diferentes.', 'Envie uma solicitação e peça o log.', 'Desenhe a ordem observada no caderno.', 'Remova os logs.'],
  challenge: { text: 'Para cada regra, escolha o evento e justifique: (a) enviar e-mail ao concluir; (b) impedir aprovação pelo próprio solicitante; (c) limpar parecer ao voltar.', hints: ['Quais precisam impedir?'], solution: '<p>(a) depois de efetivado (afterTaskComplete ou afterStateEntry do fim, ou a notificação nativa); (b) before — beforeTaskSave, comparando WKUser com o solicitante; (c) beforeStateEntry.</p>' },
  quiz: [
    { q: 'Regra que precisa impedir o avanço vai em:', opts: ['afterTaskSave', 'beforeTaskSave', 'onNotify', 'displayFields'], a: 1, why: 'Before permite cancelar.' },
    { q: 'O que há de errado?', code: 'function afterTaskSave(colleagueId, nextSequenceId, userList) {\n    if (hAPI.getCardValue("valor") == "") {\n        throw "Informe o valor";\n    }\n}', opts: ['Validação tarde demais: deveria estar antes de gravar', 'Nada', 'throw não existe', 'getCardValue é de cliente'], a: 0, why: 'No after a ação já ocorreu.' },
    { q: 'Visualizar solicitações ficou lento. Suspeito principal?', opts: ['Consulta pesada em validateAvailableStates', 'Nome do processo', 'Cor do tema', 'Campo com maxlength'], a: 0, why: 'Ele roda até na visualização.' }],
  checklist: ['Lembro dos quatro blocos', 'Escolho before ou after conscientemente', 'Confirmei a ordem no log'],
  src: ['tdn-eventos', 's-proc']
});

FA.lesson({
  id: 'p05', mod: 'p-regras', min: 60, diff: 2, pre: ['p03', 'p04'], title: 'Alçada, gateways e segregação de funções',
  video: FA.D.video('p05', 'Passo a passo desta aula', 'Com narração e música, 1 min 24 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Calcular no servidor quem precisa aprovar e modelar os desvios sem código escondido.',
  explain: '<p><strong>Alçada</strong>: quem aprova depende do valor ou do tipo. <strong>Segregação de funções</strong>: ninguém aprova o próprio pedido.</p><p>Padrão: um evento <strong>calcula e grava</strong> (ex.: campo <code>nivelAlcada</code>); o gateway apenas <strong>lê</strong>. Assim a regra fica em um lugar e auditável.</p>',
  visual: D.flow([['Total', 'recalculado no servidor'], ['beforeTaskSave', 'grava nivelAlcada', 'hl'], ['◇ Gateway', 'lê o campo', 'warn'], ['Gestor', 'até o limite'], ['Diretoria', 'acima do limite']], 'Calcular em um lugar, decidir no gateway.'),
  example: '<p>Compra de até R$ 1.000: gestor. Acima: gestor e diretoria. Se o solicitante é o gestor do centro de custo: vai à diretoria.</p>',
  code: [{ f: 'calcularAlcada', p: 'workflow/scripts/ (chamada no beforeTaskSave)', l: 'js', c: c`
// O FLUIG chama esta, quando a solicitação é enviada
function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    if (String(getValue("WKCompletTask")) != "true") return;
    calcularAlcada(1000);   // limite do gestor
}

// SUA função: soma os itens e decide quem aprova
function calcularAlcada(limiteGestor) {
    var indices = hAPI.getChildrenIndexes("itens");
    var centavos = 0;
    for (var i = 0; i < indices.length; i++) {
        var n = indices[i];
        var qtd = paraNumero(hAPI.getCardValue("qtdItem___" + n));
        var unit = paraNumero(hAPI.getCardValue("valorUnit___" + n));
        centavos += Math.round(qtd * unit * 100);
    }
    var total = centavos / 100;
    var proprio = String(hAPI.getCardValue("solicitante")) == String(hAPI.getCardValue("gestor"));

    hAPI.setCardValue("total", total.toFixed(2).replace(".", ","));
    hAPI.setCardValue("nivelAlcada", (total > limiteGestor || proprio) ? "DIRETORIA" : "GESTOR");
}

// SUA função: "1.234,56" vira 1234.56
function paraNumero(v) {
    var n = parseFloat(String(v || "").replace(/\./g, "").replace(",", "."));
    return isNaN(n) ? 0 : n;
}`, e: ['O total é refeito no servidor: o valor vindo da tela não é confiável.', 'Contas em centavos.', 'A segregação força o nível superior.', 'O gateway usa <code>hAPI.getCardValue("nivelAlcada") == "DIRETORIA"</code>.'], dep: 'Pai-filho <code>itens</code> com qtdItem e valorUnit; campos solicitante, gestor, total, nivelAlcada.', res: 'O fluxo desvia conforme o total.', test: 'Valores 999,99 · 1.000,00 · 1.000,01 · solicitante = gestor.', err: 'Testar só valores longe do limite; o erro mora na fronteira.' }],
  research: '<p>SAMPLES/exemplos-avancados-de-processos tem solicitações de compra completas para comparar.</p>',
  guided: ['Acrescente valor unitário aos itens.', 'Implemente o cálculo e o gateway.', 'Teste os quatro valores de fronteira.'],
  challenge: { text: 'Adicione um terceiro nível (PRESIDÊNCIA acima de um segundo limite), com os limites vindos de parâmetros.', hints: ['Compare do maior para o menor.', 'O que acontece se os limites forem cadastrados invertidos?'], solution: '<p>Leia os dois limites; se <code>limite2 &lt;= limite1</code>, falhe com mensagem (configuração inválida). Compare primeiro com o maior. O gateway ganha um terceiro caminho.</p>' },
  quiz: [
    { q: 'Onde calcular o total que decide a alçada?', opts: ['Só na tela', 'No servidor, mesmo que a tela também mostre', 'No e-mail', 'No zoom'], a: 1, why: 'A tela pode ser adulterada.' },
    { q: 'O que é segregação de funções aqui?', opts: ['Separar CSS e JS', 'Impedir que a pessoa aprove o próprio pedido', 'Duas filiais', 'Duas versões'], a: 1, why: 'Controle interno.' },
    { q: 'Regra: “acima de 1.000 vai à diretoria”. Qual valor revela um erro de >= no lugar de >?', opts: ['500,00', '1.000,00', '5.000,00', '0'], a: 1, why: 'O valor exato da fronteira.' }],
  checklist: ['Recalculo no servidor', 'Testo valores de fronteira', 'Aplico segregação de funções'],
  src: ['s-proc', 'tdn-eventos']
});

FA.lesson({
  id: 'p06', mod: 'p-regras', min: 60, diff: 3, pre: ['p05'], title: 'Mecanismo customizado e controle de acesso',
  video: FA.D.video('p06', 'Passo a passo desta aula', 'Com narração e música, 51 segundos. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Atribuir tarefas a partir de dados e proteger informação por permissão.',
  explain: '<p>Quando a regra de “quem aprova” vem de um dado (centro de custo, unidade), use um <strong>mecanismo de atribuição customizado</strong>: a função <code>resolve</code> devolve a lista de responsáveis.</p><p><strong>Controle de acesso</strong> tem camadas: quem inicia o processo, quem recebe a tarefa, quem vê o registro do formulário, quem consulta o dataset. Esconder um botão não é permissão.</p>',
  visual: D.cols([['Conforto (tela)', ['Esconder botão', 'Ocultar painel'], 'warn'], ['Segurança (servidor)', ['Segurança do processo', 'Permissão do formulário/pasta', 'Filtro dentro do dataset'], 'ok']], 'Só a coluna da direita protege.'),
  example: '<p>Cada centro de custo tem um gestor. Em vez de um gateway por área, o mecanismo lê o gestor gravado na solicitação.</p>',
  code: [{ f: 'mec_gestor_cc.js', p: 'mechanisms/', l: 'js', c: c`
function resolve(process, colleague) {
    var usuarios = new java.util.ArrayList();
    var gestor = String(hAPI.getCardValue("gestor") || "");

    if (gestor == "") {
        throw "Centro de custo sem gestor cadastrado.";
    }
    usuarios.add(gestor);
    return usuarios;
}`, e: ['Assinatura fixa <code>resolve(process, colleague)</code>.', 'O retorno é um <code>java.util.ArrayList</code> de logins (ou <code>"Pool:Group:CODIGO"</code> / <code>"Pool:Role:CODIGO"</code>).', 'Falhar com mensagem é melhor que criar tarefa órfã.'], dep: 'Campo <code>gestor</code> preenchido no servidor (nunca digitado livremente).', res: 'A tarefa cai para o gestor do centro escolhido.', test: 'Dois centros com gestores diferentes e um sem gestor.', err: 'Retornar usuário inativo ou grupo vazio: a tarefa “não chega”.' }],
  research: '<p>SAMPLES/exemplos-avancados-de-processos → <code>atendimento-chamados</code> tem mecanismo customizado.</p>',
  guided: ['Cadastre o mecanismo pelo Studio e exporte.', 'Associe-o à atividade de aprovação.', 'Teste os três cenários.'],
  challenge: { text: 'Faça um dataset que só devolva solicitações do próprio usuário, a menos que ele esteja em um grupo de auditoria.', hints: ['WKUser identifica quem consulta.', 'O dataset interno colleagueGroup relaciona usuários e grupos.'], solution: '<p>No createDataset, obtenha <code>getValue("WKUser")</code>, consulte <code>colleagueGroup</code> com constraints de usuário e grupo; se não for auditor, aplique o filtro de solicitante <strong>dentro</strong> do dataset, ignorando filtros vindos do cliente para esse campo. Confirme os nomes das colunas consultando o dataset no seu LAB.</p>' },
  quiz: [
    { q: 'O que o resolve deve retornar?', opts: ['Uma string', 'Um java.util.ArrayList de responsáveis', 'Um JSON', 'true'], a: 1, why: 'Contrato do mecanismo.' },
    { q: 'Um widget esconde o botão “Excluir” de quem não é admin. Está protegido?', opts: ['Sim', 'Não: a permissão precisa estar no servidor', 'Só no Chrome', 'Sim, se usar CSS !important'], a: 1, why: 'A chamada pode ser feita sem o botão.' },
    { q: 'A tarefa foi criada mas ninguém a vê. O que conferir?', opts: ['Grupo vazio, usuário inativo ou substituto', 'Fonte do portal', 'Nome do CSS', 'Versão do jQuery'], a: 0, why: 'Causas comuns de tarefa órfã.' }],
  checklist: ['Escrevi um mecanismo', 'Separo conforto de segurança', 'Trato responsável inexistente'],
  src: ['s-proc', 'tdn-seg', 'tdn-eventos']
});
})();
