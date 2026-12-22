/* Erros comuns: código errado, o que se vê e o certo. Os sintomas são descritos; a mensagem exata varia por versão. */
(function () {
  var c = String.raw;
  FA.erros = [];
  function erro(mods, titulo, ruim, ve, bom, porque, lang) {
    FA.erros.push({ mods: mods.split(' '), titulo: titulo, ruim: ruim, ve: ve, bom: bom, porque: porque, l: lang || 'js' });
  }

  erro('j-plat j-web j-proc', 'jQuery dentro de um evento de servidor',
    c`function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    var valor = $("#valor").val();
}`, 'O envio falha e o log do servidor mostra um erro de referência para <code>$</code>.',
    c`function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    var valor = hAPI.getCardValue("valor");
}`, 'No servidor não existe tela. Quem lê o formulário ali é o <code>hAPI</code>.');

  erro('j-form', 'form.getValue dentro de script de processo',
    c`function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    var item = form.getValue("item");
}`, 'Erro dizendo que <code>form</code> não está definido.',
    c`function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    var item = hAPI.getCardValue("item");
}`, '<code>form</code> existe nos eventos de formulário; <code>hAPI</code>, nos de processo.');

  erro('j-form j-web', 'Nome da função escrito diferente',
    c`function validarForm(form) {
    throw "Informe o valor.";
}`, 'Nada acontece: o formulário grava normalmente, sem erro nenhum.',
    c`function validateForm(form) {
    throw "Informe o valor.";
}`, 'O Fluig só chama o nome exato. Erro silencioso é o mais demorado de achar.');

  erro('j-form j-proc', 'Comparar valor do Fluig sem converter',
    c`function validateForm(form) {
    if (getValue("WKCompletTask") === true) {
        throw "Informe o valor.";
    }
}`, 'A validação nunca dispara.',
    c`function validateForm(form) {
    if (String(getValue("WKCompletTask")) == "true") {
        throw "Informe o valor.";
    }
}`, '<code>getValue</code> devolve texto (e textos do Java). Converta com <code>String()</code> ou <code>parseInt(x, 10)</code>.');

  erro('j-web', 'Usar recurso de ES6 no servidor antes do Fluig 2.0',
    c`function validateForm(form) {
    const nome = form.getValue("nome");
    const ok = () => nome != "";
}`, 'O evento falha ao ser publicado ou executado.',
    c`function validateForm(form) {
    var nome = form.getValue("nome");
    var ok = function () { return nome != ""; };
}`, 'Confirme a versão antes. Na dúvida, escreva ES5.');

  erro('j-form', 'Contar linhas pai e filho de 1 até o total',
    c`function validateForm(form) {
    var total = form.getChildrenIndexes("itens").length;
    for (var i = 1; i <= total; i++) {
        form.getValue("item___" + i);
    }
}`, 'Funciona até alguém excluir uma linha do meio; depois a última linha é ignorada.',
    c`function validateForm(form) {
    var linhas = form.getChildrenIndexes("itens");
    for (var i = 0; i < linhas.length; i++) {
        form.getValue("item___" + linhas[i]);
    }
}`, 'Os números das linhas podem ter buracos.');

  erro('p-data', 'Misturar o formato do dataset de tela e de servidor',
    c`function displayFields(form, customHTML) {
    var ds = DatasetFactory.getDataset("colleague", null, null, null);
    var nome = ds.values[0].colleagueName;
}`, 'Erro ao abrir o formulário.',
    c`function displayFields(form, customHTML) {
    var ds = DatasetFactory.getDataset("colleague", null, null, null);
    var nome = ds.getValue(0, "colleagueName");
}`, 'Servidor: <code>rowsCount</code> e <code>getValue</code>. Tela: <code>values</code>.');

  erro('p-data p-integ', 'Dataset que engole o erro',
    c`function createDataset(fields, constraints, sortFields) {
    var ds = DatasetBuilder.newDataset();
    ds.addColumn("NOME");
    try { buscar(ds); } catch (e) {}
    return ds;
}`, 'O zoom abre vazio e ninguém sabe por quê.',
    c`function createDataset(fields, constraints, sortFields) {
    var ds = DatasetBuilder.newDataset();
    ds.addColumn("NOME");
    try { buscar(ds); } catch (e) {
        log.error("[ds_nomes] " + e);
        ds.addRow(["Consulta indisponível"]);
    }
    return ds;
}`, 'Registre no log e devolva um aviso que a pessoa entenda.');

  erro('p-regras p-qual', 'Regra importante só na tela',
    c`$("#valor").on("change", function () {
    if (Number(this.value) > 5000) this.value = "";
});`, 'Parece funcionar, mas basta usar o F12 para passar qualquer valor.',
    c`function validateForm(form) {
    if (parseFloat(form.getValue("valor")) > 5000) {
        throw "Acima de 5000 precisa de outra aprovação.";
    }
}`, 'A tela ajuda; quem garante é o servidor.');

  erro('p-integ s-arq', 'Senha escrita no código',
    c`function createDataset(fields, constraints, sortFields) {
    var usuario = "integrador";
    var senha = "senha-escrita-aqui";
}`, 'Funciona, e a senha vai para o Git e para quem abrir o script.',
    c`function createDataset(fields, constraints, sortFields) {
    var vo = fluigAPI.getAuthorizeClientService().invoke(JSON.stringify({
        companyId: String(getValue("WKCompany")),
        serviceCode: "ERP_REST",
        endpoint: "/api/fornecedores",
        method: "get"
    }));
}`, 'A credencial fica no serviço cadastrado no Painel de Controle.');

  erro('p-integ s-arq s-ciclo', 'Reenviar a integração sem saber se já gravou',
    c`function servicetask7(attempt, message) {
    criarPedidoNoERP();
}`, 'Pedidos duplicados no ERP depois de uma falha de rede.',
    c`function servicetask7(attempt, message) {
    if (String(hAPI.getCardValue("idExterno")) != "") return;
    var id = criarPedidoNoERP();
    hAPI.setCardValue("idExterno", id);
}`, 'Guarde o identificador devolvido e verifique antes de repetir.');

  erro('s-ciclo p-qual', 'id fixo em widget',
    c`<div id="lista"></div>`, 'Duas widgets iguais na mesma página: só a primeira funciona.',
    c`<div id="lista_${'$'}{instanceId}"></div>`, 'O <code>instanceId</code> torna cada cópia única.', 'html');

  FA.erroCard = function (x, aberto) {
    return '<details class="card erro filterable"' + (aberto ? ' open' : '') + '><summary><strong>🐞 ' + FA.esc(x.titulo) + '</strong></summary>' +
      '<p class="tag-err">❌ Errado</p>' + FA.codeBlock(x.ruim, x.l, 'errado') + '<p class="callout err"><strong>O que você vê:</strong> ' + x.ve + '</p>' +
      '<p class="tag-ok">✅ Certo</p>' + FA.codeBlock(x.bom, x.l, 'certo') + '<p class="callout ok"><strong>Por quê:</strong> ' + x.porque + '</p></details>';
  };
  FA.errosDe = function (mod) {
    var l = FA.erros.filter(function (x) { return x.mods.indexOf(mod) >= 0; });
    return l.map(function (x) { return FA.erroCard(x); }).join('');
  };
})();
