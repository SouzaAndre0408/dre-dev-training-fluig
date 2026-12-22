/* Links conferidos. tag: oficial | video | tutorial | discussao | extra */
(function () {
  function L(id, tag, author, lang, subject, title, url, why) { FA.links[id] = { tag: tag, author: author, lang: lang, subject: subject, title: title, url: url, why: why }; }
  var T = 'TOTVS (TDN)', PT = 'Português', G = 'https://git.fluig.com/projects/SAMPLES/repos/', Y = 'https://www.youtube.com/watch?v=';
  L('tdn-base', 'oficial', T, PT, 'Documentação técnica', 'Documentação técnica da plataforma', 'https://tdn.totvs.com/pages/releaseview.action?pageId=653566687', 'Página-mãe: formulários, widgets, portais e segurança.');
  L('tdn-proc', 'oficial', T, PT, 'Processos', 'Desenvolvimento de Processos', 'https://tdn.totvs.com/display/public/fluig/Desenvolvimento+de+Processos', 'Inclui o motor de personalização (Rhino) e o glossário BPM.');
  L('tdn-eventos', 'oficial', T, PT, 'Eventos de processo e hAPI', 'Eventos de Processos', 'https://tdn.totvs.com/display/public/fluig/Eventos+de+Processos', 'Ordem, parâmetros, hAPI e getValue.');
  L('tdn-form', 'oficial', T, PT, 'Formulários', 'Desenvolvimento de Formulários', 'https://tdn.totvs.com/x/U4l8B', 'Nomenclatura, FormController, zoom e LGPD em formulários.');
  L('tdn-data', 'oficial', T, PT, 'Datasets', 'Desenvolvimento de Datasets', 'https://tdn.totvs.com/display/public/fluig/Desenvolvimento+de+Datasets', 'Simples, avançado, sincronizado e internos.');
  L('tdn-sql', 'oficial', T, PT, 'Banco externo', 'Datasets acessando banco de dados externo', 'https://tdn.totvs.com/x/OgFlDw', 'Leitura obrigatória antes de qualquer SQL em dataset.');
  L('tdn-studio', 'oficial', T, PT, 'Eclipse + Fluig Studio', 'Fluig Studio', 'https://tdn.totvs.com/display/public/fluig/Fluig+Studio', 'Servidor, projeto, diagrama, importação e exportação.');
  L('tdn-widget', 'oficial', T, PT, 'Widgets', 'Widgets', 'https://tdn.totvs.com/x/jSiDC', 'SuperWidget, Angular e PO UI.');
  L('tdn-seg', 'oficial', T, PT, 'Segurança', 'Segurança da plataforma', 'https://tdn.totvs.com/pages/viewpage.action?pageId=270087659', 'Recomendações oficiais de segurança.');
  L('api', 'oficial', 'TOTVS', 'Português/Inglês', 'API REST', 'api.fluig.com', 'https://api.fluig.com/', 'Endpoints, payloads e versões da API pública.');
  L('sdk', 'oficial', 'TOTVS', 'Inglês', 'Javadoc do SDK', 'Javadoc do SDK Java do Fluig', 'https://api.fluig.com/old/sdk/index.html', 'Para conferir se um método do servidor existe mesmo.');
  L('style', 'oficial', 'TOTVS', PT, 'Style Guide', 'Fluig Style Guide', 'https://style.fluig.com/', 'Classes CSS e componentes FLUIGC prontos.');
  L('academy', 'oficial', 'TOTVS', PT, 'Cursos', 'TOTVS Fluig Academy', 'https://academy.fluig.com/', 'Cursos oficiais; complemento opcional a esta plataforma.');
  L('s-geral', 'extra', 'TOTVS (git.fluig.com)', PT, 'Exemplos', 'Projeto SAMPLES', 'https://git.fluig.com/projects/SAMPLES', 'Repositórios oficiais de exemplo.');
  L('s-projetos', 'extra', 'TOTVS (git.fluig.com)', PT, 'Formulário, zoom, eventos', 'SAMPLES / projetos', G + 'projetos/browse', 'Exemplos pontuais: zoom filtrado, pai-filho, anexo obrigatório.');
  L('s-proc', 'extra', 'TOTVS (git.fluig.com)', PT, 'Processos completos', 'SAMPLES / exemplos avançados de processos', G + 'exemplos-avancados-de-processos/browse', 'Processos inteiros com integração e mecanismo customizado.');
  L('s-style', 'extra', 'TOTVS (git.fluig.com)', PT, 'Style Guide na prática', 'SAMPLES / style-guide', G + 'style-guide/browse', 'Formulário, widget e workflow no padrão.');
  L('s-widgets', 'extra', 'TOTVS (git.fluig.com)', PT, 'Widgets', 'SAMPLES / widgets', G + 'widgets/browse', 'DataTable paginado, gráficos, upload no ECM.');
  L('s-datasets', 'extra', 'TOTVS (git.fluig.com)', PT, 'Datasets', 'SAMPLES / datasets', G + 'datasets/browse', 'Criação de documento, registro e consumo REST.');
  L('s-es6', 'extra', 'TOTVS (git.fluig.com)', PT, 'ES6 no servidor', 'SAMPLES / processo ES6 (Universo 2025)', G + 'exemplo-process-es6-universo-2025/browse', 'Para Fluig 2.0 ou superior.');
  L('vscode', 'tutorial', 'Comunidade Fluiggers (não é TOTVS)', PT, 'VS Code', 'Extensão Fluig para VS Code', 'https://github.com/fluiggers/fluig-vscode-extension', 'Snippets, criação e exportação de artefatos pelo VS Code.');
  L('dts', 'tutorial', 'Comunidade Fluiggers', PT, 'Autocomplete', 'Tipagens fluig.d.ts', 'https://github.com/fluiggers/fluig-declaration-type', 'Autocomplete de hAPI, DatasetFactory e FLUIGC. Incompleta, segundo o autor.');
  L('forum', 'discussao', 'Comunidade Fluiggers', PT, 'Fórum', 'Fórum Fluiggers', 'https://fluiggers.com.br/', 'Dúvidas reais e problemas de versão. Confirme sempre na documentação.');
  L('mdn', 'extra', 'MDN', PT, 'JavaScript', 'Guia de JavaScript', 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide', 'Referência de JavaScript genérico (não de Fluig).');
  L('mdn-web', 'extra', 'MDN', 'Português/Inglês', 'HTML e CSS', 'Aprenda desenvolvimento web', 'https://developer.mozilla.org/pt-BR/docs/Learn_web_development', 'Base de HTML e CSS.');
  L('poui', 'extra', 'TOTVS', PT, 'Angular', 'PO UI', 'https://po-ui.io/', 'Componentes Angular usados em widgets modernas.');
  L('v-zoom', 'video', 'WeePulse', PT, 'Zoom com dataset', 'CRM Academy #02: campo zoom com dataset customizado', Y + 'BlUpcpOoIvU', 'Mostra o dataset alimentando um campo de formulário.');
  L('v-ds-criar', 'video', 'Elton Nicolau', PT, 'Criar datasets', 'Como criar Datasets no TOTVS Fluig', Y + '6CY0gjtfeQ8', 'Introdução prática a consulta e criação.');
  L('v-ds-tab', 'video', 'Jorge Brigliadori', PT, 'Dataset sobre tabelas', 'Crie Datasets que consultam dados das tabelas da plataforma', Y + 'CijN7w9KsD4', 'Para a aula de SQL. Compare com as regras do TDN.');
  L('v-ds-adv', 'video', 'Jorge Brigliadori', PT, 'Dataset avançado', 'Desenvolvimento de Datasets avançados (customizados)', Y + '2aP_1XexFnY', 'Reforça a estrutura do createDataset.');
  L('v-anexo', 'video', 'Bruno Gasparetto', PT, 'Anexos', 'Trabalhando com anexos de processo nos formulários', Y + 'pZgViYE4DA8', 'Útil no Projeto 02, quando o anexo é obrigatório.');
  L('v-export', 'video', 'Jorge Brigliadori', PT, 'Exportação', 'Como exportar formulários, processos, widgets e datasets (vídeo curto)', 'https://www.youtube.com/shorts/onfz8sCkyVo', 'Ver a exportação acontecendo.');
  L('v-meta', 'video', 'Sergio Machado', PT, 'Tabelas de formulários', 'Geração das tabelas meta lista de formulários', Y + 'CLeEvKn0Syo', 'Aprofundamento: como o formulário vira tabela.');
})();
