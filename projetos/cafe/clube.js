/* Grão Norte — Clube de assinatura: planos, área exclusiva e gerenciamento */
(function () {
  'use strict';
  const G = window.GN, D = window.GN_DADOS, esc = G.esc, $ = G.$, $$ = G.$$;
  const MOTIVOS = ['O preço ficou alto para mim', 'Estou com café demais em casa', 'Não gostei dos últimos cafés', 'Vou me mudar ou viajar', 'Outro motivo'];

  G.criarAssinatura = (u, plano, moagem, end, pagamento) => {
    const agora = new Date(); const pl = D.planos[plano];
    const a = { id: 'as-' + G.uid(), userId: u.id, plano, moagem, status: 'ativa', inicio: agora.toISOString(), cicloInicio: agora.toISOString(), cicloFim: G.somarMeses(agora, pl.meses).toISOString(), proximaEntrega: G.somarDias(agora, 5).toISOString(),
      cobrancas: [{ data: agora.toISOString(), valor: G.valorPeriodo(plano), descricao: `Plano ${pl.nome} · 1ª cobrança`, status: 'paga', pagamento }], credito: 0, endereco: end, pagamento, eventos: [{ data: agora.toISOString(), texto: `Assinatura do plano ${pl.nome} criada` }] };
    const l = G.assinaturas(); l.push(a); G.salvarAssinaturas(l);
    return a;
  };
  const mudar = (id, fn) => { const l = G.assinaturas(); const a = l.find((x) => x.id === id); fn(a); G.salvarAssinaturas(l); return a; };
  const evento = (a, texto) => a.eventos.push({ data: new Date().toISOString(), texto });
  G.calcTroca = (a, novo, agora) => {
    agora = agora || new Date();
    const ini = new Date(a.cicloInicio).getTime(), fim = new Date(a.cicloFim).getTime();
    const frac = Math.min(1, Math.max(0, (fim - agora.getTime()) / (fim - ini)));
    const credito = G.r2(G.valorPeriodo(a.plano) * frac + (a.credito || 0));
    const valorNovo = G.valorPeriodo(novo);
    const dif = G.r2(valorNovo - credito);
    return { credito, valorNovo, cobrar: Math.max(0, dif), sobra: Math.max(0, G.r2(-dif)), dias: Math.ceil((fim - agora.getTime()) / 864e5) };
  };

  /* ---------- página do clube ---------- */
  G.rota(/^\/clube$/, (app) => {
    const u = G.usuario(); const a = u && G.assinaturaDe(u.id);
    app.innerHTML = `<section class="hero clube band"><div class="in">
      <div><p class="sobre">Clube Grão Norte</p><h1>Um microlote novo na sua porta, todo mês.</h1>
      <p class="lead">250 g do café do mês, escolhido pela nossa curadoria, com guia de degustação, receitas e preço de membro em toda a loja.</p>
      ${a ? `<div class="acoes"><a class="btn claro" href="#/clube/area">Entrar na área do assinante</a><a class="btn contorno" href="#/clube/gerenciar">Gerenciar assinatura</a></div>` : '<div class="acoes"><button class="btn claro" type="button" data-rolar="planos">Ver os planos</button></div>'}</div>
      <svg viewBox="0 0 360 260" role="img" aria-label="Caixa do clube aberta com um pacote de café e uma estrela"><rect x="40" y="110" width="280" height="130" rx="10" fill="#c2672f"/><path d="M40 110l40-50h200l40 50z" fill="#e8a33d"/><rect x="130" y="40" width="100" height="130" rx="8" fill="#f3e3cc"/><rect x="146" y="84" width="68" height="60" rx="6" fill="#2f5d50"/>${G.estrela(180, 108, 14, '#f3e3cc')}<rect x="40" y="150" width="280" height="14" fill="#3b2418" opacity=".25"/>${G.estrela(300, 50, 16, '#e8a33d')}${G.estrela(60, 60, 10, '#f3e3cc')}</svg>
    </div></section>
    <section class="band" id="planos" aria-labelledby="pl-t"><div class="in"><h2 id="pl-t">Escolha seu plano</h2><p class="dica">Todos com frete incluso, pausa quando quiser e cancelamento sem multa.</p>
      <ul class="planos">${Object.values(D.planos).map((p) => `<li class="plano${p.id === 'trimestral' ? ' destaque' : ''}">${p.id === 'trimestral' ? '<span class="tag">Mais escolhido</span>' : ''}<h3>${p.nome}</h3>
        <p class="preco-plano"><b>${G.dinheiro(p.mensal)}</b>/mês</p><p class="dica">${p.meses > 1 ? `${G.dinheiro(G.valorPeriodo(p.id))} a cada ${p.meses} meses` : 'cobrado todo mês'}${p.desconto ? ` · economia de ${p.desconto}%` : ''}</p>
        <p>${p.resumo}</p>
        ${a ? (a.plano === p.id ? '<p class="selo-membro">Seu plano atual</p>' : `<a class="btn ghost" href="#/clube/gerenciar">Trocar para ${p.nome}</a>`) : `<button class="btn" type="button" data-assinar="${p.id}">Assinar ${p.nome}</button>`}</li>`).join('')}</ul></div></section>
    <section class="band faixa-info"><div class="in tres">
      <div><h3>Guia do café do mês</h3><p>Quem plantou, como foi processado e o que esperar na xícara.</p></div>
      <div><h3>Receitas de método</h3><p>Proporções testadas para coador, prensa, moka e cold brew.</p></div>
      <div><h3>15% na loja</h3><p>Cupom exclusivo de assinante e preço de membro em todos os cafés.</p></div>
    </div></section>`;
    $$('[data-assinar]', app).forEach((b) => b.addEventListener('click', () => G.ir('/checkout?plano=' + b.dataset.assinar)));
  });

  /* ---------- área exclusiva ---------- */
  G.rota(/^\/clube\/area$/, (app) => {
    const u = G.usuario(); const a = G.assinaturaDe(u.id);
    if (!a) {
      app.innerHTML = `<section class="band"><div class="in estreito bloqueada" id="area-bloqueada">
        <svg viewBox="0 0 80 80" width="72" height="72" aria-hidden="true"><rect x="16" y="36" width="48" height="36" rx="6" fill="var(--cafe)"/><path d="M26 36V26a14 14 0 0128 0v10" stroke="var(--cafe)" stroke-width="7" fill="none"/><circle cx="40" cy="52" r="5" fill="var(--creme)"/></svg>
        <h1>Área exclusiva para assinantes</h1>
        <p class="lead">Aqui ficam o guia do café do mês, as receitas de método, o cupom de 15% e o preço de membro. Assine um plano para liberar.</p>
        <div class="acoes"><a class="btn" href="#/clube">Conhecer os planos</a></div></div></section>`;
      return;
    }
    const c = D.cafeDoMes; const pl = D.planos[a.plano];
    app.innerHTML = `<section class="band"><div class="in" id="area-assinante">
      <p class="sobre">Área do assinante · plano ${pl.nome}${a.status === 'pausada' ? ' · pausada' : ''}</p>
      <h1>Olá, ${esc(u.nome.split(' ')[0])}. Este é o café do mês.</h1>
      ${a.status === 'pausada' ? `<p class="aviso-inline">Sua assinatura está pausada até ${G.dataLonga(a.proximaEntrega)}. Os benefícios continuam valendo.</p>` : ''}
      <div class="guia"><div class="pic">${G.svgProduto({ tipo: 'cafe', cor: '#3f6e8c', nome: c.nome }, 'Pacote do café do mês ' + c.nome)}</div>
        <article><h2>${esc(c.nome)}</h2><p class="dica">${esc(c.origem)} · ${esc(c.produtor)} · ${esc(c.altitude)}</p>
        <ul class="chips" aria-label="Notas">${c.notas.map((n) => `<li>${esc(n)}</li>`).join('')}</ul><p>${esc(c.texto)}</p><p><b>Receita sugerida:</b> ${esc(c.receita)}</p>
        <p>Próxima entrega: <b id="area-entrega">${G.dataLonga(a.proximaEntrega)}</b> · moagem: ${G.rotMoagem(a.moagem)}</p></article></div>
      <section class="cupom-exclusivo" aria-labelledby="cx-t"><h2 id="cx-t">Seu cupom exclusivo</h2><p class="codigo" id="cupom-assinante">ASSINANTE15</p><p>15% de desconto em qualquer compra da loja, sem valor mínimo. Funciona só enquanto sua assinatura estiver ativa. Além disso, você já vê o <b>preço de membro (−10%)</b> em todos os cafés da vitrine.</p>
        <button class="btn ghost peq" type="button" id="usar-cupom">Aplicar no meu carrinho</button></section>
      <section aria-labelledby="rc-t"><h2 id="rc-t">Receitas de método</h2><div class="receitas">${D.receitas.map((r) => `<article class="receita"><h3>${esc(r.metodo)}</h3><p class="dica">Proporção ${r.proporcao}</p><ol>${r.passos.map((p) => `<li>${esc(p)}</li>`).join('')}</ol></article>`).join('')}</div></section>
      <p><a class="btn ghost" href="#/clube/gerenciar">Gerenciar assinatura</a></p></div></section>`;
    $('#usar-cupom').addEventListener('click', () => { const ca = G.carrinho(); ca.cupom = 'ASSINANTE15'; G.salvarCarrinho(ca); G.avisar('Cupom ASSINANTE15 aplicado ao carrinho.'); G.abrirCarrinho(); });
  });

  /* ---------- gerenciar ---------- */
  G.rota(/^\/clube\/gerenciar$/, (app) => {
    const u = G.usuario(); const a = G.assinaturaDe(u.id);
    const canceladas = G.assinaturas().filter((x) => x.userId === u.id && x.status === 'cancelada');
    if (!a) {
      app.innerHTML = `<section class="band vazio"><h1>Você não tem assinatura ativa</h1>${canceladas.length ? `<p>Sua última assinatura foi cancelada em ${G.dataLonga(canceladas[canceladas.length - 1].canceladaEm)}.</p>` : ''}<a class="btn" href="#/clube">Ver os planos</a></section>`;
      return;
    }
    const pl = D.planos[a.plano];
    const outros = Object.values(D.planos).filter((p) => p.id !== a.plano);
    app.innerHTML = `<section class="band"><div class="in">
      <h1>Gerenciar assinatura</h1>
      <div class="g2 blocos">
        <section class="cartao-info"><h2>Seu plano</h2>
          <dl class="ficha"><div><dt>Status</dt><dd id="as-status">${a.status === 'ativa' ? 'Ativa' : 'Pausada'}</dd></div><div><dt>Plano</dt><dd id="as-plano">${pl.nome} · ${G.dinheiro(pl.mensal)}/mês</dd></div>
          <div><dt>Próxima entrega</dt><dd id="as-entrega">${G.dataLonga(a.proximaEntrega)}</dd></div><div><dt>Próxima cobrança</dt><dd id="as-cobranca">${G.dataLonga(a.cicloFim)} · ${G.dinheiro(Math.max(0, G.valorPeriodo(a.plano) - (a.credito || 0)))}</dd></div>
          <div><dt>Moagem</dt><dd>${G.rotMoagem(a.moagem)}</dd></div>${a.credito ? `<div><dt>Crédito</dt><dd id="as-credito">${G.dinheiro(a.credito)}</dd></div>` : ''}</dl>
          <div class="acoes">${a.status === 'ativa' ? '<button class="btn ghost" type="button" id="as-pausar">Pausar por 1 mês</button><button class="btn ghost" type="button" id="as-pular">Pular a próxima entrega</button>' : '<button class="btn" type="button" id="as-retomar">Retomar agora</button>'}</div></section>
        <section><h2>Trocar de plano</h2><form id="form-troca" novalidate><fieldset class="lista-radio"><legend class="sr">Novo plano</legend>${outros.map((p) => `<label class="radio-card"><input type="radio" name="novo-plano" value="${p.id}"><span><b>${p.nome}</b><small>${G.dinheiro(p.mensal)}/mês · ${G.dinheiro(G.valorPeriodo(p.id))} por período</small></span></label>`).join('')}</fieldset>
          <p id="troca-previa" class="previa" aria-live="polite">Escolha um plano para ver o cálculo proporcional.</p><button class="btn" type="submit" disabled id="troca-ok">Confirmar troca</button></form>
          <form id="form-moagem" class="mini-form" novalidate>${G.campo({ id: 'as-moagem', rotulo: 'Moagem do café do mês', type: 'select', opcoes: D.moagens.map((m) => `<option value="${m.id}" ${a.moagem === m.id ? 'selected' : ''}>${m.rotulo}</option>`).join('') })}<button class="btn ghost peq" type="submit">Salvar moagem</button></form></section>
      </div>
      <section><h2>Histórico de cobranças</h2><div class="tabela-rolagem"><table class="tabela" id="tabela-cobrancas"><caption class="sr">Cobranças simuladas da assinatura</caption><thead><tr><th scope="col">Data</th><th scope="col">Descrição</th><th scope="col">Valor</th><th scope="col">Situação</th></tr></thead>
        <tbody>${a.cobrancas.slice().reverse().map((c) => `<tr><td>${G.data(c.data)}</td><td>${esc(c.descricao)}</td><td>${G.dinheiro(c.valor)}</td><td>${c.status === 'paga' ? 'Paga (simulada)' : esc(c.status)}</td></tr>`).join('')}</tbody></table></div>
        <details class="eventos"><summary>Atividade da assinatura</summary><ul>${a.eventos.slice().reverse().map((e) => `<li><small>${G.dataHora(e.data)}</small> ${esc(e.texto)}</li>`).join('')}</ul></details></section>
      <section class="zona-perigo"><h2>Cancelar assinatura</h2>
        <form id="form-cancelar" novalidate><fieldset><legend>Antes de ir, conta pra gente o motivo:</legend>${MOTIVOS.map((m, i) => `<label class="chk"><input type="radio" name="motivo" value="${esc(m)}" ${i === 0 ? 'aria-describedby="motivo-erro"' : ''}> ${m}</label>`).join('')}</fieldset><p class="erro" id="motivo-erro"></p>
        ${G.campo({ id: 'motivo-txt', rotulo: 'Quer contar mais? (opcional)', type: 'textarea' })}
        <p class="dica">Você perde o acesso à área do assinante e ao cupom ASSINANTE15 na hora. ${a.status === 'pausada' ? '' : 'Que tal pausar por um mês em vez de cancelar?'}</p>
        <button class="btn ghost perigo" type="submit">Cancelar assinatura</button></form></section>
    </div></section>`;
    const bp = $('#as-pausar'), bpu = $('#as-pular'), br = $('#as-retomar');
    if (bp) bp.addEventListener('click', () => { mudar(a.id, (x) => { x.status = 'pausada'; x.proximaEntrega = G.somarMeses(x.proximaEntrega, 1).toISOString(); x.cicloFim = G.somarMeses(x.cicloFim, 1).toISOString(); evento(x, 'Assinatura pausada por 1 mês'); }); G.avisar('Assinatura pausada por 1 mês. Entrega e cobrança foram adiadas.'); G.render(); });
    if (bpu) bpu.addEventListener('click', () => { const n = mudar(a.id, (x) => { x.proximaEntrega = G.somarMeses(x.proximaEntrega, 1).toISOString(); x.cicloFim = G.somarMeses(x.cicloFim, 1).toISOString(); evento(x, 'Próxima entrega pulada'); }); G.avisar(`Entrega pulada. A próxima chega em ${G.dataLonga(n.proximaEntrega)}.`); G.render(); });
    if (br) br.addEventListener('click', () => { mudar(a.id, (x) => { x.status = 'ativa'; evento(x, 'Assinatura retomada'); }); G.avisar('Assinatura retomada.'); G.render(); });
    const ft = $('#form-troca');
    ft.addEventListener('change', () => {
      const s = $('input[name=novo-plano]:checked', ft); if (!s) return;
      const c = G.calcTroca(a, s.value);
      $('#troca-previa').innerHTML = `Restam ${c.dias} dias do período atual: crédito proporcional de <b>${G.dinheiro(c.credito)}</b>. O plano ${D.planos[s.value].nome} custa ${G.dinheiro(c.valorNovo)} por período. ${c.cobrar > 0 ? `Será cobrado agora: <b id="troca-valor">${G.dinheiro(c.cobrar)}</b>.` : `Nada a pagar agora; sobra um crédito de <b id="troca-valor">${G.dinheiro(c.sobra)}</b> para as próximas cobranças.`}`;
      $('#troca-ok').disabled = false;
    });
    ft.addEventListener('submit', async (e) => {
      e.preventDefault();
      const s = $('input[name=novo-plano]:checked', ft); if (!s) return;
      const novo = s.value; const c = G.calcTroca(a, novo); const np = D.planos[novo];
      if (!(await G.confirmar(`Trocar para o plano ${np.nome}?`, c.cobrar > 0 ? `Será feita uma cobrança simulada de ${G.dinheiro(c.cobrar)} hoje.` : `Você fica com ${G.dinheiro(c.sobra)} de crédito.`, 'Confirmar troca'))) return;
      mudar(a.id, (x) => {
        const agora = new Date();
        if (c.cobrar > 0) x.cobrancas.push({ data: agora.toISOString(), valor: c.cobrar, descricao: `Troca para plano ${np.nome} (proporcional)`, status: 'paga', pagamento: x.pagamento });
        x.credito = c.sobra; x.plano = novo; x.cicloInicio = agora.toISOString(); x.cicloFim = G.somarMeses(agora, np.meses).toISOString();
        evento(x, `Plano trocado de ${pl.nome} para ${np.nome}`);
      });
      G.avisar(`Plano trocado para ${np.nome}.`); G.render();
    });
    $('#form-moagem').addEventListener('submit', (e) => { e.preventDefault(); const v = $('#as-moagem').value; mudar(a.id, (x) => { x.moagem = v; evento(x, `Moagem alterada para ${G.rotMoagem(v)}`); }); G.avisar(`Moagem alterada para ${G.rotMoagem(v)}.`); G.render(); });
    const fc = $('#form-cancelar');
    fc.addEventListener('submit', async (e) => {
      e.preventDefault();
      const s = $('input[name=motivo]:checked', fc);
      if (!s) { $('#motivo-erro').textContent = 'Escolha um motivo para continuar.'; $('input[name=motivo]', fc).focus(); return; }
      $('#motivo-erro').textContent = '';
      if (!(await G.confirmar('Cancelar a assinatura?', 'O acesso à área do assinante termina agora. Você pode assinar de novo quando quiser.', 'Sim, cancelar', true))) return;
      const txt = $('#motivo-txt').value.trim();
      mudar(a.id, (x) => { x.status = 'cancelada'; x.canceladaEm = new Date().toISOString(); x.motivo = s.value + (txt ? ' — ' + txt : ''); evento(x, 'Assinatura cancelada: ' + s.value); });
      const ca = G.carrinho(); if (ca.cupom === 'ASSINANTE15') { ca.cupom = ''; G.salvarCarrinho(ca); }
      G.avisar('Assinatura cancelada. Sentiremos sua falta!');
      G.ir('/clube/area');
    });
  });
})();
