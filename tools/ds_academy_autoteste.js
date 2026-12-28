// GERADO por tools/gerar-autoteste.js. Crie um dataset customizado chamado ds_academy_autoteste, cole tudo e consulte.
function createDataset(fields, constraints, sortFields) {
    var resultado = DatasetBuilder.newDataset();
    resultado.addColumn("AULA");
    resultado.addColumn("CASO");
    resultado.addColumn("SITUACAO");
    resultado.addColumn("OBTIDO");

    function conferir(aula, caso, esperado, executar) {
        try {
            var obtido = String(executar()).replace(/[\u00a0\u202f]/g, " ");
            resultado.addRow([aula, caso, obtido == String(esperado) ? "OK" : "FALHOU", obtido]);
        } catch (e) {
            resultado.addRow([aula, caso, "ERRO", String(e)]);
        }
    }

    conferir("j04", "paraMoeda(0)", "R$ 0,00", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function paraMoeda(numero) {
    var partes = (Number(numero) || 0).toFixed(2).split(".");
    var milhar = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return "R$ " + milhar + "," + partes[1];
}
        return paraMoeda(0);
    });
    conferir("j04", "paraMoeda(5.5)", "R$ 5,50", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function paraMoeda(numero) {
    var partes = (Number(numero) || 0).toFixed(2).split(".");
    var milhar = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return "R$ " + milhar + "," + partes[1];
}
        return paraMoeda(5.5);
    });
    conferir("j04", "paraMoeda(1234.5)", "R$ 1.234,50", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function paraMoeda(numero) {
    var partes = (Number(numero) || 0).toFixed(2).split(".");
    var milhar = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return "R$ " + milhar + "," + partes[1];
}
        return paraMoeda(1234.5);
    });
    conferir("j04", "paraMoeda(1000000)", "R$ 1.000.000,00", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function paraMoeda(numero) {
    var partes = (Number(numero) || 0).toFixed(2).split(".");
    var milhar = partes[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");

    return "R$ " + milhar + "," + partes[1];
}
        return paraMoeda(1000000);
    });
    conferir("j06", "Modo VIEW", "aparece", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }
// no HTML: <div id="avisoConsulta" class="alert alert-info">Somente consulta</div>
function displayFields(form, customHTML) {
    form.setVisibleById("avisoConsulta", form.getFormMode() == "VIEW");
}
        var html = ""; var f = novoForm({}, "VIEW"); displayFields(f, { append: function (t) { html += t; } });var v = Object.keys(f.visivel); return (v.length ? f.visivel[v[0]] : /setVisible/.test(String(displayFields)) ? false : html !== "") ? "aparece" : "não aparece";
    });
    conferir("j06", "Modo ADD", "não aparece", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }
// no HTML: <div id="avisoConsulta" class="alert alert-info">Somente consulta</div>
function displayFields(form, customHTML) {
    form.setVisibleById("avisoConsulta", form.getFormMode() == "VIEW");
}
        var html = ""; var f = novoForm({}, "ADD"); displayFields(f, { append: function (t) { html += t; } });var v = Object.keys(f.visivel); return (v.length ? f.visivel[v[0]] : /setVisible/.test(String(displayFields)) ? false : html !== "") ? "aparece" : "não aparece";
    });
    conferir("j06", "Modo MOD", "não aparece", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }
