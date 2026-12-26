// Grava o conteúdo de cada idioma (dados.js e en/dados.js) no index.html e no en/index.html, e atualiza o sitemap.xml.
// Também cria as páginas por tipo de cliente (servicos.js), uma pasta para cada.
// Uso: node gerar.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Cada idioma tem o seu arquivo de dados e a sua página.
// Partes que a página pode não ter (por exemplo, a seção de experiência foi tirada).
const OPCIONAIS = ["listaExperiencia", "servicos"];
const SERVICOS = new Function(readFileSync("servicos.js", "utf8") + "\nreturn SERVICOS;")();
// Páginas de público feitas à mão, com visual próprio: entram só nos links e no sitemap.
const PUBLICOS = [...SERVICOS, { pasta: "psicologos", menu: "Psicólogo" }];
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const RAIZ = "https://greghiapm.github.io/";
const IDIOMAS = [
  { idioma: "pt-BR", dados: "dados.js", html: "index.html", pasta: "" },
  { idioma: "en", dados: "en/dados.js", html: "en/index.html", pasta: "en/" },
];

function gerar(arqDados, arqHtml) {
  const d = new Function(readFileSync(arqDados, "utf8") + "\nreturn DADOS;")();
  const b = d.busca;
  const r = Object.assign({ verOnline: "Ver online ↗", codigo: "Código ↗", fotoDe: "Foto de" }, d.rotulos);
  const alternativas = IDIOMAS.map((i) => `<link rel="alternate" hreflang="${i.idioma}" href="${RAIZ}${i.pasta}">`).join("\n  ") +
    `\n  <link rel="alternate" hreflang="x-default" href="${RAIZ}">`;
  const pendente = (v) => !v || String(v).startsWith("TODO");
  const iniciais = d.nome.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
  const tags = (l) => `<ul class="tags">${l.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const externo = 'target="_blank" rel="noopener"';
  // "Nome · tipo de projeto": o nome vira o título do card e o tipo, a linha de baixo (igual ao script.js).
  const partesTitulo = (t) => { const i = t.indexOf(" · "); return i < 0 ? [t, ""] : [t.slice(0, i), t.slice(i + 3)]; };
  const ancora = (t) => "p-" + t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  // Demonstrações que rodam dentro do próprio site: as cinco primeiras vão para o palco da abertura.
  const noPalco = d.projetos.filter((p) => !pendente(p.demo) && !/^https?:/.test(p.demo)).slice(0, 5);

  const tec = d.tecnologias;
  const pessoa = {
    "@type": "Person",
    "@id": b.endereco + "#pessoa",
    name: d.nome,
    jobTitle: d.cargo,
    description: d.resumo,
    url: b.endereco,
    address: { "@type": "PostalAddress", addressLocality: b.cidade, addressRegion: b.estado, addressCountry: "BR" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Tecnológica Federal do Paraná (UTFPR)" },
    knowsAbout: [Object.values(d.habilidades)[0], d.tecnologias.principais].flat(),
    sameAs: [d.contato.github, d.contato.linkedin].filter((v) => !pendente(v)),
  };
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": b.endereco + "#site", url: b.endereco, name: d.nome, inLanguage: d.idioma },
      { "@type": "ProfilePage", "@id": b.endereco + "#pagina", url: b.endereco, name: b.titulo, inLanguage: d.idioma, mainEntity: { "@id": pessoa["@id"] } },
      pessoa,
    ],
  };

  const fone = (d.contato.telefone || "").replace(/\D/g, "");
  const c = d.contato;
  const zap = (texto) => `https://wa.me/55${fone}?text=${encodeURIComponent(texto)}`;
  const cartao = (p) => {
    const pedir = fone && p.modelo ? `<a class="btn btn-card" href="${esc(zap(d.mensagens.modelo.replace("{modelo}", p.modelo)))}" ${externo} aria-label="${esc(`${r.queroUm}: ${p.titulo}`)}">${esc(r.queroUm)}</a>` : "";
    const [nome, tipo] = partesTitulo(p.titulo);
    const link = (texto, url) => !pendente(url) && `<a href="${esc(url)}" ${externo}>${esc(texto)}</a>`;
    // nos destaques, só a demonstração: código e API ficam nos demais cards
    const extras = p.destaque ? [] : [link(r.codigo, p.codigo), ...(p.links || []).map((l) => link(l.texto, l.url))];
    const links = [link(r.verOnline, p.demo), ...extras].filter(Boolean).join("");
    const img = p.imagem ? `<img class="card-img" src="${esc(p.imagem)}" alt="" loading="lazy">` : `<div class="card-img sem-img" aria-hidden="true">${esc(nome)}</div>`;
    return `<article class="card" id="${ancora(p.titulo)}">${img}<div class="card-corpo"><h3>${esc(nome)}</h3>${tipo && `<p class="card-tipo">${esc(tipo)}</p>`}<p class="card-texto">${esc(p.descricao)}</p>${tags(p.tecnologias.slice(0, 3))}${links && `<div class="card-links">${links}</div>`}${pedir}${p.aviso ? `<small class="card-aviso">${esc(p.aviso)}</small>` : ""}</div></article>`;
  };
  const outros = d.projetos.filter((p) => !p.destaque);
  const partes = {
    head: `
  <title>${esc(b.titulo)}</title>
  <meta name="description" content="${esc(b.descricao)}">
  <link rel="canonical" href="${b.endereco}">
  <meta property="og:type" content="profile">
  <meta property="og:locale" content="${d.idioma === "en" ? "en_US" : "pt_BR"}">
  ${alternativas}
  <meta property="og:url" content="${b.endereco}">
  <meta property="og:title" content="${esc(b.titulo)}">
  <meta property="og:description" content="${esc(b.descricao)}">
  <meta property="og:image" content="${RAIZ}assets/compartilhar.png">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
  `,
    logo: `${iniciais}<span>.</span>`,
    nome: esc(d.nome),
    cargo: esc(d.oferta),
    chamada: esc(d.chamada),
    palcoAbas: noPalco.map((p, i) => `<a href="${esc(p.demo)}" data-img="${esc(p.imagem || "")}"${i ? "" : ' aria-current="true"'}>${esc(partesTitulo(p.titulo)[0])}</a>`).join(""),
    palcoPoster: noPalco[0] && noPalco[0].imagem ? `<img src="${esc(noPalco[0].imagem)}" alt="">` : "",
    palcoLink: noPalco[0] ? esc(noPalco[0].demo) : "#projetos",
    zapTopo: fone ? `<a class="btn" href="${esc(zap(d.mensagens.geral))}" ${externo}>${d.idioma === "en" ? "Message me on WhatsApp" : "Falar no WhatsApp"}</a>` : "",
    resumo: esc(d.resumo),
    avatar: d.foto ? `<img src="${esc(d.foto)}" alt="${esc(r.fotoDe)} ${esc(d.nome)}">` : iniciais,
    sobreTexto: d.sobre.map((t) => `<p>${esc(t)}</p>`).join("\n"),
    habilidades: [
      ...Object.entries(d.habilidades).map(([g, l]) => `<div><h3>${esc(g)}</h3><ul class="itens">${l.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></div>`),
      `<div class="tec"><h3>${esc(tec.titulo)}</h3>${tags(tec.principais)}<details><summary>${esc(tec.verTodas)} (${[tec.principais, ...Object.values(tec.grupos)].flat().length})</summary>${Object.entries(tec.grupos).map(([g, l]) => `<h4>${esc(g)}</h4>${tags(l)}`).join("")}</details></div>`,
    ].join("\n"),
    listaProjetos: d.projetos.filter((p) => p.destaque).map(cartao).join("\n"),
    servicos: PUBLICOS.map((s) => `<a href="${s.pasta}/">${esc(s.menu)}</a>`).join(""),
    maisProjetos: `${esc(r.maisProjetos)} (${outros.length})`,
    listaOutros: outros.map(cartao).join("\n"),
    listaExperiencia: d.experiencia.map((x) => `<li class="revelar"><span class="periodo">${esc(x.periodo)}</span><h3>${esc(x.cargo)}${x.empresa ? ` <span class="empresa">· ${esc(x.empresa)}</span>` : ""}</h3><p>${esc(x.descricao)}</p></li>`).join("\n"),
    listaContato: [
      fone && `<a class="btn" href="${esc(zap(d.mensagens.geral))}" ${externo}>WhatsApp</a>`,
      fone && `<a class="btn btn-sec" href="tel:+55${fone}">${esc(c.telefone)}</a>`,
      !pendente(c.email) && `<a class="btn btn-sec" href="mailto:${esc(c.email)}">E-mail</a>`,
      !pendente(c.github) && `<a class="btn btn-sec" href="${esc(c.github)}" ${externo}>GitHub</a>`,
      !pendente(c.linkedin) && `<a class="btn btn-sec" href="${esc(c.linkedin)}" ${externo}>LinkedIn</a>`,
    ].filter(Boolean).join("\n"),
    ano: new Date().getFullYear(),
    nomeRodape: esc(d.nome),
  };

  let html = readFileSync(arqHtml, "utf8");
  for (const [id, valor] of Object.entries(partes)) {
    const alvo = new RegExp(`(<!-- gerado:${id} -->)[\\s\\S]*?(<!-- /gerado:${id} -->)`);
    if (!alvo.test(html) && OPCIONAIS.includes(id)) continue; // seção removida da página
    if (!alvo.test(html)) throw new Error(`Marca "${id}" não encontrada no index.html`);
    html = html.replace(alvo, (_, a, z) => a + valor + z);
  }
  writeFileSync(arqHtml, html);
  return d;
}

