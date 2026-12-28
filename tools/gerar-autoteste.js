// Gera tools/ds_academy_autoteste.js: um dataset que roda as soluções de servidor DENTRO do Fluig (Rhino),
// com imitações de form, hAPI e DatasetFactory. Não lê nem grava dado nenhum do ambiente.
// Uso: node tools/gerar-autoteste.js
const fs = require('fs'), vm = require('vm'), path = require('path');
process.chdir(path.join(__dirname, '..'));
const ctx = { console, document: { createElement: () => ({}), head: { appendChild() {} }, addEventListener() {} }, matchMedia: () => ({ matches: false }) };
ctx.window = ctx; vm.createContext(ctx);
for (const m of fs.readFileSync('index.html', 'utf8').matchAll(/<script src="([^"]+)"/g))
  if (m[1].startsWith('content/') || /\/(themes|core|icons|quizzes|pratica)\.js$/.test(m[1])) vm.runInContext(fs.readFileSync(m[1], 'utf8'), ctx);

const blocos = [];
for (const [id, g] of Object.entries(ctx.FA.gabaritos)) {
  if (!g.run || !g.run.server || g.lang !== 'js') continue;
  g.run.cases.forEach(c => blocos.push(
    '    conferir(' + JSON.stringify(id) + ', ' + JSON.stringify(c.nome) + ', ' + JSON.stringify(c.expect) + ', function () {\n' +
    '        var __g = ' + JSON.stringify(c.global || {}) + ';\n' +
    '        function getValue(k) { return __g[k] === undefined ? null : __g[k]; }\n' +
    '        var log = { info: function () {}, warn: function () {}, error: function () {}, debug: function () {} };\n' +
    '        ' + (g.run.setup || '') + '\n' + (g.servidor || g.model) + '\n        ' + c.run + '\n    });'));
}
const saida = '// GERADO por tools/gerar-autoteste.js. Crie um dataset customizado chamado ds_academy_autoteste, cole tudo e consulte.\n' +
  'function createDataset(fields, constraints, sortFields) {\n' +
  '    var resultado = DatasetBuilder.newDataset();\n' +
  '    resultado.addColumn("AULA");\n    resultado.addColumn("CASO");\n    resultado.addColumn("SITUACAO");\n    resultado.addColumn("OBTIDO");\n\n' +
  '    function conferir(aula, caso, esperado, executar) {\n' +
  '        try {\n' +
  '            var obtido = String(executar()).replace(/[\\u00a0\\u202f]/g, " ");\n' +
  '            resultado.addRow([aula, caso, obtido == String(esperado) ? "OK" : "FALHOU", obtido]);\n' +
  '        } catch (e) {\n' +
  '            resultado.addRow([aula, caso, "ERRO", String(e)]);\n' +
  '        }\n    }\n\n' + blocos.join('\n') + '\n\n    return resultado;\n}\n';
fs.writeFileSync('tools/ds_academy_autoteste.js', saida);

// confere aqui no Node que o arquivo gerado roda e passa
const linhas = [];
const sim = { DatasetBuilder: { newDataset: () => ({ addColumn() {}, addRow: l => linhas.push(l) }) } };
vm.createContext(sim);
vm.runInContext(saida + 'createDataset();', sim);
const ruins = linhas.filter(l => l[2] !== 'OK');
console.log(linhas.length + ' casos, ' + ruins.length + ' com problema.');
ruins.forEach(l => console.log(l.join(' | ')));
if (ruins.length) process.exit(1);
