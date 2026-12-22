# Como publicar no GitHub Pages

Guia para quem mantém o repositório. Rode os comandos dentro da pasta do projeto.

## Antes: confira

- `meu-progresso/progresso.js` é o **seu** progresso. O `.gitignore` já o deixa de fora. **Não envie arquivos arrastando pelo site do GitHub**: esse caminho ignora o `.gitignore`.
- As capturas em `assets/screenshots` são de produtos da TOTVS e ficarão públicas.
- Cada commit publica o e-mail configurado no Git. Para não expor o seu, use o endereço `noreply` mostrado em **GitHub → Settings → Emails**.

## 1. Criar o repositório
No GitHub, crie um repositório **público** chamado `dre-dev-training-fluig`, vazio (sem README).

## 2. Conferir o link
O `README.md` já aponta para `https://souzaandre0408.github.io/dre-dev-training-fluig/`. Se usar outro nome de repositório, ajuste as duas ocorrências.

## 3. Enviar

```powershell
git init -b main
```

```powershell
git add .
```

Confira a lista. **`progresso.js` não pode aparecer:**

```powershell
git status
```

```powershell
git commit -m "DRE.dev Training Fluig"
```

```powershell
git remote add origin https://github.com/SouzaAndre0408/dre-dev-training-fluig.git
```

```powershell
git push -u origin main
```

## 4. Ligar o Pages
No repositório: **Settings → Pages → Build and deployment → Deploy from a branch**, branch `main`, pasta `/ (root)`, **Save**. Em alguns minutos o link fica no ar.

## Atualizar depois

```powershell
git add .
```

```powershell
git commit -m "Atualização"
```

```powershell
git push
```

Quem já usa o link mantém o progresso, porque ele fica no navegador de cada um.
