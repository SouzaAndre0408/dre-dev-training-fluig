/* Configurações feitas dentro do Fluig. "lab" = captura do LAB da Fluig Academy (lab.fluig.com, 21/12/2026);
   "img" = captura dos exemplos oficiais da TOTVS (git.fluig.com/SAMPLES); o restante é desenho didático. */
(function () {
  var img = function (nome, alt, legenda) { return FA.D.shot('assets/screenshots/' + nome + '.png', alt, legenda + ' <em>Fonte: exemplo oficial TOTVS; a sua versão pode ter diferenças.</em>'); };
  var lab = function (nome, alt, legenda) { return FA.D.shot('assets/screenshots/lab-' + nome + '.png', alt, legenda + ' <em>Captura do LAB da Fluig Academy.</em>'); };
  var aviso = '<p class="callout warn">Fazer isto exige permissão de administrador. Treine só no <strong>LAB</strong>, nunca em produção.</p>';

  FA.config = [
    { id: 'mapa', icon: '🗺️', titulo: 'Comece aqui: onde fica cada coisa', resumo: 'Painel de Controle, Central de Tarefas e Diagnósticos.',
      passos: ['No menu da esquerda, abra <strong>Painel de Controle</strong>. As colunas separam <strong>Pessoas</strong>, <strong>Personalização</strong>, <strong>Parâmetros técnicos</strong> e <strong>Desenvolvimento</strong>.', 'Para ver o que você iniciou ou precisa fazer, abra <strong>Central de Tarefas</strong>.', 'Quando um processo falhar, abra <strong>Processos</strong> e procure a <strong>Central de Diagnósticos</strong>.'],
      visual: lab('painel', 'Painel de Controle do Fluig com as colunas Pessoas, Personalização, Parâmetros técnicos e Desenvolvimento', 'Quase toda configuração começa aqui.') +
        lab('tarefas', 'Central de Tarefas com duas solicitações abertas, mostrando atividade atual e responsável', 'Cada cartão mostra o número, a atividade atual e o responsável (nome coberto).') +
        lab('diagnostico', 'Central de Diagnósticos com contadores de solicitações com erros, processos com erros e alertas', 'O primeiro lugar para olhar quando algo dá errado.'),
      erros: ['Usar o LAB para dados reais: ele é só para os exercícios do curso.'] },

    { id: 'datasets', icon: '🧩', titulo: 'Datasets: onde criar, importar e exportar', resumo: 'A tela do portal onde os datasets aparecem.',
      passos: ['Abra <strong>Painel de Controle → Desenvolvimento → Datasets</strong>.', 'Em <strong>Novo Dataset</strong> há duas opções: <strong>Simples</strong> e <strong>Avançado</strong>. O avançado é o que recebe código.', 'No curso, prefira criar o código no Fluig Studio e <strong>exportar</strong> para o servidor, para o fonte ficar no projeto.'],
      visual: lab('dataset', 'Tela Datasets com o menu Novo Dataset aberto: Simples e Avançado, além de Importar e Exportar', 'Lista vazia em um LAB novo.'),
      erros: ['Editar o dataset direto no servidor e depois sobrescrever com uma versão antiga do seu projeto.'] },

    { id: 'servico-rest', icon: '🔌', titulo: 'Integração: cadastrar um serviço REST', resumo: 'Onde ficam a URL e a senha que o código usa pelo serviceCode.',
      passos: ['Abra <strong>Painel de Controle → Desenvolvimento → Serviços</strong>.', 'Crie um serviço novo do tipo <strong>REST</strong>.', 'Preencha <strong>Nome</strong> (é o <code>serviceCode</code> do seu código), <strong>Descrição</strong> e <strong>Domínio</strong> (a URL base, sem o caminho do recurso).', 'Escolha o <strong>Tipo de Autenticação</strong>.', 'Em <strong>URL para teste de Serviço</strong>, informe um endereço GET e teste.'],
      visual: lab('servicos', 'Tela Serviços com filtros SOAP, JDBC e REST e o botão Novo serviço', 'Comece por <strong>Novo serviço</strong>.') +
        lab('servico-rest', 'Novo serviço do tipo REST: nome, descrição, arquivo Swagger, domínio e tipo de autenticação', 'Formulário vazio: escolha o tipo REST e os campos aparecem.') +
        img('servico-rest', 'Cadastro de serviço REST no Fluig: nome, descrição, Swagger, domínio, tipo de autenticação e URL de teste', 'Um serviço já preenchido. O token está coberto: <strong>nunca</strong> compartilhe print com token aparecendo.'),
      codigo: "function createDataset(fields, constraints, sortFields) {\n    var vo = fluigAPI.getAuthorizeClientService().invoke(JSON.stringify({\n        companyId: String(getValue(\"WKCompany\")),\n        serviceCode: \"ERP_REST\",            // o NOME cadastrado na tela\n        endpoint: \"/api/fornecedores\",      // o que vem depois do Domínio\n        method: \"get\"\n    }));\n}",
      erros: ['Escrever no <code>endpoint</code> a URL inteira: ela já está no Domínio.', 'Nome no código diferente do cadastrado (maiúsculas contam).'] },

    { id: 'oauth', icon: '🔐', titulo: 'Integração: OAuth para chamar a API do próprio Fluig', resumo: 'Provedor, aplicativo e usuário de aplicativo.',
      passos: ['Abra <strong>Painel de Controle → Parâmetros técnicos</strong>: lá estão <strong>OAuth provider</strong> e <strong>OAuth application</strong>.', 'Cadastre o <strong>provedor</strong> com as três URLs do seu servidor.', 'Cadastre o <strong>aplicativo</strong>: você define a Consumer Key e a Consumer Secret.', 'Configure o <strong>usuário do aplicativo</strong> e gere os tokens. Use um usuário de integração, com o mínimo de permissão.', 'Informe essas quatro chaves no cadastro do serviço, nunca no código.'],
      visual: img('oauth-provider', 'Tela de provedor OAuth com URLs de access token, request token e authorization', 'Provedor OAuth apontando para um ambiente local.') +
        img('oauth-consumer', 'Tela de consumidor OAuth com Consumer Key e Consumer Secret', 'Aplicativo (consumidor). Os valores da imagem são de exemplo.') +
        img('oauth-usuario', 'Usuário do aplicativo com opção de impersonalização e campos de token cobertos', 'Usuário do aplicativo. Os tokens foram cobertos.'),
      erros: ['Copiar chave ou token para um arquivo do projeto ou para o chat de uma IA.', 'Usar o seu próprio usuário administrador como usuário de integração.'] },

    { id: 'soap-jdbc', icon: '🗄️', titulo: 'Integração: serviço SOAP e banco (JDBC)', resumo: 'Para web services antigos e consulta a banco externo.',
      passos: ['<strong>SOAP:</strong> Painel de Controle → Desenvolvimento → Serviços → novo serviço do tipo SOAP, informando a URL do WSDL. O Fluig gera as classes.', '<strong>JDBC:</strong> mesmo lugar, tipo JDBC: nome, driver, URL do banco, usuário e senha. Use <em>Testar conexão</em>.', 'Para o dataset usar o banco, o datasource também precisa existir no servidor de aplicação (tarefa de infraestrutura).', 'O usuário do banco deve ter permissão somente de leitura.'],
      visual: lab('servicos', 'Tela Serviços com os tipos SOAP, JDBC e REST', 'O AppDS é o banco do próprio Fluig, que já vem cadastrado.'),
      erros: ['Montar o SQL concatenando o que a pessoa digitou. Use <code>PreparedStatement</code>.'] },

    { id: 'grupos', icon: '👥', titulo: 'Criar um grupo e adicionar pessoas', resumo: 'Tarefas e permissões apontam para grupos, não para nomes soltos.',
      passos: ['Abra <strong>Painel de Controle → Pessoas → Grupos</strong> e clique em <strong>Adicionar</strong>.', 'Em <strong>Grupo</strong>, use um código sem espaços (ex.: <code>APROVA_COMPRAS</code>); em <strong>Descrição</strong>, explique para que serve.', 'Use <strong>Adicionar usuário</strong> (também há Adicionar papel e Adicionar grupo) e depois <strong>Salvar</strong>.', 'No diagrama, na atividade, escolha a atribuição <strong>por grupo</strong> e selecione o que você criou.', 'Teste com um usuário que está no grupo e com um que não está.'],
      visual: lab('grupos', 'Tela Grupos com os botões Adicionar, Editar e Remover', 'A lista de grupos.') +
        lab('grupo-novo', 'Janela Novo registro de grupo com os campos Grupo, Descrição e os botões Adicionar usuário, papel e grupo', 'O cadastro do grupo.') +
        FA.D.flow([['Grupo', 'APROVA_COMPRAS'], ['Atividade', 'atribuição por grupo'], ['Tarefa', 'aparece para os membros'], ['Um assume', 'e movimenta']], 'Como o grupo vira tarefa na Central de Tarefas.'),
      erros: ['Atribuir a uma pessoa fixa: quando ela sai de férias o processo para.', 'Confundir <strong>grupo</strong> (conjunto de pessoas) com <strong>papel</strong> (função na empresa): os dois podem atribuir tarefas, mas são cadastros diferentes.'] },

    { id: 'ged', icon: '📁', titulo: 'GED: pastas, documentos e permissões', resumo: 'Organizar arquivos e controlar quem vê e quem altera.',
      passos: ['Abra <strong>Documentos</strong> no menu do portal.', 'Clique em <strong>Novo → Pasta</strong>, digite o nome de treino (ex.: <code>LAB - Contratos</code>) e pressione Enter. <strong>Pasta avançada</strong> traz mais opções.', 'Abra as propriedades ou a segurança da pasta e dê ao seu grupo apenas o necessário: ver, incluir ou alterar.', 'Publique um documento dentro dela.', 'Entre com um usuário de fora do grupo e confirme que ele não vê a pasta.', 'Publique uma nova versão do mesmo documento e veja o histórico de versões.'],
      visual: lab('ged', 'Área Documentos com os botões Novo, Copiar, Colar, Recortar, Remover, Filtrar e a lista de pastas', 'O GED: cada pasta tem um código.') +
        lab('ged-novo', 'Menu Novo aberto: Pasta, Pasta avançada e Formulário avançado', 'O que dá para criar.') +
        lab('ged-pasta', 'Linha de nova pasta aguardando o nome', 'Digite o nome na própria lista.') +
        FA.D.table(['Quem', 'Ver', 'Incluir', 'Alterar'], [['Grupo APROVA_COMPRAS', '✓', '✓', '—'], ['Administrador do LAB', '✓', '✓', '✓'], ['Demais usuários', '—', '—', '—']], 'Matriz de permissão para planejar antes de configurar.'),
      erros: ['Deixar a permissão para “Todos” em pasta com dado pessoal.', 'Dar permissão pessoa por pessoa em vez de usar grupo e herança.'] },

    { id: 'processo', icon: '🧭', titulo: 'Processo: formulário, regras e histórico', resumo: 'O que dá para configurar sem programar e onde conferir o resultado.',
      passos: ['No portal, abra o cadastro de <strong>Processos</strong> e edite no novo editor.', 'Pelo ícone de formulário, monte os campos.', 'Em <strong>Regras do formulário</strong>, defina o que fica oculto, desabilitado ou obrigatório em cada atividade.', 'Publique, inicie uma solicitação e confira a aba <strong>Histórico</strong>.'],
      visual: img('editor-formulario', 'Editor de formulários do Fluig com painéis e campos', 'Editor de formulário no navegador.') +
        img('regras-formulario', 'Janela Regras do formulário com regras por atividade', 'Regras por atividade, sem código.') +
        img('historico', 'Detalhes da solicitação com a aba Histórico', 'O histórico é a primeira coisa a olhar quando um processo “não andou”.'),
      erros: ['Esconder um campo por regra e esperar que ele seja obrigatório para o servidor: valide também no evento.'] },

    { id: 'servidor-studio', icon: '🖥️', titulo: 'Conectar o Eclipse (Fluig Studio) ao servidor', resumo: 'Necessário para importar e exportar os artefatos.',
      passos: ['No Fluig Studio, abra a visualização de <strong>Servidores Fluig</strong> e escolha novo servidor.', 'Informe nome, host, porta e usuário do LAB.', 'Marque <strong>Confirmar senha ao exportar</strong>: evita publicar no ambiente errado.'],
      visual: img('novo-servidor', 'Janela Novo servidor Fluig no Fluig Studio', 'Deixe o nome bem claro, com LAB ou HML.'),
      erros: ['Cadastrar produção e homologação com nomes parecidos.'] }
  ];
  FA.configAviso = aviso;
})();
