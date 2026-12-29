(function () {
var c = String.raw, D = FA.D;
FA.module({ id: 'j-form', level: 'junior', title: 'Formulários', desc: 'Criar, preencher, validar e consultar dados.' });

FA.lesson({
  id: 'j06', mod: 'j-form', min: 45, diff: 1, pre: ['j03'], title: 'Formulário: como ele grava e seus modos',
  video: D.video('j06', 'Passo a passo desta aula', 'Com narração e música, 1 min 53 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Publicar um formulário, entender onde os dados ficam e reagir ao modo em que ele está aberto.',
  explain: '<p>Um formulário é um HTML publicado. Cada <code>name</code> vira um campo do registro, e o formulário pode ser consultado como <strong>dataset</strong>.</p>' + FA.table(['Modo (form.getFormMode())', 'Quando'], [['ADD', 'Novo registro / abertura'], ['MOD', 'Edição'], ['VIEW', 'Somente visualização'], ['PRINT', 'Impressão']]) + '<p class="callout">Campo criado depois por JavaScript, sem existir no HTML publicado, não grava. Campo novo pede nova versão do formulário; solicitações antigas não o terão preenchido.</p>',
  visual: D.flow([['HTML', 'seus campos'], ['Exportar', 'publica no GED'], ['Registro', 'um por solicitação', 'hl'], ['Dataset', 'colunas = names']], 'Do HTML ao dado consultável.') + D.table(['equipamento', 'quantidade', 'justificativa'], [['Notebook', '1', 'Novo colaborador'], ['Monitor', '2', 'Estação de testes']], 'Como o registro aparece ao consultar o dataset do formulário (dados de exemplo).'),
  example: '<p>Na abertura, o nome do solicitante deve vir preenchido e a data registrada. Na visualização, nada disso pode ser recalculado, senão o histórico muda.</p>',
  code: [{ f: 'displayFields.js', p: 'forms/SOLICITACAO/events/', l: 'js', c: c`
function displayFields(form, customHTML) {
    if (form.getFormMode() == "ADD") {
        var hoje = new java.text.SimpleDateFormat("dd/MM/yyyy").format(new java.util.Date());
        form.setValue("dataAbertura", hoje);
        form.setValue("solicitante", getValue("WKUser"));
    }
}`, e: ['Roda no servidor antes de montar a tela.', 'Só preenche em <code>ADD</code>: edições não sobrescrevem.', 'Classes Java (<code>SimpleDateFormat</code>) funcionam no servidor.', '<code>WKUser</code> é o login de quem está usando.'], dep: 'Campos <code>name="dataAbertura"</code> e <code>name="solicitante"</code> no HTML.', res: 'Ao abrir uma nova solicitação, os dois vêm preenchidos.', test: 'Exporte, abra para preencher, salve e reabra com outro usuário: os valores não mudam.', err: 'Nome do campo diferente do HTML: nada é preenchido e nenhum erro aparece.' }],
  research: '<p>TDN → Desenvolvimento de Formulários → <strong>FormController</strong> (é o objeto <code>form</code>).</p>',
  guided: ['Acrescente os campos <code>solicitante</code> e <code>dataAbertura</code> (readonly) ao formulário.', 'Crie o evento displayFields pelo Fluig Studio (menu do formulário → eventos).', 'Exporte e teste.', 'Consulte o registro criado pelo dataset do formulário.'],
  challenge: { text: 'Mostre um aviso no topo do formulário somente no modo VIEW, dizendo que a solicitação está em consulta.', hints: ['customHTML.append injeta HTML ou script na página.', 'Compare form.getFormMode() com "VIEW".'], solution: FA.codeBlock('if (form.getFormMode() == "VIEW") {\n    customHTML.append("<script>$(function(){ $(\'form\').prepend(\'<div class=\\"alert alert-info\\">Somente consulta</div>\'); });</scr" + "ipt>");\n}', 'js') + '<p>Outra forma, sem injetar script: deixar o aviso no HTML e escondê-lo com <code>form.setVisibleById</code>. É mais simples de manter.</p>' },
  quiz: [
    { q: 'Em qual modo se preenche a data de abertura?', opts: ['VIEW', 'ADD', 'PRINT', 'Todos'], a: 1, why: 'Só na criação.' },
    { q: 'Criei um input via jQuery que não está no HTML. O valor será gravado?', opts: ['Sim', 'Não', 'Só no modo VIEW', 'Só com id'], a: 1, why: 'O campo precisa existir no formulário publicado (pai-filho usa wdkAddChild).' },
    { q: 'O que este código causa?', code: 'function displayFields(form, customHTML) {\n    form.setValue("dataAbertura", hojeFormatado());\n}', opts: ['Nada de errado', 'A data de abertura é reescrita a cada edição', 'Erro de sintaxe', 'O campo fica oculto'], a: 1, why: 'Falta testar o modo ADD.' }],
  checklist: ['Publiquei um formulário', 'Sei os quatro modos', 'Sei que o name vira coluna'],
  src: ['tdn-form', 'v-meta', 's-projetos', 'v-form-2026']
});

FA.lesson({
  id: 'j07', mod: 'j-form', min: 60, diff: 2, pre: ['j06'], title: 'Eventos de formulário: mostrar, bloquear, levar para a tela',
  video: D.video('j07', 'Passo a passo desta aula', 'Com narração e música, 1 min 40 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Controlar o que aparece e o que é editável em cada atividade, sem perder dados.',
  explain: FA.table(['Evento', 'Para quê'], [['displayFields(form, customHTML)', 'Preparar a tela: valores, visibilidade, contexto para o JS'], ['enableFields(form)', 'Habilitar/bloquear campos'], ['inputFields(form)', 'Tratar valores antes de gravar'], ['validateForm(form)', 'Barrar o envio']]) +
    '<p>A atividade atual vem de <code>getValue("WKNumState")</code>. Na abertura, pode ser <code>0</code> ou o número da atividade inicial: trate os dois.</p><p class="callout warn">Campo com <code>disabled</code> não é enviado pelo navegador. Para bloquear sem perder o valor, use <code>enableFields</code>.</p>',
  visual: D.table(['Campo', 'Solicitar (0/4)', 'Aprovar (5)'], [['equipamento', 'Editável', 'Bloqueado'], ['quantidade', 'Editável', 'Bloqueado'], ['parecer', 'Oculto', 'Obrigatório'], ['decisao', 'Oculto', 'Obrigatório']], 'Matriz campo × atividade. Monte a sua antes de programar (é assim que a documentação MIT098 descreve). Os números 0/4/5 são exemplo: use os do seu diagrama.'),
  example: '<p>O gestor não pode alterar o que o solicitante pediu, mas precisa ver tudo e escrever o parecer.</p>',
  code: [{ f: 'enableFields.js', p: 'forms/SOLICITACAO/events/', l: 'js', c: c`
var ATIVIDADE_APROVAR = 5; // troque pelo número do SEU diagrama

function enableFields(form) {
    var atividade = parseInt(getValue("WKNumState"), 10);
    if (atividade == ATIVIDADE_APROVAR) {
        form.setEnabled("equipamento", false);
        form.setEnabled("quantidade", false);
        form.setEnabled("justificativa", false);
    }
}`, e: ['Constante com nome: ninguém precisa adivinhar o que é “5”.', '<code>parseInt(…, 10)</code> converte o valor Java em número.', '<code>setEnabled(false)</code> bloqueia preservando o valor.'], dep: 'Processo vinculado ao formulário.', res: 'Na aprovação os três campos ficam bloqueados.', test: 'Abra uma solicitação, envie ao gestor e abra a tarefa dele.', err: 'Redesenhar o diagrama muda o número da atividade e a regra “para de funcionar”.' },
  { f: 'displayFields.js', p: 'forms/SOLICITACAO/events/', l: 'js', c: c`
function displayFields(form, customHTML) {
    var atividade = parseInt(getValue("WKNumState"), 10) || 0;
    form.setShowDisabledFields(true);
    form.setVisibleById("painelAprovacao", atividade == 5);
    customHTML.append("<script>var FLUIG_ATIVIDADE = " + atividade + ";</scr" + "ipt>");
}`, e: ['<code>setShowDisabledFields(true)</code> mantém os valores visíveis nos campos bloqueados.', '<code>setVisibleById</code> mostra ou esconde um elemento pelo <code>id</code>.', '<code>customHTML.append</code> é a ponte: leva um dado do servidor para o JavaScript da tela.'], dep: 'Uma <code>div id="painelAprovacao"</code> no HTML.', res: 'O painel só aparece na aprovação.', test: 'Compare a tela nas duas atividades.', err: 'Concatenar texto digitado por usuário dentro do script injetado abre brecha de XSS. Injete apenas números ou valores controlados.' }],
  research: '<p>TDN → Formulários → Personalização. No repositório SAMPLES/projetos há formulários com essas funções.</p>',
  guided: ['Monte a matriz do seu formulário no caderno.', 'Crie o painel de aprovação com <code>decisao</code> (select) e <code>parecer</code>.', 'Implemente os dois eventos com os números do seu diagrama (se ainda não tiver processo, volte aqui depois da aula 11).'],
  challenge: { text: 'Faça o campo “parecer” só ser editável na aprovação e apenas visível depois dela.', hints: ['São duas decisões: visibilidade (displayFields) e edição (enableFields).', 'Depois da aprovação, como saber que já existe parecer?'], solution: '<p>Visível quando a atividade é a de aprovação <em>ou</em> <code>form.getValue("parecer") != ""</code>; bloqueado com <code>setEnabled("parecer", false)</code> quando a atividade é diferente da aprovação. Basear a visibilidade no conteúdo evita listar todas as atividades futuras.</p>' },
  quiz: [
    { q: 'Como bloquear um campo preservando o valor no servidor?', opts: ['$("#x").prop("disabled", true)', 'form.setEnabled("x", false) no enableFields', 'CSS pointer-events', 'Apagar o name'], a: 1, why: 'É o mecanismo da plataforma.' },
    { q: 'Para que serve customHTML.append?', opts: ['Gravar no banco', 'Levar script/HTML do servidor para a tela', 'Criar campo persistente', 'Enviar e-mail'], a: 1, why: 'É a ponte servidor → navegador.' },
    { q: 'Depois de redesenhar o processo, os campos pararam de bloquear. Hipótese mais provável?', opts: ['Navegador antigo', 'O número da atividade mudou', 'O CSS quebrou', 'Falta jQuery'], a: 1, why: 'Scripts costumam depender dos números do diagrama.' }],
  checklist: ['Sei montar a matriz campo × atividade', 'Uso enableFields e não disabled', 'Sei passar um dado do servidor para a tela'],
  src: ['tdn-form', 's-projetos', 's-style']
});

FA.lesson({
  id: 'j08', mod: 'j-form', min: 55, diff: 2, pre: ['j07'], title: 'Validações que não podem ser burladas',
  video: D.video('j08', 'Passo a passo desta aula', 'Com narração e música, 1 min 39 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Validar no navegador para ajudar e no servidor para garantir, com mensagens que orientam.',
  explain: '<p>Valide em dois lugares, com papéis diferentes: a <strong>tela</strong> avisa na hora; o <strong>validateForm</strong> é a regra de verdade.</p><ul><li>Acumule todos os erros e mostre de uma vez.</li><li>Diga como corrigir, não só “campo inválido”.</li><li><code>WKCompletTask</code> = <code>"true"</code> indica envio; em “Salvar” (rascunho) normalmente não se valida.</li></ul>',
  visual: D.flow([['Usuário envia', ''], ['JS da tela', 'ajuda (pode ser burlado)', 'warn'], ['validateForm', 'servidor decide', 'ok'], ['beforeTaskSave', 'regra de processo'], ['Grava', '']], 'Camadas de validação.'),
  example: '<p>Quantidade zero ou justificativa com “ok” não podem seguir para o gestor.</p>',
  code: [{ f: 'validateForm.js', p: 'forms/SOLICITACAO/events/', l: 'js', c: c`
function validateForm(form) {
    if (String(getValue("WKCompletTask")) != "true") return; // só ao Enviar

    var erros = [];
    var atividade = parseInt(getValue("WKNumState"), 10) || 0;
    var texto = function (campo) { return String(form.getValue(campo) || "").trim(); };

    if (atividade == 0 || atividade == 4) {
        if (texto("equipamento") == "") erros.push("Informe o equipamento.");
        var qtd = parseInt(texto("quantidade"), 10);
        if (isNaN(qtd) || qtd < 1) erros.push("A quantidade precisa ser 1 ou mais.");
        if (texto("justificativa").length < 10) erros.push("Explique a justificativa (10 letras ou mais).");
    }
    if (atividade == 5) {
        if (texto("decisao") == "") erros.push("Escolha Aprovar ou Reprovar.");
        if (texto("decisao") == "reprovado" && texto("parecer") == "") {
            erros.push("Para reprovar, escreva o parecer.");
        }
    }
    if (erros.length > 0) throw "Corrija antes de enviar:<br>- " + erros.join("<br>- ");
}`, e: ['Sai cedo se for apenas rascunho.', 'A função <code>texto</code> normaliza vazio, espaços e objeto Java.', 'As regras dependem da atividade.', '<code>throw</code> com todas as mensagens barra o envio.'], dep: 'Campos equipamento, quantidade, justificativa, decisao, parecer. Números 0/4/5: os do seu diagrama.', res: 'Envio inválido é recusado com a lista de erros.', test: 'Cenários: tudo vazio; quantidade 0; reprovar sem parecer; caminho válido.', err: 'Validar campo do gestor na abertura: o solicitante nunca consegue enviar.' }],
  research: '<p>Procure “validateForm” em <code>SAMPLES/projetos</code> para ver o padrão oficial.</p>',
  guided: ['Implemente o validateForm.', 'No navegador, destaque a quantidade inválida assim que o campo perde o foco.', 'Teste os quatro cenários e registre os resultados.'],
  challenge: { text: 'Adicione: se a urgência for “alta”, a data desejada é obrigatória e não pode ser anterior a hoje.', hints: ['Compare datas no formato aaaa-mm-dd como texto, ou converta com SimpleDateFormat.', 'Teste o dia de hoje: deve passar.'], solution: '<p>Com <code>input type="date"</code> o valor chega como <code>aaaa-mm-dd</code>; gere o “hoje” no mesmo formato (<code>new java.text.SimpleDateFormat("yyyy-MM-dd")</code>) e compare os textos. O caso de borda é o próprio dia: use <code>&lt;</code>, não <code>&lt;=</code>.</p>' },
  quiz: [
    { q: 'Qual validação realmente protege a regra?', opts: ['required no HTML', 'JavaScript da tela', 'validateForm no servidor', 'Máscara'], a: 2, why: 'As demais podem ser contornadas.' },
    { q: 'O que faz a primeira linha do validateForm do exemplo?', opts: ['Valida só em VIEW', 'Ignora a validação quando apenas salva', 'Bloqueia o salvar', 'Muda a atividade'], a: 1, why: 'Rascunho não precisa estar completo.' },
    { q: 'Usuário: “corrijo um erro e aparece outro, e outro”. Melhoria?', opts: ['Remover validações', 'Acumular os erros e lançar uma vez', 'Validar só no cliente', 'Usar alert'], a: 1, why: 'Mostrar tudo de uma vez reduz retrabalho.' }],
  checklist: ['Valido no servidor', 'Mensagens dizem como corrigir', 'Testo casos de erro e de borda'],
  src: ['tdn-form', 's-projetos', 'tdn-seg', 'v-anexo']
});

FA.lesson({
  id: 'j09', mod: 'j-form', min: 55, diff: 2, pre: ['j08'], title: 'Tabela pai-filho',
  video: D.video('j09', 'Passo a passo desta aula', 'Com narração e música, 1 min 49 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Permitir várias linhas (itens) e percorrê-las corretamente no navegador e no servidor.',
  explain: '<p>Um pedido tem um cabeçalho (pai) e vários itens (filhos). Uma <code>&lt;table tablename="…"&gt;</code> vira linhas repetíveis; cada campo recebe o sufixo <code>___1</code>, <code>___2</code>… (três sublinhados).</p><p class="callout warn">Os índices não são necessariamente 1, 2, 3: se o usuário apagar a linha 2, ficam 1 e 3. Nunca use a quantidade de linhas como índice.</p>',
  visual: D.table(['Campo na tela', 'Linha', 'Situação'], [['item___1', '1ª', 'existe'], ['item___2', '—', 'foi excluída'], ['item___3', '2ª', 'existe']], 'Por que usar getChildrenIndexes em vez de um contador.'),
  example: '<p>Uma solicitação com notebook, mouse e headset, cada um com quantidade, em uma única solicitação.</p>',
  code: [{ f: 'trecho do formulário', p: 'forms/SOLICITACAO/SOLICITACAO.html', l: 'html', c: c`
<table class="table" tablename="itens" addbuttonlabel="Adicionar item">
  <thead><tr><th>Item</th><th>Quantidade</th></tr></thead>
  <tbody>
    <tr>
      <td><input type="text" class="form-control" name="item" aria-label="Item"></td>
      <td><input type="number" class="form-control" name="qtdItem" min="1" aria-label="Quantidade"></td>
    </tr>
  </tbody>
</table>`, e: ['<code>tablename</code> identifica a tabela filha.', '<code>addbuttonlabel</code> cria o botão de adicionar.', 'A linha do <code>tbody</code> é o modelo que será copiado.'], dep: 'Formulário com os scripts do Style Guide.', res: 'Botão “Adicionar item” cria linhas com item___N.', test: 'Adicione três, exclua a do meio e inspecione os names no F12.', err: 'Ler <code>[name="item"]</code> no JS: esse é o modelo, não as linhas reais.' },
  { f: 'validateForm.js', p: 'forms/SOLICITACAO/events/', l: 'js', c: c`
function validateForm(form) {
    var erros = [];
    var linhas = form.getChildrenIndexes("itens");   // números das linhas que existem

    if (linhas.length == 0) erros.push("Inclua pelo menos um item.");

    for (var i = 0; i < linhas.length; i++) {
        var n = linhas[i];
        if (String(form.getValue("item___" + n) || "").trim() == "") {
            erros.push("Linha " + (i + 1) + ": informe o item.");
        }
    }

    if (erros.length > 0) throw erros.join("<br>");
}`, e: ['Junte estas regras ao <code>validateForm</code> da aula anterior: existe um só por formulário.', '<code>getChildrenIndexes</code> devolve os índices que existem.', '<code>n</code> monta o nome do campo; <code>i + 1</code> é o número mostrado ao usuário.'], dep: 'A tabela <code>itens</code> do formulário.', res: 'Pedido sem itens ou com linha vazia é recusado.', test: 'Envie sem linhas; depois com uma linha vazia.', err: 'Usar <code>for (var i = 1; i &lt;= total; i++)</code> quebra após excluir linhas.' }],
  research: '<p>TDN: “pai filho formulário Fluig”. SAMPLES/projetos tem “copiar linha pai x filho”.</p>',
  guided: ['Substitua o campo único de equipamento pela tabela de itens.', 'Adapte o validateForm.', 'Envie uma solicitação com 3 itens e consulte o registro.'],
  challenge: { text: 'No navegador, mostre um total de unidades que se atualiza ao digitar, adicionar ou excluir linhas.', hints: ['Selecione por prefixo: input[name^="qtdItem___"].', 'Use evento delegado no document, porque as linhas nascem depois.'], solution: FA.codeBlock('function total() {\n    var soma = 0;\n    $(\'input[name^="qtdItem___"]\').each(function () {\n        soma += parseInt(this.value, 10) || 0;\n    });\n    $("#totalUnidades").text(soma);\n}\n$(document).on("input", \'input[name^="qtdItem___"]\', total);', 'js') + '<p>Para exclusão, recalcule também depois de remover a linha (no botão de excluir que você configurar).</p>' },
  quiz: [
    { q: 'Qual o nome do campo “item” na terceira linha criada?', opts: ['item[3]', 'item_3', 'item___3', 'item-3'], a: 2, why: 'Três sublinhados e o índice.' },
    { q: 'Como percorrer as linhas no servidor?', opts: ['Contando de 1 até o total', 'getChildrenIndexes', 'jQuery', 'WCMAPI'], a: 1, why: 'Os índices podem ter lacunas.' },
    { q: 'O código falha depois que o usuário apaga uma linha. Por quê?', code: 'var total = form.getChildrenIndexes("itens").length;\nfor (var i = 1; i <= total; i++) {\n    form.getValue("item___" + i);\n}', opts: ['length não existe', 'Assume índices seguidos', 'getValue não lê filho', 'i deveria começar em 0 sempre'], a: 1, why: 'Use o índice devolvido, não o contador.' }],
  checklist: ['Criei uma tabela pai-filho', 'Percorro com getChildrenIndexes', 'Entendi o sufixo ___n'],
  src: ['tdn-form', 's-projetos']
});

FA.lesson({
  id: 'j10', mod: 'j-form', min: 55, diff: 2, pre: ['j09'], title: 'Consultar dados: datasets e campo zoom',
  video: D.video('j10', 'Passo a passo desta aula', 'Com narração e música, 2 min 14 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Consultar um dataset pronto e ligar um campo de busca (zoom) a ele.',
  explain: '<p>Dataset é uma “tabela virtual”. Há os <strong>internos</strong> (usuários, grupos…), os <strong>de formulário</strong> e os <strong>customizados</strong> (você programa no nível Pleno).</p><p>O <strong>zoom</strong> é um campo em que o usuário escolhe de uma lista pesquisável, em vez de digitar. Evita “Notebok”.</p>',
  visual: D.flow([['Campo zoom', 'usuário pesquisa'], ['Dataset', 'devolve linhas', 'hl'], ['Escolha', 'displayKey aparece'], ['Evento', 'setSelectedZoomItem']], 'Como o zoom funciona.'),
  example: '<p>Cadastre um formulário “Equipamentos” (código, nome, disponível). O solicitante escolhe dali; quem mantém a lista não precisa de programador.</p>',
  code: [{ f: 'SOLICITACAO.js', p: 'forms/SOLICITACAO/ (roda na tela)', l: 'js', c: c`
// SUA função: busca o nome de um usuário pelo login
function buscarNome(login) {
    var filtro = DatasetFactory.createConstraint("login", login, login, ConstraintType.MUST);
    var ds = DatasetFactory.getDataset("colleague", null, [filtro], null);

    // NO NAVEGADOR o resultado vem em ds.values (lista de objetos)
    var linha = ds.values[0];
    return linha ? linha["colleagueName"] : "";
}

$(document).ready(function () {
    $("#login").on("change", function () {
        $("#nome").val(buscarNome($(this).val()));
    });
});`, e: ['A constraint filtra: campo, valor inicial, valor final e tipo.', '<code>colleague</code> é o dataset interno de usuários.'], dep: 'O HTML precisa carregar <code>&lt;script src="/webdesk/vcXMLRPC.js"&gt;&lt;/script&gt;</code>. Permissão de consulta ao dataset.', res: 'O nome do usuário aparece no campo.', test: '<code>console.log(ds.values)</code> e veja no F12.', err: 'Usar <code>ds.getValue</code> no navegador: nessa versão do objeto ele não existe.' },
  { f: 'displayFields.js', p: 'forms/SOLICITACAO/events/ (roda no servidor)', l: 'js', c: c`
function displayFields(form, customHTML) {
    var login = String(getValue("WKUser"));
    var filtro = DatasetFactory.createConstraint("login", login, login, ConstraintType.MUST);
    var ds = DatasetFactory.getDataset("colleague", null, [filtro], null);

    // NO SERVIDOR o resultado se lê com rowsCount e getValue(linha, "coluna")
    if (ds != null && ds.rowsCount > 0) {
        form.setValue("nome", ds.getValue(0, "colleagueName"));
    }
}`, e: ['Mesma consulta, mas o formato de leitura muda.', '<code>getValue("WKUser")</code> já é o login de quem está usando.'], dep: 'Campo <code>name="nome"</code> no formulário.', res: 'O nome já vem preenchido ao abrir.', test: 'Abra o formulário e confira; registre <code>ds.rowsCount</code> no log.', err: 'Usar <code>ds.values</code> no servidor. Misturar os dois formatos é o erro nº 1.' },
  { f: 'zoom no formulário', zoom: true, p: 'forms/SOLICITACAO/SOLICITACAO.html', l: 'html', c: c`
<label for="equipamento">Equipamento</label>
<input type="zoom" id="equipamento" name="equipamento" class="form-control"
  data-zoom="{
    'displayKey':'nome',
    'datasetId':'DS_DO_SEU_CADASTRO',
    'fields':[
      {'field':'codigo','label':'Código'},
      {'field':'nome','label':'Nome','standard':'true'}
    ]
  }">`, e: ['<code>datasetId</code>: o dataset consultado.', '<code>displayKey</code>: o que fica escrito no campo.', '<code>fields</code>: colunas da janela de busca.'], dep: 'Formulário de cadastro publicado, com os campos codigo e nome.', res: 'Campo com busca listando os equipamentos.', test: 'Cadastre 3 equipamentos e procure por parte do nome.', err: 'Aspas erradas no <code>data-zoom</code> ou nome de coluna diferente: o zoom abre vazio.' }],
  research: '<p>TDN → Formulários → <strong>Campo Pesquisa (zoom)</strong>. Para filtrar um zoom por outro, veja SAMPLES/projetos (form-smart-filter).</p>',
  guided: ['Crie o formulário de cadastro <code>EQUIPAMENTOS</code> e registre três itens.', 'Descubra o nome do dataset dele no Painel de Controle.', 'Troque o campo texto por zoom.', 'Capture a escolha com <code>function setSelectedZoomItem(item) { console.log(item); }</code>.'],
  challenge: { text: 'Ao escolher o equipamento, preencha automaticamente o campo “código” (somente leitura).', hints: ['setSelectedZoomItem recebe o item selecionado.', 'item.inputId diz qual zoom disparou.'], solution: FA.codeBlock('function setSelectedZoomItem(item) {\n    if (item.inputId == "equipamento") {\n        $("#codigoEquipamento").val(item.codigo);\n    }\n}', 'js') + '<p>Testar <code>inputId</code> evita que outro zoom sobrescreva o campo. Use <code>readonly</code>, não <code>disabled</code>.</p>' },
  quiz: [
    { q: 'No navegador, como ler a coluna “nome” da primeira linha?', opts: ['ds.getValue(0,"nome")', 'ds.values[0]["nome"]', 'ds.nome', 'ds.rows(0)'], a: 1, why: 'No cliente, values é uma lista de objetos.' },
    { q: 'Para que serve o displayKey?', opts: ['Ordenar', 'Definir qual coluna aparece no campo', 'Senha', 'Nome do formulário'], a: 1, why: 'É o texto exibido após a escolha.' },
    { q: 'Zoom abre sem nenhum resultado, sem erro. O que conferir primeiro?', opts: ['Permissão no dataset, nome do dataset e das colunas', 'A fonte do portal', 'O número da atividade', 'O favicon'], a: 0, why: 'São as causas usuais de lista vazia.' }],
  checklist: ['Consultei um dataset interno', 'Sei a diferença do retorno cliente × servidor', 'Criei um zoom que funciona'],
  src: ['tdn-data', 'v-zoom', 's-projetos', 'v-ds-tipos-2026']
});
})();
