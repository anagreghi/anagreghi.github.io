# Portfólio

Site pessoal estático (HTML + CSS + JavaScript puro, sem build), publicado no GitHub Pages.

**Ver online:** https://greghiapm.github.io

## Editar o conteúdo
Tudo fica em **`dados.js`** (português) e **`en/dados.js`** (inglês): nome, textos, habilidades, projetos, experiência e contatos.
Ao mudar um, mude o outro também. A versão em inglês fica em `/en/` e as duas páginas têm o botão PT/EN no menu.
Itens com `TODO` ainda precisam ser preenchidos. Links vazios não aparecem na página.
Depois de editar, rode `node gerar.mjs`. Ele grava o conteúdo dentro do `index.html`, para o Google e as IAs lerem sem
executar JavaScript, e atualiza o `sitemap.xml`. O `index.html` é gerado: não edite os trechos entre `<!-- gerado -->`.
Imagens (foto, prints dos projetos, currículo em PDF) vão na pasta `assets/`.
As páginas por tipo de cliente (`site-para-pousada/`, `site-para-advogado/`, `agenda-para-bar/`) saem do **`servicos.js`**.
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

## Segurança das demonstrações com login
As demos com login ou acesso restrito (`projetos/cafe`, `projetos/curso`, `projetos/morada-serra` e o PIN do painel em
`projetos/delivery`) usam o mesmo arquivo `projetos/comum/seguranca.js`. Tudo roda só no navegador e os dados ficam no
`localStorage` de quem visita.

**O que vale na demonstração**
- Senha guardada só como hash PBKDF2-SHA256 com 600.000 iterações e salt aleatório de 16 bytes (WebCrypto). Contas criadas
  antes, com o SHA-256 antigo, migram sozinhas no próximo login certo.
- Senha nova com 15 a 128 caracteres, sem exigir maiúscula, número ou símbolo e sem troca periódica. Um medidor mostra o tamanho.
- Senha nova (cadastro, troca e recuperação) conferida no Have I Been Pwned pela API de faixa: só os 5 primeiros caracteres
  do SHA-1 saem do navegador, com `Add-Padding`. Se a consulta falhar, a senha é aceita e a pessoa é avisada.
- 5 tentativas erradas na mesma conta bloqueiam por 5 minutos; a mensagem é a mesma para e-mail inexistente e senha errada,
  e a recuperação de senha não revela se o e-mail tem conta.
- Sessão expira com 15 minutos parada ou 12 horas no total. Trocar senha ou e-mail e exportar CSV com dados de clientes pedem
  a senha de novo se o último login tiver mais de 10 minutos.
- Eventos de segurança (login, falha, bloqueio, troca de senha, exportação) num registro só de inclusão, encadeado por hash,
  sem senha e sem e-mail em texto.
- CSP em `<meta>` sem `unsafe-inline` (nem em script nem em estilo), `Referrer-Policy` e escape de todo texto digitado.
- As senhas de demonstração mostradas nas páginas são públicas de propósito.

**Limites (o que valeria em produção e não cabe aqui)**
- Passkey (WebAuthn) como entrada principal precisa de servidor para guardar a chave pública e conferir o desafio; sem servidor
  não há como fazer com segurança, por isso não está nas demos.
- Bloqueio por IP, permissão conferida no servidor por requisição, cookie `__Host-` HttpOnly, "encerrar todas as sessões",
  backup e log protegido de verdade dependem de servidor. Aqui quem visita pode apagar ou editar o próprio `localStorage`.
- `frame-ancestors`, HSTS e `X-Content-Type-Options` só funcionam como cabeçalho HTTP, e o GitHub Pages não deixa configurar
  cabeçalhos; a CSP em `<meta>` cobre o resto.
- O PIN do painel da cozinha (6 dígitos) destrava um terminal compartilhado; em produção cada pessoa teria login próprio.
