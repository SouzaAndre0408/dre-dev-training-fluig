/* Três projetos progressivos. Todos usam dados fictícios. */
FA.projects.push(
{
  id: 'pr1', level: 'junior', time: '8 a 12 h', title: 'Projeto 01 · Solicitação interna de equipamento',
  summary: 'Formulário com itens, validações e um processo simples de aprovação.',
  intro: '<h2>A demanda</h2><p>“Hoje pedimos equipamentos por mensagem e perdemos o controle. Queremos um pedido com itens, aprovação do gestor e entrega pela TI. Reprovação precisa ter motivo.”</p>' + FA.D.flow([['Solicitar', 'colaborador'], ['Aprovar', 'gestor', 'hl'], ['◇', 'aprovado?', 'warn'], ['Entregar', 'TI'], ['Fim', '', 'ok']], 'Fluxo alvo.') + '<p><strong>Regra do projeto:</strong> antes de abrir uma aula para copiar, tente por 20 minutos.</p>',
  phases: [
    { title: 'Entender e planejar', tasks: ['Listar campos com tipo e obrigatoriedade', 'Montar a matriz campo × atividade (O/E/B/OC)', 'Escrever os cenários de teste antes de programar'] },
    { title: 'Formulário', tasks: ['Criar o HTML com Style Guide e tabela de itens', 'Preencher solicitante e data no displayFields', 'Cadastro de equipamentos e campo zoom', 'validateForm no servidor com mensagens claras'] },
    { title: 'Processo', tasks: ['Desenhar o diagrama com gateway', 'Definir mecanismos de atribuição', 'Bloquear campos com enableFields', 'Gravar quem aprovou e quando'] },
    { title: 'Testar e entregar', tasks: ['Executar todos os cenários com usuário comum', 'Corrigir o que falhou e reexecutar', 'Commit do projeto e anotações no caderno'] }
  ],
  accept: [['Enviar sem item', 'Bloqueado com mensagem'], ['Quantidade 0 ou negativa', 'Bloqueado'], ['Reprovar sem parecer', 'Bloqueado'], ['Aprovar', 'Vai para a TI, com nome e data de quem aprovou'], ['Gestor tenta alterar itens', 'Campos bloqueados'], ['Salvar rascunho vazio', 'Permitido']],
  skills: ['Formulários e Style Guide', 'Eventos de formulário', 'Validação no servidor', 'BPMN e atribuição', 'Testes por cenário'],
  next: 'Nível Pleno: regras de negócio com dados e alçada.'
},
{
  id: 'pr2', level: 'pleno', time: '12 a 18 h', title: 'Projeto 02 · Compras com alçada e regras',
  summary: 'Evolui o Projeto 01: valores, centros de custo, alçada parametrizada, permissões e anexo obrigatório.',
  intro: '<h2>A demanda</h2><p>“Agora o pedido é de compra. Acima do limite, a diretoria também aprova. Ninguém aprova o próprio pedido. O financeiro só recebe com orçamento anexado. O limite muda sem avisar a TI.”</p>' + FA.D.flow([['Solicitar', ''], ['Gestor do CC', 'mecanismo', 'hl'], ['◇ Alçada', '', 'warn'], ['Diretoria', 'se preciso'], ['Financeiro', 'com anexo'], ['Fim', '', 'ok']], 'Fluxo alvo (inclua devolução para correção).'),
  phases: [
    { title: 'Desenho', tasks: ['Reaproveitar o que serve do Projeto 01 e listar o que muda', 'Tabela de regras: condição → caminho', 'Definir quem pode ver e fazer o quê'] },
    { title: 'Dados', tasks: ['Dataset de centros de custo com gestor e tratamento de erro', 'Zoom filtrado por filial', 'Formulário de parâmetros com padrão restritivo'] },
    { title: 'Regras', tasks: ['Recalcular total e alçada no servidor', 'Segregação de funções', 'Mecanismo customizado do gestor', 'Anexo obrigatório antes do financeiro', 'Histórico acumulado de decisões'] },
    { title: 'Qualidade', tasks: ['Testar valores de fronteira', 'Testar com três usuários diferentes', 'Revisar segurança (tabela da aula p11)', 'Escrever o plano de virada'] }
  ],
  accept: [['Total igual ao limite', 'Só gestor'], ['Total um centavo acima', 'Gestor e diretoria'], ['Solicitante é o gestor', 'Vai para a diretoria'], ['Centro sem gestor', 'Envio recusado com mensagem'], ['Sem anexo para o financeiro', 'Bloqueado'], ['Valor adulterado pelo F12', 'Servidor recalcula e prevalece'], ['Parâmetro apagado', 'Usa padrão restritivo e registra aviso']],
  skills: ['Datasets e zoom encadeado', 'Regras no servidor', 'Mecanismo customizado', 'Permissões', 'Tratamento de erros', 'Reutilização por parâmetros'],
  next: 'Nível Sênior: arquitetura, integração resiliente e manutenção.'
},
{
  id: 'pr3', level: 'senior', time: '14 a 20 h', title: 'Projeto 03 · Reembolso corporativo modular',
  summary: 'Solução em camadas com integração que falha de propósito, decisões documentadas, desempenho e versionamento.',
  intro: '<h2>A demanda</h2><p>“Reembolso de despesas por categoria, com limites, aprovação por alçada e criação automática do título no financeiro. O financeiro reclama quando o título duplica ou desaparece.”</p>' + FA.D.cols([['Tela', ['formulário', 'widget de acompanhamento']], ['Fluxo', ['processo', 'atividade de serviço', 'tratamento de erro']], ['Dados', ['política (categorias/limites)', 'configuração', 'ERP simulado']]], 'Camadas. O ERP é um dataset simulado cujo comportamento você escolhe por parâmetro: OK, ERRO_NEGOCIO, ERRO_TECNICO ou resposta perdida.') + '<p>Há um estudo de caso de referência no workspace (<code>SICOOB</code>, processo <code>WF_REEMBOLSO</code>). <strong>Consulte só depois</strong> de fechar o seu desenho, e compare as decisões.</p>',
  phases: [
    { title: 'Arquitetura', tasks: ['Diagrama de camadas e contrato da integração (campos, erros)', 'Três ADRs com alternativas descartadas', 'Modelo de estados da integração'] },
    { title: 'Construção', tasks: ['Política de categorias em cadastro', 'Formulário com pai-filho e glosa recalculada no servidor', 'Alçada e segregação de funções', 'ERP simulado com modos de falha', 'Atividade de serviço idempotente com captura de erro', 'Widget que lista as solicitações e o status da integração'] },
    { title: 'Robustez', tasks: ['Executar todos os modos de falha', 'Log estruturado sem dados pessoais', 'Medir com 30 despesas e otimizar', 'Revisão de segurança'] },
    { title: 'Entrega', tasks: ['Repositório Git com histórico legível', 'Documentação técnica e manual curto do usuário', 'Plano de virada e rollback ensaiado', 'Apresentar a solução em voz alta em 5 minutos'] }
  ],
  accept: [['ERP responde OK', 'Título gravado na solicitação'], ['Erro de negócio', 'Vai para correção, sem retentativa'], ['Erro técnico', 'Tenta de novo; depois, tarefa da TI'], ['Resposta perdida', 'Nova tentativa não duplica'], ['Reprocesso manual', 'Funciona e registra quem fez'], ['Categoria acima do limite', 'Glosa calculada no servidor'], ['30 despesas', 'Envio em tempo aceitável (registre o número)']],
  skills: ['Arquitetura em camadas', 'Integração resiliente', 'Segurança', 'Desempenho', 'Versionamento e implantação', 'Documentação técnica'],
  next: 'Aplicar em uma demanda real, com revisão de alguém mais experiente.'
});

