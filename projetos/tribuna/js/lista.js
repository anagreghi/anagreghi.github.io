import { $, esc, carregarTodos, lerLista, alternar, ligarPedido } from "/js/comum.js";
const recebida = new URLSearchParams(location.search).get("p");
let todos = [];
const slugs = () => recebida ? recebida.split(",") : lerLista();
const itens = () => slugs().map((s) => todos.find((p) => p.slug === s)).filter(Boolean);
function render() {
  const l = itens();
  $("titulo").textContent = recebida ? "Lista compartilhada" : "Lista de interesse";
  $("vazio").hidden = l.length > 0; $("cheia").hidden = !l.length;
  $("linhas").innerHTML = l.map((p) => `<li><span><a href="/palestrante.html?slug=${encodeURIComponent(p.slug)}">${esc(p.nome)}</a><br><span class="leve">${esc(p.titulo)}</span></span>${recebida ? "" : `<button class="btn sec" data-tirar="${esc(p.slug)}">Remover</button>`}</li>`).join("");
}
$("linhas").addEventListener("click", (e) => { const b = e.target.closest("[data-tirar]"); if (b) { alternar(b.dataset.tirar); render(); } });
$("copiar").addEventListener("click", async () => {
  const url = `${location.origin}/lista.html?p=${itens().map((p) => encodeURIComponent(p.slug)).join(",")}`;
  try { await navigator.clipboard.writeText(url); $("copiado").textContent = "Link copiado."; }
  catch { $("copiado").textContent = url; }
});
ligarPedido($("pedido"), () => ({ palestrantes: itens().map((p) => p.nome).join(", ") }));
try { todos = await carregarTodos(); $("carregando").hidden = true; render(); }
catch { $("carregando").textContent = "Não foi possível carregar a lista. Recarregue a página."; }
