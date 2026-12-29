(function () {
var c = String.raw, D = FA.D;
FA.module({ id: 'j-plat', level: 'junior', title: 'Plataforma e ambiente', desc: 'O que é o Fluig, onde cada código roda e como usar as ferramentas.' });
FA.module({ id: 'j-web', level: 'junior', title: 'A base web dentro do Fluig', desc: 'HTML, CSS, JavaScript e depuração, só o que o Fluig exige.' });

FA.lesson({
  id: 'j01', mod: 'j-plat', min: 35, diff: 1, title: 'O que é o Fluig e onde cada código roda',
  video: D.video('j01', 'Passo a passo desta aula', 'Com narração e música, 1 min 51 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Explicar os módulos do Fluig e dizer, para qualquer trecho de código, se ele roda no navegador ou no servidor.',
  explain: '<p><strong>A ideia:</strong> toda empresa tem pedidos que passam de mão em mão: compra, férias, reembolso. Por e-mail ninguém sabe onde parou.</p><p><strong>O conceito:</strong> o Fluig é a plataforma da TOTVS que faz esse pedido andar sozinho, guarda os documentos e oferece um portal.</p>' +
    FA.table(['Módulo', 'Para que serve', 'Exemplo'], [['BPM (processos)', 'Fluxo com atividades, decisões e prazos', 'Compra com aprovação'], ['GED / ECM', 'Documentos, versões e permissões', 'Contratos'], ['WCM (portal)', 'Páginas e widgets', 'Página inicial com atalhos'], ['Painel de Controle', 'Usuários, papéis, serviços e datasets', 'Cadastrar o serviço do ERP']]) +
    '<h3>Dois jeitos de criar no Fluig</h3><p>Antes de instalar qualquer coisa, entenda que existem dois caminhos. Os dois criam para o mesmo Fluig.</p>' +
    FA.table(['', 'Low code (dentro do Fluig)', 'Desenvolvimento (no computador)'], [['Onde', 'No portal, pelo navegador', 'Eclipse com o plugin do Fluig, e um editor de código (o mais comum é o VS Code)'], ['Como', 'Clicando e arrastando: diagrama, campos, regras de tela e condições', 'Diagrama detalhado, datasets, funções e serviços pelo Eclipse; código customizado no editor'], ['Precisa instalar', 'Nada', 'Java, Eclipse, plugin do Fluig e o editor'], ['Bom para', 'Fluxos simples e para entender como um processo anda', 'Regras que não cabem nos cliques, integrações e projetos maiores']]) +
    '<p class="callout"><strong>Neste curso:</strong> o caminho principal é o Eclipse; o low code é a segunda opção.</p>' +
    '<p class="callout"><strong>Para não confundir:</strong> low code não é um Fluig diferente, e desenvolver não substitui o portal. No portal você publica, movimenta e testa nos dois casos. Para praticar o low code, faça o <a href="#/projeto/lab">Desafio no LAB</a>; as aulas ensinam o caminho com código.</p>' +
    '<p class="callout warn"><strong>A regra mais importante do curso:</strong> existem dois mundos. O código do <em>navegador</em> ajuda o usuário; o código do <em>servidor</em> garante a regra.</p>',
  visual: D.cols([['Navegador (cliente)', ['JS do formulário e da widget', 'DOM, jQuery, FLUIGC, WCMAPI', 'JavaScript moderno', 'Pode ser alterado pelo usuário (F12)']], ['Servidor', ['Eventos de formulário e de processo', 'Datasets, mecanismos, atividade de serviço', 'hAPI, getValue, docAPI, DatasetFactory', 'Motor Rhino: escreva em ES5'], 'ok']], 'Antes de escrever uma linha, decida em qual coluna ela mora.') +
    D.flow([['Portal', 'usuário entra'], ['Formulário', 'preenche'], ['Processo', 'tarefa anda', 'hl'], ['Dataset', 'consulta dados'], ['ERP / banco', 'sistema externo'], ['GED', 'documento guardado']], 'O caminho típico de uma solicitação.'),
  example: '<p>O RH pede: “o colaborador solicita um equipamento, o gestor aprova e a TI entrega”. Você já consegue separar: <strong>formulário</strong> (os campos), <strong>processo</strong> (quem faz o quê), <strong>dataset</strong> (lista de equipamentos) e <strong>permissão</strong> (quem pode abrir).</p>',
  code: [{ f: 'SOLICITACAO.js', p: 'forms/SOLICITACAO/ (roda na tela)', l: 'js', c: c`
// Espera a tela terminar de carregar
$(document).ready(function () {

    // Toda vez que o campo "valor" mudar, mostra um aviso
    $("#valor").on("change", function () {
        FLUIGC.toast({ message: "Valor alterado", type: "info" });
    });
});`, e: ['<code>$(document).ready</code>: só começa quando o HTML existe.', 'Nada aqui protege o dado: a pessoa pode contornar o navegador.'], dep: 'Formulário com <code>id="valor"</code> e <code>name="valor"</code>, e o Style Guide carregado.', res: 'O aviso aparece ao sair do campo alterado.', test: 'Você fará isso no primeiro formulário (aula 6).', err: 'Esquecer o <code>id</code>: o <code>$("#valor")</code> não acha nada e não mostra erro.' },
  { f: 'validateForm.js', p: 'forms/SOLICITACAO/events/ (roda no servidor)', l: 'js', c: c`
function validateForm(form) {
    // "form" é entregue pelo Fluig: é o formulário que está sendo enviado
    if (form.getValue("valor") == "") {
        throw "Informe o valor.";   // barra o envio e mostra a frase
    }
}`, e: ['<code>validateForm</code> é um nome fixo: o Fluig procura exatamente essa função.', '<code>form.getValue</code> lê o campo pelo atributo <code>name</code>.'], dep: 'Formulário com um campo <code>name="valor"</code>.', res: 'O envio com o campo vazio é recusado.', test: 'Envie vazio e depois preenchido.', err: 'Usar <code>$</code> aqui dá erro de referência: no servidor não existe jQuery nem tela.' }],
  research: '<p>Pesquise primeiro no TDN, pelo assunto: <code>Fluig TDN módulos BPM GED WCM</code>. Para saber se um método é de cliente ou servidor, procure onde a documentação o apresenta: “eventos” é servidor; “Style Guide” é cliente.</p>',
  guided: ['Entre no Fluig LAB com o seu usuário (nunca anote a senha nesta plataforma).', 'Abra o portal, a Central de Tarefas e a área de Documentos.', 'Se o seu usuário tiver acesso, abra o Painel de Controle e localize: Usuários, Grupos, Papéis, Datasets e Serviços. Não altere nada.', 'Anote abaixo para que serve cada área que você achou.'],
  challenge: { text: 'Escolha um pedido que acontece na sua vida (ou numa empresa que você conhece) e desenhe no papel: campos, quem executa cada etapa, que listas seriam consultadas e uma regra que precisa ficar no servidor.', hints: ['Uma regra de servidor é aquela que, se for burlada, causa prejuízo.', 'Pense: o que o sistema jamais pode aceitar?'], solution: '<p>Exemplo — férias: campos (colaborador, início, dias); etapas (solicitante → gestor → RH); lista (saldo de dias, vinda do ERP); regra de servidor: não aprovar mais dias do que o saldo. Se você escreveu algo como “o campo fica vermelho”, isso é ajuda de tela, não regra.</p>' },
  quiz: [
    { q: 'Qual módulo cuida de versão e permissão de documentos?', opts: ['BPM', 'GED/ECM', 'WCM', 'Fluig Studio'], a: 1, why: 'GED/ECM é a gestão de documentos.' },
    { q: 'Onde deve ficar a regra “valor acima de 5 mil precisa de diretor”?', opts: ['Só no JavaScript da tela', 'No servidor (processo/evento), com a tela apenas ajudando', 'No CSS', 'Em um aviso no portal'], a: 1, why: 'O que roda no navegador pode ser contornado.' },
    { q: 'Uma colega escreveu o código abaixo em um evento de processo. O que acontece?', code: 'function beforeTaskSave(colleagueId, nextSequenceId, userList) {\n    $("#valor").val("0");\n}', opts: ['Zera o campo na tela', 'Dá erro: no servidor não existe jQuery nem DOM', 'Funciona só no Chrome', 'Zera o dataset'], a: 1, why: 'Evento de processo roda no servidor. Para alterar o campo, use hAPI.setCardValue.' }],
  checklist: ['Sei citar os quatro módulos e um exemplo de cada', 'Sei dizer se um código é de navegador ou servidor', 'Entendi por que a regra importante vai no servidor'],
  src: ['tdn-base', 'academy', 'tdn-proc']
});

FA.lesson({
  id: 'j14', mod: 'j-plat', min: 60, diff: 1, pre: ['j01'], title: 'Instalar o Eclipse, o Fluig Studio e cadastrar o servidor',
  goal: 'Sair do zero: instalar o Eclipse e o plugin do Fluig, cadastrar e testar o servidor do LAB, exportar o primeiro formulário e programar no VS Code.',
  explain: '<p><strong>Eclipse</strong> é o programa onde se desenvolve. <strong>Fluig Studio</strong> é o plugin da TOTVS que ensina o Eclipse a criar e exportar artefatos do Fluig. O <strong>servidor</strong> cadastrado é para onde o código “sobe”.</p>' +
    '<p class="callout"><strong>A rota recomendada: codar no VS Code e exportar/importar pelo Eclipse.</strong> Os dois abrem a mesma pasta <code>workspace</code>. No VS Code você cria e escreve formulários, datasets, eventos e widgets; no Eclipse você cadastra o servidor, exporta, importa e desenha o diagrama do processo.</p>' +
    FA.table(['O que', 'Qual usar', 'Onde pegar'], [['Java (JDK)', 'JDK 11', 'adoptium.net (Temurin 11)'], ['Eclipse', '2019-09 (4.13), pacote “Eclipse IDE for Enterprise Java Developers”', 'eclipse.org, área de releases antigas'], ['Fluig Studio', 'A versão do seu servidor', 'update.fluig.com, por dentro do Eclipse']]) +
    '<p class="callout warn"><strong>Antes de baixar:</strong> pergunte a versão do servidor Fluig. O plugin deve acompanhar essa versão, e a TOTVS publica no TDN quais versões de Eclipse e Java são homologadas. A combinação Eclipse 2019-09 + OpenJDK 11 + plugin 2.0.0.8 foi conferida em uma instalação real; a sua pode pedir outra.</p>' +
    '<h3>1. Java e Eclipse</h3><ol><li>Instale o JDK 11.</li><li>Baixe o Eclipse 2019-09 em <code>.zip</code> para Windows e extraia em um caminho curto, como <code>C:\\Fluig\\eclipse</code>.</li><li>Se o computador tiver mais de um Java, aponte o JDK 11 no <code>eclipse.ini</code> (veja o código abaixo).</li><li>Abra o <code>eclipse.exe</code> e escolha uma pasta de <em>workspace</em>: é onde os seus projetos ficam.</li></ol>' +
    '<h3>2. Plugin Fluig Studio</h3><ol><li>Menu <strong>Help → Install New Software...</strong></li><li>Clique em <strong>Add...</strong>, dê o nome <code>Fluig</code> e informe o endereço do plugin.</li><li><code>https://update.fluig.com/</code> traz a versão mais recente. Para uma versão específica, acrescente o número sem pontos: <code>/182</code> (1.8.2), <code>/200</code> (2.0).</li><li>Marque o item <strong>Fluig Designer</strong>.</li><li>Deixe marcada a opção <strong>Contact all update sites during install to find required software</strong>.</li><li><strong>Next</strong>, aceite a licença, <strong>Finish</strong> e reinicie o Eclipse quando ele pedir.</li></ol>' +
    '<h3>3. Cadastrar e testar o servidor</h3><p><strong>Sem servidor cadastrado e testado não há como subir um projeto.</strong> O cadastro é feito no Eclipse.</p>' +
    D.video('servidor-vscode', 'Cadastrar o servidor, testar e usar o VS Code', 'Com narração e música, 3 min 26 s. A janela “Novo servidor Fluig” é a do exemplo oficial da TOTVS.') +
    '<ol><li>Abra a perspectiva ou a visualização <strong>Fluig Servers</strong> (menu <strong>Window → Show View → Other... → Fluig</strong>).</li><li>Clique com o botão direito em <strong>Servers</strong> → <strong>Fluig → Fluig Server</strong>: abre a janela <strong>Novo servidor Fluig</strong>.</li><li>Preencha <strong>Nome Servidor</strong> (ex.: <code>LAB</code>), <strong>Host</strong> (só o endereço, sem <code>http://</code>), <strong>Porta</strong>, <strong>Usuário</strong> e <strong>Senha</strong>. Marque <strong>SSL</strong> se o endereço for <code>https</code>.</li><li>Marque <strong>Confirmar senha ao exportar</strong>, para não publicar no ambiente errado, e clique em <strong>Finish</strong>.</li></ol>' +
    '<p class="callout">Host, porta, usuário e senha vêm de quem administra o LAB. Não use <code>wcmadmin</code>: o Fluig Studio não deixa exportar com ele.</p>' +
    '<p><strong>Teste antes de exportar:</strong></p><ol><li>Abra no navegador o mesmo endereço e porta e entre com o mesmo usuário e senha.</li><li>No Eclipse, clique no seu projeto, vá em <strong>File → Import... → Fluig</strong>, escolha um item e o servidor. Se a lista do servidor aparecer, a conexão funciona.</li></ol>' +
    '<h3>4. Primeiro formulário e primeiro envio</h3><p>O vídeo abaixo cria o formulário pelos menus do Eclipse, para você conhecer a estrutura. No dia a dia, crie e escreva no VS Code (passo 5). Veja no vídeo como criar o formulário dentro de um projeto e acrescentar o primeiro campo. Depois repita no seu Eclipse. O envio ao servidor está nos passos 4 a 6, fora do vídeo.</p>' +
    D.video('primeiro-formulario', 'Como criar o primeiro formulário no Eclipse', 'Com narração e música, 1 min 51 s. O projeto do vídeo se chama <code>ESTUDO</code>; no seu pode ter outro nome.') +
    '<p class="callout"><strong>Para criar qualquer coisa</strong> (projeto, formulário, diagrama, dataset, evento, widget): <strong>botão direito no projeto → New</strong> e escolha o item. O Eclipse monta as pastas e os arquivos.</p>' +
    '<ol><li><strong>Botão direito → New → Projeto Fluig</strong> (só se você ainda não tiver um).</li><li><strong>Botão direito no projeto → New → Formulário</strong> (os arquivos ficam na pasta <code>forms</code>).</li><li>Para editar o HTML: <strong>botão direito no arquivo → Open With → HTML Editor</strong>.</li><li>Selecione a pasta do formulário e vá em <strong>File → Export... → Fluig → Exportar para servidor Fluig</strong>.</li><li>Escolha o <strong>Servidor</strong>, o formulário, a pasta de destino no GED, o nome do dataset e <strong>Novo formulário</strong>. Deixe o armazenamento em <strong>Tabelas de Banco de Dados (recomendado)</strong>.</li><li>Confira no portal, em Documentos, se o formulário chegou.</li></ol>' +
    '<h3>5. Criar e programar no VS Code (opção recomendada)</h3><p>No VS Code, use <strong>File → Open Folder</strong> e escolha a pasta <code>workspace</code>, a mesma do Eclipse. Por ser a mesma pasta, o que você salva no VS Code aparece no Eclipse, e você usa autocomplete, busca, Git e extensões.</p><ul><li><strong>VS Code:</strong> criar (New File / New Folder, respeitando a estrutura do projeto) e escrever o código.</li><li><strong>Eclipse:</strong> cadastrar o servidor, desenhar o diagrama do processo, exportar e importar.</li><li>Se o Eclipse não mostrar a alteração, clique no projeto e aperte <kbd>F5</kbd>.</li></ul>' +
    FA.table(['Deu errado', 'O que conferir'], [['O plugin não instala', 'A opção “Contact all update sites...” marcada, a internet e o proxy'], ['“Não foi possível acessar os Webservice”', 'Host, porta, SSL, VPN e proxy'], ['Não deixa exportar', 'Usuário diferente de wcmadmin e com permissão no LAB'], ['Erro no nome de campo', 'O atributo name com mais de 30 caracteres'], ['Formulário recusado', 'Arquivos em subpastas: os do formulário não podem ficar assim']]),
  visual: D.flow([['JDK 11', 'Java'], ['Eclipse', '2019-09'], ['Fluig Studio', 'plugin', 'hl'], ['Servidor', 'LAB'], ['Exportar', 'o código sobe']], 'Do computador vazio ao primeiro envio.') +
    D.shot('assets/screenshots/novo-servidor.png', 'Janela Novo servidor Fluig no Fluig Studio', 'Dê um nome que deixe claro o ambiente: LAB ou HML. <em>Fonte: exemplo oficial TOTVS; a sua versão pode ter diferenças.</em>'),
  example: '<p>Primeiro dia em um cliente: o servidor é 1.8.2. Instalar o plugin pela URL sem número traz a versão mais nova, que não é a do servidor. O certo é usar <code>https://update.fluig.com/182</code>.</p>',
  code: [{ f: 'eclipse.ini', p: 'Na mesma pasta do eclipse.exe, antes da linha -vmargs', l: 'ini', ln: 'INI', c: c`
-vm
C:/caminho/do/jdk-11/bin/javaw.exe`, e: ['Diz ao Eclipse qual Java usar, sem depender do JAVA_HOME da máquina.', 'São duas linhas separadas: <code>-vm</code> em uma e o caminho na outra.'], dep: 'JDK 11 instalado; ajuste o caminho para o seu.', res: 'O Eclipse abre usando o JDK 11.', test: 'Abra o Eclipse e veja em Help → About → Installation Details → Configuration qual java.home aparece.', err: 'Colocar depois de <code>-vmargs</code> (é ignorado) ou escrever tudo em uma linha só.' }],
  research: '<p>Busque <code>TDN Guia de instalação Fluig Studio</code> e confira as versões homologadas para o seu Fluig.</p>',
  guided: ['Pergunte ao responsável pelo LAB a versão do Fluig, o host, a porta e se usa SSL.', 'Instale o JDK 11 e o Eclipse 2019-09.', 'Instale o Fluig Studio pela URL da sua versão e reinicie.', 'Cadastre o servidor com o nome LAB e teste a conexão.', 'Crie um projeto, um formulário com um campo e exporte.', 'Abra a pasta workspace no VS Code, altere um texto, salve e confira no Eclipse.', 'Anote abaixo as versões que instalou e o que deu errado (sem senhas).'],
  challenge: { text: 'Exporte o formulário uma segunda vez com um campo novo, criando nova versão, e explique a diferença entre manter a versão atual e criar uma nova.', hints: ['Procure “Controle de versão” na janela de exportação.'], solution: '<p><strong>Manter versão atual</strong> sobrescreve o que está publicado. <strong>Criar nova versão</strong> guarda a anterior no GED, o que permite voltar. Na dúvida, em ambiente compartilhado, crie nova versão e avise o time.</p>' },
  quiz: [
    { q: 'O que é o Fluig Studio?', opts: ['O servidor do Fluig', 'O plugin da TOTVS para o Eclipse', 'Um navegador', 'O banco de dados'], a: 1, why: 'É o plugin que acrescenta ao Eclipse os projetos, assistentes e a exportação do Fluig.' },
    { q: 'O servidor do cliente é Fluig 1.8.2. Qual endereço usar para o plugin?', opts: ['https://update.fluig.com/', 'https://update.fluig.com/200', 'https://update.fluig.com/182', 'O endereço do próprio servidor'], a: 2, why: 'O número no fim da URL escolhe a versão; sem número vem a mais recente.' },
    { q: 'No campo Host do novo servidor, o que se informa?', opts: ['Só o endereço, sem http://', 'O endereço completo da página de login', 'O nome do projeto', 'A senha'], a: 0, why: 'Host é apenas o nome ou IP; porta e SSL têm campos próprios.' }],
  checklist: ['Sei qual versão do plugin instalar', 'Instalei o Eclipse com o JDK 11', 'Instalei o Fluig Studio', 'Cadastrei o servidor do LAB', 'Exportei um formulário e conferi no portal'],
  src: ['tdn-install', 'tdn-studio', 'eclipse-201909', 'temurin11']
});

FA.lesson({
  id: 'j02', mod: 'j-plat', min: 50, diff: 1, pre: ['j14'], title: 'Ambiente: Eclipse, VS Code e o Fluig LAB',
  video: D.video('j02', 'Passo a passo desta aula', 'Com narração e música, 1 min 36 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Organizar um projeto Fluig, saber o que fazer em cada ferramenta, descobrir a versão do LAB e transportar um artefato com segurança.',
  explain: '<p>Esta aula é sobre o caminho de <strong>desenvolvimento</strong>. O outro caminho, low code pelo portal, não precisa de nada disto (veja a <a href="#/aula/j01">aula 1</a>). Aqui, as duas ferramentas <strong>não</strong> têm a mesma responsabilidade.</p>' +
    FA.table(['Tarefa', 'Eclipse + Fluig Studio (oficial)', 'VS Code (+ extensão da comunidade)'], [['Desenhar processo (BPMN)', 'Sim, é o caminho padrão', 'Ainda experimental'], ['Criar formulário, dataset, widget', 'Sim', 'Sim'], ['Exportar para o servidor', 'Sim', 'Sim, com a extensão'], ['Importar do servidor', 'Sim', 'Sim, com a extensão'], ['Editar código com autocomplete', 'Limitado', 'Muito bom, com fluig.d.ts'], ['Git', 'Possível', 'Confortável']]) +
    '<p><strong>Fluxo recomendado:</strong> criar e codar no VS Code, abrindo a pasta <code>workspace</code>; exportar e importar pelo Eclipse; testar no LAB. O diagrama do processo continua no Eclipse.</p><p class="callout"><strong>Versão do Fluig:</strong> muda o que você pode escrever. Script de servidor em ES6 só a partir do 2.0. Procure a versão na tela de informações da plataforma (menu do usuário / “Sobre”, ou pergunte ao administrador do LAB) e <a href="#/config">registre em Configurações</a>. Nesta plataforma os códigos de servidor são ES5, que funciona em todas.</p>',
  visual: D.tree('MeuProjetoFluig/\n├── forms/            um diretório por formulário\n│   └── SOLICITACAO/\n│       ├── SOLICITACAO.html\n│       └── events/   displayFields.js, validateForm.js…\n├── datasets/         um .js por dataset (createDataset)\n├── workflow/\n│   ├── diagrams/     .process (desenhado no Studio)\n│   └── scripts/      <PROCESSO>.<evento>.js\n├── mechanisms/       mecanismos de atribuição\n├── events/           eventos globais\n└── wcm/widget/       widgets (view.ftl, js, css)', 'Estrutura de um projeto Fluig no Fluig Studio.') +
    D.shot('assets/screenshots/vscode-menu-fluiggers.jpg', 'Menu de contexto do VS Code com as opções Novo Dataset, Importar Dataset, Consultar Dataset e Novo Formulário', 'Menu da extensão Fluiggers no VS Code. Fonte: repositório fluig-vscode-extension (comunidade, licença do repositório). A sua versão da extensão pode ter itens diferentes.') +
    D.flow([['Editar', 'na sua máquina'], ['Exportar', 'para o LAB', 'hl'], ['Testar', 'usuário comum'], ['Ler o log', 'e o F12'], ['Versionar', 'commit no Git']], 'Ciclo de trabalho diário.'),
  example: '<p>Você precisa corrigir um formulário que já existe no servidor. <strong>Primeiro importe</strong> a versão atual, depois edite. Quem edita uma cópia antiga e exporta apaga a correção de outra pessoa.</p>',
  code: [{ f: 'jsconfig.json', p: 'Raiz do projeto ou do workspace, ao lado de fluig.d.ts', l: 'js', ln: 'JSON', c: c`
{
  "compilerOptions": {
    "module": "commonjs"
  },
  "exclude": [".metadata"]
}`, e: ['Faz o VS Code tratar a pasta como um projeto JavaScript.', '<code>exclude</code> evita que os metadados do Eclipse sejam analisados.'], dep: 'Arquivo <code>fluig.d.ts</code> (Fluiggers) na mesma pasta. No seu material ele já está na raiz do <code>workspace</code>.', res: 'Ao digitar <code>hAPI.</code> aparecem os métodos.', test: 'Abra a pasta no VS Code e digite <code>DatasetFactory.</code> em um arquivo .js.', err: 'Abrir só um arquivo, e não a pasta: o autocomplete não aparece. E lembre: as tipagens são incompletas.' }],
  research: '<p>Busque <code>TDN Fluig Studio criar novo servidor</code> e <code>TDN Fluig Studio exportar formulário</code>.</p>',
  guided: ['Abra o Eclipse pelo atalho do ambiente (usa o JDK correto).', 'Na aba de servidores do Fluig, confira o servidor do LAB. Os dados de acesso vêm do curso/administrador; não os guarde em código nem aqui.', 'Crie um projeto Fluig chamado <code>ACADEMY</code>.', 'Abra a mesma pasta no VS Code e teste o autocomplete.', 'Descubra a versão do LAB e registre em Configurações.'],
  challenge: { text: 'Monte o seu roteiro pessoal de “antes de exportar”, com pelo menos 4 verificações, e execute-o uma vez no LAB.', hints: ['O que pode dar errado se você exportar para o servidor errado?', 'E se alguém alterou o artefato depois que você importou?'], solution: '<p>Um bom roteiro: (1) conferir o servidor de destino; (2) importar de novo e comparar; (3) commit antes; (4) em formulário, decidir entre atualizar a versão ou criar nova; (5) avisar quem usa o ambiente; (6) testar com usuário sem perfil de administrador.</p>' },
  quiz: [
    { q: 'Qual é a ferramenta oficial para desenhar o diagrama do processo?', opts: ['VS Code puro', 'Eclipse com Fluig Studio', 'Bloco de notas', 'Painel de Controle'], a: 1, why: 'O Fluig Studio é o ambiente oficial; o editor no VS Code é experimental.' },
    { q: 'Por que descobrir a versão antes de programar?', opts: ['Para escolher a cor do tema', 'Porque recursos como ES6 no servidor dependem dela', 'Porque o LAB expira', 'Não faz diferença'], a: 1, why: 'Versão define recursos disponíveis e comportamento.' },
    { q: 'Vai alterar um dataset que já está no servidor. Qual o primeiro passo?', opts: ['Exportar sua cópia antiga', 'Apagar o dataset', 'Importar a versão atual e comparar', 'Criar outro com o mesmo nome'], a: 2, why: 'Sem importar você pode sobrescrever o trabalho de outra pessoa.' }],
  checklist: ['Criei um projeto Fluig', 'Sei o que faço no Eclipse e o que faço no VS Code', 'Sei a versão do meu LAB (ou a quem perguntar)', 'Entendi o ciclo editar → exportar → testar → log'],
  src: ['tdn-studio', 'vscode', 'dts', 'v-export']
});

FA.lesson({
  id: 'j03', mod: 'j-web', min: 55, diff: 1, pre: ['j02'], title: 'HTML e CSS com o Style Guide',
  video: D.video('j03', 'Passo a passo desta aula', 'Com narração e música, 1 min 57 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Montar uma tela de formulário legível e responsiva usando as classes prontas do Fluig.',
  explain: '<p>HTML diz <strong>o que existe</strong> na tela; CSS diz <strong>como aparece</strong>. No Fluig você quase não precisa inventar CSS: o <strong>Style Guide</strong> já traz Bootstrap 3 adaptado e o tema do portal.</p><ul><li>Tudo dentro de <code>div.fluig-style-guide</code>.</li><li>Grade de 12 colunas: <code>col-md-6</code> é metade da linha em telas médias.</li><li><code>label for</code> ligado ao <code>id</code>: acessibilidade e clique no rótulo.</li><li><strong><code>name</code> é o que grava.</strong> Sem <code>name</code>, o valor se perde.</li></ul><p><strong>Quando evitar CSS próprio:</strong> para cor, botão, espaçamento e tabela. Escreva CSS só para o que o Style Guide não cobre, e prefixe com uma classe sua.</p>',
  visual: D.form('Solicitação de equipamento', [['Solicitante', 'Maria Silva', 'Somente leitura, preenchido pelo servidor.'], ['Equipamento', 'Notebook ▾', 'Lista vinda de um dataset.'], ['Quantidade', '1', 'type="number" com mínimo 1.'], ['Justificativa', '…', 'textarea ocupando a linha inteira.']], 'Maquete do formulário do Projeto 01. Os números marcam decisões de interface.'),
  example: '<p>O gestor abre a tarefa no celular. Com <code>col-md-*</code>, os campos empilham sozinhos; com larguras fixas em pixels, ele teria de rolar para os lados.</p>',
  code: [{ f: 'SOLICITACAO.html', p: 'forms/SOLICITACAO/', l: 'html', c: c`
<html>
<head>
  <meta charset="UTF-8">
  <link rel="stylesheet" href="/style-guide/css/fluig-style-guide.min.css">
  <script src="/portal/resources/js/jquery/jquery.js"></script>
  <script src="/portal/resources/js/jquery/jquery-ui.min.js"></script>
  <script src="/portal/resources/js/mustache/mustache-min.js"></script>
  <script src="/style-guide/js/fluig-style-guide.min.js"></script>
</head>
<body>
  <div class="fluig-style-guide">
    <form name="form" role="form">
      <div class="panel panel-default">
        <div class="panel-heading"><h3 class="panel-title">Solicitação de equipamento</h3></div>
        <div class="panel-body">
          <div class="row">
            <div class="form-group col-md-6">
              <label for="equipamento">Equipamento</label>
              <input type="text" class="form-control" id="equipamento" name="equipamento" maxlength="60">
            </div>
            <div class="form-group col-md-2">
              <label for="quantidade">Quantidade</label>
              <input type="number" class="form-control" id="quantidade" name="quantidade" min="1">
            </div>
          </div>
          <div class="form-group">
            <label for="justificativa">Justificativa</label>
            <textarea class="form-control" id="justificativa" name="justificativa" rows="3"></textarea>
          </div>
        </div>
      </div>
    </form>
  </div>
</body>
</html>`, e: ['Os <code>link</code> e <code>script</code> carregam o Style Guide e o jQuery do próprio portal, sem CDN.', '<code>&lt;form name="form"&gt;</code> é o contêiner que a plataforma grava.', '<code>row</code> + <code>col-md-*</code> formam a grade.', 'Cada campo tem <code>id</code> (para o JS) e <code>name</code> (para gravar).'], dep: 'Style Guide do próprio servidor. Confira os caminhos em style.fluig.com para a sua versão.', res: 'Painel com três campos, com a aparência do portal.', test: 'Exporte o formulário, abra o preview e reduza a largura da janela.', err: 'Abrir o HTML direto do disco fica sem estilo: os caminhos <code>/style-guide/…</code> só existem no servidor.' }],
  research: '<p>Procure o componente em <code>style.fluig.com</code> antes de escrever CSS. Para HTML genérico, MDN.</p>',
  guided: ['No projeto ACADEMY, crie o formulário <code>SOLICITACAO</code> com o HTML acima.', 'Exporte para o LAB.', 'Abra o preview e teste em largura de celular (F12 → dispositivo).', 'Acrescente um <code>select</code> “Urgência” com três opções.'],
  challenge: { text: 'Sem copiar o exemplo, acrescente um painel “Entrega” com data desejada e local, na mesma linha no computador e empilhados no celular.', hints: ['Duas colunas que somem 12 ou menos.', 'Data: input type="date" (ou o componente de calendário do Style Guide).'], solution: '<p>Um <code>div.panel</code> com uma <code>row</code> contendo <code>col-md-4</code> (data) e <code>col-md-8</code> (local), ambos com <code>label for</code>, <code>id</code> e <code>name</code>. Se faltou <code>name</code>, o valor não será gravado.</p>' },
  quiz: [
    { q: 'Qual atributo faz o valor do campo ser gravado?', opts: ['id', 'class', 'name', 'for'], a: 2, why: 'O name vira a coluna do formulário.' },
    { q: 'O que há de errado aqui?', code: '<label>Valor</label>\n<input type="text" class="form-control" id="valor">', lang: 'html', opts: ['Nada', 'Falta name e o label não está ligado ao campo', 'class está errada', 'input não pode ter id'], a: 1, why: 'Sem name não grava; sem for, o rótulo não se associa ao campo.' },
    { q: 'O usuário reclama que no celular precisa rolar para o lado. Causa mais provável?', opts: ['Uso de col-md-*', 'Larguras fixas em pixels', 'Falta de placeholder', 'Muitos labels'], a: 1, why: 'Larguras fixas não se adaptam.' }],
  checklist: ['Uso a classe fluig-style-guide', 'Sei usar a grade de 12 colunas', 'Todo campo meu tem name, id e label'],
  src: ['style', 's-style', 'mdn-web']
});

FA.lesson({
  id: 'j04', mod: 'j-web', min: 70, diff: 1, pre: ['j03'], title: 'JavaScript essencial para Fluig (ES5)',
  video: D.video('j04', 'Passo a passo desta aula', 'Com narração e música, 1 min 23 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Ler e escrever funções, condições, laços, listas e conversões de número do jeito que o Fluig entende.',
  explain: '<p>Você precisa de pouco JavaScript, mas muito bem.</p><ul><li><code>var</code>, <code>function</code>, <code>if</code>, <code>for</code>, arrays e objetos.</li><li>Todo campo chega como <strong>texto</strong>. “10” + 5 vira “105”.</li><li>No servidor, o motor é Java (Rhino): valores podem ser objetos Java. Converta com <code>String(x)</code> antes de comparar ou manipular.</li><li>No servidor, evite <code>let</code>, <code>const</code>, <code>=&gt;</code> e crases se o ambiente for anterior ao 2.0.</li></ul>',
  visual: D.flow([['"1.234,50"', 'texto digitado', 'warn'], ['tira os pontos', '"1234,50"'], ['vírgula → ponto', '"1234.50"'], ['parseFloat', '1234.5', 'ok']], 'Converter dinheiro brasileiro em número.'),
  example: '<p>O total da compra é quantidade × valor unitário, ambos digitados. Sem conversão, “1.234,50” vira 1.234 ou <code>NaN</code>, e a alçada é calculada errada.</p>',
  code: [{ f: 'util-numero.js', p: 'forms/SOLICITACAO/ (arquivo do formulário)', l: 'js', c: c`
// SUA função: transforma "1.234,56" em número 1234.56
function paraNumero(texto) {
    var limpo = String(texto || "").replace(/\./g, "").replace(",", ".");
    var numero = parseFloat(limpo);
    return isNaN(numero) ? 0 : numero;
}

// SUA função: soma em centavos para não perder precisão
function somar(valores) {
    var total = 0;
    for (var i = 0; i < valores.length; i++) {
        total += Math.round(paraNumero(valores[i]) * 100);
    }
    return total / 100;
}

// Quem chama as duas: a tela, quando um dos campos muda
$(document).ready(function () {
    $("#valor1, #valor2").on("change", function () {
        $("#total").val(somar([$("#valor1").val(), $("#valor2").val()]));
    });
});`, e: ['<code>String(texto || "")</code> protege contra vazio e objeto Java.', 'A regex remove pontos de milhar; depois a vírgula vira ponto.', '<code>isNaN</code> evita que lixo contamine a conta.', 'Somar em centavos evita erros como 0.1 + 0.2.'], dep: 'Nenhuma.', res: '<code>somar(["1.000,10", "0,20"])</code> devolve <code>1000.3</code>.', test: 'Cole no console do navegador (F12) e chame a função.', err: 'Usar em valor no formato “1234.50” (ponto decimal) apaga o ponto e multiplica por 100. Saiba o formato de entrada.' }],
  research: '<p>Sintaxe genérica: MDN. O que o servidor aceita: TDN → Desenvolvimento de Processos → Motor de personalização (Rhino).</p>',
  guided: ['Abra o F12 → Console no portal.', 'Digite <code>"10" + 5</code> e <code>Number("10") + 5</code> e compare.', 'Cole <code>paraNumero</code> e teste com "", "abc", "1.500,75".', 'Anote o resultado de cada caso.'],
  challenge: { text: 'Escreva <code>paraMoeda(numero)</code> que devolve “R$ 1.234,50”. Os testes chamam a função com 0, 5.5, 1234.5 e 1000000.', hints: ['No navegador, o Intl.NumberFormat com "pt-BR" e a moeda "BRL" já monta o texto no padrão brasileiro.', 'No servidor não há Intl: use toFixed(2), troque o ponto por vírgula e separe o milhar.'], solution: FA.codeBlock('function paraMoeda(n) {\n    var partes = Number(n).toFixed(2).split(".");\n    var inteiro = partes[0].replace(/\\B(?=(\\d{3})+(?!\\d))/g, ".");\n    return "R$ " + inteiro + "," + partes[1];\n}', 'js') + '<p>O <code>Intl.NumberFormat</code> formata no padrão brasileiro sem montar o texto na mão.</p>' },
  quiz: [
    { q: 'Qual o resultado?', code: 'var q = "2";\nvar total = q + 3;', opts: ['5', '"23"', 'Erro', 'undefined'], a: 1, why: 'Texto + número concatena.' },
    { q: 'Por que fazer String(x) no servidor?', opts: ['Para ficar bonito', 'Porque o valor pode ser um objeto Java, não uma string JavaScript', 'Para criptografar', 'É obrigatório em todo if'], a: 1, why: 'Rhino entrega objetos Java; a conversão evita comparações estranhas.' },
    { q: 'Em um Fluig 1.8, qual trecho é arriscado em um dataset?', opts: ['var lista = [];', 'for (var i = 0; i < n; i++) {}', 'var f = (x) => x * 2;', 'function f() { return 1; }'], a: 2, why: 'Arrow function é ES6; só conte com isso no 2.0+.' }],
  checklist: ['Converto texto em número com segurança', 'Sei quando usar String()', 'Sei escrever função, if e for em ES5'],
  src: ['mdn', 'tdn-proc', 's-es6']
});

FA.lesson({
  id: 'j05', mod: 'j-web', min: 50, diff: 1, pre: ['j04'], title: 'Depuração: F12 e log do servidor',
  video: D.video('j05', 'Passo a passo desta aula', 'Com narração e música, 1 min 32 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Descobrir onde um erro acontece e ler a mensagem certa antes de mudar o código.',
  explain: '<p>Erro no <strong>navegador</strong> aparece no F12 (Console e Network). Erro no <strong>servidor</strong> aparece na mensagem da tela e no log do servidor (<code>server.log</code>), que normalmente só o administrador lê.</p>' +
    FA.table(['Sintoma', 'Onde olhar primeiro'], [['Botão não faz nada', 'Console do F12'], ['Zoom ou lista vazia', 'Aba Network e permissão do dataset'], ['“Erro ao salvar/enviar”', 'Mensagem completa e server.log'], ['Campo some ou não grava', 'name do campo, enableFields, disabled']]),
  visual: D.flow([['Reproduzir', 'mesmos passos'], ['Localizar', 'cliente ou servidor?', 'hl'], ['Ler', 'primeira linha do erro'], ['Isolar', 'log antes e depois'], ['Corrigir', 'uma coisa só'], ['Retestar', 'e apagar logs demais']], 'Depurar é um método, não tentativa e erro.'),
  example: '<p>“Enviei e apareceu um erro estranho”. Você coloca um <code>log.info</code> no começo do evento com o número da solicitação e a atividade. Se o log não aparecer, o erro aconteceu antes (ou o evento nem foi exportado).</p>',
  code: [{ f: 'beforeTaskSave.js', p: 'workflow/scripts/ → <PROCESSO>.beforeTaskSave.js', l: 'js', c: c`
function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    var prefixo = "[SOLICITACAO " + getValue("WKNumProces") + "] ";

    log.info(prefixo + "atividade=" + getValue("WKNumState") + " proxima=" + nextSequenceId);
    try {
        var quantidade = String(hAPI.getCardValue("quantidade"));
        log.info(prefixo + "quantidade=" + quantidade);
    } catch (e) {
        log.error(prefixo + "falha ao ler campos: " + e);
        throw e;
    }
}`, e: ['O prefixo permite filtrar o log pela solicitação.', '<code>log.info</code>, <code>log.warn</code> e <code>log.error</code> escrevem no log do servidor.', 'O <code>catch</code> registra e <strong>relança</strong>: engolir o erro esconde o problema.'], dep: 'Processo com o campo <code>quantidade</code>.', res: 'Duas linhas no log a cada envio.', test: 'Envie uma solicitação e peça o trecho do log ao administrador do LAB.', err: 'Escrever CPF, salário ou token no log. Log não é lugar de dado sensível.' }],
  research: '<p>Copie a mensagem sem os números variáveis e pesquise no TDN e no fórum Fluiggers. Categoria de log de customização: <code>com.datasul.technology.webdesk.customization</code> (herança do ECM da Datasul); quem ajusta o nível é o administrador.</p>',
  guided: ['No formulário, escreva de propósito <code>console.log(naoExiste);</code> em um script e veja o Console.', 'Na aba Network, envie o formulário e localize uma requisição; veja o status.', 'Corrija o erro proposital.'],
  challenge: { text: 'Provoque um erro de validação e outro de JavaScript no seu formulário. Registre para cada um: mensagem exata, onde apareceu e causa.', hints: ['Um deve ser um throw no validateForm; o outro, uma variável inexistente no cliente.'], solution: '<p>Validação: mensagem do <code>throw</code> na tela, origem no servidor. Erro de cliente: <code>ReferenceError</code> no Console, com arquivo e linha. A diferença de <em>onde apareceu</em> é o que ensina a localizar o próximo.</p>' },
  quiz: [
    { q: 'O clique num botão não faz nada. Primeiro lugar a olhar?', opts: ['server.log', 'Console do F12', 'Painel de usuários', 'Diagrama'], a: 1, why: 'É comportamento de navegador.' },
    { q: 'Qual o problema deste trecho?', code: 'try {\n    integrar();\n} catch (e) {}', opts: ['Nenhum', 'O erro some sem registro nem aviso', 'try não existe no Fluig', 'Falta finally'], a: 1, why: 'Catch vazio esconde falhas.' },
    { q: 'O log.info do início do evento não apareceu. O que investigar?', opts: ['Se o evento foi exportado e se o fluxo chegou nele', 'A cor do tema', 'O CSS', 'O nome do usuário'], a: 0, why: 'Sem a primeira linha, o problema é anterior ao seu código.' }],
  checklist: ['Uso Console e Network', 'Sei registrar log com prefixo', 'Não engulo erros', 'Nunca registro dado sensível'],
  src: ['tdn-eventos', 'forum', 'mdn']
});
})();