/* Desafio final: não há código para conferir na tela, a prova é a solicitação andando no LAB. */
FA.projects.push(
{
  id: 'lab', level: 'pleno', extra: true, time: '3 a 5 h', title: 'Desafio no LAB · Do formulário à solicitação concluída',
  summary: 'Um fluxo pequeno, inteiro, no Fluig de verdade: criar, publicar, iniciar, aprovar, reprovar e conferir.',
  intro: '<h2>O chamado</h2><p>“Queremos pedir home office pelo Fluig. A pessoa informa a data e o motivo, o gestor aprova ou reprova, e reprovação precisa de justificativa.”</p>' + FA.D.flow([['Solicitar', 'colaborador'], ['Analisar', 'gestor', 'hl'], ['◇', 'aprovado?', 'warn'], ['Fim', '', 'ok']], 'Fluxo do desafio.') + '<p class="callout warn"><strong>No LAB:</strong> o ambiente pode ser compartilhado. Use dados inventados, coloque as suas iniciais no nome do formulário e do processo e não mexa no que é de outra pessoa.</p><p class="callout"><strong>Este desafio é low code, a segunda opção do curso</strong> (a principal é o Eclipse): tudo é feito dentro do Fluig, no navegador, sem instalar nada e sem escrever código. O outro caminho, com Eclipse e editor de código, é o das <a href="#/aula/j14">aulas de desenvolvimento</a>. Conferido no LAB em 29/12/2026 (Fluig 2.0.0). Em outra versão os nomes de botões podem mudar.</p><h3>Onde clicar</h3><ol><li>Crie o processo e, nas configurações dele, abra <em>Formulário &gt; Criar novo</em>.</li><li>Monte o diagrama e use <em>Salvar rascunho</em>. Só depois disso as atividades aparecem nas regras do formulário.</li><li>Nas regras do formulário, escolha atividade, campo e ação: ocultado, desabilitado, obrigatório.</li><li>No gateway, adicione uma condição para cada saída e reabra para conferir se o campo ficou selecionado.</li><li><em>Publicar</em> publica processo e formulário juntos e já libera para iniciar.</li></ol><p class="callout warn"><strong>Se aparecer “Não foi possível resolver as condições da atividade automática”:</strong> nenhuma condição do gateway foi atendida. Abra “Ver detalhes técnicos”, confira o campo e o valor de cada condição e publique de novo. A solicitação já aberta continua na versão antiga: inicie outra para testar.</p>',
  phases: [
    { title: 'Formulário', tasks: ['Criar o formulário com data, motivo, decisão (combo aprovado/reprovado) e justificativa', 'Dar um código legível a cada campo, como decisao, e salvar o formulário', 'Criar regra: na atividade Início, a decisão fica ocultada', 'Criar regras: data e motivo obrigatórios no Início, decisão obrigatória na análise'] },
    { title: 'Processo', tasks: ['Desenhar início, análise, gateway exclusivo e os fins, e criar as duas condições', 'Ligar o formulário ao processo e definir a atribuição da análise', 'Criar regras: na análise, data e motivo ficam desabilitados', 'Publicar e anotar o número da versão'] },
    { title: 'Movimentar', tasks: ['Iniciar uma solicitação e anotar o número', 'Aprovar e conferir o histórico', 'Iniciar outra, reprovar sem justificativa, anotar o que aconteceu e explicar por quê', 'Provocar um erro de propósito, achar a mensagem no log ou no F12 e corrigir'] }
  ],
  accept: [['Enviar sem data ou motivo', 'Bloqueado com mensagem clara'], ['Reprovar sem justificativa', 'Com as regras da tela, passa. Bloquear pede validateForm (desafio extra)'], ['Abrir a solicitação como gestor', 'Vê o pedido e não consegue alterar data e motivo'], ['Aprovar', 'Solicitação finalizada, com quem decidiu no histórico'], ['Nova versão do processo', 'Solicitações antigas continuam abrindo, na versão em que nasceram']],
  skills: ['Formulário publicado', 'Regras de formulário', 'BPMN e atribuição', 'Movimentação e diagnóstico'],
  next: 'Desafio extra, no Eclipse com Fluig Studio: exigir a justificativa na reprovação com validateForm. Nas regras da tela, a condição de validação olha só o próprio campo. Depois, Projeto 02: compras com alçada.'
});
