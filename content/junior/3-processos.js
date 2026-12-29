(function () {
var c = String.raw, D = FA.D;
FA.module({ id: 'j-proc', level: 'junior', title: 'Processos e workflow', desc: 'Desenhar, atribuir, reagir a eventos, publicar e testar.' });

FA.lesson({
  id: 'j11', mod: 'j-proc', min: 70, diff: 2, pre: ['j08'], title: 'BPMN e atribuição de tarefas',
  video: D.video('j11', 'Passo a passo desta aula', 'Com narração e música, 1 min 02 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Desenhar um processo com aprovação, escolher quem recebe cada tarefa e vincular o formulário.',
  explain: '<p class="callout"><strong>Qual caminho é este:</strong> aqui o processo é desenhado no Eclipse (Fluig Studio) e a condição é escrita em código. Dá para montar um fluxo simples em low code, direto no portal, escolhendo campo, operador e valor em listas: é o <a href="#/projeto/lab">Desafio no LAB</a>.</p>' + FA.table(['Elemento', 'Significa'], [['Evento de início / fim', 'Onde começa e termina'], ['Atividade', 'Alguém faz algo'], ['Gateway exclusivo', 'Segue por um caminho conforme a condição'], ['Atividade de serviço', 'O sistema faz sozinho'], ['Raia', 'Organiza por responsável']]) +
    '<p>O <strong>mecanismo de atribuição</strong> responde “para quem vai a tarefa?”.</p>' + FA.table(['Mecanismo', 'Use quando'], [['Papel ou grupo (pool)', 'Qualquer pessoa de uma equipe pode assumir'], ['Executor de atividade', 'Precisa voltar para quem abriu'], ['Campo de formulário', 'O aprovador foi informado na tela'], ['Usuário fixo', 'Quase nunca: a pessoa sai de férias']]) + '<p class="callout warn">Sem mecanismo, a plataforma considera todos os usuários válidos. Defina sempre.</p>',
  visual: D.flow([['● Início', ''], ['Solicitar', 'colaborador'], ['Aprovar', 'gestor (papel)', 'hl'], ['◇ Aprovado?', 'gateway', 'warn'], ['Entregar', 'TI (grupo)'], ['● Fim', '', 'ok']], 'Processo do Projeto 01. Reprovado: vai direto ao fim (ou volta para correção).') +
    D.shot('assets/screenshots/diagrama-reembolso-fluig-studio.png', 'Diagrama de processo com raias, atividades Aprovar Gestor, Aprovar Diretoria, Conferir Financeiro, atividade de serviço de integração, tratamento de erro e gateways', 'Diagrama exportado pelo Fluig Studio do estudo de caso de reembolso deste computador (parte inferior do fluxo). Observe as raias, os gateways e a atividade de serviço com captura de erro. Clique para ampliar.'),
  example: '<p>Solicitação de equipamento: o colaborador abre, o gestor decide, a TI entrega. Se reprovado, o solicitante é avisado.</p>',
  code: [{ f: 'condição do gateway', p: 'Propriedades do gateway exclusivo, no diagrama', l: 'js', c: c`
hAPI.getCardValue("decisao") == "aprovado"`, e: ['A condição é uma expressão avaliada no servidor.', 'Lê o campo gravado no formulário.', 'Configure sempre um caminho padrão para o caso de nenhuma condição ser verdadeira.'], dep: 'Campo <code>decisao</code> com valores <code>aprovado</code> / <code>reprovado</code>.', res: 'Aprovado segue para a TI; reprovado encerra.', test: 'Uma solicitação em cada caminho.', err: 'Comparar com “Aprovado” quando o <code>value</code> do select é “aprovado”. A comparação diferencia maiúsculas.' }],
  research: '<p>TDN → Fluig Studio → criar diagrama; TDN → Processos → Glossário BPM.</p>',
  guided: ['Crie o processo <code>SOLICITACAO_EQUIP</code> no Fluig Studio.', 'Desenhe: início → Solicitar → Aprovar → gateway → Entregar → fim.', 'Vincule o formulário.', 'Defina os mecanismos (peça um papel/grupo de teste no LAB).', 'Anote o número de cada atividade e atualize os seus eventos.'],
  challenge: { text: 'Inclua o caminho “Devolver para correção”, que volta ao solicitante e depois retorna ao gestor.', hints: ['A decisão passa a ter três valores.', 'Qual mecanismo devolve a tarefa a quem abriu?'], solution: '<p>Terceiro valor <code>devolvido</code>, novo caminho do gateway até a atividade “Corrigir” com mecanismo <em>executor da atividade inicial</em>, e dela de volta para “Aprovar”. Lembre de limpar a decisão antiga ao entrar novamente na aprovação (aula de eventos).</p>' },
  quiz: [
    { q: 'A tarefa deve cair para qualquer pessoa do financeiro. Mecanismo?', opts: ['Usuário fixo', 'Pool de grupo/papel', 'Executor de atividade', 'Nenhum'], a: 1, why: 'Pool: quem estiver disponível assume.' },
    { q: 'O que o gateway exclusivo faz?', opts: ['Executa todos os caminhos', 'Segue um caminho conforme a condição', 'Envia e-mail', 'Cria o formulário'], a: 1, why: 'Exclusivo = um caminho.' },
    { q: 'O gerente “Carlos” está fixo na aprovação e saiu da empresa. Qual desenho evitaria o problema?', opts: ['Atribuir por papel ou por dado do formulário', 'Duplicar o processo', 'Deixar sem mecanismo', 'Atribuir a “todos”'], a: 0, why: 'Atribuição por função sobrevive a trocas de pessoas.' }],
  checklist: ['Desenhei um processo com gateway', 'Sei escolher o mecanismo', 'Vinculei o formulário'],
  src: ['tdn-studio', 'tdn-proc', 's-proc', 'v-bpm-2026']
});

FA.lesson({
  id: 'j12', mod: 'j-proc', min: 65, diff: 2, pre: ['j11'], title: 'Eventos de processo e hAPI',
  video: D.video('j12', 'Passo a passo desta aula', 'Com narração e música, 1 min 21 s. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Reagir aos momentos do processo e ler/gravar campos com hAPI.',
  explain: '<p>Eventos de processo são funções que a plataforma chama em momentos definidos. No início, domine estes:</p>' + FA.table(['Evento', 'Momento', 'Uso típico'], [['beforeTaskSave', 'Antes de gravar a tarefa', 'Exigir regra, carimbar dados'], ['beforeStateEntry', 'Ao entrar numa atividade', 'Limpar decisão anterior'], ['afterProcessCreate', 'Depois de criar', 'Guardar o número da solicitação']]) +
    '<p><code>before…</code> ainda pode impedir; <code>after…</code> só reage.</p><p>No formulário você usa <code>form</code>; no processo, <code>hAPI</code>.</p>',
  visual: D.flow([['beforeStateEntry', 'entrou na atividade'], ['usuário trabalha', ''], ['validateForm', 'campos'], ['beforeTaskSave', 'regra de negócio', 'hl'], ['grava e avança', '', 'ok']], 'Sequência simplificada. A ordem completa está no nível Pleno.'),
  example: '<p>Quando o gestor decide, grave automaticamente quem decidiu e quando. Ninguém digita isso, então ninguém falsifica.</p>',
  code: [{ f: 'SOLICITACAO_EQUIP.beforeTaskSave.js', p: 'workflow/scripts/', l: 'js', c: c`
var APROVAR = 5;

function beforeTaskSave(colleagueId, nextSequenceId, userList) {
    if (String(getValue("WKCompletTask")) != "true") return;

    if (parseInt(getValue("WKNumState"), 10) == APROVAR) {
        var agora = new java.text.SimpleDateFormat("dd/MM/yyyy HH:mm").format(new java.util.Date());
        hAPI.setCardValue("aprovadoPor", getValue("WKUser"));
        hAPI.setCardValue("aprovadoEm", agora);
    }
}`, e: ['Age só no envio, não no rascunho.', '<code>WKNumState</code> é a atividade atual; <code>nextSequenceId</code>, a próxima.', '<code>hAPI.setCardValue</code> grava no formulário pelo servidor.'], dep: 'Campos <code>aprovadoPor</code> e <code>aprovadoEm</code> no HTML (podem ser ocultos ou readonly).', res: 'Campos preenchidos após a decisão.', test: 'Aprove e reabra a solicitação.', err: 'Escrever o arquivo com nome diferente do padrão <code>PROCESSO.evento.js</code>: o evento nunca roda. Depois de criar o script, exporte o <strong>processo</strong>.' },
  { f: 'SOLICITACAO_EQUIP.beforeStateEntry.js', p: 'workflow/scripts/', l: 'js', c: c`
function beforeStateEntry(sequenceId) {
    if (parseInt(sequenceId, 10) == 5) { // entrando em Aprovar
        hAPI.setCardValue("decisao", "");
    }
}`, e: ['<code>sequenceId</code> é a atividade que está começando.', 'Limpar a decisão evita que um “devolvido” antigo reapareça marcado.'], dep: 'Fluxo com devolução.', res: 'Na segunda passagem o campo decisão vem vazio.', test: 'Devolva, corrija e reenvie.', err: 'Apagar também o parecer e perder o histórico: guarde o histórico em outro campo antes de limpar.' }],
  research: '<p>TDN → Eventos de Processos (subpáginas hAPI e getValue). No VS Code, <code>hAPI.</code> lista os métodos.</p>',
  guided: ['Crie os dois eventos pelo Fluig Studio (editor do processo → eventos).', 'Exporte o processo.', 'Execute o fluxo completo e confira os campos.'],
  challenge: { text: 'Monte um campo “historico” que acumula uma linha por decisão: data, pessoa, decisão e parecer.', hints: ['Leia o valor atual com hAPI.getCardValue e concatene.', 'Cuidado com "null" na primeira vez.'], solution: FA.codeBlock('var atual = String(hAPI.getCardValue("historico") || "");\nvar linha = agora + " | " + getValue("WKUser") + " | " +\n    hAPI.getCardValue("decisao") + " | " + hAPI.getCardValue("parecer");\nhAPI.setCardValue("historico", atual + (atual ? "\\n" : "") + linha);', 'js') + '<p>Use um <code>textarea readonly</code> para exibir. Isso dá trilha de auditoria.</p>' },
  quiz: [
    { q: 'Qual evento ainda pode impedir o envio?', opts: ['afterTaskSave', 'beforeTaskSave', 'afterProcessCreate', 'onNotify'], a: 1, why: 'Before acontece antes de efetivar.' },
    { q: 'Como gravar um campo dentro de um evento de processo?', opts: ['$("#x").val()', 'hAPI.setCardValue("x", v)', 'form.setValue("x", v)', 'document.x = v'], a: 1, why: 'hAPI é a API do processo.' },
    { q: 'O gestor recebe a tarefa de novo já com “devolvido” selecionado. Onde corrigir?', opts: ['No CSS', 'Limpando a decisão no beforeStateEntry da aprovação', 'No zoom', 'Apagando o processo'], a: 1, why: 'Ao entrar na atividade, o estado anterior deve ser zerado.' }],
  checklist: ['Sei a diferença de before e after', 'Gravo campos com hAPI', 'Meus eventos seguem o padrão de nome'],
  src: ['tdn-eventos', 's-proc', 'sdk', 'v-bpm-ev-2026']
});

FA.lesson({
  id: 'j13', mod: 'j-proc', min: 55, diff: 2, pre: ['j12'], title: 'Publicar, testar e conferir permissões',
  video: D.video('j13', 'Passo a passo desta aula', 'Com narração e música, 56 segundos. Os menus são telas do Eclipse; o código aparece em destaque para você ler e digitar.'),
  goal: 'Liberar um processo com um roteiro de testes e garantir que só quem deve pode iniciar.',
  explain: '<p>Funcionar para você, administrador, não prova nada. Teste com <strong>usuário comum</strong>.</p><ul><li><strong>Quem inicia:</strong> segurança da atividade inicial.</li><li><strong>Quem vê:</strong> mecanismos e permissões.</li><li><strong>Dados:</strong> permissão do formulário e dos datasets.</li></ul><p><strong>Versões:</strong> solicitações abertas continuam na versão em que nasceram. Ao publicar versão nova, pense nas antigas.</p>',
  visual: D.table(['#', 'Cenário', 'Esperado'], [['1', 'Caminho feliz: solicitar → aprovar → entregar', 'Encerra com sucesso'], ['2', 'Reprovar sem parecer', 'Bloqueado com mensagem'], ['3', 'Devolver e reenviar', 'Decisão limpa, histórico mantido'], ['4', 'Usuário sem permissão tenta iniciar', 'Processo não aparece'], ['5', 'Salvar rascunho incompleto', 'Permitido']], 'Roteiro de teste do Projeto 01 (modelo MIT045: cenário e resultado esperado).'),
  example: '<p>Na sexta à tarde alguém publica “uma correção pequena” e muda o número de uma atividade. Na segunda, as solicitações antigas travam. Um roteiro de 10 minutos teria pego.</p>',
  code: [{ f: 'roteiro-de-teste.txt', p: 'Pasta docs/ do seu projeto (versionado no Git)', l: 'txt', c: c`
Processo: SOLICITACAO_EQUIP   Versão: __   Data: __   Quem testou: __

[ ] 1. Caminho feliz           solicitação nº ____  resultado: ____
[ ] 2. Reprovar sem parecer    mensagem exibida: ____
[ ] 3. Devolver e reenviar     histórico correto? ____
[ ] 4. Usuário sem permissão   vê o processo? ____
[ ] 5. Rascunho incompleto     salvou? ____
[ ] 6. Solicitação aberta ANTES desta versão ainda anda? ____`, e: ['Número da solicitação é a evidência.', 'O item 6 cobre o risco de versão.'], dep: 'Dois usuários de teste no LAB.', res: 'Um registro do que foi testado.', test: 'Preencha a cada publicação.', err: 'Testar só o caminho feliz.' }],
  research: '<p>TDN: “permissão iniciar processo Fluig”, “versão de processo Fluig”. A <a href="#/docs">biblioteca de consultas</a> tem um roteiro para problemas de permissão.</p>',
  guided: ['Libere a versão do processo.', 'Configure quem pode iniciar.', 'Execute os 6 cenários com os usuários de teste.', 'Cole o resultado no caderno.'],
  challenge: { text: 'Publique uma nova versão com um campo a mais e prove que uma solicitação aberta antes continua funcionando.', hints: ['Abra uma solicitação e deixe parada na aprovação antes de publicar.', 'Sua validação do campo novo não pode travar a antiga.'], solution: '<p>Deixe a antiga na aprovação, publique, aprove-a depois. Se o campo novo é obrigatório na abertura, a validação precisa estar condicionada à atividade de abertura, para não exigir algo que a solicitação antiga não tem como preencher.</p>' },
  quiz: [
    { q: 'Com qual usuário validar permissões?', opts: ['Administrador', 'Usuário comum', 'Qualquer um', 'Nenhum'], a: 1, why: 'O administrador enxerga mais e mascara problemas.' },
    { q: 'O que ocorre com solicitações em andamento ao publicar versão nova?', opts: ['São canceladas', 'Continuam na versão em que foram abertas', 'Migram sozinhas sempre', 'São duplicadas'], a: 1, why: 'Por isso é preciso testar as antigas também.' },
    { q: 'Um usuário diz “não aparece o processo para mim”. Primeira hipótese?', opts: ['Permissão de quem inicia ou versão não liberada', 'Zoom quebrado', 'CSS', 'Falta de parecer'], a: 0, why: 'Visibilidade para iniciar é permissão/publicação.' }],
  checklist: ['Publiquei e testei com usuário comum', 'Tenho um roteiro de testes', 'Entendi o impacto de versões'],
  src: ['tdn-proc', 'tdn-seg', 's-proc']
});
})();
