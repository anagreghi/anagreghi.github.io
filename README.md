# Portfólio

Site pessoal estático (HTML + CSS + JavaScript puro, sem build), publicado no GitHub Pages.

**Ver online:** https://anagreghi.github.io

## Editar o conteúdo
Tudo fica em **`dados.js`** (português) e **`en/dados.js`** (inglês): nome, textos, habilidades, projetos, experiência e contatos.
Ao mudar um, mude o outro também. A versão em inglês fica em `/en/` e as duas páginas têm o botão PT/EN no menu.
Itens com `TODO` ainda precisam ser preenchidos. Links vazios não aparecem na página.
Depois de editar, rode `node gerar.mjs`. Ele grava o conteúdo dentro do `index.html`, para o Google e as IAs lerem sem
executar JavaScript, e atualiza o `sitemap.xml`. O `index.html` é gerado: não edite os trechos entre `<!-- gerado -->`.
Imagens (foto, prints dos projetos, currículo em PDF) vão na pasta `assets/`.
Os sites de demonstração ficam em `projetos/<nome>/index.html`; o card de cada um aponta para lá em `demo`.

## Ver no computador
Abra o `index.html` com dois cliques no navegador.

## Publicar no GitHub Pages (grátis)
1. Crie uma conta em https://github.com.
2. Crie um repositório **público** com o nome exato `SEU-USUARIO.github.io`.
3. Nesta pasta:
   ```bash
   git init -b main
   git add .
   git commit -m "feat(portfolio): versão inicial do portfólio"
   git remote add origin https://github.com/SEU-USUARIO/SEU-USUARIO.github.io.git
   git push -u origin main
   ```
4. No repositório: **Settings → Pages → Branch: main / (root) → Save**.
5. Em 1 a 2 minutos o site fica em `https://SEU-USUARIO.github.io`.

Para atualizar depois: edite, `git add .`, `git commit -m "..."`, `git push`.
