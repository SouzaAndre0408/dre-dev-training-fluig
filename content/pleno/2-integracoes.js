(function () {
var c = String.raw, D = FA.D;
FA.module({ id: 'p-integ', level: 'pleno', title: 'Serviços e integrações', desc: 'REST, atividade de serviço, SOAP e banco de dados.' });

FA.lesson({
  id: 'p07', mod: 'p-integ', min: 70, diff: 3, pre: ['p02'], title: 'Consumir REST pelo serviço cadastrado',
  video: FA.D.video('p07', 'Passo a passo desta aula', 'Com narração e música, 1 min 18 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Chamar uma API a partir do servidor sem colocar endereço ou credencial no código.',
  explain: '<p>O caminho recomendado: cadastrar o serviço em <strong>Painel de Controle → Serviços</strong> (URL e autenticação ficam lá) e chamá-lo do servidor com <code>fluigAPI.getAuthorizeClientService()</code>. Verifique se o seu LAB permite cadastrar serviços.</p>' + FA.table(['Código HTTP', 'Significa', 'O que fazer'], [['2xx', 'Sucesso', 'Ler o corpo'], ['400 / 422', 'Dado recusado', 'Mostrar o motivo; repetir não resolve'], ['401 / 403', 'Sem autorização', 'Conferir o serviço'], ['404', 'Endereço errado', 'Conferir endpoint'], ['5xx / timeout', 'Falha do outro lado', 'Tentar de novo depois']]),
  visual: D.flow([['Formulário', 'pede dado'], ['Dataset', 'no servidor', 'hl'], ['Serviço cadastrado', 'URL + segredo'], ['API externa', ''], ['Resposta', 'tratada', 'ok']], 'O navegador nunca conhece a credencial.'),
  example: '<p>Buscar fornecedores no ERP para um zoom. O ERP do estudo pode ser o simulador <code>protheus-sim</code> (só se o LAB conseguir alcançá-lo; um servidor remoto não enxerga o seu localhost).</p>',
  code: [{ f: 'ds_fornecedores.js', p: 'datasets/', l: 'js', c: c`
function createDataset(fields, constraints, sortFields) {
    var ds = DatasetBuilder.newDataset();
    ds.addColumn("CODIGO");
    ds.addColumn("NOME");
    ds.addColumn("ERRO");

    try {
        var chamada = {
            companyId: String(getValue("WKCompany")),
            serviceCode: "ERP_REST",
            endpoint: "/api/fornecedores",
            method: "get",
            timeoutService: "30",
            options: { encoding: "UTF-8", mediaType: "application/json" }
        };
        var vo = fluigAPI.getAuthorizeClientService().invoke(JSON.stringify(chamada));
        var status = parseInt(vo.getHttpStatusResult(), 10);
        if (status < 200 || status >= 300) throw "HTTP " + status;

        var itens = JSON.parse(String(vo.getResult())).items || [];
        for (var i = 0; i < itens.length; i++) {
            ds.addRow([itens[i].codigo, itens[i].nome, ""]);
        }
    } catch (e) {
        log.error("[ds_fornecedores] " + e);
        ds.addRow(["", "", "Serviço de fornecedores indisponível."]);
    }
    return ds;
}`, e: ['<code>serviceCode</code> é o nome cadastrado no Painel.', 'O <code>endpoint</code> complementa a URL do serviço.', 'O status é verificado antes de ler o corpo.', '<code>String()</code> antes de <code>JSON.parse</code>.'], dep: 'Serviço REST <code>ERP_REST</code> cadastrado; a API responde <code>{ "items": [ { "codigo", "nome" } ] }</code>.', res: 'Fornecedores listados, ou uma linha de erro.', test: 'Endpoint certo, endpoint errado e API desligada.', err: 'Montar URL com senha no código; ler o corpo sem conferir o status.' }],
  research: '<p><a href="https://api.fluig.com/" target="_blank" rel="noopener">api.fluig.com</a> para a API do próprio Fluig; SAMPLES/exemplos-avancados → <code>integracao-servico</code>.</p>',
  guided: ['Peça ao administrador o cadastro de um serviço de teste (ou cadastre, se tiver permissão).', 'Implemente o dataset.', 'Force um 404 trocando o endpoint e veja o log.'],
  challenge: { text: 'Trate diferente “dado recusado” (4xx) e “serviço fora” (5xx), devolvendo uma coluna TIPO_ERRO.', hints: ['O status já está em uma variável.', 'Por que essa diferença importa para a próxima aula?'], solution: '<p>Se 4xx: <code>TIPO_ERRO="NEGOCIO"</code> com a mensagem da API; se 5xx ou exceção: <code>"TECNICO"</code>. Só o técnico merece nova tentativa automática.</p>' },
  quiz: [
    { q: 'Onde deve ficar a senha do ERP?', opts: ['No JS do formulário', 'No cadastro do serviço, no servidor', 'Em um campo oculto', 'No nome do dataset'], a: 1, why: 'Código de cliente é visível.' },
    { q: 'Um 422 retornou. Faz sentido tentar 10 vezes?', opts: ['Sim', 'Não: o dado precisa ser corrigido', 'Só à noite', 'Só no navegador'], a: 1, why: 'Erro de negócio não se resolve com repetição.' },
    { q: 'Qual o risco deste trecho?', code: 'var vo = servico.invoke(JSON.stringify(chamada));\nvar dados = JSON.parse(String(vo.getResult()));', opts: ['Nenhum', 'Trata resposta de erro como sucesso, sem olhar o status', 'JSON não existe', 'String() é proibido'], a: 1, why: 'Verifique getHttpStatusResult.' }],
  checklist: ['Sei cadastrar/usar um serviço', 'Confiro o status HTTP', 'Nenhuma credencial no código'],
  src: ['api', 's-datasets', 's-proc']
});

FA.lesson({
  id: 'p08', mod: 'p-integ', min: 65, diff: 3, pre: ['p07'], title: 'Atividade de serviço e tratamento de erros',
  video: FA.D.video('p08', 'Passo a passo desta aula', 'Com narração e música, 1 min 37 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Fazer o processo integrar sozinho, tentar de novo quando faz sentido e não se perder quando falha.',
  explain: '<p>A <strong>atividade de serviço</strong> executa sem usuário. A função se chama <code>servicetaskNN</code>, com <strong>NN igual ao número da atividade</strong>.</p>' + FA.table(['Automatizada (recomendada)', 'Imediata (evitar)'], [['Assíncrona, com tentativas', 'Roda na hora'], ['Esgotadas as tentativas, vai ao evento de captura de erro', 'Falhou, a solicitação fica parada']]),
  visual: D.flow([['Aprovado', ''], ['⚙ Integrar', 'servicetask', 'hl'], ['Sucesso', 'grava número do título', 'ok'], ['Erro técnico', 'repete', 'warn'], ['Esgotou', 'tarefa humana', 'err']], 'Todo caminho termina em um lugar visível.'),
  example: '<p>Depois da aprovação, o título precisa ser criado no financeiro. Se o ERP estiver fora, o Fluig tenta de novo; se não der, alguém da TI recebe a tarefa com a mensagem.</p>',
  code: [{ f: 'PROCESSO.servicetask14.js', p: 'workflow/scripts/', l: 'js', c: c`
function servicetask14(attempt, message) {
    if (String(hAPI.getCardValue("idExterno")) != "") return; // já integrado

    var filtro = DatasetFactory.createConstraint("SOLICITACAO",
        String(getValue("WKNumProces")), String(getValue("WKNumProces")), ConstraintType.MUST);
    var ds = DatasetFactory.getDataset("ds_envia_pedido", null, [filtro], null);

    if (ds == null || ds.rowsCount == 0) throw "Integração sem retorno (tentativa " + attempt + ").";

    var status = String(ds.getValue(0, "STATUS"));
    var mensagem = String(ds.getValue(0, "MENSAGEM"));
    hAPI.setCardValue("msgIntegracao", mensagem);

    if (status == "OK") {
        hAPI.setCardValue("idExterno", String(ds.getValue(0, "ID")));
        return;
    }
    if (status == "ERRO_NEGOCIO") return; // o gateway seguinte desvia para correção
    throw "Falha técnica: " + mensagem;    // conta como tentativa
}`, e: ['A primeira linha evita duplicar o título em uma nova tentativa.', 'A integração mora no dataset; a atividade decide o que fazer.', 'Erro de negócio termina normal e é desviado pelo gateway.', '<code>throw</code> faz o Fluig tentar de novo.'], dep: 'Dataset <code>ds_envia_pedido</code> (devolve STATUS, MENSAGEM, ID); atividade de serviço número 14 com tentativas e captura de erro configuradas.', res: 'Integra, desvia ou repete, conforme o caso.', test: 'Faça o dataset devolver cada STATUS.', err: 'Número da função diferente do número da atividade: o script não executa.' }],
  research: '<p>TDN → Eventos de Processos → atividade de serviço. O estudo de caso de reembolso no workspace usa exatamente a separação erro técnico × negócio.</p>',
  guided: ['Crie um dataset falso que devolva o STATUS lido de um parâmetro (OK, ERRO_NEGOCIO, ERRO_TECNICO).', 'Configure a atividade de serviço com 3 tentativas.', 'Execute os três cenários.'],
  challenge: { text: 'O sistema externo recebeu o pedido mas a resposta se perdeu (timeout). Como evitar criar dois títulos?', hints: ['A primeira linha do exemplo não basta: idExterno ainda está vazio.', 'O que o outro sistema pode usar para reconhecer a repetição?'], solution: '<p>Envie uma <strong>chave de idempotência</strong> (o número da solicitação). O sistema de destino, ao receber a mesma chave, devolve o título já criado. Se ele não suportar, consulte antes de criar.</p>' },
  quiz: [
    { q: 'Como se chama a função da atividade de serviço número 34?', opts: ['service34()', 'servicetask34(attempt, message)', 'task(34)', 'afterTask34'], a: 1, why: 'Nome + número.' },
    { q: 'Qual erro deve lançar exceção para repetir?', opts: ['CNPJ inválido', 'Timeout do ERP', 'Centro de custo bloqueado', 'Campo obrigatório vazio'], a: 1, why: 'Só falhas temporárias.' },
    { q: 'Após uma nova tentativa surgiram dois pedidos no ERP. Faltou:', opts: ['Idempotência', 'CSS', 'Zoom', 'Raia'], a: 0, why: 'Repetir precisa ser seguro.' }],
  checklist: ['Implementei uma atividade de serviço', 'Separo erro técnico de negócio', 'Minha integração pode ser repetida com segurança'],
  src: ['tdn-eventos', 's-proc']
});

FA.lesson({
  id: 'p09', mod: 'p-integ', min: 65, diff: 3, pre: ['p07'], title: 'SOAP e banco de dados (JDBC)',
  video: FA.D.video('p09', 'Passo a passo desta aula', 'Com narração e música, 1 min 19 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Reconhecer quando usar SOAP ou SQL e fazer uma consulta segura a banco externo.',
  explain: '<p><strong>SOAP</strong> aparece em sistemas legados: cadastra-se o WSDL em Serviços, o Fluig gera classes, e você chama via <code>ServiceManager</code>. Frase: cadastra, instancia, chama, lê. Com o Protheus, o TDN indica <code>disable.chunking</code>. Para algo novo, prefira REST.</p><p><strong>Banco externo</strong> — regras do TDN:</p><ol><li>Desde a 1.6.5, SELECT enviado por constraint é bloqueado: o SQL fica no dataset.</li><li>Para o banco do Fluig, use <code>AppDS</code>, nunca <code>FluigDS</code>/<code>FluigDSRO</code>.</li><li>Usuário do banco somente leitura.</li></ol><p class="callout warn">Nunca concatene texto do usuário no SQL. Use <code>PreparedStatement</code>.</p>',
  visual: D.cols([['REST', ['JSON, simples', 'Padrão para o novo'], 'ok'], ['SOAP', ['WSDL e classes geradas', 'Sistemas legados'], 'warn'], ['JDBC', ['Leitura direta', 'Acopla ao modelo do banco', 'Só com autorização'], 'err']], 'Ordem de preferência: API do sistema antes do banco dele.'),
  example: '<p>Um relatório precisa de produtos de um sistema antigo sem API. Com autorização e usuário somente leitura, um dataset consulta o banco.</p>',
  code: [{ f: 'ds_produtos.js', p: 'datasets/', l: 'js', c: c`
function createDataset(fields, constraints, sortFields) {
    var ds = DatasetBuilder.newDataset();
    ds.addColumn("CODIGO");
    ds.addColumn("NOME");

    var busca = "";
    if (constraints != null) {
        for (var i = 0; i < constraints.length; i++) {
            if (constraints[i].fieldName == "NOME") busca = String(constraints[i].initialValue);
        }
    }

    var conn = null, stmt = null, rs = null;
    try {
        var fonte = new javax.naming.InitialContext().lookup("java:/jdbc/BANCO_LEGADO");
        conn = fonte.getConnection();
        stmt = conn.prepareStatement("SELECT codigo, nome FROM produto WHERE nome LIKE ? ORDER BY nome");
        stmt.setString(1, "%" + busca.replace(/%/g, "") + "%");
        stmt.setMaxRows(50);
        rs = stmt.executeQuery();
        while (rs.next()) {
            ds.addRow([String(rs.getString("codigo")), String(rs.getString("nome"))]);
        }
    } catch (e) {
        log.error("[ds_produtos] " + e);
    } finally {
        if (rs != null) rs.close();
        if (stmt != null) stmt.close();
        if (conn != null) conn.close();
    }
    return ds;
}`, e: ['O <code>lookup</code> usa o datasource configurado no servidor.', '<code>?</code> + <code>setString</code> impede injeção de SQL.', '<code>setMaxRows</code> limita o volume.', '<code>finally</code> fecha tudo, mesmo com erro.'], dep: 'Datasource JDBC configurado pelo administrador. O nome <code>BANCO_LEGADO</code> é de exemplo.', res: 'Até 50 produtos filtrados.', test: 'Busque um trecho, depois um texto com aspas simples.', err: 'Concatenar <code>busca</code> no SQL; esquecer de fechar a conexão.' }],
  research: '<p>TDN → “Datasets acessando banco de dados externo” (leia inteiro antes).</p>',
  guided: ['Descubra se o LAB disponibiliza um banco de teste e qual o datasource (pergunte; não presuma).', 'No banco, pratique: <code>SELECT codigo, nome FROM produto WHERE nome LIKE \'%a%\' ORDER BY nome</code>.', 'Se houver datasource, implemente o dataset. Se não houver, anote como faria e siga.'],
  challenge: { text: 'Escreva uma consulta com JOIN que traga pedido, cliente e total, e explique cada cláusula.', hints: ['JOIN liga pela chave; GROUP BY agrupa para somar.'], solution: FA.codeBlock('SELECT p.numero, c.nome, SUM(i.quantidade * i.valor) AS total\nFROM pedido p\nINNER JOIN cliente c ON c.id = p.cliente_id\nINNER JOIN item i ON i.pedido_id = p.numero\nWHERE p.status = \'ABERTO\'\nGROUP BY p.numero, c.nome\nORDER BY total DESC', 'sql') + '<p>INNER JOIN ignora pedidos sem item; se precisar deles, use LEFT JOIN.</p>' },
  quiz: [
    { q: 'O que evita injeção de SQL?', opts: ['Concatenar com cuidado', 'PreparedStatement com parâmetros', 'Esconder o campo', 'Usar maiúsculas'], a: 1, why: 'O valor nunca vira comando.' },
    { q: 'Qual datasource usar para consultar o banco do próprio Fluig?', opts: ['FluigDS', 'AppDS', 'FluigDSRO', 'Qualquer um'], a: 1, why: 'Orientação do TDN.' },
    { q: 'O sistema externo oferece API REST e também acesso ao banco. Escolha padrão?', opts: ['Banco', 'API REST', 'Copiar planilha', 'SOAP sempre'], a: 1, why: 'A API preserva as regras do sistema e não acopla ao modelo.' }],
  checklist: ['Sei o caminho do SOAP', 'Uso PreparedStatement', 'Conheço as 3 regras de banco externo'],
  src: ['tdn-sql', 'v-ds-tab', 'sdk']
});
})();