// no HTML: <div id="avisoConsulta" class="alert alert-info">Somente consulta</div>
function displayFields(form, customHTML) {
    form.setVisibleById("avisoConsulta", form.getFormMode() == "VIEW");
}
        var html = ""; var f = novoForm({}, "MOD"); displayFields(f, { append: function (t) { html += t; } });var v = Object.keys(f.visivel); return (v.length ? f.visivel[v[0]] : /setVisible/.test(String(displayFields)) ? false : html !== "") ? "aparece" : "não aparece";
    });
    conferir("j07", "Na abertura, parecer escondido", false, function () {
        var __g = {"WKNumState":"4"};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }
function displayFields(form, customHTML) {
    var atividade = getValue("WKNumState"); // 5 = aprovação (use o número do seu diagrama)
    form.setVisibleById("painelAprovacao", atividade == 5 || form.getValue("parecer") != "");
}

function enableFields(form) {
    form.setEnabled("parecer", getValue("WKNumState") == 5);
}
        var f = novoForm({}); displayFields(f, { append: function () {} }); var v = Object.keys(f.visivel); return v.length ? !!f.visivel[v[0]] : "nada foi definido";
    });
    conferir("j07", "Na aprovação, parecer aparece", true, function () {
        var __g = {"WKNumState":"5"};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }
function displayFields(form, customHTML) {
    var atividade = getValue("WKNumState"); // 5 = aprovação (use o número do seu diagrama)
    form.setVisibleById("painelAprovacao", atividade == 5 || form.getValue("parecer") != "");
}

function enableFields(form) {
    form.setEnabled("parecer", getValue("WKNumState") == 5);
}
        var f = novoForm({}); displayFields(f, { append: function () {} }); var v = Object.keys(f.visivel); return v.length ? !!f.visivel[v[0]] : "nada foi definido";
    });
    conferir("j07", "Depois, continua aparecendo", true, function () {
        var __g = {"WKNumState":"7"};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }
function displayFields(form, customHTML) {
    var atividade = getValue("WKNumState"); // 5 = aprovação (use o número do seu diagrama)
    form.setVisibleById("painelAprovacao", atividade == 5 || form.getValue("parecer") != "");
}

function enableFields(form) {
    form.setEnabled("parecer", getValue("WKNumState") == 5);
}
        var f = novoForm({ parecer: "ok" }); displayFields(f, { append: function () {} }); var v = Object.keys(f.visivel); return v.length ? !!f.visivel[v[0]] : "nada foi definido";
    });
    conferir("j07", "Na aprovação, pode editar", true, function () {
        var __g = {"WKNumState":"5"};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }
function displayFields(form, customHTML) {
    var atividade = getValue("WKNumState"); // 5 = aprovação (use o número do seu diagrama)
    form.setVisibleById("painelAprovacao", atividade == 5 || form.getValue("parecer") != "");
}

function enableFields(form) {
    form.setEnabled("parecer", getValue("WKNumState") == 5);
}
        var f = novoForm({}); enableFields(f); return f.ativo.parecer;
    });
    conferir("j07", "Depois, bloqueado", false, function () {
        var __g = {"WKNumState":"7"};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }
function displayFields(form, customHTML) {
    var atividade = getValue("WKNumState"); // 5 = aprovação (use o número do seu diagrama)
    form.setVisibleById("painelAprovacao", atividade == 5 || form.getValue("parecer") != "");
}

function enableFields(form) {
    form.setEnabled("parecer", getValue("WKNumState") == 5);
}
        var f = novoForm({ parecer: "ok" }); enableFields(f); return f.ativo.parecer;
    });
    conferir("j08", "Alta sem data", "bloqueia", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var java = { text: { SimpleDateFormat: function () { this.format = function () { return "2026-05-10"; }; } }, util: { Date: function () {} } };function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }function tentar(v) { try { validateForm(novoForm(v)); return "envia"; } catch (e) { if (e instanceof Error) throw e; return "bloqueia"; } }
function validateForm(form) {
    var urgencia = String(form.getValue("urgencia"));
    var dataDesejada = String(form.getValue("dataDesejada") || "");

    if (urgencia == "alta") {
        if (dataDesejada == "") throw "Informe a data desejada para urgência alta.";
        var hoje = new java.text.SimpleDateFormat("yyyy-MM-dd").format(new java.util.Date());
        if (dataDesejada < String(hoje)) throw "A data desejada não pode ser anterior a hoje.";
    }
}
        return tentar({ urgencia: "alta" });
    });
    conferir("j08", "Alta com data de ontem", "bloqueia", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var java = { text: { SimpleDateFormat: function () { this.format = function () { return "2026-05-10"; }; } }, util: { Date: function () {} } };function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }function tentar(v) { try { validateForm(novoForm(v)); return "envia"; } catch (e) { if (e instanceof Error) throw e; return "bloqueia"; } }
function validateForm(form) {
    var urgencia = String(form.getValue("urgencia"));
    var dataDesejada = String(form.getValue("dataDesejada") || "");

    if (urgencia == "alta") {
        if (dataDesejada == "") throw "Informe a data desejada para urgência alta.";
        var hoje = new java.text.SimpleDateFormat("yyyy-MM-dd").format(new java.util.Date());
        if (dataDesejada < String(hoje)) throw "A data desejada não pode ser anterior a hoje.";
    }
}
        return tentar({ urgencia: "alta", dataDesejada: "2026-05-09" });
    });
    conferir("j08", "Alta com a data de hoje", "envia", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var java = { text: { SimpleDateFormat: function () { this.format = function () { return "2026-05-10"; }; } }, util: { Date: function () {} } };function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }function tentar(v) { try { validateForm(novoForm(v)); return "envia"; } catch (e) { if (e instanceof Error) throw e; return "bloqueia"; } }
