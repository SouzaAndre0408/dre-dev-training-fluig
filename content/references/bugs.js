/* Ache o erro: código que já vem escrito, com um defeito comum no Fluig. A conferência é a mesma dos desafios. */
(function () {
  var G = FA.gabaritos;
  FA.bugs = [];
  /* serve para aula e para exercício de erro: os dois usam o mesmo editor */
  FA.alvo = function (id) { return FA.byId(FA.lessons, id) || FA.byId(FA.bugs, id); };
  var caso = function (nome, run, expect) { return { nome: nome, run: run, expect: expect }; };
  var linhas = function (l) { return l.join('\n'); };

  function bug(o) {
    FA.bugs.push({ id: o.id, title: o.title, nivel: o.nivel, challenge: { text: o.chamado, hints: o.dicas, solution: '' } });
    G[o.id] = {
      bug: true, ok: '', tests: [], names: o.porque, lang: 'js', model: linhas(o.certo), chamadas: linhas(o.chamadas),
      run: { arquivo: o.arquivo, nota: 'O código já está escrito, mas tem erro. Conserte sem mudar o nome da função.', starter: linhas(o.errado), setup: o.setup || '', cases: o.casos }
    };
  }

  bug({
    id: 'bug01', title: 'O total que vira texto', nivel: 'junior', arquivo: 'somar.js',
    chamado: '“Pedi 10 de um item e 5 de outro e o total apareceu como <strong>105</strong>.”',
    dicas: ['O que o Fluig entrega quando você lê um campo do formulário?', 'O operador <code>+</code> entre dois textos junta os textos. Converta antes de somar.'],
    errado: ['function somar(a, b) {', '    return a + b;', '}'],
    certo: ['function somar(a, b) {', '    return (Number(a) || 0) + (Number(b) || 0);', '}'],
    porque: ['Todo campo chega como <strong>texto</strong>. <code>Number(x) || 0</code> converte e evita <code>NaN</code> quando o campo está vazio.'],
    chamadas: ['// Testes: os valores chegam como texto, igual aos campos', 'console.log(somar("10", "5"));  // 15', 'console.log(somar("2.5", "2")); // 4.5', 'console.log(somar("", "7"));    // 7'],
    casos: [caso('somar("10", "5")', 'return String(somar("10", "5"));', '15'), caso('somar("2.5", "2")', 'return String(somar("2.5", "2"));', '4.5'), caso('Campo vazio', 'return String(somar("", "7"));', '7')]
  });
  bug({
    id: 'bug02', title: 'A regra que nunca entra', nivel: 'junior', arquivo: 'ehAprovacao.js',
    chamado: '“Na atividade 5 o painel de aprovação não aparece, mas o log mostra que a atividade é 5.”',
    dicas: ['No servidor, o valor pode ser um objeto Java, não um texto do JavaScript.', '<code>===</code> compara também o tipo. Converta com <code>String(x)</code> antes de comparar.'],
    errado: ['function ehAprovacao(atividade) {', '    return atividade === "5";', '}'],
    certo: ['function ehAprovacao(atividade) {', '    return String(atividade) == "5";', '}'],
    porque: ['No Fluig, o motor do servidor é Java: <code>getValue</code> pode devolver um objeto que <code>===</code> não reconhece como o texto <code>"5"</code>.'],
    chamadas: ['// Testes: o site imita o valor que vem do Java', 'ehAprovacao(new String("5"));  // tem de dar true', 'ehAprovacao(new String("4"));  // tem de dar false'],
    casos: [caso('Atividade 5', 'return String(ehAprovacao(new String("5")));', 'true'), caso('Atividade 4', 'return String(ehAprovacao(new String("4")));', 'false')]
  });
  bug({
    id: 'bug03', title: 'A última linha some', nivel: 'junior', arquivo: 'somarItens.js',
    chamado: '“O total da tabela ignora sempre o <strong>último item</strong>.”',
    dicas: ['Confira onde o laço começa e onde ele para.', 'Para passar por todos, a condição é <code>i &lt; lista.length</code>.'],
    errado: ['function somarItens(lista) {', '    var total = 0;', '', '    for (var i = 0; i < lista.length - 1; i++) {', '        total += Number(lista[i]) || 0;', '    }', '', '    return total;', '}'],
    certo: ['function somarItens(lista) {', '    var total = 0;', '', '    for (var i = 0; i < lista.length; i++) {', '        total += Number(lista[i]) || 0;', '    }', '', '    return total;', '}'],
    porque: ['O último índice é <code>length - 1</code>. Com <code>i &lt; length - 1</code>, o laço para uma posição antes.'],
    chamadas: ['// Testes: as quantidades de cada linha da tabela', 'console.log(somarItens(["2", "3"])); // 5', 'console.log(somarItens(["4"]));      // 4', 'console.log(somarItens([]));         // 0'],
    casos: [caso('Duas linhas', 'return String(somarItens(["2", "3"]));', '5'), caso('Uma linha', 'return String(somarItens(["4"]));', '4'), caso('Nenhuma linha', 'return String(somarItens([]));', '0')]
  });
  bug({
    id: 'bug04', title: 'A validação que não bloqueia', nivel: 'junior', arquivo: 'validateForm.js',
    chamado: '“A tela deveria exigir o motivo, mas a solicitação é enviada em branco.”',
    dicas: ['Escrever no log não impede o envio.', 'Quem bloqueia é o <code>throw</code>. Pense também em um motivo só com espaços.'],
    errado: ['function validateForm(form) {', '    var motivo = String(form.getValue("motivo") || "");', '', '    if (motivo == "") {', '        log.info("Informe o motivo");', '    }', '}'],
    certo: ['function validateForm(form) {', '    var motivo = String(form.getValue("motivo") || "").trim();', '', '    if (motivo == "") {', '        throw "Informe o motivo da solicitação.";', '    }', '}'],
    porque: ['<code>log.info</code> só registra. <code>throw</code> com uma mensagem clara é o que impede o envio.', '<code>trim()</code> recusa um motivo feito só de espaços.'],
    setup: 'var log = { info: function () {} };' +
      'function tentar(v) { try { validateForm({ getValue: function () { return v; } }); return "envia"; } catch (e) { if (e instanceof TypeError || e instanceof ReferenceError) throw e; return "bloqueia"; } }',
    chamadas: ['// Quem chama é o Fluig, ao enviar. O site simula o campo motivo:', '//   vazio             → bloqueia', '//   só espaços        → bloqueia', '//   "Troca de mouse"  → envia'],
    casos: [caso('Motivo vazio', 'return tentar("");', 'bloqueia'), caso('Só espaços', 'return tentar("   ");', 'bloqueia'), caso('Motivo preenchido', 'return tentar("Troca de mouse");', 'envia')]
  });
  bug({
    id: 'bug05', title: 'Liberado em todas as atividades', nivel: 'junior', arquivo: 'podeEditarParecer.js',
    chamado: '“Qualquer pessoa, em qualquer etapa, consegue editar o parecer do gestor.”',
    dicas: ['Leia a condição do <code>if</code> com atenção.', 'Um sinal <code>=</code> atribui; <code>==</code> compara.'],
    errado: ['function podeEditarParecer(atividade) {', '    if (atividade = 5) {', '        return true;', '    }', '', '    return false;', '}'],
    certo: ['function podeEditarParecer(atividade) {', '    return Number(atividade) == 5;', '}'],
    porque: ['<code>atividade = 5</code> grava 5 na variável, e o resultado (5) conta como verdadeiro. A comparação é <code>==</code>.'],
    chamadas: ['// Testes: o número da atividade, como vem de getValue', 'console.log(podeEditarParecer("4")); // false', 'console.log(podeEditarParecer("5")); // true', 'console.log(podeEditarParecer("7")); // false'],
    casos: [caso('Abertura (4)', 'return String(podeEditarParecer("4"));', 'false'), caso('Aprovação (5)', 'return String(podeEditarParecer("5"));', 'true'), caso('Depois (7)', 'return String(podeEditarParecer("7"));', 'false')]
  });
  bug({
    id: 'bug06', title: 'A diretoria assina tudo', nivel: 'pleno', arquivo: 'precisaDiretoria.js',
    chamado: '“Uma compra de R$ 900 foi para a diretoria, e o limite é R$ 1.000.”',
    dicas: ['Os dois valores chegam como texto.', 'Texto é comparado letra por letra: <code>"900" &gt; "1000"</code> dá verdadeiro.'],
    errado: ['function precisaDiretoria(total, limite) {', '    return total > limite;', '}'],
    certo: ['function precisaDiretoria(total, limite) {', '    return Number(total) > Number(limite);', '}'],
    porque: ['Na comparação de textos, o "9" vem depois do "1". Converta os dois com <code>Number</code>.'],
    chamadas: ['// Testes: total e limite, como texto', 'console.log(precisaDiretoria("900", "1000"));   // false', 'console.log(precisaDiretoria("1500", "1000"));  // true', 'console.log(precisaDiretoria("10000", "9000")); // true'],
    casos: [caso('900 com limite 1000', 'return String(precisaDiretoria("900", "1000"));', 'false'), caso('1500 com limite 1000', 'return String(precisaDiretoria("1500", "1000"));', 'true'), caso('10000 com limite 9000', 'return String(precisaDiretoria("10000", "9000"));', 'true')]
  });
  bug({
    id: 'bug07', title: 'O dataset repete a mesma linha', nivel: 'pleno', arquivo: 'createDataset.js',
    chamado: '“A consulta de setores mostra <strong>Financeiro duas vezes</strong> e não mostra a TI.”',
    dicas: ['Dentro do laço, qual posição está sendo adicionada?', 'O índice do laço precisa ser usado: <code>setores[i]</code>.'],
    errado: ['function createDataset(fields, constraints, sortFields) {', '    var ds = DatasetBuilder.newDataset();', '    ds.addColumn("CODIGO");', '    ds.addColumn("NOME");', '    var setores = [["1", "Financeiro"], ["2", "TI"]];', '', '    for (var i = 0; i < setores.length; i++) {', '        ds.addRow(setores[0]);', '    }', '    return ds;', '}'],
    certo: ['function createDataset(fields, constraints, sortFields) {', '    var ds = DatasetBuilder.newDataset();', '    ds.addColumn("CODIGO");', '    ds.addColumn("NOME");', '    var setores = [["1", "Financeiro"], ["2", "TI"]];', '', '    for (var i = 0; i < setores.length; i++) {', '        ds.addRow(setores[i]);', '    }', '    return ds;', '}'],
    porque: ['<code>setores[0]</code> é sempre o primeiro. Quem anda pela lista é o <code>i</code>.'],
    setup: 'var DatasetBuilder = { newDataset: function () { var d = { colunas: [], linhas: [] }; d.addColumn = function (c) { d.colunas.push(c); }; d.addRow = function (r) { d.linhas.push(r); }; return d; } };' +
      'function ver() { return createDataset().linhas.map(function (l) { return l.join("-"); }).join(", "); }',
    chamadas: ['// Quem chama é o Fluig, ao consultar o dataset. O site confere as linhas:', '//   1-Financeiro, 2-TI'],
    casos: [caso('Linhas da consulta', 'return ver();', '1-Financeiro, 2-TI'), caso('Quantidade de linhas', 'return String(createDataset().linhas.length);', '2')]
  });
  bug({
    id: 'bug08', title: 'O nome que quebra a consulta', nivel: 'pleno', arquivo: 'montarConsulta.js',
    chamado: '“A busca funciona, mas dá erro quando o nome é <strong>D’Ávila</strong> (com apóstrofo).”',
    dicas: ['O valor digitado está sendo colado dentro do SQL.', 'Use <code>?</code> no SQL e entregue o valor separado, em <code>params</code>.'],
    errado: ['function montarConsulta(nome) {', '    var sql = "SELECT LOGIN, NOME FROM USUARIO WHERE NOME = \'" + nome + "\'";', '', '    return { sql: sql, params: [] };', '}'],
    certo: ['function montarConsulta(nome) {', '    var sql = "SELECT LOGIN, NOME FROM USUARIO WHERE NOME = ?";', '', '    return { sql: sql, params: [nome] };', '}'],
    porque: ['Valor colado no SQL quebra a consulta e permite <strong>injeção de SQL</strong>. Com <code>?</code>, o banco recebe o valor como dado, nunca como comando.'],
    chamadas: ['// Testes: o nome digitado por quem busca', 'montarConsulta("D\'Avila");  // o nome não pode aparecer dentro do SQL', '                           // e tem de ir em params'],
    casos: [caso('SQL usa ?', 'return montarConsulta("Ana").sql.indexOf("?") >= 0 ? "usa ?" : "não usa ?";', 'usa ?'),
      caso('Nome fora do SQL', 'return montarConsulta("D\'Avila").sql.indexOf("Avila") < 0 ? "fora" : "colado no SQL";', 'fora'),
      caso('Nome em params', 'return String(montarConsulta("D\'Avila").params.join(","));', "D'Avila")]
  });
})();
