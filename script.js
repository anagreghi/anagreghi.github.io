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
  document.title = `${d.nome} · ${d.cargo}`;
  $("logo").append(iniciais(d.nome), el("span", { textContent: "." }));
  $("nome").textContent = d.nome;
  $("cargo").textContent = d.cargo;
  $("resumo").textContent = d.resumo;
  $("nomeRodape").textContent = d.nome;
  $("ano").textContent = new Date().getFullYear();

  if (d.foto) $("avatar").append(el("img", { src: d.foto, alt: `Foto de ${d.nome}` }));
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

  // projetos
  d.projetos.forEach((p) => {
    const imagem = p.imagem
      ? el("img", { className: "card-img", src: p.imagem, alt: p.titulo, loading: "lazy" })
      : el("div", { className: "card-img", textContent: "</>" });
    const links = [];
    if (!pendente(p.demo)) links.push(el("a", { href: p.demo, target: "_blank", rel: "noopener", textContent: "Ver online ↗" }));
    if (!pendente(p.codigo)) links.push(el("a", { href: p.codigo, target: "_blank", rel: "noopener", textContent: "Código ↗" }));
    $("listaProjetos").append(
      el("article", { className: "card revelar" }, [
        imagem,
        el("div", { className: "card-corpo" }, [
          el("h3", { textContent: p.titulo }),
          el("p", { textContent: p.descricao }),
          el("ul", { className: "tags" }, p.tecnologias.map((t) => el("li", { textContent: t }))),
          links.length ? el("div", { className: "card-links" }, links) : null,
        ]),
      ])
    );
  });

  // experiência
  d.experiencia.forEach((x) => {
    $("listaExperiencia").append(
      el("li", { className: "revelar" }, [
        el("span", { className: "periodo", textContent: x.periodo }),
        el("h3", {}, [x.cargo + " ", el("span", { className: "empresa", textContent: "· " + x.empresa })]),
        el("p", { textContent: x.descricao }),
      ])
    );
  });

  // contato
  const c = d.contato;
  const fone = (c.telefone || "").replace(/\D/g, ""); // só dígitos, com DDD
  const contatos = [
    fone && el("a", { className: "btn", href: "https://wa.me/55" + fone, target: "_blank", rel: "noopener", textContent: "WhatsApp" }),
    fone && el("a", { className: "btn btn-sec", href: "tel:+55" + fone, textContent: c.telefone }),
    !pendente(c.email) && el("a", { className: "btn btn-sec", href: "mailto:" + c.email, textContent: "E-mail" }),
    !pendente(c.github) && el("a", { className: "btn btn-sec", href: c.github, target: "_blank", rel: "noopener", textContent: "GitHub" }),
    !pendente(c.linkedin) && el("a", { className: "btn btn-sec", href: c.linkedin, target: "_blank", rel: "noopener", textContent: "LinkedIn" }),
  ].filter(Boolean);
  $("listaContato").append(...contatos);
}

function interacoes() {
  // tema
  $("temaBtn").addEventListener("click", () => {
    const novo = document.documentElement.dataset.tema === "escuro" ? "claro" : "escuro";
    document.documentElement.dataset.tema = novo;
    localStorage.setItem("tema", novo);
  });

  // menu mobile
  const links = $("links");
  $("menuBtn").addEventListener("click", () => {
    const aberto = links.classList.toggle("aberto");
    $("menuBtn").setAttribute("aria-expanded", aberto);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") links.classList.remove("aberto");
  });

  // animação ao rolar
  document.querySelectorAll(".secao").forEach((s) => s.classList.add("revelar"));
  const obs = new IntersectionObserver(
    (entradas) => entradas.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("visivel"); obs.unobserve(en.target); }
    }),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".revelar").forEach((e) => obs.observe(e));
}

montar(DADOS);
interacoes();
