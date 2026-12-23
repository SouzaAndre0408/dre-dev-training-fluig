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
