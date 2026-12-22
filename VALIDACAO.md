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
