// Grava o conteúdo de cada idioma (dados.js e en/dados.js) no index.html e no en/index.html, e atualiza o sitemap.xml.
// Uso: node gerar.mjs
import { readFileSync, writeFileSync } from "node:fs";

// Cada idioma tem o seu arquivo de dados e a sua página.
// Partes que a página pode não ter (por exemplo, a seção de experiência foi tirada).
const OPCIONAIS = ["listaExperiencia"];
const RAIZ = "https://anagreghi.github.io/";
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
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const pendente = (v) => !v || String(v).startsWith("TODO");
  const iniciais = d.nome.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
  const tags = (l) => `<ul class="tags">${l.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  const externo = 'target="_blank" rel="noopener"';
  // "Nome · tipo de projeto": o nome vira o título do card e o tipo, a linha de baixo (igual ao script.js).
  const partesTitulo = (t) => { const i = t.indexOf(" · "); return i < 0 ? [t, ""] : [t.slice(0, i), t.slice(i + 3)]; };
  const ancora = (t) => "p-" + t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  // Demonstrações que rodam dentro do próprio site: as cinco primeiras vão para o palco da abertura.
  const noPalco = d.projetos.filter((p) => !pendente(p.demo) && !/^https?:/.test(p.demo)).slice(0, 5);

  const pessoa = {
    "@type": "Person",
    "@id": b.endereco + "#pessoa",
    name: d.nome,
    jobTitle: d.cargo,
    description: d.resumo,
    url: b.endereco,
    address: { "@type": "PostalAddress", addressLocality: b.cidade, addressRegion: b.estado, addressCountry: "BR" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Tecnológica Federal do Paraná (UTFPR)" },
    knowsAbout: Object.values(d.habilidades).slice(0, 2).flat(),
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
  <meta property="og:image" content="${b.endereco}assets/compartilhar.png">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
  `,
    logo: `${iniciais}<span>.</span>`,
    nome: esc(d.nome),
    cargo: esc(d.cargo),
    resumo: esc(d.resumo),
    avatar: d.foto ? `<img src="${esc(d.foto)}" alt="${esc(r.fotoDe)} ${esc(d.nome)}">` : iniciais,
    sobreTexto: d.sobre.map((t) => `<p>${esc(t)}</p>`).join("\n"),
    habilidades: Object.entries(d.habilidades).map(([g, l]) => `<div><h3>${esc(g)}</h3>${tags(l)}</div>`).join("\n"),
    palcoAbas: noPalco.map((p, i) => `<a href="${esc(p.demo)}" data-img="${esc(p.imagem || "")}"${i ? "" : ' aria-current="true"'}>${esc(partesTitulo(p.titulo)[0])}</a>`).join(""),
    palcoPoster: noPalco[0] && noPalco[0].imagem ? `<img src="${esc(noPalco[0].imagem)}" alt="">` : "",
    palcoLink: noPalco[0] ? esc(noPalco[0].demo) : "#projetos",
    listaProjetos: d.projetos.map((p) => {
      const [nome, tipo] = partesTitulo(p.titulo);
      const links = [
        !pendente(p.demo) && `<a href="${esc(p.demo)}" ${externo}>${esc(r.verOnline)}</a>`,
        !pendente(p.codigo) && `<a href="${esc(p.codigo)}" ${externo}>${esc(r.codigo)}</a>`,
      ].filter(Boolean).join("");
      const img = p.imagem ? `<img class="card-img" src="${esc(p.imagem)}" alt="" loading="lazy">` : `<div class="card-img sem-img" aria-hidden="true">${esc(nome)}</div>`;
      return `<article class="card" id="${ancora(p.titulo)}">${img}<div class="card-corpo"><h3>${esc(nome)}</h3>${tipo && `<p class="card-tipo">${esc(tipo)}</p>`}<p class="card-texto">${esc(p.descricao)}</p>${tags(p.tecnologias)}${links && `<div class="card-links">${links}</div>`}</div></article>`;
    }).join("\n"),
    listaExperiencia: d.experiencia.map((x) => `<li><span class="periodo">${esc(x.periodo)}</span><h3>${esc(x.cargo)}${x.empresa ? ` <span class="empresa">· ${esc(x.empresa)}</span>` : ""}</h3><p>${esc(x.descricao)}</p></li>`).join("\n"),
    listaContato: [
      fone && `<a class="btn" href="https://wa.me/55${fone}" ${externo}>WhatsApp</a>`,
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

const gerados = IDIOMAS.map((i) => gerar(i.dados, i.html));
const hoje = new Date().toISOString().slice(0, 10);
const paginas = IDIOMAS.map((i) => i.pasta); // ao criar uma página nova, inclua a pasta aqui, por exemplo "servicos/"
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.map((p) => `  <url><loc>${RAIZ}${p}</loc><lastmod>${hoje}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log(`index.html e sitemap.xml atualizados (${gerados[0].projetos.length} projetos, ${paginas.length} página(s)).`);
