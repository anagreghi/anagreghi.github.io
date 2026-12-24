/* Grão Norte — painel administrativo de vendas */
(function () {
  'use strict';
  const G = window.GN, D = window.GN_DADOS, esc = G.esc, $ = G.$, $$ = G.$$;
  const ABAS = [['', 'Visão geral'], ['pedidos', 'Pedidos'], ['produtos', 'Produtos'], ['clientes', 'Clientes'], ['assinaturas', 'Assinaturas']];

  function moldura(app, aba, corpo) {
    app.innerHTML = `<section class="band admin"><div class="in">
      <div class="admin-topo"><div><p class="sobre">Painel de vendas</p><h1>${ABAS.find((a) => a[0] === aba)[1]}</h1></div><p class="dica">Dados de demonstração gerados na primeira carga.</p></div>
      <nav class="abas" aria-label="Seções do painel">${ABAS.map(([id, t]) => `<a href="#/admin${id ? '/' + id : ''}" ${id === aba ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      ${corpo}</div></section>`;
  }
  G.indicadores = () => {
    const ped = G.pedidos(); const validos = ped.filter((p) => p.status !== 'cancelado');
    const ass = G.assinaturas();
    const fatPed = validos.reduce((s, p) => s + p.total, 0);
    const fatAss = ass.reduce((s, a) => s + a.cobrancas.reduce((x, c) => x + c.valor, 0), 0);
    const ativas = ass.filter((a) => a.status !== 'cancelada');
    return { faturamento: G.r2(fatPed + fatAss), fatPed: G.r2(fatPed), fatAss: G.r2(fatAss), ticket: validos.length ? G.r2(fatPed / validos.length) : 0, pedidos: ped.length, cancelados: ped.length - validos.length,
      assinantes: ativas.length, pausadas: ativas.filter((a) => a.status === 'pausada').length, mrr: G.r2(ass.filter((a) => a.status === 'ativa').reduce((s, a) => s + D.planos[a.plano].mensal, 0)) };
  };
  function grafico(dias) {
    const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    const serie = [];
    for (let i = dias - 1; i >= 0; i--) { const d = new Date(hoje.getTime() - i * 864e5); serie.push({ d, v: 0, n: 0 }); }
    G.pedidos().filter((p) => p.status !== 'cancelado').forEach((p) => { const d = new Date(p.data); d.setHours(0, 0, 0, 0); const s = serie.find((x) => x.d.getTime() === d.getTime()); if (s) { s.v += p.total; s.n++; } });
    const max = Math.max(100, ...serie.map((s) => s.v));
    const passo = Math.pow(10, Math.floor(Math.log10(max))) / 2; const topo = Math.ceil(max / passo) * passo;
    const W = 720, H = 260, ml = 64, mb = 34, mt = 12, larg = (W - ml - 10) / dias;
    const y = (v) => mt + (H - mt - mb) * (1 - v / topo);
    let g = '';
    for (let k = 0; k <= 4; k++) { const v = (topo / 4) * k; g += `<line x1="${ml}" x2="${W - 6}" y1="${y(v)}" y2="${y(v)}" class="grade-l"/><text x="${ml - 8}" y="${y(v) + 4}" text-anchor="end" class="eixo">${G.dinheiro(v).replace(/,00$/, '')}</text>`; }
    serie.forEach((s, i) => {
      const x = ml + i * larg + larg * 0.18, w = larg * 0.64;
      const rot = s.d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
      g += `<rect x="${x.toFixed(1)}" y="${y(s.v).toFixed(1)}" width="${w.toFixed(1)}" height="${(H - mb - y(s.v)).toFixed(1)}" rx="3" class="barra-g"><title>${rot}: ${G.dinheiro(s.v)} em ${s.n} pedidos</title></rect>`;
      if (i % 2 === (dias - 1) % 2) g += `<text x="${(x + w / 2).toFixed(1)}" y="${H - 12}" text-anchor="middle" class="eixo">${rot}</text>`;
    });
    return `<figure class="grafico"><figcaption>Vendas por dia (últimos ${dias} dias, sem cancelados)</figcaption>
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="graf-desc" id="grafico-vendas"><desc id="graf-desc">Gráfico de barras do faturamento diário. Maior dia: ${G.dinheiro(Math.max(...serie.map((s) => s.v)))}.</desc>${g}</svg>
      <table class="sr"><caption>Vendas por dia</caption><thead><tr><th scope="col">Dia</th><th scope="col">Faturamento</th><th scope="col">Pedidos</th></tr></thead><tbody>${serie.map((s) => `<tr><td>${G.data(s.d.toISOString())}</td><td>${G.dinheiro(s.v)}</td><td>${s.n}</td></tr>`).join('')}</tbody></table></figure>`;
  }
  const proximo = (s) => G.STATUS[G.STATUS.indexOf(s) + 1];
  G.avancarStatus = (id) => {
    const l = G.pedidos(); const p = l.find((x) => x.id === id); const n = p && proximo(p.status);
    if (!n || p.status === 'cancelado') return null;
    p.status = n; p.historico.push({ status: n, data: new Date().toISOString() }); G.salvarPedidos(l); return n;
  };
  function linhaPedido(p) {
    const n = p.status !== 'cancelado' && proximo(p.status);
    return `<tr data-pedido="${p.id}"><th scope="row">${p.id}</th><td>${G.dataHora(p.data)}</td><td>${esc(p.cliente)}<br><small>${esc(p.email)}</small></td><td>${p.itens.reduce((s, i) => s + i.qtd, 0)}</td><td>${G.dinheiro(p.total)}</td><td>${esc(p.pagamento.detalhe)}</td><td>${G.chip(p.status)}</td>
      <td>${n ? `<button type="button" class="btn peq" data-avancar="${p.id}">Marcar “${G.CURTO_STATUS[n]}”</button>` : '<small>—</small>'}</td></tr>`;
  }

  G.rota(/^\/admin$/, (app) => {
    const k = G.indicadores();
    const rec = G.pedidos().slice().sort((a, b) => b.data.localeCompare(a.data)).slice(0, 6);
    moldura(app, '', `
      <ul class="kpis">
        <li><span>Faturamento</span><b id="kpi-faturamento">${G.dinheiro(k.faturamento)}</b><small>${G.dinheiro(k.fatPed)} em pedidos + ${G.dinheiro(k.fatAss)} em assinaturas</small></li>
        <li><span>Ticket médio</span><b id="kpi-ticket">${G.dinheiro(k.ticket)}</b><small>pedidos não cancelados</small></li>
        <li><span>Pedidos</span><b id="kpi-pedidos">${k.pedidos}</b><small>${k.cancelados} cancelados</small></li>
        <li><span>Assinantes ativos</span><b id="kpi-assinantes">${k.assinantes}</b><small>${k.pausadas} pausados</small></li>
        <li><span>MRR</span><b id="kpi-mrr">${G.dinheiro(k.mrr)}</b><small>receita recorrente mensal</small></li>
      </ul>
      ${grafico(14)}
      <h2>Pedidos recentes</h2><div class="tabela-rolagem"><table class="tabela"><thead><tr><th scope="col">Pedido</th><th scope="col">Data</th><th scope="col">Cliente</th><th scope="col">Itens</th><th scope="col">Total</th><th scope="col">Pagamento</th><th scope="col">Status</th><th scope="col">Ação</th></tr></thead><tbody>${rec.map(linhaPedido).join('')}</tbody></table></div>
      <p><a href="#/admin/pedidos">Ver todos os pedidos</a></p>`);
  });

  G.gerarCSV = (lista) => {
    // célula que começa com = + - @ vira fórmula no Excel/Sheets (injeção de CSV): prefixa com apóstrofo
    const c = (v) => { let s = String(v == null ? '' : v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[;"\n\r]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    const num = (n) => n.toFixed(2).replace('.', ',');
    const cab = ['Pedido', 'Data', 'Cliente', 'E-mail', 'Itens', 'Subtotal', 'Desconto', 'Frete', 'Total', 'Pagamento', 'Status'];
    const linhas = lista.map((p) => [p.id, G.dataHora(p.data), p.cliente, p.email, p.itens.map((i) => `${i.qtd}x ${i.nome} ${i.variante}`).join(' | '), num(p.subtotal), num(p.desconto), num(p.frete), num(p.total), p.pagamento.detalhe, G.CURTO_STATUS[p.status]].map(c).join(';'));
    return [cab.join(';')].concat(linhas).join('\r\n');
  };
  G.rota(/^\/admin\/pedidos$/, (app, m, q) => {
    const st = q.get('status') || ''; const busca = q.get('q') || '';
    const termo = G.norm(busca);
    const lista = G.pedidos().filter((p) => (!st || p.status === st) && (!termo || G.norm(p.id + ' ' + p.cliente + ' ' + p.email).includes(termo))).sort((a, b) => b.data.localeCompare(a.data));
    moldura(app, 'pedidos', `
      <form class="filtros-admin" id="filtro-pedidos" role="search" novalidate>
        <div class="campo inline"><label for="f-status">Status</label><select id="f-status"><option value="">Todos</option>${G.STATUS.concat('cancelado').map((s) => `<option value="${s}" ${s === st ? 'selected' : ''}>${G.CURTO_STATUS[s]}</option>`).join('')}</select></div>
        <div class="campo inline"><label for="f-busca">Buscar</label><input id="f-busca" type="search" value="${esc(busca)}" placeholder="número ou cliente"></div>
        <button class="btn ghost peq" type="submit">Filtrar</button>
        <button class="btn peq" type="button" id="exportar-csv">Exportar CSV (${lista.length})</button>
      </form><p id="csv-msg" class="dica" aria-live="polite"></p>
      <p id="contagem-pedidos">${lista.length} ${lista.length === 1 ? 'pedido' : 'pedidos'}</p>
      ${lista.length ? `<div class="tabela-rolagem"><table class="tabela" id="tabela-pedidos"><thead><tr><th scope="col">Pedido</th><th scope="col">Data</th><th scope="col">Cliente</th><th scope="col">Itens</th><th scope="col">Total</th><th scope="col">Pagamento</th><th scope="col">Status</th><th scope="col">Ação</th></tr></thead><tbody>${lista.map(linhaPedido).join('')}</tbody></table></div>` : '<p class="vazio-txt">Nenhum pedido com esse filtro.</p>'}`);
    const f = $('#filtro-pedidos');
    const aplicar = () => { const p = new URLSearchParams(); if ($('#f-status').value) p.set('status', $('#f-status').value); if ($('#f-busca').value.trim()) p.set('q', $('#f-busca').value.trim()); G.focarTitulo = false; G.ir('/admin/pedidos' + (p.toString() ? '?' + p : '')); };
    f.addEventListener('submit', (e) => { e.preventDefault(); aplicar(); });
    $('#f-status').addEventListener('change', aplicar);
    $('#exportar-csv').addEventListener('click', async () => {
      // exportar dados de clientes é ação sensível: pede a senha se o último login tiver mais de 10 min
      if (!(await G.reautenticar('Para exportar os pedidos com dados de clientes, confirme sua senha.'))) { $('#csv-msg').textContent = 'Exportação cancelada.'; return; }
      G.S.registrar(G.PREF, 'exportacao-csv');
      const csv = G.gerarCSV(lista);
      const nome = `pedidos-grao-norte-${new Date().toISOString().slice(0, 10)}.csv`;
      const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
      const a = document.createElement('a'); a.download = nome;
      let url = null;
      if (URL.createObjectURL) { url = URL.createObjectURL(blob); a.href = url; } else a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent('\ufeff' + csv);
      a.hidden = true; document.body.appendChild(a); a.click(); a.remove();
      if (url && URL.revokeObjectURL) setTimeout(() => URL.revokeObjectURL(url), 1000);
      $('#csv-msg').textContent = `Arquivo ${nome} gerado com ${lista.length} pedidos.`;
    });
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-avancar]'); if (!b) return;
    const n = G.avancarStatus(b.dataset.avancar);
    if (n) { G.avisar(`Pedido ${b.dataset.avancar} marcado como “${G.CURTO_STATUS[n]}”. O cliente já vê na conta.`); G.focarTitulo = false; G.render(); }
  });

  G.rota(/^\/admin\/produtos$/, (app) => {
    const l = G.produtos();
    moldura(app, 'produtos', `<p class="dica">Altere preço e estoque por variação ou desative um produto: a loja reflete na hora.</p>
      <ul class="adm-produtos">${l.map((p) => `<li><form class="form-prod" data-prod="${p.id}" novalidate>
        <div class="fp-cab"><div class="mini">${G.svgProduto(p, '')}</div><div><b>${esc(p.nome)}</b><small>${p.tipo === 'cafe' ? 'Café' : 'Acessório'} · ${G.estoqueTotal(p)} em estoque</small></div>
          <label class="chk"><input type="checkbox" name="ativo" id="ativo-${p.id}" ${p.ativo ? 'checked' : ''}> Ativo na loja</label></div>
        <div class="tabela-rolagem"><table class="tabela compacta"><thead><tr><th scope="col">Variação</th><th scope="col">Preço (R$)</th><th scope="col">Estoque</th></tr></thead><tbody>
        ${p.variantes.map((v) => `<tr><th scope="row">${esc(v.rotulo)}</th><td><label class="sr" for="pr-${p.id}-${v.id}">Preço de ${esc(p.nome)} ${esc(v.rotulo)}</label><input id="pr-${p.id}-${v.id}" type="number" step="0.01" min="0.01" value="${v.preco.toFixed(2)}" data-campo="preco" data-v="${v.id}"></td>
          <td><label class="sr" for="es-${p.id}-${v.id}">Estoque de ${esc(p.nome)} ${esc(v.rotulo)}</label><input id="es-${p.id}-${v.id}" type="number" step="1" min="0" value="${v.estoque}" data-campo="estoque" data-v="${v.id}"></td></tr>`).join('')}
        </tbody></table></div><div class="lado"><button class="btn peq" type="submit">Salvar</button><p class="erro" id="msg-${p.id}" aria-live="polite"></p></div></form></li>`).join('')}</ul>`);
    $$('.form-prod', app).forEach((f) => f.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = f.dataset.prod; const msg = $('#msg-' + id);
      const prods = G.produtos(); const p = prods.find((x) => x.id === id);
      let erro = '';
      $$('input[data-campo]', f).forEach((inp) => {
        const v = p.variantes.find((x) => x.id === inp.dataset.v); const n = Number(String(inp.value).replace(',', '.'));
        inp.removeAttribute('aria-invalid');
        if (inp.dataset.campo === 'preco') { if (!(n > 0)) { erro = 'Preço deve ser maior que zero.'; inp.setAttribute('aria-invalid', 'true'); } else v.preco = G.r2(n); }
        else { if (!Number.isInteger(n) || n < 0) { erro = 'Estoque deve ser um número inteiro, zero ou mais.'; inp.setAttribute('aria-invalid', 'true'); } else v.estoque = n; }
      });
      if (erro) { msg.className = 'erro'; msg.textContent = erro; return; }
      p.ativo = $('input[name=ativo]', f).checked;
      G.salvarProdutos(prods);
      msg.className = 'ok'; msg.textContent = `Salvo às ${new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}.`;
      G.avisar(`${p.nome} atualizado${p.ativo ? '' : ' (desativado na loja)'}.`);
    }));
  });

  G.rota(/^\/admin\/clientes$/, (app) => {
    const ped = G.pedidos();
    const l = G.usuarios().filter((u) => !u.admin);
    moldura(app, 'clientes', `<p>${l.length} clientes cadastrados</p><div class="tabela-rolagem"><table class="tabela" id="tabela-clientes"><thead><tr><th scope="col">Cliente</th><th scope="col">Telefone</th><th scope="col">Cadastro</th><th scope="col">Pedidos</th><th scope="col">Total gasto</th><th scope="col">Clube</th></tr></thead><tbody>
      ${l.map((u) => { const pp = ped.filter((p) => p.userId === u.id && p.status !== 'cancelado'); const a = G.assinaturaDe(u.id); return `<tr><th scope="row">${esc(u.nome)}<br><small>${esc(u.email)}</small></th><td>${G.mascara.tel(u.tel)}</td><td>${G.data(u.criado)}</td><td>${pp.length}</td><td>${G.dinheiro(pp.reduce((s, p) => s + p.total, 0))}</td><td>${a ? D.planos[a.plano].nome + (a.status === 'pausada' ? ' (pausada)' : '') : '—'}</td></tr>`; }).join('')}</tbody></table></div>`);
  });

  G.rota(/^\/admin\/assinaturas$/, (app) => {
    const us = G.usuarios();
    const l = G.assinaturas().slice().sort((a, b) => b.inicio.localeCompare(a.inicio));
    const k = G.indicadores();
    moldura(app, 'assinaturas', `<p>${k.assinantes} assinaturas ativas · MRR ${G.dinheiro(k.mrr)}</p><div class="tabela-rolagem"><table class="tabela" id="tabela-assinaturas"><thead><tr><th scope="col">Cliente</th><th scope="col">Plano</th><th scope="col">Status</th><th scope="col">Início</th><th scope="col">Próxima entrega</th><th scope="col">Cobrado</th><th scope="col">Motivo do cancelamento</th></tr></thead><tbody>
      ${l.map((a) => { const u = us.find((x) => x.id === a.userId); return `<tr data-assinatura="${a.id}"><th scope="row">${esc(u ? u.nome : 'Cliente removido')}</th><td>${D.planos[a.plano].nome}</td><td><span class="status s-${a.status}">${{ ativa: 'Ativa', pausada: 'Pausada', cancelada: 'Cancelada' }[a.status]}</span></td><td>${G.data(a.inicio)}</td><td>${a.status === 'cancelada' ? '—' : G.data(a.proximaEntrega)}</td><td>${G.dinheiro(a.cobrancas.reduce((s, c) => s + c.valor, 0))}</td><td>${a.motivo ? esc(a.motivo) : '—'}</td></tr>`; }).join('')}</tbody></table></div>`);
  });
})();
