import { getItemBy } from "/js/wix/items.js";
import { $, esc, iniciais, botaoLista } from "/js/comum.js";
import { nomeMes } from "/js/regras.js";
const slug = new URLSearchParams(location.search).get("slug") || "";
const lista = (l) => `<ul>${(l || []).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
try {
  const p = await getItemBy("Palestrantes", "slug", slug);
  if (!p) $("perfil").innerHTML = "<h1>Palestrante não encontrado</h1><p>O endereço pode ter mudado. Volte para a busca.</p>";
  else {
    document.title = `${p.nome} · Tribuna`;
    document.querySelector("meta[name=description]").content = `${p.nome}: ${p.titulo}`;
    $("perfil").className = "perfil";
    $("perfil").innerHTML = `<div class="${p.carteira === "rede" ? "rede" : ""}"><div class="faixa"><span class="ini" aria-hidden="true">${esc(iniciais(p.nome))}</span></div>
      <dl class="fatos"><div><dt>Base</dt><dd>${esc(p.cidade)}</dd></div><div><dt>Formato</dt><dd>${esc(p.formato)}</dd></div><div><dt>Vínculo</dt><dd>${p.carteira === "rede" ? "Rede de relacionamento" : "Nossa carteira"}</dd></div></dl></div>
      <div><h1>${esc(p.nome)}</h1><p class="leve">${esc(p.titulo)}</p><p class="bio">${esc(p.bio)}</p>
      <div class="acoes">${botaoLista(p.slug)}<a class="btn" href="/lista.html">Ver lista e pedir orçamento</a></div>
      <h2>Palestras</h2>${lista(p.palestras)}<h2>Temas</h2>${lista(p.temas)}<h2>Públicos</h2>${lista(p.publicos)}
      <h2>Meses com agenda</h2><p>${esc((p.meses || []).map((m) => nomeMes(m).toLowerCase()).join(", "))}</p></div>`;
  }
} catch { $("perfil").innerHTML = '<h1>Não foi possível carregar</h1><p>Recarregue a página para tentar de novo.</p>'; }
