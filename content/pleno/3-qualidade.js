(function () {
var c = String.raw, D = FA.D;
FA.module({ id: 'p-qual', level: 'pleno', title: 'Widgets, segurança e depuração avançada', desc: 'Interface no portal, proteção de dados e investigação.' });

FA.lesson({
  id: 'p10', mod: 'p-qual', min: 70, diff: 3, pre: ['j04', 'j10'], title: 'Widgets com SuperWidget',
  video: FA.D.video('p10', 'Passo a passo desta aula', 'Com narração e música, 1 min 01 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Criar um componente de portal que consulta um dataset e não quebra quando repetido.',
  explain: '<p>Widget é um bloco de página do portal. Tem uma view (<code>view.ftl</code>, FreeMarker), um JavaScript e um CSS. O <code>SuperWidget.extend</code> organiza inicialização e eventos.</p><ul><li><code>${\'${instanceId}\'}</code> torna os ids únicos.</li><li><code>WCMAPI.getServerURL()</code> no lugar de URL fixa.</li><li>CSS sempre prefixado pela classe da widget.</li></ul><p><strong>Use widget</strong> para painéis e atalhos; <strong>use formulário + processo</strong> para pedir e aprovar.</p>',
  visual: D.tree('minhasSolicitacoes/\n└── src/main/\n    ├── resources/\n    │   ├── application.info\n    │   ├── view.ftl\n    │   └── *.properties      (traduções)\n    └── webapp/\n        ├── resources/js/\n        ├── resources/css/\n        └── WEB-INF/', 'Estrutura de um projeto de widget.'),
  example: '<p>Na página inicial, o colaborador vê um botão “Nova solicitação” e um resumo.</p>',
  code: [{ f: 'view.ftl', p: 'wcm/widget/minhasSolicitacoes/src/main/resources/', l: 'html', c: '<div id="MinhasSol_$' + '{instanceId}" class="super-widget wcm-widget-class fluig-style-guide"\n     data-params="MinhasSol.instance()">\n  <button type="button" class="btn btn-primary" data-atualizar>Atualizar</button>\n  <ul class="list-group" data-lista></ul>\n</div>', e: ['<code>instanceId</code> é resolvido pelo FreeMarker no servidor.', '<code>data-params</code> instancia o componente JavaScript.', 'Atributos <code>data-</code> são os ganchos de eventos.'], dep: 'application.info apontando o JS e o CSS (gerado pelo assistente de widget).', res: 'Bloco com botão e lista.', test: 'Publique a widget e adicione a uma página de teste.', err: 'Usar <code>id</code> fixo: duas instâncias na mesma página se atrapalham.' },
  { f: 'minhasSolicitacoes.js', p: 'wcm/widget/minhasSolicitacoes/src/main/webapp/resources/js/', l: 'js', c: c`
var MinhasSol = SuperWidget.extend({
    init: function () {
        this.listar();
    },
    bindings: {
        local: { "atualizar": ["click_listar"] }
    },
    listar: function () {
        var lista = this.DOM.find("[data-lista]").empty();
        var ds = DatasetFactory.getDataset("ds_centros_custo", null, null, null);
        ds.values.forEach(function (linha) {
            $("<li class='list-group-item'/>").text(linha.NOME).appendTo(lista);
        });
    }
});`, e: ['<code>init</code> roda ao carregar.', '<code>bindings.local</code> liga o atributo <code>data-atualizar</code> ao método.', '<code>this.DOM</code> é o elemento da instância.', '<code>.text()</code> evita executar HTML vindo dos dados.'], dep: 'A view precisa carregar <code>vcXMLRPC.js</code> para o <code>DatasetFactory</code> no cliente; dataset da aula p01.', res: 'Lista preenchida ao abrir e ao clicar.', test: 'Coloque duas instâncias na mesma página.', err: 'Montar HTML concatenando dados (XSS).' }],
  research: '<p>TDN → Widgets; SAMPLES/widgets; modelos em <code>anderson.simoes/widget-dataset</code>.</p>',
  guided: ['Gere o esqueleto pelo Studio.', 'Copie view e JS.', 'Publique e adicione a uma página de teste.'],
  challenge: { text: 'Adicione um campo de busca que filtra a lista sem consultar o servidor a cada tecla.', hints: ['Guarde os dados em uma propriedade no init.', 'Redesenhe a partir dela.'], solution: '<p>Consulte uma vez, salve em <code>this.linhas</code>, e uma função <code>desenhar(filtro)</code> usa <code>filter</code> + <code>.text()</code>. Para listas grandes, o filtro passa a ser constraint com espera de ~300 ms (debounce).</p>' },
  quiz: [
    { q: 'Para que serve instanceId?', opts: ['Senha', 'Tornar ids únicos por instância', 'Versão do portal', 'Nome do usuário'], a: 1, why: 'Permite repetir a widget.' },
    { q: 'Por que .text() e não .html() com dados do dataset?', opts: ['Mais colorido', 'Evita que conteúdo vire código na página', 'É mais antigo', 'html não existe'], a: 1, why: 'Proteção contra XSS.' },
    { q: 'Funciona em DEV e quebra em HOM porque busca em outro servidor. Causa?', opts: ['URL fixa no código', 'Falta de CSS', 'Zoom', 'Gateway'], a: 0, why: 'Use WCMAPI.getServerURL().' }],
  checklist: ['Criei uma widget', 'Uso instanceId', 'Não concateno HTML com dados'],
  src: ['tdn-widget', 's-widgets', 'poui', 'v-widget-2026', 'v-widget-pastas-2026']
});

FA.lesson({
  id: 'p11', mod: 'p-qual', min: 55, diff: 2, pre: ['p06'], title: 'Segurança e proteção de dados',
  video: FA.D.video('p11', 'Passo a passo desta aula', 'Com narração e música, 58 segundos. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Revisar um artefato procurando brechas comuns e tratar dado pessoal com cuidado.',
  explain: FA.table(['Risco', 'Exemplo', 'Defesa'], [['Regra só no cliente', 'Alterar valor pelo F12', 'Validar no servidor'], ['Credencial no código', 'Senha no JS', 'Serviço cadastrado'], ['XSS', 'Dado vira HTML', '.text() / escapar'], ['Injeção de SQL', 'Concatenar filtro', 'PreparedStatement'], ['Vazamento', 'CPF em log ou e-mail', 'Minimizar e restringir'], ['Permissão aberta', 'Qualquer um consulta', 'Permissão de dataset/pasta/serviço']]) + '<p><strong>LGPD na prática:</strong> colete só o necessário, mostre só a quem precisa, não use dado real em teste, não coloque dado pessoal em URL.</p>',
  visual: D.flow([['Entrada', 'nunca confie', 'warn'], ['Servidor', 'valida'], ['Armazenamento', 'permissão', 'hl'], ['Saída', 'escapa e minimiza', 'ok']], 'Os quatro pontos de revisão.'),
  example: '<p>Um formulário de reembolso guarda dados bancários. Quem aprova precisa do valor, não da conta completa.</p>',
  code: [{ f: 'escapar.js', p: 'Arquivo JS do formulário ou widget', l: 'js', c: c`
// SUA função: neutraliza HTML digitado pela pessoa
function escapar(texto) {
    return String(texto == null ? "" : texto)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;")
        .replace(/>/g, "&gt;").replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

// SUA função: mostra só os 4 últimos dígitos
function mascarar(numero) {
    var s = String(numero || "");
    return s.length <= 4 ? "****" : "****" + s.slice(-4);
}

// Quem chama: a tela, ao montar um resumo
$(document).ready(function () {
    var nome = escapar($("#nome").val());
    var conta = mascarar($("#conta").val());
    $("#resumo").html("<strong>" + nome + "</strong> · conta " + conta);
});`, e: ['<code>&amp;</code> é trocado primeiro, senão as outras trocas seriam reescritas.', '<code>mascarar</code> mostra só o final de um dado sensível.', 'Prefira <code>.text()</code>; use <code>escapar</code> quando precisar montar HTML.'], dep: 'Nenhuma.', res: '<code>&lt;script&gt;</code> aparece como texto.', test: 'Digite <code>&lt;img src=x onerror=alert(1)&gt;</code> em um campo de teste.', err: 'Achar que mascarar na tela protege: o valor completo ainda está no HTML.' }],
  research: '<p>TDN → Segurança da plataforma; Formulários → Aplicando a LGPD.</p>',
  guided: ['Pegue o seu formulário e percorra a tabela de riscos.', 'Registre cada achado no caderno.', 'Corrija o mais grave.'],
  challenge: { text: 'Encontre ao menos três problemas: “widget monta a tabela com innerHTML usando o nome digitado pelo usuário, chama a API com usuário e senha escritos no JS e grava o CPF no console.log”.', hints: ['Um por linha da frase.'], solution: '<p>XSS (innerHTML com dado do usuário); credencial exposta no cliente; dado pessoal em log. Correções: <code>textContent</code>; chamada pelo servidor com serviço cadastrado; remover o log.</p>' },
  quiz: [
    { q: 'Qual é seguro para exibir um nome digitado?', opts: ['.html(nome)', '.text(nome)', 'eval(nome)', 'document.write(nome)'], a: 1, why: 'Trata como texto.' },
    { q: 'Onde NÃO colocar CPF?', opts: ['Campo com permissão restrita', 'URL, log e e-mail aberto', 'Cadastro protegido', 'Nenhuma das anteriores'], a: 1, why: 'Esses canais vazam e ficam guardados.' },
    { q: 'Ambiente de teste precisa de dados de pessoas. O correto?', opts: ['Copiar a produção', 'Usar dados fictícios', 'Pedir aos colegas seus documentos', 'Tanto faz'], a: 1, why: 'Minimização e LGPD.' }],
  checklist: ['Valido no servidor', 'Escapo a saída', 'Não registro dado sensível', 'Confiro permissões'],
  src: ['tdn-seg', 'tdn-form', 'tdn-sql']
});

FA.lesson({
  id: 'p12', mod: 'p-qual', min: 60, diff: 3, pre: ['j05', 'p08'], title: 'Depuração avançada: investigar com evidências',
  video: FA.D.video('p12', 'Passo a passo desta aula', 'Com narração e música, 47 segundos. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Conduzir um incidente do relato à causa raiz e deixar registro.',
  explain: '<p>Roteiro: <strong>coletar</strong> (solicitação, atividade, usuário, hora, mensagem; um ou todos?), <strong>contornar</strong> se urgente, <strong>reproduzir</strong> com usuário comum, <strong>separar</strong> gravação de exibição, <strong>investigar</strong> histórico/atribuição/retorno/log, <strong>corrigir</strong> em homologação, <strong>registrar</strong>.</p><p>Gravação × exibição: o valor está no registro do formulário (dataset)? Se está, o problema é de tela; se não, é de gravação.</p>',
  visual: D.flow([['Valor sumiu?', ''], ['Está no dataset?', 'consulte', 'hl'], ['Sim → exibição', 'displayFields, visibilidade'], ['Não → gravação', 'name, disabled, evento', 'warn']], 'Uma pergunta corta a busca pela metade.'),
  example: '<p>“O parecer do gestor some na atividade seguinte.” Se está no dataset, a tela esconde; se não está, o campo estava desabilitado por jQuery ou um evento o limpou.</p>',
  code: [{ f: 'medir-tempo.js', p: 'Dataset ou evento em investigação', l: 'js', c: c`
// O FLUIG chama esta quando o dataset é consultado
function createDataset(fields, constraints, sortFields) {
    var ds = DatasetBuilder.newDataset();
    ds.addColumn("NOME");

    var itens = medir("busca no ERP", buscarNoERP);
    for (var i = 0; i < itens.length; i++) {
        ds.addRow([itens[i]]);
    }
    return ds;
}

// SUA função: cronometra qualquer outra função
function medir(nome, acao) {
    var inicio = java.lang.System.currentTimeMillis();
    try {
        return acao();
    } finally {
        var ms = java.lang.System.currentTimeMillis() - inicio;
        log.info("[tempo] " + nome + " " + ms + " ms");
    }
}

// SUA função: aqui iria a chamada real ao ERP
function buscarNoERP() {
    return ["item de teste"];
}`, e: ['Envolve qualquer trecho sem alterar o resultado.', '<code>finally</code> registra mesmo quando há erro.', '<code>buscarNoERP</code> representa a sua função.'], dep: 'A função que você quer medir.', res: 'Uma linha de log por chamada com a duração.', test: 'Compare com e sem filtro.', err: 'Deixar logs detalhados em produção depois de resolver.' }],
  research: '<p>Use o método de 10 passos da <a href="#/docs">Documentação e pesquisas</a>.</p>',
  guided: ['Peça a alguém para quebrar de propósito uma parte do seu processo (ou quebre e esqueça por um dia).', 'Investigue seguindo o roteiro.', 'Escreva o registro: sintoma, causa, correção, prevenção.'],
  challenge: { text: 'Caso: após publicar uma versão, o zoom de centro de custo vem vazio só para usuários comuns. Escreva sua investigação.', hints: ['“Só para usuários comuns” é a pista principal.', 'O que mudou na publicação?'], solution: '<p>Hipótese 1: permissão do dataset (ou dataset novo sem permissão). Verificar consultando com usuário comum e olhando Network. Hipótese 2: dataset que filtra por grupo. Correção: ajustar permissão em HOM, retestar com usuário comum e incluir no roteiro de publicação “conferir permissão de datasets novos”.</p>' },
  quiz: [
    { q: 'Primeira coisa a obter num incidente?', opts: ['Reescrever o código', 'Dados concretos: solicitação, atividade, usuário, hora, mensagem', 'Trocar de navegador', 'Reiniciar o servidor'], a: 1, why: 'Sem evidência é adivinhação.' },
    { q: 'Valor está no dataset mas não na tela. O problema é de:', opts: ['Gravação', 'Exibição', 'Rede', 'Licença'], a: 1, why: 'Já foi salvo.' },
    { q: 'Funciona com administrador e falha para um usuário. Melhor passo?', opts: ['Dar admin ao usuário', 'Reproduzir com conta comum e verificar permissões', 'Ignorar', 'Apagar o processo'], a: 1, why: 'Admin mascara permissão.' }],
  checklist: ['Coleto evidências antes de mexer', 'Separo exibição de gravação', 'Registro causa e prevenção'],
  src: ['tdn-eventos', 'forum', 'tdn-seg']
});
})();
