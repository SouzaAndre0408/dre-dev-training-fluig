# DRE.dev · Training Fluig

Plataforma gratuita para estudar **TOTVS Fluig** do zero até temas avançados: 33 aulas, 3 projetos práticos, avaliações, biblioteca de códigos, caderno, favoritos e conquistas.

## 👉 [Abrir no navegador](https://souzaandre0408.github.io/dre-dev-training-fluig/)

Não precisa instalar nada nem criar conta.

> **Não existe banco de dados, cadastro ou login.** O seu progresso fica salvo **somente no seu navegador** (ou na sua pasta, se você rodar no computador). Ninguém mais vê o seu progresso, e você não vê o de ninguém.

> Projeto pessoal de estudo, **não oficial** e sem vínculo com a TOTVS. TOTVS e Fluig são marcas da TOTVS. As capturas de telas do produto pertencem à TOTVS e aparecem só para fins didáticos.

---

## Como é o projeto

### Dashboard
Próxima aula, indicadores, ritmo dos últimos 14 dias e progresso de cada módulo.

![Dashboard](docs/prints/dashboard.jpg)

### Minha trilha
Os três níveis, cada um com a sua cor.

![Minha trilha](docs/prints/trilha.jpg)

### Aula
Objetivo, explicação curta, ilustração e código comentado, dizendo **onde o código roda** e **quem executa**.

| Explicação | Código comentado |
|---|---|
| ![Aula](docs/prints/aula.jpg) | ![Código](docs/prints/codigo.jpg) |

### Configurações dentro do Fluig e conquistas

| Passo a passo com capturas | Conquistas |
|---|---|
| ![Configurar](docs/prints/configurar.jpg) | ![Conquistas](docs/prints/conquistas.jpg) |

### Nove temas, claros e escuros

| Escolha do tema | Tema claro (Sakura) | No celular |
|---|---|---|
| ![Temas](docs/prints/temas.jpg) | ![Tema claro](docs/prints/claro.jpg) | <img src="docs/prints/celular.jpg" alt="Versão de celular" width="200"> |

*Os prints usam um progresso de exemplo.*

---

## Como usar

### Opção 1: no navegador (mais fácil)

