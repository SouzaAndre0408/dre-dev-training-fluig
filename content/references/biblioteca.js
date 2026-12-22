/* Fragmentos extras e consultas guiadas. */
(function () {
  var c = String.raw;
  function code(theme, title, where, src, note, lang) { FA.codes.push({ theme: theme, title: title, where: where, c: src, note: note, l: lang || 'js' }); }
  code('Referência rápida', 'Variáveis de contexto (getValue)', 'Servidor', c`
function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    log.info("usuário: " + getValue("WKUser"));
    log.info("empresa: " + getValue("WKCompany"));
    log.info("solicitação: " + getValue("WKNumProces"));
    log.info("atividade atual: " + getValue("WKNumState"));
    log.info("está enviando? " + getValue("WKCompletTask"));   // "true" ou "false"
}`, 'Nem toda variável existe em todo evento: registre no log e confirme.');
  code('Referência rápida', 'Inserir linha filha pelo servidor', 'Evento de processo', c`
function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    var linha = new java.util.HashMap();
    linha.put("item", "Teclado");
    linha.put("qtdItem", "1");
    hAPI.addCardChild("itens", linha);
}`);
  code('Referência rápida', 'Adicionar linha e avisar o usuário', 'Cliente', c`
// Ligue no botão do HTML: <button type="button" onclick="adicionarItem()">
function adicionarItem() {
    var indice = wdkAddChild("itens");
    FLUIGC.toast({ title: "", message: "Linha " + indice + " adicionada", type: "success" });
}`);
  code('Referência rápida', 'Confirmação antes de ação', 'Cliente', c`
// Ligue no botão do HTML: <button type="button" onclick="cancelarItem()">
function cancelarItem() {
    FLUIGC.message.confirm({
        message: "Deseja cancelar este item?",
        title: "Confirmação",
        labelYes: "Sim",
        labelNo: "Não"
    }, function (confirmou) {
        if (confirmou) { FLUIGC.toast({ message: "Item cancelado", type: "info" }); }
    });
}`);
  code('GED', 'Listar anexos do processo', 'Evento de processo', c`
function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    var anexos = hAPI.listAttachments();
    for (var i = 0; i < anexos.size(); i++) {
        var doc = anexos.get(i);
        log.info("anexo " + doc.getDocumentId() + " " + doc.getDocumentDescription());
    }
}`, 'Para criar documentos e pastas use docAPI; confira os métodos no Javadoc.');
  code('Datas', 'Hoje e diferença em dias', 'Cliente', c`
function validateForm(form) {
    var dias = diasEntre(form.getValue("inicio"), form.getValue("fim"));
    if (dias < 0) throw "A data final é anterior à inicial.";
}

// SUA função: datas no formato 2026-12-21 (campo type="date")
function diasEntre(inicioIso, fimIso) {
    var dia = 24 * 60 * 60 * 1000;
    return Math.round((Date.parse(fimIso) - Date.parse(inicioIso)) / dia);
}`);
  code('Widget e API', 'Consultar dataset por REST no cliente', 'Widget', c`
$(document).ready(function () {
    $.ajax({
        url: WCMAPI.getServerURL() + "/dataset/api/v2/dataset-handle/search",
        data: { datasetId: "ds_centros_custo" },
        method: "GET"
    }).done(function (resposta) {
        console.log(resposta);
    }).fail(function (xhr) {
        FLUIGC.toast({ message: "Falha " + xhr.status, type: "danger" });
    });
});`, 'Confirme o endpoint e o formato da resposta em api.fluig.com para a sua versão.');
  code('CSS', 'Estilo que não vaza para o portal', 'CSS da widget', c`
.minhas-sol .destaque {
  border-left: 4px solid var(--fs-color-action-default, #0c9abe);
  padding-left: 8px;
}`, 'Sempre prefixe com a classe do seu componente. Variáveis de tema variam por versão; o segundo valor é o plano B.', 'css');

  function r(q, steps, terms) { FA.research.push({ q: q, steps: steps, terms: terms }); }
  r('Como descobrir o funcionamento de um evento?', ['Identifique se é de formulário, processo ou global.', 'Abra a página do TDN da categoria e veja parâmetros e momento.', 'Procure o nome do evento nos repositórios SAMPLES.', 'Confirme no LAB com um log.info na primeira linha.'], 'TDN Fluig beforeStateEntry parâmetros');
  r('Como pesquisar os parâmetros de uma função?', ['No VS Code, passe o mouse (fluig.d.ts).', 'Confira no Javadoc do SDK.', 'Busque um uso real em SAMPLES.', 'As tipagens são incompletas: ausência não prova que não existe.'], 'hAPI addCardChild javadoc fluig');
  r('Meu formulário não grava um campo', ['O campo tem name? É igual no evento?', 'Está desabilitado por jQuery?', 'Foi criado só em JavaScript?', 'O formulário foi exportado depois da mudança?', 'Consulte o dataset do formulário: gravou ou só não mostra?'], 'Fluig campo não grava disabled formulário');
  r('Como investigar falha em dataset?', ['Consulte o dataset no Painel, sem filtros.', 'Depois com o mesmo filtro do consumidor.', 'Teste com usuário comum (permissão).', 'Leia o log e registre tamanho das constraints.'], 'Fluig dataset retorna vazio permissão');
  r('Como encontrar problemas em processos?', ['Pegue número, atividade e histórico da solicitação.', 'Confira versão do processo daquela solicitação.', 'Mecanismo resolve para alguém ativo?', 'Condições do gateway batem com os valores gravados?'], 'Fluig gateway não avança tarefa não chega');
  r('Como analisar um erro de integração?', ['Status HTTP e corpo da resposta.', 'Reproduza a chamada fora do Fluig (sem credenciais em ferramentas públicas).', 'Técnico ou negócio?', 'Confira o cadastro do serviço: URL, autenticação, timeout.'], 'Fluig getAuthorizeClientService status 401');
  r('Como verificar permissões?', ['Liste as camadas: processo, atividade, formulário, dataset, pasta, serviço.', 'Reproduza com usuário comum.', 'Confira grupos e papéis do usuário.', 'Mude uma permissão por vez.'], 'Fluig permissão iniciar processo dataset');
  r('Como achar exemplos compatíveis com a minha versão?', ['Anote a versão do LAB.', 'Veja a data e o README do sample (há tags em alguns repos).', 'ES6 em script de servidor só a partir do 2.0.', 'No fórum, confira a data e a versão citada.'], 'Fluig 1.8 ES5 exemplo dataset');
})();
