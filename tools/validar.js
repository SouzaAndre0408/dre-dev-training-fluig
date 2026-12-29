// Confere o conteúdo antes de publicar. Uso: node tools/validar.js
const fs = require('fs'), vm = require('vm'), path = require('path');
process.chdir(path.join(__dirname, '..'));
const P = [];
const html = fs.readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(s => s !== 'meu-progresso/progresso.js');

// 1. todo script existe e compila
for (const s of scripts) {
  if (!fs.existsSync(s)) { P.push('script ausente: ' + s); continue; }
  try { new vm.Script(fs.readFileSync(s, 'utf8'), { filename: s }); } catch (e) { P.push(s + ': ' + e.message); }
}

// 2. carrega o conteúdo
const ctx = { console, document: { createElement: () => ({}), head: { appendChild() {} }, addEventListener() {} }, matchMedia: () => ({ matches: false }) };
ctx.window = ctx; vm.createContext(ctx);
for (const s of scripts.filter(s => s.startsWith('content/') || /\/(themes|core|icons|quizzes|pratica)\.js$/.test(s))) {
  try { vm.runInContext(fs.readFileSync(s, 'utf8'), ctx, { filename: s }); } catch (e) { P.push(s + ': ' + e.message); }
}
const FA = ctx.FA;
const codigo = (onde, c) => {
  if (c.l !== 'js' || /\.json$/.test(c.f || '')) return;
  try { new vm.Script(c.c); } catch (e) { P.push(onde + ': ' + e.message); }
};

