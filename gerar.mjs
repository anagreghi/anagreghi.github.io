// Grava o conteúdo de dados.js dentro do index.html e atualiza o sitemap.xml.
// Uso: node gerar.mjs
import { readFileSync, writeFileSync } from "node:fs";

const d = new Function(readFileSync("dados.js", "utf8") + "\nreturn DADOS;")();
const b = d.busca;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const pendente = (v) => !v || String(v).startsWith("TODO");
const iniciais = d.nome.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
const tags = (l) => `<ul class="tags">${l.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
const externo = 'target="_blank" rel="noopener"';

const pessoa = {
  "@type": "Person",
  "@id": b.endereco + "#pessoa",
  name: d.nome,
  jobTitle: d.cargo,
  description: d.resumo,
  url: b.endereco,
  address: { "@type": "PostalAddress", addressLocality: b.cidade, addressRegion: b.estado, addressCountry: "BR" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Tecnológica Federal do Paraná (UTFPR)" },
  knowsAbout: [...d.habilidades["Front-end"], ...d.habilidades["Back-end"]],
  sameAs: [d.contato.github, d.contato.linkedin].filter((v) => !pendente(v)),
};
const ld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": b.endereco + "#site", url: b.endereco, name: d.nome, inLanguage: "pt-BR" },
    { "@type": "ProfilePage", "@id": b.endereco + "#pagina", url: b.endereco, name: b.titulo, inLanguage: "pt-BR", mainEntity: { "@id": pessoa["@id"] } },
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
  <meta property="og:locale" content="pt_BR">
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
  avatar: d.foto ? `<img src="${esc(d.foto)}" alt="Foto de ${esc(d.nome)}">` : iniciais,
  sobreTexto: d.sobre.map((t) => `<p>${esc(t)}</p>`).join("\n"),
  habilidades: Object.entries(d.habilidades).map(([g, l]) => `<div><h3>${esc(g)}</h3>${tags(l)}</div>`).join("\n"),
  listaProjetos: d.projetos.map((p) => {
    const links = [
      !pendente(p.demo) && `<a href="${esc(p.demo)}" ${externo}>Ver online ↗</a>`,
      !pendente(p.codigo) && `<a href="${esc(p.codigo)}" ${externo}>Código ↗</a>`,
    ].filter(Boolean).join("");
    const img = p.imagem ? `<img class="card-img" src="${esc(p.imagem)}" alt="${esc(p.titulo)}" loading="lazy">` : `<div class="card-img">&lt;/&gt;</div>`;
    return `<article class="card revelar">${img}<div class="card-corpo"><h3>${esc(p.titulo)}</h3><p>${esc(p.descricao)}</p>${tags(p.tecnologias)}${links && `<div class="card-links">${links}</div>`}</div></article>`;
  }).join("\n"),
  listaExperiencia: d.experiencia.map((x) => `<li class="revelar"><span class="periodo">${esc(x.periodo)}</span><h3>${esc(x.cargo)} <span class="empresa">· ${esc(x.empresa)}</span></h3><p>${esc(x.descricao)}</p></li>`).join("\n"),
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

let html = readFileSync("index.html", "utf8");
for (const [id, valor] of Object.entries(partes)) {
  const alvo = new RegExp(`(<!-- gerado:${id} -->)[\\s\\S]*?(<!-- /gerado:${id} -->)`);
  if (!alvo.test(html)) throw new Error(`Marca "${id}" não encontrada no index.html`);
  html = html.replace(alvo, (_, a, z) => a + valor + z);
}
writeFileSync("index.html", html);

const hoje = new Date().toISOString().slice(0, 10);
const paginas = [""]; // ao criar uma página nova, inclua a pasta aqui, por exemplo "servicos/"
writeFileSync("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paginas.map((p) => `  <url><loc>${b.endereco}${p}</loc><lastmod>${hoje}</lastmod></url>`).join("\n")}
</urlset>
`);
console.log(`index.html e sitemap.xml atualizados (${d.projetos.length} projetos, ${paginas.length} página(s)).`);
