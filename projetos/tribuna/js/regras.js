// Regras puras da busca: sem DOM e sem rede, para poder testar isoladamente.
export const PESOS = { tema: 50, publico: 30, mes: 20 };
export const MESES = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
export const nomeMes = (m) => MESES[Number(m) - 1] || "";
const tem = (lista, v) => Array.isArray(lista) && lista.includes(v);

export function avaliar(p, busca) {
  const testes = { tema: tem(p.temas, busca.tema), publico: tem(p.publicos, busca.publico), mes: tem(p.meses, busca.mes) };
  let pontos = 0, total = 0;
  for (const k of Object.keys(PESOS)) if (busca[k]) { total += PESOS[k]; if (testes[k]) pontos += PESOS[k]; }
  return { p, testes, pct: total ? Math.round((pontos / total) * 100) : null };
}

// Ordem: aderência, depois carteira própria, depois prioridade comercial (5 é a maior), depois nome.
export function classificar(lista, busca) {
  return lista.map((p) => avaliar(p, busca))
    .filter((r) => r.pct === null || r.pct > 0)
    .sort((a, b) => (b.pct ?? 0) - (a.pct ?? 0)
      || (b.p.carteira === "propria") - (a.p.carteira === "propria")
      || (b.p.prioridade || 0) - (a.p.prioridade || 0)
      || a.p.nome.localeCompare(b.p.nome, "pt-BR"));
}

export const opcoes = (lista, campo) =>
  [...new Set(lista.flatMap((p) => p[campo] || []))].sort((a, b) => a.localeCompare(b, "pt-BR"));