function validateForm(form) {
    var urgencia = String(form.getValue("urgencia"));
    var dataDesejada = String(form.getValue("dataDesejada") || "");

    if (urgencia == "alta") {
        if (dataDesejada == "") throw "Informe a data desejada para urgência alta.";
        var hoje = new java.text.SimpleDateFormat("yyyy-MM-dd").format(new java.util.Date());
        if (dataDesejada < String(hoje)) throw "A data desejada não pode ser anterior a hoje.";
    }
}
        return tentar({ urgencia: "alta", dataDesejada: "2026-05-10" });
    });
    conferir("j08", "Baixa sem data", "envia", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var java = { text: { SimpleDateFormat: function () { this.format = function () { return "2026-05-10"; }; } }, util: { Date: function () {} } };function novoForm(valores, modo) { var visivel = {}, ativo = {}; return { visivel: visivel, ativo: ativo, getValue: function (n) { return valores[n] === undefined ? "" : valores[n]; }, setVisibleById: function (n, v) { visivel[n] = v; }, setVisible: function (n, v) { visivel[n] = v; }, setEnabled: function (n, v) { ativo[n] = v; }, getFormMode: function () { return modo || "MOD"; } }; }function tentar(v) { try { validateForm(novoForm(v)); return "envia"; } catch (e) { if (e instanceof Error) throw e; return "bloqueia"; } }
function validateForm(form) {
    var urgencia = String(form.getValue("urgencia"));
    var dataDesejada = String(form.getValue("dataDesejada") || "");

    if (urgencia == "alta") {
        if (dataDesejada == "") throw "Informe a data desejada para urgência alta.";
        var hoje = new java.text.SimpleDateFormat("yyyy-MM-dd").format(new java.util.Date());
        if (dataDesejada < String(hoje)) throw "A data desejada não pode ser anterior a hoje.";
    }
}
        return tentar({ urgencia: "baixa" });
    });
    conferir("j12", "Grava data, pessoa, decisão e parecer", "completa", function () {
        var __g = {"WKUser":"maria"};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var java = { text: { SimpleDateFormat: function () { this.format = function () { return "2026-05-10"; }; } }, util: { Date: function () {} } };var card = {}; var hAPI = { getCardValue: function (n) { return card[n] === undefined ? "" : card[n]; }, setCardValue: function (n, v) { card[n] = v; } };
function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    var decisao = String(hAPI.getCardValue("decisao") || "");
    if (decisao == "") return;

    var agora = new java.text.SimpleDateFormat("dd/MM/yyyy HH:mm").format(new java.util.Date());
    var linha = agora + " | " + getValue("WKUser") + " | " + decisao + " | " + hAPI.getCardValue("parecer");
    var atual = String(hAPI.getCardValue("historico") || "");

    hAPI.setCardValue("historico", atual + (atual ? "\n" : "") + linha);
}
        card = { decisao: "aprovado", parecer: "de acordo" }; beforeTaskSave(); var h = String(card.historico || ""); var falta = [["data", "2026"], ["pessoa", "maria"], ["decisão", "aprovado"], ["parecer", "de acordo"]].filter(function (p) { return h.indexOf(p[1]) < 0; }).map(function (p) { return p[0]; }); return falta.length ? "falta: " + falta.join(", ") : "completa";
    });
    conferir("j12", "A linha anterior continua lá", "mantida", function () {
        var __g = {"WKUser":"maria"};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var java = { text: { SimpleDateFormat: function () { this.format = function () { return "2026-05-10"; }; } }, util: { Date: function () {} } };var card = {}; var hAPI = { getCardValue: function (n) { return card[n] === undefined ? "" : card[n]; }, setCardValue: function (n, v) { card[n] = v; } };
function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    var decisao = String(hAPI.getCardValue("decisao") || "");
    if (decisao == "") return;

    var agora = new java.text.SimpleDateFormat("dd/MM/yyyy HH:mm").format(new java.util.Date());
    var linha = agora + " | " + getValue("WKUser") + " | " + decisao + " | " + hAPI.getCardValue("parecer");
    var atual = String(hAPI.getCardValue("historico") || "");

    hAPI.setCardValue("historico", atual + (atual ? "\n" : "") + linha);
}
        card = { historico: "linha antiga", decisao: "aprovado", parecer: "ok" }; beforeTaskSave(); return String(card.historico).indexOf("linha antiga") >= 0 && String(card.historico).indexOf("aprovado") >= 0 ? "mantida" : "apagada ou sem a nova";
    });
    conferir("p01", "Colunas URGENCIA e DIAS", "presentes", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var ConstraintType = { MUST: 1, SHOULD: 2, MUST_NOT: 3 };var DatasetBuilder = { newDataset: function () { var c = [], r = []; return { colunas: c, linhas: r, rowsCount: 0, addColumn: function (n) { c.push(String(n)); }, addRow: function (l) { r.push(l.map(String)); this.rowsCount = r.length; }, getValue: function (i, n) { return r[i][c.indexOf(n)]; } }; } };function tabela(colunas, linhas) { return { rowsCount: linhas.length, values: linhas, getValue: function (i, n) { return linhas[i][n]; } }; }
function createDataset(fields, constraints, sortFields) {
    var dataset = DatasetBuilder.newDataset();
    dataset.addColumn("URGENCIA");
    dataset.addColumn("DIAS");
    dataset.addRow(["baixa", "5"]);
    dataset.addRow(["media", "3"]);
    dataset.addRow(["alta", "1"]);
    return dataset;
}
        var c = createDataset().colunas; return c.indexOf("URGENCIA") >= 0 && c.indexOf("DIAS") >= 0 ? "presentes" : "colunas: " + c.join(",");
    });
    conferir("p01", "Três linhas", 3, function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var ConstraintType = { MUST: 1, SHOULD: 2, MUST_NOT: 3 };var DatasetBuilder = { newDataset: function () { var c = [], r = []; return { colunas: c, linhas: r, rowsCount: 0, addColumn: function (n) { c.push(String(n)); }, addRow: function (l) { r.push(l.map(String)); this.rowsCount = r.length; }, getValue: function (i, n) { return r[i][c.indexOf(n)]; } }; } };function tabela(colunas, linhas) { return { rowsCount: linhas.length, values: linhas, getValue: function (i, n) { return linhas[i][n]; } }; }
function createDataset(fields, constraints, sortFields) {
    var dataset = DatasetBuilder.newDataset();
    dataset.addColumn("URGENCIA");
    dataset.addColumn("DIAS");
    dataset.addRow(["baixa", "5"]);
    dataset.addRow(["media", "3"]);
    dataset.addRow(["alta", "1"]);
    return dataset;
}
        return createDataset().linhas.length;
    });
    conferir("p13", "Sem filtro", "0 ? e 0 valor(es)", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function montarConsulta(constraints) {
    var sql = "SELECT codigo, nome FROM centro_custo WHERE 1 = 1";
    var valores = [];

    for (var i = 0; constraints != null && i < constraints.length; i++) {
        var c = constraints[i];
        if (c.fieldName != "DATA") continue;
        if (c.initialValue) {
            sql += " AND data_criacao >= ?";
            valores.push(String(c.initialValue));
        }
        if (c.finalValue) {
            sql += " AND data_criacao <= ?";
            valores.push(String(c.finalValue));
        }
    }
    return { sql: sql, valores: valores };
}
        var q = montarConsulta([]); var n = (q.sql.match(/\?/g) || []).length; return n + " ? e " + q.valores.length + " valor(es)" + (q.sql.indexOf("2026") >= 0 ? ", valor dentro do SQL" : "");
    });
    conferir("p13", "Data inicial e final", "2 ? e 2 valor(es)", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function montarConsulta(constraints) {
    var sql = "SELECT codigo, nome FROM centro_custo WHERE 1 = 1";
    var valores = [];

    for (var i = 0; constraints != null && i < constraints.length; i++) {
        var c = constraints[i];
        if (c.fieldName != "DATA") continue;
        if (c.initialValue) {
            sql += " AND data_criacao >= ?";
            valores.push(String(c.initialValue));
        }
        if (c.finalValue) {
            sql += " AND data_criacao <= ?";
            valores.push(String(c.finalValue));
        }
    }
    return { sql: sql, valores: valores };
}
        var q = montarConsulta([{ fieldName: "DATA", initialValue: "2026-01-01", finalValue: "2026-01-31" }]); var n = (q.sql.match(/\?/g) || []).length; return n + " ? e " + q.valores.length + " valor(es)" + (q.sql.indexOf("2026") >= 0 ? ", valor dentro do SQL" : "");
    });
    conferir("p13", "Só a data inicial", "1 ? e 1 valor(es)", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function montarConsulta(constraints) {
    var sql = "SELECT codigo, nome FROM centro_custo WHERE 1 = 1";
    var valores = [];

    for (var i = 0; constraints != null && i < constraints.length; i++) {
        var c = constraints[i];
        if (c.fieldName != "DATA") continue;
        if (c.initialValue) {
            sql += " AND data_criacao >= ?";
            valores.push(String(c.initialValue));
        }
        if (c.finalValue) {
            sql += " AND data_criacao <= ?";
            valores.push(String(c.finalValue));
        }
    }
    return { sql: sql, valores: valores };
}
        var q = montarConsulta([{ fieldName: "DATA", initialValue: "2026-01-01", finalValue: "" }]); var n = (q.sql.match(/\?/g) || []).length; return n + " ? e " + q.valores.length + " valor(es)" + (q.sql.indexOf("2026") >= 0 ? ", valor dentro do SQL" : "");
    });
    conferir("p03", "Parâmetro cadastrado com 10", 10, function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var ConstraintType = { MUST: 1, SHOULD: 2, MUST_NOT: 3 };var DatasetBuilder = { newDataset: function () { var c = [], r = []; return { colunas: c, linhas: r, rowsCount: 0, addColumn: function (n) { c.push(String(n)); }, addRow: function (l) { r.push(l.map(String)); this.rowsCount = r.length; }, getValue: function (i, n) { return r[i][c.indexOf(n)]; } }; } };function tabela(colunas, linhas) { return { rowsCount: linhas.length, values: linhas, getValue: function (i, n) { return linhas[i][n]; } }; }var linhasParam = []; var DatasetFactory = { createConstraint: function () { return {}; }, getDataset: function () { return tabela(["valor"], linhasParam); } };
function lerPrazoMaximo() {
    var filtro = DatasetFactory.createConstraint("chave", "PRAZO_MAX_DIAS", "PRAZO_MAX_DIAS", ConstraintType.MUST);
    var ds = DatasetFactory.getDataset("DS_DO_FORM_PARAMETROS", null, [filtro], null);
    var valor = ds.rowsCount > 0 ? parseInt(ds.getValue(0, "valor"), 10) : NaN;

    return isNaN(valor) ? 30 : valor; // 30: o padrão que você justificar
}
        linhasParam = [{ valor: "10" }]; var v = lerPrazoMaximo(); return v;
    });
    conferir("p03", "Sem parâmetro usa um padrão", "padrão ok", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var ConstraintType = { MUST: 1, SHOULD: 2, MUST_NOT: 3 };var DatasetBuilder = { newDataset: function () { var c = [], r = []; return { colunas: c, linhas: r, rowsCount: 0, addColumn: function (n) { c.push(String(n)); }, addRow: function (l) { r.push(l.map(String)); this.rowsCount = r.length; }, getValue: function (i, n) { return r[i][c.indexOf(n)]; } }; } };function tabela(colunas, linhas) { return { rowsCount: linhas.length, values: linhas, getValue: function (i, n) { return linhas[i][n]; } }; }var linhasParam = []; var DatasetFactory = { createConstraint: function () { return {}; }, getDataset: function () { return tabela(["valor"], linhasParam); } };
function lerPrazoMaximo() {
    var filtro = DatasetFactory.createConstraint("chave", "PRAZO_MAX_DIAS", "PRAZO_MAX_DIAS", ConstraintType.MUST);
    var ds = DatasetFactory.getDataset("DS_DO_FORM_PARAMETROS", null, [filtro], null);
    var valor = ds.rowsCount > 0 ? parseInt(ds.getValue(0, "valor"), 10) : NaN;

    return isNaN(valor) ? 30 : valor; // 30: o padrão que você justificar
}
        linhasParam = []; var v = lerPrazoMaximo(); return typeof v === "number" && v > 0 ? "padrão ok" : String(v);
    });
    conferir("p03", "Valor inválido usa um padrão", "padrão ok", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var ConstraintType = { MUST: 1, SHOULD: 2, MUST_NOT: 3 };var DatasetBuilder = { newDataset: function () { var c = [], r = []; return { colunas: c, linhas: r, rowsCount: 0, addColumn: function (n) { c.push(String(n)); }, addRow: function (l) { r.push(l.map(String)); this.rowsCount = r.length; }, getValue: function (i, n) { return r[i][c.indexOf(n)]; } }; } };function tabela(colunas, linhas) { return { rowsCount: linhas.length, values: linhas, getValue: function (i, n) { return linhas[i][n]; } }; }var linhasParam = []; var DatasetFactory = { createConstraint: function () { return {}; }, getDataset: function () { return tabela(["valor"], linhasParam); } };
function lerPrazoMaximo() {
    var filtro = DatasetFactory.createConstraint("chave", "PRAZO_MAX_DIAS", "PRAZO_MAX_DIAS", ConstraintType.MUST);
    var ds = DatasetFactory.getDataset("DS_DO_FORM_PARAMETROS", null, [filtro], null);
    var valor = ds.rowsCount > 0 ? parseInt(ds.getValue(0, "valor"), 10) : NaN;

    return isNaN(valor) ? 30 : valor; // 30: o padrão que você justificar
}
        linhasParam = [{ valor: "abc" }]; var v = lerPrazoMaximo(); return typeof v === "number" && v > 0 ? "padrão ok" : String(v);
    });
    conferir("p05", "500 com limites 1000 e 5000", "GESTOR", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function definirNivel(total, limiteGestor, limiteDiretoria) {
    if (limiteDiretoria <= limiteGestor) throw "Limites de alçada mal configurados.";
    if (total > limiteDiretoria) return "PRESIDENCIA";
    if (total > limiteGestor) return "DIRETORIA";
    return "GESTOR";
}
        return definirNivel(500, 1000, 5000);
    });
    conferir("p05", "Igual ao primeiro limite", "GESTOR", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function definirNivel(total, limiteGestor, limiteDiretoria) {
    if (limiteDiretoria <= limiteGestor) throw "Limites de alçada mal configurados.";
    if (total > limiteDiretoria) return "PRESIDENCIA";
    if (total > limiteGestor) return "DIRETORIA";
    return "GESTOR";
}
        return definirNivel(1000, 1000, 5000);
    });
    conferir("p05", "3000", "DIRETORIA", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function definirNivel(total, limiteGestor, limiteDiretoria) {
    if (limiteDiretoria <= limiteGestor) throw "Limites de alçada mal configurados.";
    if (total > limiteDiretoria) return "PRESIDENCIA";
    if (total > limiteGestor) return "DIRETORIA";
    return "GESTOR";
}
        return definirNivel(3000, 1000, 5000);
    });
    conferir("p05", "9000", "PRESIDENCIA", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function definirNivel(total, limiteGestor, limiteDiretoria) {
    if (limiteDiretoria <= limiteGestor) throw "Limites de alçada mal configurados.";
    if (total > limiteDiretoria) return "PRESIDENCIA";
    if (total > limiteGestor) return "DIRETORIA";
    return "GESTOR";
}
        return definirNivel(9000, 1000, 5000);
    });
    conferir("p05", "Limites invertidos", "erro", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function definirNivel(total, limiteGestor, limiteDiretoria) {
    if (limiteDiretoria <= limiteGestor) throw "Limites de alçada mal configurados.";
    if (total > limiteDiretoria) return "PRESIDENCIA";
    if (total > limiteGestor) return "DIRETORIA";
    return "GESTOR";
}
        try { definirNivel(10, 5000, 1000); return "aceitou"; } catch (e) { if (e instanceof Error) throw e; return "erro"; }
    });
    conferir("p06", "Usuário comum vê só as suas", "1", function () {
        var __g = {"WKUser":"maria"};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var ConstraintType = { MUST: 1, SHOULD: 2, MUST_NOT: 3 };var DatasetBuilder = { newDataset: function () { var c = [], r = []; return { colunas: c, linhas: r, rowsCount: 0, addColumn: function (n) { c.push(String(n)); }, addRow: function (l) { r.push(l.map(String)); this.rowsCount = r.length; }, getValue: function (i, n) { return r[i][c.indexOf(n)]; } }; } };function tabela(colunas, linhas) { return { rowsCount: linhas.length, values: linhas, getValue: function (i, n) { return linhas[i][n]; } }; }var auditor = false; var DatasetFactory = { createConstraint: function (campo, ini, fim) { return { fieldName: campo, initialValue: ini }; }, getDataset: function (nome, f, c) {if (nome === "colleagueGroup") return tabela([], auditor ? [{}] : []);var todas = [{ NUMERO: "1", SOLICITANTE: "maria" }, { NUMERO: "2", SOLICITANTE: "joao" }];(c || []).forEach(function (x) { if (x.fieldName === "SOLICITANTE") todas = todas.filter(function (l) { return l.SOLICITANTE === x.initialValue; }); }); return tabela([], todas); } };function ver(filtros) { return createDataset(null, filtros || null, null).linhas.map(function (l) { return l[0]; }).join(",") || "nenhuma"; }
function createDataset(fields, constraints, sortFields) {
    var dataset = DatasetBuilder.newDataset();
    dataset.addColumn("NUMERO");
    dataset.addColumn("SOLICITANTE");

    var usuario = String(getValue("WKUser"));
    var grupos = DatasetFactory.getDataset("colleagueGroup", null, [
        DatasetFactory.createConstraint("colleagueGroupPK.colleagueId", usuario, usuario, ConstraintType.MUST),
        DatasetFactory.createConstraint("colleagueGroupPK.groupId", "AUDITORIA", "AUDITORIA", ConstraintType.MUST)
    ], null);

    var filtros = [];
    if (grupos.rowsCount == 0) {
        filtros.push(DatasetFactory.createConstraint("SOLICITANTE", usuario, usuario, ConstraintType.MUST));
    }

    var todas = DatasetFactory.getDataset("ds_solicitacoes", null, filtros, null);
    for (var i = 0; i < todas.rowsCount; i++) {
        dataset.addRow([todas.getValue(i, "NUMERO"), todas.getValue(i, "SOLICITANTE")]);
    }
    return dataset;
}
        return ver();
    });
    conferir("p06", "Auditor vê todas", "1,2", function () {
        var __g = {"WKUser":"maria"};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var ConstraintType = { MUST: 1, SHOULD: 2, MUST_NOT: 3 };var DatasetBuilder = { newDataset: function () { var c = [], r = []; return { colunas: c, linhas: r, rowsCount: 0, addColumn: function (n) { c.push(String(n)); }, addRow: function (l) { r.push(l.map(String)); this.rowsCount = r.length; }, getValue: function (i, n) { return r[i][c.indexOf(n)]; } }; } };function tabela(colunas, linhas) { return { rowsCount: linhas.length, values: linhas, getValue: function (i, n) { return linhas[i][n]; } }; }var auditor = false; var DatasetFactory = { createConstraint: function (campo, ini, fim) { return { fieldName: campo, initialValue: ini }; }, getDataset: function (nome, f, c) {if (nome === "colleagueGroup") return tabela([], auditor ? [{}] : []);var todas = [{ NUMERO: "1", SOLICITANTE: "maria" }, { NUMERO: "2", SOLICITANTE: "joao" }];(c || []).forEach(function (x) { if (x.fieldName === "SOLICITANTE") todas = todas.filter(function (l) { return l.SOLICITANTE === x.initialValue; }); }); return tabela([], todas); } };function ver(filtros) { return createDataset(null, filtros || null, null).linhas.map(function (l) { return l[0]; }).join(",") || "nenhuma"; }
function createDataset(fields, constraints, sortFields) {
    var dataset = DatasetBuilder.newDataset();
    dataset.addColumn("NUMERO");
    dataset.addColumn("SOLICITANTE");

    var usuario = String(getValue("WKUser"));
    var grupos = DatasetFactory.getDataset("colleagueGroup", null, [
        DatasetFactory.createConstraint("colleagueGroupPK.colleagueId", usuario, usuario, ConstraintType.MUST),
        DatasetFactory.createConstraint("colleagueGroupPK.groupId", "AUDITORIA", "AUDITORIA", ConstraintType.MUST)
    ], null);

    var filtros = [];
    if (grupos.rowsCount == 0) {
        filtros.push(DatasetFactory.createConstraint("SOLICITANTE", usuario, usuario, ConstraintType.MUST));
    }

    var todas = DatasetFactory.getDataset("ds_solicitacoes", null, filtros, null);
    for (var i = 0; i < todas.rowsCount; i++) {
        dataset.addRow([todas.getValue(i, "NUMERO"), todas.getValue(i, "SOLICITANTE")]);
    }
    return dataset;
}
        auditor = true; return ver();
    });
    conferir("p06", "Filtro da tela não libera dados alheios", "protegido", function () {
        var __g = {"WKUser":"maria"};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        var ConstraintType = { MUST: 1, SHOULD: 2, MUST_NOT: 3 };var DatasetBuilder = { newDataset: function () { var c = [], r = []; return { colunas: c, linhas: r, rowsCount: 0, addColumn: function (n) { c.push(String(n)); }, addRow: function (l) { r.push(l.map(String)); this.rowsCount = r.length; }, getValue: function (i, n) { return r[i][c.indexOf(n)]; } }; } };function tabela(colunas, linhas) { return { rowsCount: linhas.length, values: linhas, getValue: function (i, n) { return linhas[i][n]; } }; }var auditor = false; var DatasetFactory = { createConstraint: function (campo, ini, fim) { return { fieldName: campo, initialValue: ini }; }, getDataset: function (nome, f, c) {if (nome === "colleagueGroup") return tabela([], auditor ? [{}] : []);var todas = [{ NUMERO: "1", SOLICITANTE: "maria" }, { NUMERO: "2", SOLICITANTE: "joao" }];(c || []).forEach(function (x) { if (x.fieldName === "SOLICITANTE") todas = todas.filter(function (l) { return l.SOLICITANTE === x.initialValue; }); }); return tabela([], todas); } };function ver(filtros) { return createDataset(null, filtros || null, null).linhas.map(function (l) { return l[0]; }).join(",") || "nenhuma"; }
function createDataset(fields, constraints, sortFields) {
    var dataset = DatasetBuilder.newDataset();
    dataset.addColumn("NUMERO");
    dataset.addColumn("SOLICITANTE");

    var usuario = String(getValue("WKUser"));
    var grupos = DatasetFactory.getDataset("colleagueGroup", null, [
        DatasetFactory.createConstraint("colleagueGroupPK.colleagueId", usuario, usuario, ConstraintType.MUST),
        DatasetFactory.createConstraint("colleagueGroupPK.groupId", "AUDITORIA", "AUDITORIA", ConstraintType.MUST)
    ], null);

    var filtros = [];
    if (grupos.rowsCount == 0) {
        filtros.push(DatasetFactory.createConstraint("SOLICITANTE", usuario, usuario, ConstraintType.MUST));
    }

    var todas = DatasetFactory.getDataset("ds_solicitacoes", null, filtros, null);
    for (var i = 0; i < todas.rowsCount; i++) {
        dataset.addRow([todas.getValue(i, "NUMERO"), todas.getValue(i, "SOLICITANTE")]);
    }
    return dataset;
}
        var r = ver([{ fieldName: "SOLICITANTE", initialValue: "joao" }]); return r.indexOf("2") < 0 ? "protegido" : "vazou";
    });
    conferir("p07", "400", "NEGOCIO", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function tipoDeErro(status) {
    if (status >= 500) return "TECNICO";
    if (status >= 400) return "NEGOCIO";
    return "";
}
        return tipoDeErro(400);
    });
    conferir("p07", "404", "NEGOCIO", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function tipoDeErro(status) {
    if (status >= 500) return "TECNICO";
    if (status >= 400) return "NEGOCIO";
    return "";
}
        return tipoDeErro(404);
    });
    conferir("p07", "500", "TECNICO", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function tipoDeErro(status) {
    if (status >= 500) return "TECNICO";
    if (status >= 400) return "NEGOCIO";
    return "";
}
        return tipoDeErro(500);
    });
    conferir("p07", "503", "TECNICO", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function tipoDeErro(status) {
    if (status >= 500) return "TECNICO";
    if (status >= 400) return "NEGOCIO";
    return "";
}
        return tipoDeErro(503);
    });
    conferir("p07", "200", "", function () {
        var __g = {};
        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }
        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };
        
function tipoDeErro(status) {
    if (status >= 500) return "TECNICO";
    if (status >= 400) return "NEGOCIO";
    return "";
}
        return tipoDeErro(200);
    });

    return resultado;
}
