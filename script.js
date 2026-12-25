// Monta a página a partir de DADOS (dados.js). Não precisa editar este arquivo.

const $ = (id) => document.getElementById(id);

function el(tag, props = {}, filhos = []) {
  const e = document.createElement(tag);
  Object.assign(e, props);
  for (const f of [].concat(filhos)) if (f != null) e.append(f);
  return e;
}

const pendente = (v) => !v || String(v).startsWith("TODO");

function iniciais(nome) {
  return nome.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
}

function montar(d) {
  const r = Object.assign({ verOnline: "Ver online ↗", codigo: "Código ↗", fotoDe: "Foto de" }, d.rotulos);
  // O HTML já vem pronto do gerar.mjs; aqui ele é refeito para refletir o dados.js atual.
  ["logo", "avatar", "sobreTexto", "habilidades", "listaProjetos", "listaOutros", "listaExperiencia", "listaContato"]
    .forEach((id) => $(id) && $(id).replaceChildren());
  $("logo").append(iniciais(d.nome), el("span", { textContent: "." }));
  $("nome").textContent = d.nome;
  $("chamada").textContent = d.chamada;
  $("resumo").textContent = d.resumo;
  $("nomeRodape").textContent = d.nome;
  $("ano").textContent = new Date().getFullYear();

  if (d.foto) $("avatar").append(el("img", { src: d.foto, alt: `${r.fotoDe} ${d.nome}` }));
  else $("avatar").textContent = iniciais(d.nome);

  if (d.curriculo) { $("cv").href = d.curriculo; $("cv").hidden = false; }

  // sobre
  d.sobre.forEach((t) => $("sobreTexto").append(el("p", { textContent: t })));
  for (const [grupo, itens] of Object.entries(d.habilidades)) {
    $("habilidades").append(
      el("div", {}, [
        el("h3", { textContent: grupo }),
        el("ul", { className: "tags" }, itens.map((i) => el("li", { textContent: i }))),
      ])
    );
  }

  const fone = (d.contato.telefone || "").replace(/\D/g, ""); // só dígitos, com DDD
  const zap = (texto) => `https://wa.me/55${fone}?text=${encodeURIComponent(texto)}`;

  // projetos
  d.projetos.forEach((p) => {
    const imagem = p.imagem
      ? el("img", { className: "card-img", src: p.imagem, alt: p.titulo, loading: "lazy" })
      : el("div", { className: "card-img", textContent: "</>" });
    const links = [];
    if (!pendente(p.demo)) links.push(el("a", { href: p.demo, target: "_blank", rel: "noopener", textContent: r.verOnline }));
    if (!pendente(p.codigo)) links.push(el("a", { href: p.codigo, target: "_blank", rel: "noopener", textContent: r.codigo }));
    (p.links || []).forEach((l) => links.push(el("a", { href: l.url, target: "_blank", rel: "noopener", textContent: l.texto })));
    $(p.destaque ? "listaProjetos" : "listaOutros").append(
      el("article", { className: "card revelar" }, [
        imagem,
        el("div", { className: "card-corpo" }, [
          el("h3", { textContent: p.titulo }),
          el("p", { textContent: p.descricao }),
          el("ul", { className: "tags" }, p.tecnologias.map((t) => el("li", { textContent: t }))),
          links.length ? el("div", { className: "card-links" }, links) : null,
          fone && p.modelo ? el("a", {
            className: "btn btn-card", href: zap(d.mensagens.modelo.replace("{modelo}", p.modelo)), target: "_blank", rel: "noopener",
            textContent: r.queroUm, ariaLabel: `${r.queroUm}: ${p.titulo}`,
          }) : null,
          p.aviso ? el("small", { className: "card-aviso", textContent: p.aviso }) : null,
        ]),
      ])
    );
  });

  $("maisProjetos").textContent = `${r.maisProjetos} (${d.projetos.filter((p) => !p.destaque).length})`;

  // experiência
  if ($("listaExperiencia")) d.experiencia.forEach((x) => {
    $("listaExperiencia").append(
      el("li", { className: "revelar" }, [
        el("span", { className: "periodo", textContent: x.periodo }),
        el("h3", {}, [x.cargo, x.empresa ? el("span", { className: "empresa", textContent: " · " + x.empresa }) : null]),
        el("p", { textContent: x.descricao }),
      ])
    );
  });

  // contato
  const c = d.contato;
  const contatos = [
    fone && el("a", { className: "btn", href: zap(d.mensagens.geral), target: "_blank", rel: "noopener", textContent: "WhatsApp" }),
    fone && el("a", { className: "btn btn-sec", href: "tel:+55" + fone, textContent: c.telefone }),
    !pendente(c.email) && el("a", { className: "btn btn-sec", href: "mailto:" + c.email, textContent: "E-mail" }),
    !pendente(c.github) && el("a", { className: "btn btn-sec", href: c.github, target: "_blank", rel: "noopener", textContent: "GitHub" }),
    !pendente(c.linkedin) && el("a", { className: "btn btn-sec", href: c.linkedin, target: "_blank", rel: "noopener", textContent: "LinkedIn" }),
  ].filter(Boolean);
  $("listaContato").append(...contatos);
}

function interacoes() {
  // tema
  const marcarTema = () => $("temaBtn").setAttribute("aria-pressed", document.documentElement.dataset.tema === "escuro");
  marcarTema();
  $("temaBtn").addEventListener("click", () => {
    const novo = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = novo;
    try { localStorage.setItem("tema", novo); } catch (e) {}
    marcarTema();
  });

  // menu mobile
  const links = $("links");
  $("menuBtn").addEventListener("click", () => {
    const aberto = links.classList.toggle("aberto");
    $("menuBtn").setAttribute("aria-expanded", aberto);
  });
  const fecharMenu = () => {
    links.classList.remove("aberto");
    $("menuBtn").setAttribute("aria-expanded", "false");
  };
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) fecharMenu();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && links.classList.contains("aberto")) { fecharMenu(); $("menuBtn").focus(); }
  });

  // animação ao rolar
  const obs = new IntersectionObserver(
    (entradas) => entradas.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visivel"); obs.unobserve(en.target); }
    }),
    { threshold: 0, rootMargin: "0px 0px -8% 0px" }
  );
  document.querySelectorAll(".revelar").forEach((e) => obs.observe(e));
}

montar(DADOS);
interacoes();
