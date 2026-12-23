import { insertItem } from "/js/wix/items.js";
import { $, esc, iniciais, carregarTodos, botaoLista, ligarPedido } from "/js/comum.js";
import { classificar, opcoes, nomeMes } from "/js/regras.js";

const campos = ["tema", "publico", "mes"];
const q = new URLSearchParams(location.search);
let todos = [];
const registradas = new Set();
const busca = () => Object.fromEntries(campos.map((c) => [c, $(c).value]));

function cartao({ p, testes, pct }, b) {
  const linha = (k, sim, nao) => b[k] ? `<li class="${testes[k] ? "" : "nao"}">${esc(testes[k] ? sim : nao)}</li>` : "";
  return `<article class="cracha ${p.carteira === "rede" ? "rede" : ""}">
    <div class="faixa"><span class="ini" aria-hidden="true">${esc(iniciais(p.nome))}</span>${pct === null ? "" : `<span class="pct">${pct}% aderente</span>`}</div>
    <div class="corpo"><h3><a href="/palestrante.html?slug=${encodeURIComponent(p.slug)}">${esc(p.nome)}</a></h3>
    <p class="leve">${esc(p.titulo)}</p>
    <ul class="porque">${linha("tema", "Fala de " + b.tema, "Não fala de " + b.tema)}${linha("publico", "Fala para " + b.publico, "Outro público")}${linha("mes", "Livre em " + nomeMes(b.mes).toLowerCase(), "Sem agenda em " + nomeMes(b.mes).toLowerCase())}</ul>
    ${botaoLista(p.slug)}</div></article>`;
}
const grupo = (t, d, l, b) => l.length ? `<section class="grupo"><header><h2>${t}</h2><p>${d}</p></header><div class="grade">${l.map((r) => cartao(r, b)).join("")}</div></section>` : "";

function render() {
  const b = busca(), usados = campos.filter((c) => b[c]);
  const r = classificar(todos, b), exato = r.some((x) => x.pct === 100);
  $("limpar").hidden = !usados.length;
  $("resumo").textContent = usados.length ? `${r.length} palestrantes encontrados` : `${r.length} palestrantes disponíveis`;
  $("grupos").innerHTML =
    grupo("Nossa carteira", "Contratação direta conosco", r.filter((x) => x.p.carteira !== "rede"), b) +
    grupo("Rede de relacionamento", "Consultamos a agenda para você", r.filter((x) => x.p.carteira === "rede"), b);
  const semExato = usados.length > 0 && !exato;
  $("aviso").hidden = !semExato;
  if (semExato) {
    $("p-tema").value = b.tema; $("p-publico").value = b.publico; $("p-mes").value = nomeMes(b.mes);
    const chave = campos.map((c) => b[c]).join("|");
    if (usados.length === 3 && !registradas.has(chave)) {
      registradas.add(chave);
      insertItem("BuscasSemResultado", { tema: b.tema, publico: b.publico, mes: nomeMes(b.mes) }).catch(() => registradas.delete(chave));
    }
  }
  const u = new URLSearchParams(usados.map((c) => [c, b[c]]));
  history.replaceState(null, "", u.size ? "?" + u : location.pathname);
}

async function iniciar() {
  $("resumo").textContent = "Carregando palestrantes…";
  try { todos = await carregarTodos(); }
  catch { $("resumo").innerHTML = 'Não foi possível carregar os palestrantes. <button class="btn sec" id="denovo">Tentar de novo</button>'; $("denovo").onclick = iniciar; return; }
  const add = (id, vals, rot = (v) => v) => { for (const v of vals) $(id).add(new Option(rot(v), v)); if (vals.includes(q.get(id))) $(id).value = q.get(id); };
  add("tema", opcoes(todos, "temas")); add("publico", opcoes(todos, "publicos"));
  add("mes", opcoes(todos, "meses"), (m) => nomeMes(m).toLowerCase());
  render();
}
campos.forEach((c) => $(c).addEventListener("change", render));
$("limpar").addEventListener("click", () => { campos.forEach((c) => ($(c).value = "")); render(); $("tema").focus(); });
ligarPedido($("pedido"));
iniciar();