// Página por tipo de cliente: mesmo visual do portfólio, sem depender do script.js.
function gerarServico(s, d) {
  const url = `${RAIZ}${s.pasta}/`;
  const zap = esc(`https://wa.me/55${d.contato.telefone.replace(/\D/g, "")}?text=${encodeURIComponent(s.mensagem)}`);
  const externo = 'target="_blank" rel="noopener"';
  const ld = {
    "@context": "https://schema.org", "@type": "Service", name: s.chamada, description: s.descricao, url,
    areaServed: { "@type": "Country", name: "Brasil" },
    provider: { "@type": "Person", "@id": `${RAIZ}#pessoa`, name: d.nome, url: RAIZ },
  };
  mkdirSync(s.pasta, { recursive: true });
  writeFileSync(`${s.pasta}/index.html`, `<!DOCTYPE html>
<!-- Gerado por gerar.mjs a partir de servicos.js. Não edite aqui. -->
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(s.titulo)}</title>
  <meta name="description" content="${esc(s.descricao)}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(s.titulo)}">
  <meta property="og:description" content="${esc(s.descricao)}">
  <meta property="og:image" content="${RAIZ}${s.previa}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>💻</text></svg>">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400..800&family=Unbounded:wght@500..800&display=swap">
  <link rel="stylesheet" href="../style.css">
  <script>
    (function () {
      var t = null;
      try { t = localStorage.getItem("tema"); } catch (e) {}
      document.documentElement.dataset.tema = t || (matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro");
    })();
  </script>
</head>
<body class="pagina-servico">
  <header class="topo">
    <nav class="container nav" aria-label="Principal">
      <a href="../" class="logo-nome">Ana Paula Greghi</a>
      <a href="../#projetos" class="volta">Todos os modelos</a>
    </nav>
  </header>
  <main>
    <section class="container sv-topo">
      <div>
        <h1>${esc(s.chamada)}</h1>
        <p class="resumo">${esc(s.resumo)}</p>
        <div class="acoes">
          <a class="btn" href="${zap}" ${externo}>Pedir orçamento no WhatsApp</a>
          <a class="btn btn-sec" href="../${s.demo}" ${externo}>Testar o modelo</a>
        </div>
      </div>
      <figure>
        <a href="../${s.demo}" ${externo}><img src="../${s.imagem}" alt="${esc(s.alt)}" width="1200" height="${s.altura || 800}"></a>
        <figcaption>${esc(s.nomeDemo)} é um negócio fictício, criado para você testar.</figcaption>
      </figure>
    </section>

    <section class="container secao">
      <h2 class="titulo">${esc(s.tituloItens)}</h2>
      <dl class="sv-itens">${s.itens.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl>
    </section>

    <section class="container secao sv-duas">
      <div>
        <h2 class="titulo">Como funciona</h2>
        <ol class="sv-passos">
          <li>Você me conta pelo WhatsApp como o seu negócio atende hoje.</li>
          <li>Eu mando a proposta por escrito, com o que está incluído, o prazo e o valor.</li>
          <li>Você acompanha o site em um link de teste e pede os ajustes.</li>
          <li>Com a sua aprovação, o site vai ao ar.</li>
        </ol>
      </div>
      <div>
        <h2 class="titulo">O que eu preciso de você</h2>
        <ul class="sv-lista">${s.preciso.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
        <p class="sv-nota">Não tem tudo? Começamos com o que houver.</p>
      </div>
    </section>

    <section class="container secao">
      <h2 class="titulo">Dúvidas comuns</h2>
      <div class="sv-perguntas">${s.perguntas.map(([a, b]) => `<details><summary>${esc(a)}</summary><p>${esc(b)}</p></details>`).join("")}</div>
    </section>

    <section class="container secao contato">
      <h2 class="titulo">Quer um assim para o seu negócio?</h2>
      <p>${esc(d.nome)}, engenheira de software formada pela UTFPR. Atendimento remoto, a partir de Piraju (SP).</p>
      <div class="acoes centro"><a class="btn" href="${zap}" ${externo}>Pedir orçamento no WhatsApp</a></div>
      <p class="sv-outros">Veja também: ${PUBLICOS.filter((o) => o !== s).map((o) => `<a href="../${o.pasta}/">${esc(o.menu)}</a>`).join("")}<a href="../#projetos">Outros modelos</a></p>
    </section>
  </main>
  <footer class="rodape"><p>© ${new Date().getFullYear()} ${esc(d.nome)}</p></footer>
</body>
</html>
`);
}

const gerados = IDIOMAS.map((i) => gerar(i.dados, i.html));
SERVICOS.forEach((s) => gerarServico(s, gerados[0]));
const hoje = new Date().toISOString().slice(0, 10);
const paginas = [...IDIOMAS.map((i) => i.pasta), ...PUBLICOS.map((s) => `${s.pasta}/`)];
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.map((p) => `  <url><loc>${RAIZ}${p}</loc><lastmod>${hoje}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log(`index.html e sitemap.xml atualizados (${gerados[0].projetos.length} projetos, ${paginas.length} página(s)).`);
