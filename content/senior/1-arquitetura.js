(function () {
var c = String.raw, D = FA.D;
FA.module({ id: 's-arq', level: 'senior', title: 'Arquitetura e decisões', desc: 'Escolher componentes, integrar com resiliência e cuidar do desempenho.' });
FA.module({ id: 's-ciclo', level: 'senior', title: 'Ciclo de vida e diagnóstico', desc: 'Organizar, versionar, implantar, manter, diagnosticar e documentar.' });

FA.lesson({
  id: 's01', mod: 's-arq', min: 60, diff: 3, pre: ['p12'], title: 'Arquitetura de soluções: qual recurso usar',
  video: FA.D.video('s01', 'Passo a passo desta aula', 'Com narração e música, 56 segundos. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Transformar uma demanda em componentes Fluig e justificar cada escolha.',
  explain: FA.table(['Preciso de…', 'Recurso', 'Evite quando'], [['Coletar dados e aprovar', 'Formulário + processo', 'É só consulta'], ['Cadastro mantido pelo usuário', 'Formulário sem processo (vira dataset)', 'Volume enorme ou dono é o ERP'], ['Buscar dado externo', 'Dataset + serviço', 'Uma cópia local bastaria'], ['Ação automática no fluxo', 'Atividade de serviço', 'Precisa de decisão humana'], ['Reagir a algo da plataforma', 'Evento global', 'A regra é só de um processo'], ['Painel no portal', 'Widget', 'A Central de Tarefas já resolve'], ['Guardar documento com validade', 'GED (docAPI)', 'É dado estruturado'], ['Outro sistema iniciar processo', 'API REST do Fluig', '—']]) + '<p>Antes de construir: <strong>a plataforma já faz?</strong> A customização mais barata é a que não existe.</p>',
  visual: D.cols([['Apresentação', ['Widget', 'Formulário']], ['Orquestração', ['Processo', 'Gateways', 'Eventos']], ['Dados e integração', ['Datasets', 'Serviços']], ['Sistemas', ['ERP', 'Banco', 'GED']]], 'Camadas: a tela não fala direto com o ERP.'),
  example: '<p>“Queremos controlar contratos”: documento no GED com validade; processo para renovação; formulário com dados; job/evento para avisar vencimento; dataset para consultar fornecedor no ERP.</p>',
  code: [{ f: 'ADR-001.txt', p: 'docs/decisoes/ (versionado)', l: 'txt', c: c`
ADR-001: Onde fica a alçada de aprovação
Contexto:    o limite muda algumas vezes por ano; o financeiro é o dono.
Opções:      (a) constante no script  (b) formulário de parâmetros  (c) ERP
Decisão:     (b), lido no servidor, com padrão restritivo.
Motivo:      muda sem publicação; tem histórico de quem alterou.
Custo:       mais um artefato; exige permissão no cadastro.
Revisar se:  a alçada passar a existir no ERP.`, e: ['Registra o contexto e as alternativas, não só a escolha.', '“Custo” mostra que toda decisão tem um preço.', '“Revisar se” evita que a decisão vire dogma.'], dep: 'Nenhuma.', res: 'Quem chega depois entende o porquê.', test: 'Peça a alguém para ler e explicar a decisão de volta.', err: 'Documentar apenas o que o código já diz.' }],
  research: '<p>Antes de desenhar, procure um exemplo parecido em SAMPLES e verifique no TDN se existe recurso nativo.</p>',
  guided: ['Escolha um processo real (sem dados confidenciais).', 'Liste componentes por camada.', 'Escreva duas ADRs.'],
  challenge: { text: 'Desenhe a solução para “admissão de colaborador” com TI, RH e gestor em paralelo, e justifique três escolhas.', hints: ['Atividades em paralelo pedem gateway paralelo e junção.', 'Quais dados são sensíveis?'], solution: '<p>Formulário com seções por área; processo com gateway paralelo e junção; mecanismo por papel; documentos no GED com segurança restrita; integração de cadastro por atividade de serviço com idempotência; dados pessoais visíveis só ao RH. Cada item com alternativa descartada.</p>' },
  quiz: [
    { q: 'Lista de salas mantida pela recepção. Melhor?', opts: ['Array no código', 'Formulário de cadastro consumido como dataset', 'Widget sem dados', 'Planilha por e-mail'], a: 1, why: 'Quem mantém não depende de publicação.' },
    { q: 'Primeira pergunta antes de customizar?', opts: ['Qual framework JS?', 'A plataforma já resolve nativamente?', 'Qual a cor?', 'Quantas linhas de código?'], a: 1, why: 'Menos customização, menos manutenção.' },
    { q: 'O formulário chama o ERP direto do navegador. O problema principal é:', opts: ['Expõe integração e credenciais e pula a camada do servidor', 'Fica lento só no Firefox', 'Não usa Bootstrap', 'Nenhum'], a: 0, why: 'A integração pertence ao servidor.' }],
  checklist: ['Sei mapear demanda em componentes', 'Registro decisões com alternativas', 'Considero não construir'],
  src: ['tdn-base', 's-geral', 'api']
});

FA.lesson({
  id: 's02', mod: 's-arq', min: 65, diff: 3, pre: ['s01', 'p08'], title: 'Integrações resilientes',
  video: FA.D.video('s02', 'Passo a passo desta aula', 'Com narração e música, 1 min 05 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Projetar integrações que suportam queda, repetição e resposta perdida.',
  explain: '<p>Toda integração falha um dia. Projete para isso:</p><ul><li><strong>Timeout</strong> explícito.</li><li><strong>Repetição</strong> só para falha temporária.</li><li><strong>Idempotência</strong>: repetir não duplica.</li><li><strong>Fila humana</strong>: quando desiste, alguém vê e consegue reprocessar.</li><li><strong>Rastreabilidade</strong>: status, mensagem, tentativa e identificador externo gravados.</li><li><strong>Contrato</strong> documentado: campos, tipos e erros.</li></ul><p>Síncrono quando o usuário precisa da resposta para continuar; assíncrono quando pode esperar.</p>',
  visual: D.flow([['PENDENTE', ''], ['ENVIANDO', 'tentativa n'], ['INTEGRADO', 'com id externo', 'ok'], ['ERRO_NEGOCIO', 'corrigir dado', 'warn'], ['ERRO_TECNICO', 'repetir / TI', 'err']], 'Estados explícitos de uma integração.'),
  example: '<p>O financeiro pergunta “esse título foi ou não foi?”. A resposta precisa estar na própria solicitação, sem ler log.</p>',
  code: [{ f: 'classificar.js', p: 'Dataset de integração', l: 'js', c: c`
// O FLUIG chama quando a solicitação chega na atividade de serviço nº 7
function servicetask7(attempt, message) {
    var envelope = montarEnvelope(String(getValue("WKNumProces")), {
        valor: String(hAPI.getCardValue("total"))
    });

    var vo = fluigAPI.getAuthorizeClientService().invoke(JSON.stringify({
        companyId: String(getValue("WKCompany")),
        serviceCode: "ERP_REST",
        endpoint: "/api/pedidos",
        method: "post",
        timeoutService: "30",
        params: envelope
    }));

    var tipo = classificar(parseInt(vo.getHttpStatusResult(), 10));
    log.info("[integracao] resultado=" + tipo + " tentativa=" + attempt);
    if (tipo == "ERRO_TECNICO") throw "ERP indisponível";   // o Fluig tenta de novo
    hAPI.setCardValue("statusIntegracao", tipo);
}

// SUA função: erro que vale repetir × erro que precisa de correção
function classificar(status) {
    if (status >= 200 && status < 300) return "OK";
    if (status == 408 || status == 429 || status >= 500 || status == 0) return "ERRO_TECNICO";
    return "ERRO_NEGOCIO";
}

// SUA função: a chave impede o ERP de criar o mesmo pedido duas vezes
function montarEnvelope(numeroSolicitacao, dados) {
    return { chaveIdempotencia: "FLUIG-" + numeroSolicitacao, dados: dados };
}`, e: ['408 e 429 são temporários, apesar de serem 4xx.', '<code>0</code> representa falha sem resposta.', '401/403 caem em negócio aqui: repetir não adianta, alguém precisa agir.', 'A chave é estável entre tentativas.'], dep: 'Destino que reconheça a chave de idempotência (combine no contrato).', res: 'Decisão uniforme sobre repetir ou não.', test: 'Chame com 200, 422, 429, 503 e 0.', err: 'Gerar chave com data/hora: cada tentativa vira um pedido novo.' }],
  research: '<p>Documentação da API de destino primeiro: idempotência, limites e códigos. SAMPLES/exemplos-avancados mostra efetivação assíncrona.</p>',
  guided: ['Desenhe os estados da sua integração.', 'Adicione os campos de rastreio ao formulário.', 'Simule resposta perdida.'],
  challenge: { text: 'O destino não suporta idempotência. Proponha uma alternativa e diga o risco que sobra.', hints: ['Consultar antes de criar.', 'E se duas execuções consultarem ao mesmo tempo?'], solution: '<p>Antes de criar, consultar pelo número da solicitação (gravado num campo do destino). Sobra uma janela entre consultar e criar; mitigue evitando execuções concorrentes e com conciliação periódica. Declare o risco ao negócio.</p>' },
  quiz: [
    { q: 'Idempotência significa:', opts: ['Ser rápido', 'Repetir a operação sem efeito duplicado', 'Criptografar', 'Não usar JSON'], a: 1, why: 'Essencial para retentativas.' },
    { q: 'Qual merece nova tentativa?', opts: ['400', '503', '422', '403'], a: 1, why: 'Indisponibilidade temporária.' },
    { q: 'Após o limite de tentativas, o ideal é:', opts: ['Descartar', 'Tarefa humana com mensagem e opção de reprocessar', 'Tentar para sempre', 'Apagar a solicitação'], a: 1, why: 'Falha visível e recuperável.' }],
  checklist: ['Classifico erros', 'Tenho chave estável', 'Há fila humana e reprocesso'],
  src: ['api', 's-proc', 's-es6']
});

FA.lesson({
  id: 's03', mod: 's-arq', min: 55, diff: 3, pre: ['s02'], title: 'Desempenho e escala',
  video: FA.D.video('s03', 'Passo a passo desta aula', 'Com narração e música, 1 min 14 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Achar o gargalo medindo e reduzir consultas e volume.',
  explain: '<p>Regra: <strong>meça antes de otimizar</strong>.</p><ul><li>Consultas repetidas no mesmo evento → guarde em variável.</li><li>Consulta dentro de laço → busque uma vez e indexe.</li><li>Zoom sem filtro → filtre e limite na origem.</li><li>Dado que muda pouco → dataset sincronizado.</li><li>Trabalho demorado → atividade de serviço assíncrona.</li><li>Pense no volume de daqui a um ano, não nos 3 registros do teste.</li></ul>',
  visual: D.cols([['N consultas', ['30 itens', '30 idas ao dataset', 'tempo × 30'], 'err'], ['1 consulta', ['busca tudo que precisa', 'monta um mapa', 'consulta em memória'], 'ok']], 'O problema mais comum em validação de pai-filho.'),
  example: '<p>Validar 30 itens chamando o dataset de produtos 30 vezes leva o envio de 1 s para meio minuto.</p>',
  code: [{ f: 'mapa-produtos.js', p: 'validateForm ou evento de processo', l: 'js', c: c`
// O FLUIG chama quando o formulário é enviado
function validateForm(form) {
    var produtos = carregarMapa();   // consulta UMA vez, fora do laço
    var linhas = form.getChildrenIndexes("itens");

    for (var j = 0; j < linhas.length; j++) {
        var codigo = String(form.getValue("codProduto___" + linhas[j]));
        if (!produtos[codigo]) throw "Produto inválido: " + codigo;
    }
}

// SUA função: transforma o dataset em um mapa código → nome
function carregarMapa() {
    var ds = DatasetFactory.getDataset("ds_produtos", null, null, null);
    var mapa = {};
    for (var i = 0; i < ds.rowsCount; i++) {
        mapa[String(ds.getValue(i, "CODIGO"))] = String(ds.getValue(i, "NOME"));
    }
    return mapa;
}`, e: ['Uma consulta alimenta o mapa.', 'A busca no objeto é instantânea.', 'Trecho para dentro de <code>validateForm</code> (usa <code>form</code>).'], dep: 'Dataset que devolva todos os produtos necessários (se forem muitos, filtre pelos códigos usados ou pagine).', res: 'Tempo quase constante com o número de linhas.', test: 'Meça com 1 e com 30 itens usando a função da aula p12.', err: 'Carregar 100 mil produtos para validar 3: meça também esse lado.' }],
  research: '<p>TDN tem materiais sobre desempenho de integrações; peça ao administrador métricas reais antes de concluir.</p>',
  guided: ['Meça o envio com 30 itens.', 'Aplique o mapa.', 'Registre antes e depois.'],
  challenge: { text: 'Uma widget demora 12 s para abrir. Liste, em ordem, o que você mediria.', hints: ['Aba Network é o primeiro passo.'], solution: '<p>Network: quantas chamadas, tamanho e tempo de cada; depois o dataset (log de tempo), a origem, o volume retornado, e só então a renderização. Correções por ordem de ganho: filtrar/paginar, unificar chamadas, cache/sincronização.</p>' },
  quiz: [
    { q: 'Antes de otimizar:', opts: ['Reescrever tudo', 'Medir', 'Trocar de versão', 'Remover validações'], a: 1, why: 'Sem medida você otimiza o lugar errado.' },
    { q: 'Qual o problema?', code: 'for (var i = 0; i < linhas.length; i++) {\n    var ds = DatasetFactory.getDataset("ds_produtos", null, null, null);\n}', opts: ['Consulta repetida dentro do laço', 'Falta CSS', 'for é proibido', 'Nenhum'], a: 0, why: 'Consulte uma vez fora.' },
    { q: 'Cadastro grande que muda uma vez por dia. Opção a avaliar?', opts: ['Dataset sincronizado', 'Digitar manualmente', 'Carregar tudo no HTML', 'E-mail'], a: 0, why: 'Cópia local atualizada por agenda.' }],
  checklist: ['Meço antes', 'Evito consulta em laço', 'Penso no volume futuro'],
  src: ['tdn-data', 's-widgets', 's-proc']
});

FA.lesson({
  id: 's04', mod: 's-ciclo', min: 60, diff: 3, pre: ['s01'], title: 'Versionamento, implantação e rollback',
  video: FA.D.video('s04', 'Passo a passo desta aula', 'Com narração e música, 54 segundos. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Publicar com Git, ambientes e um plano de volta.',
  explain: '<p>O servidor não é controle de versão. <strong>Git</strong> guarda eventos, datasets, formulários, widgets e diagramas. Ambientes: <strong>DEV → HOM → PROD</strong>, com aceite do usuário-chave em HOM.</p><p><strong>Rollback</strong> não é “desfazer”: processos já abertos ficam na versão nova, e campos novos já gravados continuam. Planeje: o que volta, o que não volta, e como consertar as solicitações do intervalo.</p><p>Ordem de publicação típica: dados/cadastros → serviços e datasets → formulário → processo → widget → permissões.</p>',
  visual: D.flow([['Branch', ''], ['Revisão', 'outra pessoa'], ['HOM', 'aceite', 'hl'], ['Janela', 'PROD'], ['Acompanhar', 'logs', 'ok'], ['Rollback', 'se preciso', 'warn']], 'Caminho de uma mudança.'),
  example: '<p>Uma nova regra foi publicada e barrou pedidos legítimos. Com tag no Git e plano, você volta o formulário e o script em minutos e trata as solicitações afetadas.</p>',
  code: [{ f: 'plano-de-virada.txt', p: 'docs/releases/', l: 'txt', c: c`
Release: ____   Janela: ____   Responsável: ____
Artefatos (tag Git ____):
  1. ds_... 2. formulário ... 3. processo ... 4. permissões
Pré-checagem: backup/exportação da versão atual de PROD  [ ]
Teste de fumaça: abrir, aprovar, integrar              [ ]
Critério para voltar: ____________________________________
Como voltar: republicar tag ____ na ordem inversa
O que NÃO volta: solicitações abertas na versão nova → tratar assim: ____`, e: ['A tag liga o que está no servidor ao código.', 'O critério de volta é decidido antes, sem pressão.', 'A última linha é a parte que costuma faltar.'], dep: 'Git e ambientes separados.', res: 'Publicação repetível.', test: 'Ensaie o rollback em HOM.', err: 'Editar direto em produção e o repositório ficar para trás.' }],
  research: '<p>Os templates MIT054 (virada e rollback) e MIT045 (testes) da sua base são o padrão de mercado TOTVS.</p>',
  guided: ['Inicie um repositório Git no seu projeto ACADEMY com um .gitignore (sem senhas).', 'Faça um commit por aula prática daqui em diante.', 'Ensaie voltar um dataset a uma versão anterior.'],
  challenge: { text: 'Escreva o plano de virada do Projeto 02, incluindo o que não volta.', hints: ['Pense nos dados criados entre publicar e voltar.'], solution: '<p>Deve conter ordem, evidência de pré-checagem, fumaça, critério objetivo (ex.: “qualquer pedido legítimo barrado”), passos de volta e tratamento das solicitações do intervalo (lista pelo número, ação para cada estado).</p>' },
  quiz: [
    { q: 'Publicar direto em produção sem HOM:', opts: ['É normal', 'Tira a chance de validar antes de afetar usuários', 'É mais seguro', 'Não muda nada'], a: 1, why: 'HOM existe para errar lá.' },
    { q: 'Ao voltar a versão do processo, solicitações abertas na versão nova:', opts: ['Somem', 'Precisam de tratamento: continuam na versão em que nasceram', 'Voltam sozinhas', 'Viram rascunho'], a: 1, why: 'Rollback não apaga o que aconteceu.' },
    { q: 'O que NÃO versionar?', opts: ['Scripts', 'Senhas e tokens', 'Formulários', 'Diagramas'], a: 1, why: 'Segredos ficam fora do repositório.' }],
  checklist: ['Uso Git', 'Tenho plano de virada', 'Sei o que o rollback não desfaz'],
  src: ['v-export', 'tdn-studio', 's-geral']
});

FA.lesson({
  id: 's05', mod: 's-ciclo', min: 60, diff: 3, pre: ['s04'], title: 'Organização, reutilização, manutenção e limitações',
  video: FA.D.video('s05', 'Passo a passo desta aula', 'Com narração e música, 1 min 00 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Manter o código compreensível apesar das limitações da plataforma.',
  explain: '<p>Limitações que moldam o desenho (confira na sua versão):</p><ul><li>Scripts de eventos não importam uns aos outros: helpers tendem a ser repetidos. Centralize o que puder em <strong>datasets</strong>.</li><li>Rhino/ES5 antes do 2.0.</li><li>Números de atividade mudam no diagrama.</li><li>Formulário novo não atualiza solicitações antigas.</li></ul><p><strong>Convenções</strong>: <code>ds_</code>, <code>wf_</code>, um nome de campo com um significado, constantes no topo, prefixo de log por processo.</p><p><strong>Atualização de plataforma</strong>: inventarie customizações, leia descontinuações, teste em homologação com roteiro de fumaça.</p>',
  visual: D.cols([['Duplicado', ['limite no formulário', 'limite no processo', 'limite na widget', 'um é esquecido'], 'err'], ['Centralizado', ['dataset de configuração', 'todos consultam', 'muda em um lugar'], 'ok']], 'Reutilizar aqui significa centralizar a regra em dados.'),
  example: '<p>Redesenhar o diagrama quebrou cinco scripts porque todos tinham “5” escrito.</p>',
  code: [{ f: 'ds_etapas.js', p: 'datasets/', l: 'js', c: c`
// O FLUIG chama quando este dataset é consultado
function createDataset(fields, constraints, sortFields) {
    var ds = DatasetBuilder.newDataset();
    ds.addColumn("NUMERO");
    ds.addRow([numeroDaAtividade("SOLICITACAO_EQUIP", "Aprovar")]);
    return ds;
}

// SUA função: descobre o número da atividade pelo NOME
function numeroDaAtividade(processo, nome) {
    var filtro = DatasetFactory.createConstraint("processStatePK.processId",
        processo, processo, ConstraintType.MUST);
    var estados = DatasetFactory.getDataset("processState", null, [filtro], null);
    var achado = 0;
    for (var i = 0; i < estados.rowsCount; i++) {
        if (String(estados.getValue(i, "stateName")) == nome) {
            achado = parseInt(estados.getValue(i, "processStatePK.sequence"), 10);
        }
    }
    return achado;
}`, e: ['Consulta as atividades do processo.', 'Procura pelo nome do desenho.', 'Retorna 0 se não achar: trate como erro, não como abertura.', 'Havendo várias versões, confirme no seu LAB qual linha vale (filtre pela versão).'], dep: 'Dataset interno <code>processState</code>; confirme os nomes das colunas consultando-o no LAB.', res: 'Scripts sobrevivem a renumeração.', test: 'Renumere em DEV e rode o fluxo.', err: 'Renomear a atividade sem perceber que o nome virou contrato.' }],
  research: '<p>Notas de versão no TDN antes de atualizar; fórum Fluiggers para problemas reais de migração.</p>',
  guided: ['Liste duplicações do seu Projeto 02.', 'Centralize uma delas.', 'Escreva a convenção de nomes do projeto.'],
  challenge: { text: 'Monte o checklist de fumaça para uma atualização de versão do Fluig.', hints: ['Um item por tipo de artefato e um por integração.'], solution: '<p>Login e portal; abrir/aprovar um processo de cada família; zoom e datasets principais; cada integração com um caso; widgets nas páginas; GED (ver/publicar); notificações; agendamentos. Com evidência e responsável.</p>' },
  quiz: [
    { q: 'Melhor forma de reutilizar uma regra entre eventos?', opts: ['Copiar e torcer', 'Centralizar em dataset/configuração consultada', 'Colocar no CSS', 'Escrever no e-mail'], a: 1, why: 'Eventos não importam arquivos uns dos outros.' },
    { q: 'Antes de atualizar a plataforma:', opts: ['Atualizar PROD direto', 'Inventariar customizações e testar em HOM', 'Apagar widgets', 'Nada'], a: 1, why: 'Mudanças podem quebrar customizações.' },
    { q: 'Scripts usam “5” para a aprovação. Risco?', opts: ['Nenhum', 'Quebram quando o diagrama renumera', 'Ficam lentos', 'Não compilam'], a: 1, why: 'Dependência frágil.' }],
  checklist: ['Tenho convenções', 'Centralizo regras', 'Sei preparar uma atualização'],
  src: ['tdn-eventos', 's-es6', 'forum']
});

FA.lesson({
  id: 's06', mod: 's-ciclo', min: 65, diff: 3, pre: ['s03', 's05'], title: 'Diagnóstico de problemas complexos e documentação',
  video: FA.D.video('s06', 'Passo a passo desta aula', 'Com narração e música, 43 segundos. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Investigar falhas intermitentes e comunicar causa, impacto e prevenção.',
  explain: '<p>Falha intermitente pede <strong>correlação</strong>, não sorte: junte horário, usuário, solicitação, tentativa e duração. Formule hipóteses, diga o que as refutaria e teste uma por vez. Compare o que funciona com o que não funciona (usuário, versão, dado, horário).</p><p>Feche com um relatório curto <strong>sem culpados</strong>: impacto, linha do tempo, causa raiz, correção, prevenção.</p><p><strong>Entrevista</strong>: responda com situação, tarefa, ação e resultado (STAR), e diga com honestidade o que fez e o que só estudou.</p>',
  visual: D.table(['Hipótese', 'Como refutar', 'Resultado'], [['ERP lento no fechamento', 'Comparar durações por horário', '—'], ['Dado específico quebra o JSON', 'Reenviar o mesmo pedido em HOM', '—'], ['Concorrência duplica', 'Verificar chaves repetidas', '—']], 'Modelo de quadro de hipóteses: monte o seu antes de mexer.'),
  example: '<p>“Às vezes a integração duplica o título.” Acontece quando o ERP demora mais que o timeout: a resposta se perde e a tentativa seguinte cria outro.</p>',
  code: [{ f: 'log estruturado', p: 'Dataset/atividade de integração', l: 'js', c: c`
// O FLUIG chama quando a solicitação chega na atividade de serviço nº 7
function servicetask7(attempt, message) {
    registrar("info", "inicio", { tentativa: attempt });
}

// SUA função: todas as linhas de log com o mesmo formato
function registrar(nivel, evento, dados) {
    var partes = ["[INTEG]", "evento=" + evento,
        "solicitacao=" + getValue("WKNumProces")];
    for (var chave in dados) {
        partes.push(chave + "=" + dados[chave]);
    }
    if (nivel == "erro") log.error(partes.join(" "));
    else log.info(partes.join(" "));
}`, e: ['Formato <code>chave=valor</code> é fácil de filtrar.', 'O número da solicitação correlaciona as linhas.', 'Nunca inclua o corpo com dados pessoais.'], dep: 'Contexto de processo (para <code>WKNumProces</code>).', res: 'Linhas comparáveis entre execuções.', test: 'Filtre o log por uma solicitação.', err: 'Registrar o payload inteiro, vazando dados.' }],
  research: '<p>Peça ao administrador o recorte do server.log pelo horário; compare com o histórico da solicitação.</p>',
  guided: ['Adicione log estruturado à sua integração.', 'Simule lentidão.', 'Reconstrua a linha do tempo só pelo log.'],
  challenge: { text: 'Escreva o relatório do caso da duplicação (impacto, causa, correção, prevenção).', hints: ['Prevenção é o que impede a próxima, não só esta.'], solution: '<p>Impacto: N títulos duplicados, risco de pagamento em dobro. Causa: timeout menor que o processamento e ausência de idempotência. Correção: chave estável + consulta prévia; cancelar duplicados com o financeiro. Prevenção: teste de resposta perdida no roteiro, alerta de chave repetida, contrato documentado.</p>' },
  quiz: [
    { q: 'Falha intermitente: melhor abordagem?', opts: ['Reiniciar até sumir', 'Correlacionar evidências e testar hipóteses', 'Culpar a rede', 'Reescrever o processo'], a: 1, why: 'Método reduz o espaço de busca.' },
    { q: 'Um bom relatório de incidente foca em:', opts: ['Quem errou', 'Causa e prevenção', 'Tamanho do texto', 'Jargão'], a: 1, why: 'Objetivo é não repetir.' },
    { q: 'Na entrevista perguntam sobre algo que você só estudou. Resposta adequada?', opts: ['Inventar um projeto', 'Dizer que estudou e explicar como faria', 'Ficar em silêncio', 'Mudar de assunto'], a: 1, why: 'Honestidade com raciocínio demonstrado.' }],
  checklist: ['Formulo hipóteses refutáveis', 'Meu log permite correlação', 'Sei escrever o relatório'],
  src: ['tdn-eventos', 'forum', 'academy']
});
})();
