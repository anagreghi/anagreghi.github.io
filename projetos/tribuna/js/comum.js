import { queryItems, insertItem } from "/js/wix/items.js";
export const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const iniciais = (n) => n.split(" ").filter((x) => x.length > 2).slice(0, 2).map((x) => x[0]).join("");
export const $ = (id) => document.getElementById(id);

export async function carregarTodos() {
  const itens = [];
  let r;
  do { r = await queryItems("Palestrantes", { limit: 100, skip: itens.length }); itens.push(...r.items); } while (r.hasNext && r.items.length);
  return itens;
}

const CHAVE = "tribuna-lista";
export function lerLista() { try { return JSON.parse(localStorage.getItem(CHAVE)) || []; } catch { return []; } }
function salvar(l) { try { localStorage.setItem(CHAVE, JSON.stringify(l)); } catch { /* navegação privada */ } contador(l); }
export function alternar(slug) {
  const l = lerLista();
  const nova = l.includes(slug) ? l.filter((s) => s !== slug) : [...l, slug];
  salvar(nova);
  return nova.includes(slug);
}
export function contador(l = lerLista()) { const e = $("contador"); if (e) e.textContent = `Lista de interesse (${l.length})`; }

export function botaoLista(slug) {
  const on = lerLista().includes(slug);
  return `<button class="btn sec" type="button" data-lista="${esc(slug)}" aria-pressed="${on}">${on ? "Na lista" : "Adicionar à lista"}</button>`;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-lista]");
  if (!b) return;
  const on = alternar(b.dataset.lista);
  b.setAttribute("aria-pressed", on);
  b.textContent = on ? "Na lista" : "Adicionar à lista";
});

// Grava uma solicitação no CMS. O formulário não pede dados pessoais: é um projeto demonstrativo.
export function ligarPedido(form, extra = () => ({})) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const st = form.querySelector("[role=status]"), b = form.querySelector("[type=submit]");
    b.disabled = true; st.className = "t"; st.textContent = "Enviando…";
    try {
      await insertItem("Solicitacoes", { ...Object.fromEntries(new FormData(form)), ...extra() });
      st.className = "t ok"; st.textContent = "Solicitação registrada no painel da agência.";
    } catch { st.className = "t erro"; st.textContent = "Não foi possível registrar. Tente de novo."; }
    b.disabled = false;
  });
}
contador();