const vistos = new Set();
for (const l of FA.lessons) {
  if (vistos.has(l.id)) P.push('id de aula repetido: ' + l.id);
  vistos.add(l.id);
  for (const k of ['title', 'goal', 'explain', 'visual', 'example', 'research', 'guided', 'challenge', 'checklist', 'src', 'min', 'diff'])
    if (l[k] == null || l[k].length === 0) P.push(l.id + ': falta ' + k);
  (l.pre || []).forEach(p => { if (!FA.byId(FA.lessons, p)) P.push(l.id + ': pré-requisito inexistente ' + p); });
  (l.src || []).forEach(p => { if (!FA.links[p]) P.push(l.id + ': link inexistente ' + p); });
  l.quiz.forEach(q => {
    if (!(q.a >= 0 && q.a < q.opts.length)) P.push(q.id + ': resposta fora das alternativas');
    if (new Set(q.opts).size !== q.opts.length) P.push(q.id + ': alternativas repetidas');
    if (!q.why) P.push(q.id + ': sem explicação da resposta');
  });
  (l.code || []).forEach(c => {
    for (const k of ['f', 'p', 'l', 'c', 'e', 'dep', 'res', 'test', 'err']) if (c[k] == null) P.push(l.id + ': código sem ' + k);
    codigo(l.id + ' ' + c.f, c);
  });
}
FA.codes.forEach(c => {
  codigo('biblioteca ' + c.title, c);
  if (c.lesson && !FA.byId(FA.lessons, c.lesson)) P.push('biblioteca aponta para aula inexistente: ' + c.lesson);
});
for (const [id, x] of Object.entries(FA.links)) if (!/^https:\/\//.test(x.url)) P.push('link sem https: ' + id);

// 2b. critérios de teste, modelos e exercícios da tela (o modelo tem de passar nos próprios casos)
for (const l of FA.lessons) {
  const g = FA.gabaritos[l.id];
  if (!g || !g.ok || (!g.run && !g.tests.length)) { P.push(l.id + ': sem critérios de teste'); continue; }
  if (g.model && g.lang === 'js') {
    try { new vm.Script(g.model); } catch (e) { try { new vm.Script('({' + g.model + '})'); } catch (e2) { P.push(l.id + ' modelo: ' + e.message); } }
  }
  if (!g.run || g.lang === 'html') continue; // HTML precisa de DOMParser: confira no navegador
  const rodar = code => g.lang === 'sql' ? FA.pratica.avaliarEstrutura(code, g.run) : FA.pratica.avaliar({ code, setup: g.run.setup, cases: g.run.cases });
  rodar(g.model).forEach((r, i) => { if (!r.ok) P.push(l.id + ' modelo falha em "' + g.run.cases[i].nome + '": ' + r.got); });
  if (rodar(g.run.starter).every(r => r.ok)) P.push(l.id + ': o ponto de partida já passa em tudo');
  if (g.run.server && (FA.pratica.usaES6(g.run.starter) || FA.pratica.usaES6(g.model))) P.push(l.id + ': ES6 em código de servidor');
}
// a soma errada e a ligação trocada precisam reprovar; o nome travado tem de sobreviver à separação
const sql = FA.gabaritos.p09;
for (const ruim of [sql.model.replace('i.quantidade * i.valor', 'i.quantidade + i.valor'), sql.model.replace('c.id = p.cliente_id', 'c.id = p.numero')])
  if (FA.pratica.avaliarEstrutura(ruim, sql.run).every(r => r.ok)) P.push('p09: consulta errada está passando');
for (const [id, g] of Object.entries(FA.gabaritos)) {
  if (!g.run || g.lang !== 'js') continue;
  const partes = FA.pratica.partes(g.run.starter);
  const corpos = partes.filter(p => p.nome).map(p => FA.pratica.miolo(g.model, p.nome));
  if (!corpos.length || corpos.some(c => c === null)) { P.push(id + ': modelo não tem a função do esqueleto'); continue; }
  FA.pratica.avaliar({ code: FA.pratica.montar(partes, corpos), setup: g.run.setup, cases: g.run.cases }).forEach((r, i) => { if (!r.ok) P.push(id + ' só com o miolo do modelo falha no caso ' + (i + 1) + ': ' + r.got); });
}
// a versão de servidor tem de passar nos mesmos casos, sem Intl
for (const [id, g] of Object.entries(FA.gabaritos)) {
  if (!g.servidor) continue;
  if (/\bIntl\b|toLocaleString/.test(g.servidor)) P.push(id + ': versão de servidor usa Intl');
  FA.pratica.avaliar({ code: g.servidor, setup: g.run.setup, cases: g.run.cases }).forEach((r, i) => { if (!r.ok) P.push(id + ': versão de servidor falha no caso ' + (i + 1) + ': ' + r.got); });
}
// as chamadas mostradas no editor têm de existir e dizer o resultado certo
for (const [id, g] of Object.entries(FA.gabaritos)) {
  if (!g.run || g.lang !== 'js') continue;
  if (!g.chamadas) { P.push(id + ': sem as chamadas de teste no editor'); continue; }
  for (const m of g.chamadas.matchAll(/^console\.log\((.+)\);\s*\/\/ (.+)$/gm)) {
    const [r] = FA.pratica.avaliar({ code: g.model, setup: g.run.setup, cases: [{ run: 'return ' + m[1] + ';', expect: m[2] === '(vazio)' ? '' : m[2] }] });
    if (!r.ok) P.push(id + ': o editor diz que ' + m[1] + ' dá ' + m[2] + ', mas dá ' + r.got);
  }
}
// chave sobrando (ou qualquer texto) tem de voltar igual depois de salvo
for (const [id, g] of Object.entries(FA.gabaritos)) {
  if (!g.run || g.lang !== 'js') continue;
  const partes = FA.pratica.partes(g.run.starter);
  const corpos = partes.filter(p => p.nome).map((p, i) => '    var x = ' + i + ';\n    }\n    return "{";\n');
  const volta = FA.pratica.separar(FA.pratica.montar(partes, corpos), partes);
  if (!volta || volta.join('|') !== corpos.join('|')) P.push(id + ': o editor perde texto ao recarregar');
}
// ache o erro: o código entregue tem de falhar e o consertado tem de passar
for (const b of FA.bugs) {
  const g = FA.gabaritos[b.id];
  const rodar = code => FA.pratica.avaliar({ code, setup: g.run.setup, cases: g.run.cases });
  rodar(g.model).forEach((r, i) => { if (!r.ok) P.push(b.id + ' consertado falha em "' + g.run.cases[i].nome + '": ' + r.got); });
  if (rodar(g.run.starter).every(r => r.ok)) P.push(b.id + ': o código com erro passa em tudo');
}
// espaço não separável do toLocaleString não pode contar como erro
if (!FA.pratica.avaliar({ code: '', setup: '', cases: [{ run: 'return "R$\\u00a05,50";', expect: 'R$ 5,50' }] })[0].ok) P.push('pratica: espaço não separável reprovando resposta certa');
for (const id of Object.keys(FA.gabaritos)) if (!FA.alvo(id)) P.push('gabarito sem aula: ' + id);

// 3. links internos e imagens citadas
const tudo = JSON.stringify([FA.lessons, FA.projects, FA.erros, FA.config, FA.research, FA.codes]) + html;
for (const m of tudo.matchAll(/#\/(aula|projeto|configurar)\/([\w-]+)/g)) {
  const lista = { aula: FA.lessons, projeto: FA.projects, configurar: FA.config }[m[1]];
  if (!FA.byId(lista, m[2])) P.push('link interno quebrado: ' + m[0]);
}
for (const m of tudo.matchAll(/assets\/(?:img|screenshots|videos)\/[\w/.-]+\.\w+/g)) if (!fs.existsSync(m[0])) P.push('imagem ausente: ' + m[0]);
for (const m of tudo.matchAll(/D\.video\('([\w-]+)'/g)) for (const e of ['.mp4', '.png']) if (!fs.existsSync('assets/videos/' + m[1] + e)) P.push('vídeo ausente: ' + m[1] + e);

if (P.length) { console.error(P.join('\n') + '\n\n' + P.length + ' problema(s).'); process.exit(1); }
console.log('Sem problemas: ' + FA.lessons.length + ' aulas, ' + FA.codes.length + ' códigos, ' + Object.keys(FA.links).length + ' links.');