Abra o [link](https://souzaandre0408.github.io/dre-dev-training-fluig/) e estude. Volte pelo **mesmo navegador, no mesmo aparelho**, e tudo estará onde você parou.

### Opção 2: no seu computador

1. Nesta página do GitHub, clique em **Code → Download ZIP**.
2. **Extraia o ZIP inteiro** em uma pasta (não abra de dentro do ZIP).
3. **Windows:** dê dois cliques em `ABRIR-TRAINING.cmd`. Se o Windows avisar que o arquivo veio da internet, clique em **Mais informações → Executar assim mesmo**.
4. **Mac ou Linux:** dê dois cliques em `index.html`.

Depois de baixado, funciona sem internet. Só os links de documentação precisam de conexão.

O `ABRIR-TRAINING.cmd` liga um pequeno servidor que atende apenas o seu computador, grava o progresso em `meu-progresso/progresso.js` e se desliga após 2 horas sem uso.

### Onde o progresso fica

| Como você abriu | Onde é salvo | Atenção |
|---|---|---|
| Pelo link | Neste navegador | Limpar os dados do navegador ou usar janela anônima apaga |
| `ABRIR-TRAINING.cmd` | Pasta `meu-progresso` e navegador | Para mudar de computador, leve a pasta inteira |
| `index.html` direto | Neste navegador | Mesmo cuidado do link |

**Faça backup:** em **Configurações → Exportar backup (.json)**. Para continuar em outro aparelho, abra a plataforma lá e use **Importar backup**.

---

## Como estudar

### Antes de começar
1. No Dashboard, clique em **Como posso te chamar?**.
2. Consiga um ambiente Fluig para praticar (um LAB ou ambiente de testes). **Nunca pratique em produção.** A plataforma não executa código no Fluig: ela ensina, simula alguns exercícios e você testa no seu ambiente.
3. Na aula **Ambiente: Eclipse, VS Code e o Fluig LAB**, descubra a versão do seu Fluig e anote em **Configurações**.

### O ciclo de cada aula
1. **Objetivo:** saiba o que vai conseguir fazer no fim.
2. **Entenda e Veja:** explicação curta e um desenho.
3. **Código comentado:** leia as observações antes de copiar. Repare onde o arquivo fica e quem o chama.
4. **Exercício guiado no LAB:** faça no seu ambiente, digitando o código.
5. **Fixação:** responda o questionário (é preciso 70% ou mais para concluir a aula).
6. **Desafio individual:** nas aulas de código, escreva no editor e clique em **Executar testes**. Se passar, o desafio é registrado e aparece **Como poderia ter ficado**; se não passar, dá para ajustar ou pedir a solução (conta como com ajuda). Nas aulas de configuração, teste no ambiente, marque os itens e descreva o que fez.
7. **Aprofundar:** situação real, erros comuns e links.
8. **Concluir aula:** só quando conseguir explicar o que fez.

Há dois ritmos, escolhidos no alto da aula: **Rápido** (o essencial; o resto fica em Aprofundar) e **Completo** (todas as seções). Os tempos mostrados são estimativas.

### Conferência automática
As aulas com código (HTML, JavaScript e SQL) têm um editor com conferência. É uma **simulação** no navegador (em HTML e SQL, confere só a estrutura); passar nela não dispensa testar no Fluig.

### Uma rotina que funciona
- **Sessões curtas e frequentes:** uma ou duas aulas por dia valem mais que uma maratona.
- **Tente antes de ver a resposta:** abra as dicas uma de cada vez. A solução abre quando o código passa ou a entrega é feita; em **Ver a solução** ela abre antes, e o desafio conta como feito com ajuda (menos XP).
- **Anote com as suas palavras** no caderno da aula.
- **Favorite** o que vai consultar de novo.
- **Revise o que ficou para trás** na tela **O que falta**.
- **Refaça o que errou:** a tela **Revisão** traz de volta as perguntas erradas dos quizzes no dia seguinte, depois 3 e 7 dias após cada acerto. Cada aula concluída também volta com uma pergunta uma semana depois.
- **Ache o erro:** 8 códigos com defeitos comuns no Fluig, para consertar com a mesma conferência automática.
- **Desafio no LAB:** em **Projetos práticos**, um fluxo completo, do formulário à solicitação aprovada e reprovada.
- **Travou?** Veja **Erros comuns** e as aulas de depuração.

### A trilha

| Nível | Assuntos | Aulas | Projeto ao final |
|---|---|---|---|
| 🟢 **Junior** | Plataforma, base web, formulários, processos | 14 | Solicitação interna de equipamento |
| 🔵 **Pleno** | Datasets, regras e permissões, integrações, widgets e depuração | 13 | Compras com alçada e regras |
| 🌸 **Sênior** | Arquitetura, ciclo de vida e diagnóstico | 6 | Reembolso corporativo modular |

A leitura é livre, mas avançar tem regra: **para concluir uma aula**, é preciso acertar 70% no quiz dela (com 3 perguntas, as 3; dá para refazer quantas vezes quiser). Vale a correção mais recente: clicar em **Refazer**, errar de novo ou desmarcar a aula pede o quiz outra vez. O quiz **não mostra a resposta certa**: quem erra relê a explicação e tenta de novo. **Para concluir aulas do Pleno e do Sênior**, é preciso ser aprovada na avaliação dos níveis anteriores. Cada nível fecha com um projeto e uma avaliação (teoria 30% e prática 70%; aprovação com nota 70 e pelo menos 70% na teoria). A prática é uma **autoavaliação** guiada, então vale pedir a alguém experiente para revisar. O nível Sênior é um exercício de maturidade técnica, não uma certificação.

### XP
Concluir aula: 10 · passar no questionário: 40 · desafio: 60 (+20 sem ajuda) · projeto: 300 · avaliação aprovada: 200.

---

## Personalizar
- **Temas:** Configurações → Tema.
- **Animações:** se o seu sistema está com as animações desligadas, o app fica parado. Para ligar só nele: **Configurações → Animações → Sempre ligadas**.

## Perguntas frequentes

**Preciso pagar ou me cadastrar?** Não.

**Meus dados são enviados para algum lugar?** O app não tem servidor próprio nem banco de dados e não envia o seu progresso. Quem hospeda o site (o GitHub Pages) registra acessos, como qualquer site.

**Perdi o progresso.** Sem um backup exportado ou a pasta `meu-progresso`, não há como recuperar.

**Funciona no celular?** A tela se adapta, mas o progresso do celular é separado do computador. Para praticar no Fluig, use um computador.

## Limitações
- Os códigos tiveram a sintaxe conferida, mas **não foram executados em um servidor Fluig**. Teste no seu ambiente antes de reutilizar.
- Os códigos usam ES5, porque o ES6 em processo e dataset exige Fluig 2.0 ou superior.
- As capturas são de dezembro de 2026; outras versões podem ter telas diferentes.
- Não houve auditoria completa de acessibilidade nem teste com leitor de tela, Firefox ou Safari.

## Para quem quer contribuir

- **Achou um erro?** No fim de cada aula há o botão **Encontrou um erro?**, que abre um aviso no GitHub.
- **Antes de enviar mudanças**, rode `node tools/validar.js`. Para o git conferir sozinho antes de cada envio: `git config core.hooksPath .githooks`. O GitHub também roda a validação a cada envio.
- **Testar no Fluig:** `node tools/gerar-autoteste.js` gera `tools/ds_academy_autoteste.js`, um dataset que roda as soluções de servidor dentro do Fluig, com imitações. Use só em um servidor de testes seu; ele não substitui o teste com formulário e processo reais.

Site estático: HTML, CSS e JavaScript, sem build e sem dependências.

```
index.html
assets/css          temas, estilo e efeitos
assets/js           armazenamento, progresso, quizzes, busca e telas
assets/screenshots  capturas usadas nas aulas
content/            aulas, projetos e referências
app/servidor.ps1    servidor local opcional (Windows)
meu-progresso/      seu progresso (não vai para o GitHub)
```

Para adicionar uma aula, copie um bloco `FA.lesson({...})` em `content/`, troque o `id` e ajuste os campos. Um arquivo novo precisa de uma linha `<script>` no `index.html`. Os temas ficam na tabela de `assets/js/themes.js`.

---

Desenvolvido por **André Souza (DRE.dev)**.
