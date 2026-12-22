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
