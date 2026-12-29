# Validação (21/12/2026)

| Pedido | O que foi feito | Como foi conferido | Situação |
|---|---|---|---|
| Caixas coladas e visual | Ritmo único de espaçamento (`polish.css`) | Detector automático em 61 telas, a 1013 e 375 px, mais capturas de algumas telas | Feito; a olho, só algumas telas foram vistas |
| Marca DRE.dev | Logo, ícone da aba, menu, título | Captura de tela | Feito |
| Continuar de onde parou | Tela, rolagem, alternativas marcadas | `file://` no Edge: fechar e reabrir | Testado |
| Salvar sem clicar | `ABRIR-TRAINING.cmd` + servidor local | PowerShell 5.1 + Edge oculto: gravar, fechar, navegador novo, pasta nova, gravação indevida recusada | Testado; o duplo clique no atalho não foi |
| Aprender mais rápido | Modo Rápido como padrão | Troca de modo testada | Tempos são estimativa |
| Códigos mastigados | Onde roda, quem chama, o que é cada nome; blocos completos | Sintaxe de 47 blocos conferida | **Não executados em um servidor Fluig** |
| Erros comuns | 12 exemplos errado × certo | Telas abertas | Sintomas descritos, sem mensagens literais |
| Configuração, grupos, GED | 9 guias com capturas do LAB | Imagens carregam | Permissão de pasta e OAuth sem captura do LAB |
| Nada ficar para trás | Tela "O que falta" | Tela aberta | Feito |

## Para você conferir aula por aula

- [ ] A explicação faz sentido para quem nunca viu Fluig?
- [ ] O selo "onde roda" e "quem executa" está claro?
- [ ] O exercício guiado funciona no seu LAB, na sua versão?
- [ ] Os caminhos de menu batem com as suas telas?
- [ ] O tempo do modo Rápido é realista?

## Não testado

Firefox, Safari, celular real, leitor de tela, contraste das telas novas e auditoria completa de acessibilidade.

## Revisão de 22/12/2026

| Verificado | Como | Resultado |
|---|---|---|
| Conteúdo: 31 aulas, quizzes, links internos, sintaxe dos códigos, imagens | Script em Node | Sem problema |
| 40 links externos | Requisição HTTP | Todos responderam 200 |
| Contraste das cores de texto dos 9 temas | Cálculo WCAG (4,5:1) sobre a tabela de temas | Sem problema |
| Todas as telas, a 375 px | Navegador: erros de JavaScript e rolagem lateral | Sem problema |
| Favorito, concluir, quiz, checklist, desafio, nota, busca, backup | Navegador | Funcionando |
| Servidor local | Gravação em arquivo; gravação sem cabeçalho e fuga de pasta recusadas | Funcionando |

Corrigido: backup adulterado podia executar código na página; endereço incompleto travava o app; “Apagar meu progresso” fazia o tema voltar ao padrão.

Continua sem teste: Firefox, Safari, celular real, leitor de tela e execução dos códigos em um servidor Fluig.

## Revisão de 29/12/2026

| Verificado | Como | Resultado |
|---|---|---|
| Conteúdo | `node tools/validar.js` (também roda no GitHub a cada envio) | 33 aulas, 8 códigos e 43 links sem problema |
| Telas | 65 percorridas no navegador | Sem erro de JavaScript, página quebrada ou imagem faltando |
| Celular (375 px, emulado) | 51 telas medidas | A tela Códigos estourava 32 px: corrigida |
| Temas | Contraste em 4 telas, nos 9 temas | Só o traço do "Obtido" falhava: corrigido |
| Editor | Chave sobrando, sair e voltar, nas 15 aulas de JavaScript | Perdia o texto: corrigido e coberto pelo validador |
| Exercícios | Solução modelo nas 17 aulas com conferência | Todas passam |
| No Fluig (LAB) | Dataset de autoteste com as soluções das aulas de JavaScript | 39 de 39 casos; o servidor não tem `Intl`, por isso há a variante Rhino |
| Links externos | 32 endereços | Só `update.fluig.com` respondeu 403 a acesso automático; conferir no navegador |

### Desafio no LAB, executado em 29/12/2026 (Fluig 2.0.0, editor web)

| Passo | Resultado |
|---|---|
| Formulário, diagrama, gateway e publicação | Feitos pelo editor web; publicar já libera a versão |
| Regras da tela por atividade | Decisão oculta no Início, data obrigatória e depois desabilitada: funcionaram |
| Condição do gateway salva sem o campo | Erro “Não foi possível resolver as condições da atividade automática”; corrigido na versão 2 |
| Solicitação da versão 1 depois de publicar a 2 | Continuou na versão 1, com o mesmo erro |
| Aprovar e reprovar | Finalizaram pelas condições 1 e 2, com histórico |
| Reprovar sem justificativa | Passa: a validação da tela só olha o próprio campo |

Continua sem teste: Firefox, Safari, celular real, leitor de tela e eventos de formulário em código (`displayFields`, `validateForm`, `enableFields`) num processo real, que dependem do Eclipse com Fluig Studio.
