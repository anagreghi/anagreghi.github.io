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

// "Nome · tipo de projeto": o nome vira o título do card e o tipo, a linha de baixo (igual ao gerar.mjs).
function partesTitulo(t) {
  const i = t.indexOf(" · ");
  return i < 0 ? [t, ""] : [t.slice(0, i), t.slice(i + 3)];
}

function ancora(t) {
  return "p-" + t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function montar(d) {
  const r = Object.assign({ verOnline: "Ver online ↗", codigo: "Código ↗", fotoDe: "Foto de" }, d.rotulos);
  // O HTML já vem pronto do gerar.mjs; aqui ele é refeito para refletir o dados.js atual.
  ["logo", "avatar", "palcoAbas", "palcoTela", "sobreTexto", "habilidades", "listaProjetos", "listaOutros", "listaExperiencia", "listaContato"]
    .forEach((id) => $(id) && $(id).replaceChildren());
  $("logo").append(iniciais(d.nome), el("span", { textContent: "." }));
  $("nome").textContent = d.nome;
  $("cargo").textContent = d.oferta;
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
        el("ul", { className: "itens" }, itens.map((i) => el("li", { textContent: i }))),
      ])
    );
  }
  const t = d.tecnologias, etiquetas = (l) => el("ul", { className: "tags" }, l.map((i) => el("li", { textContent: i })));
  const total = [t.principais, ...Object.values(t.grupos)].flat().length;
  $("habilidades").append(el("div", { className: "tec" }, [
    el("h3", { textContent: t.titulo }),
    etiquetas(t.principais),
    el("details", {}, [
      el("summary", { textContent: `${t.verTodas} (${total})` }),
      ...Object.entries(t.grupos).flatMap(([g, l]) => [el("h4", { textContent: g }), etiquetas(l)]),
    ]),
  ]));

  // palco: as cinco primeiras demonstrações que rodam dentro do próprio site
  const noPalco = d.projetos.filter((p) => !pendente(p.demo) && !/^https?:/.test(p.demo)).slice(0, 5);
  noPalco.forEach((p, i) => {
    const aba = el("a", { href: p.demo, textContent: partesTitulo(p.titulo)[0] });
    aba.dataset.img = p.imagem || "";
    if (!i) aba.setAttribute("aria-current", "true");
    $("palcoAbas").append(aba);
  });
  if (noPalco[0]) {
    if (noPalco[0].imagem) $("palcoTela").append(el("img", { src: noPalco[0].imagem, alt: "" }));
    $("palcoAbrir").href = noPalco[0].demo;
  } else $("palco").hidden = true;

  const fone = (d.contato.telefone || "").replace(/\D/g, ""); // só dígitos, com DDD
  const zap = (texto) => `https://wa.me/55${fone}?text=${encodeURIComponent(texto)}`;

  // projetos
  d.projetos.forEach((p) => {
    const [nome, tipo] = partesTitulo(p.titulo);
    const imagem = p.imagem
      ? el("img", { className: "card-img", src: p.imagem, alt: "", loading: "lazy" })
      : el("div", { className: "card-img sem-img", textContent: nome, ariaHidden: "true" });
    const links = [];
    if (!pendente(p.demo)) links.push(el("a", { href: p.demo, target: "_blank", rel: "noopener", textContent: r.verOnline }));
    // nos destaques, só a demonstração: código e API ficam nos demais cards
    if (!p.destaque && !pendente(p.codigo)) links.push(el("a", { href: p.codigo, target: "_blank", rel: "noopener", textContent: r.codigo }));
    if (!p.destaque) (p.links || []).forEach((l) => links.push(el("a", { href: l.url, target: "_blank", rel: "noopener", textContent: l.texto })));
    const card = el("article", { className: "card", id: ancora(p.titulo) }, [
      imagem,
      el("div", { className: "card-corpo" }, [
        el("h3", { textContent: nome }),
        tipo ? el("p", { className: "card-tipo", textContent: tipo }) : null,
        el("p", { className: "card-texto", textContent: p.descricao }),
        el("ul", { className: "tags" }, p.tecnologias.slice(0, 3).map((t) => el("li", { textContent: t }))),
        links.length ? el("div", { className: "card-links" }, links) : null,
        fone && p.modelo ? el("a", {
          className: "btn btn-card", href: zap(d.mensagens.modelo.replace("{modelo}", p.modelo)), target: "_blank", rel: "noopener",
          textContent: r.queroUm, ariaLabel: `${r.queroUm}: ${p.titulo}`,
        }) : null,
        p.aviso ? el("small", { className: "card-aviso", textContent: p.aviso }) : null,
      ]),
    ]);
    $(p.destaque ? "listaProjetos" : "listaOutros").append(card);
  });
  $("maisProjetos").textContent = `${r.maisProjetos} (${d.projetos.filter((p) => !p.destaque).length})`;

  // experiência
  if ($("listaExperiencia")) d.experiencia.forEach((x) => {
    $("listaExperiencia").append(
      el("li", {}, [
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

  palco();
}

// Palco da abertura: carrega a demonstração de verdade num quadro, em tamanho de computador ou de celular.
function palco() {
  const tela = $("palcoTela"), abas = $("palcoAbas");
  if (!abas.children.length) return;
  const quadro = el("iframe", { title: tela.dataset.titulo || "Demo" });
  quadro.addEventListener("load", () => { if (quadro.getAttribute("src")) quadro.classList.add("pronto"); });
  tela.append(quadro);

  let modo = matchMedia("(max-width: 640px)").matches ? "celular" : "computador";
  const ajustar = () => {
    const w = tela.clientWidth, h = tela.clientHeight;
    if (!w || !h) return;
    const base = modo === "celular" ? 390 : 1280;
    const escala = modo === "celular" ? Math.min(1, w / base) : w / base;
    quadro.style.width = base + "px";
    quadro.style.height = Math.ceil(h / escala) + "px";
    quadro.style.transform = "translateX(" + Math.max(0, (w - base * escala) / 2) + "px) scale(" + escala + ")";
  };
  const marcarModo = () => {
    tela.classList.toggle("celular", modo === "celular");
    $("modoPc").setAttribute("aria-pressed", modo === "computador");
    $("modoCel").setAttribute("aria-pressed", modo === "celular");
    ajustar();
  };
  $("modoPc").addEventListener("click", () => { modo = "computador"; marcarModo(); });
  $("modoCel").addEventListener("click", () => { modo = "celular"; marcarModo(); });
  if (window.ResizeObserver) new ResizeObserver(ajustar).observe(tela); else addEventListener("resize", ajustar);
  marcarModo();

  const abrir = (aba) => {
    [...abas.children].forEach((a) => (a === aba ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
    const capa = tela.querySelector("img");
    if (capa && aba.dataset.img) capa.src = aba.dataset.img;
    $("palcoAbrir").href = aba.href;
    quadro.classList.remove("pronto");
    quadro.src = aba.href;
  };
  abas.addEventListener("click", (e) => {
    const aba = e.target.closest("a");
    if (!aba) return;
    e.preventDefault();
    abrir(aba);
  });
  // A primeira demonstração entra sozinha depois que a página termina de carregar (não em modo de economia de dados).
  const economia = navigator.connection && navigator.connection.saveData;
  const iniciar = () => { if (!economia) abrir(abas.children[0]); };
  if (document.readyState === "complete") iniciar(); else addEventListener("load", iniciar);
}

montar(DADOS);
interacoes();
