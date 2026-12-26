/* Grão Norte — checkout em etapas (pedido e assinatura) e confirmação */
(function () {
  'use strict';
  const G = window.GN, D = window.GN_DADOS, esc = G.esc, $ = G.$, $$ = G.$$;
  const PASSOS = ['Endereço', 'Entrega', 'Pagamento', 'Revisão'];
  let ck = null;

  /* ---------- Pix: QR desenhado e código ---------- */
  function semente(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  G.qrSvg = (texto, rotulo) => {
    const n = 29; let s = semente(texto);
    const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
    const finder = (x, y) => (x < 8 && y < 8) || (x >= n - 8 && y < 8) || (x < 8 && y >= n - 8);
    let r = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!finder(x, y) && rnd() < 0.5) r += `M${x} ${y}h1v1h-1z`;
    const olho = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#111"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#111"/>`;
    return `<svg class="qr" viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="${esc(rotulo || 'QR Code Pix simulado')}" shape-rendering="crispEdges"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${r}" fill="#111"/>${olho(0, 0)}${olho(n - 7, 0)}${olho(0, n - 7)}</svg>`;
  };
  const codigoPix = (valor) => { const id = G.uid().toUpperCase(); const v = valor.toFixed(2); return `00020126580014BR.GOV.BCB.PIX0136graonorte-demo-${id.toLowerCase()}52040000530398654${String(v.length).padStart(2, '0')}${v}5802BR5911GRAO NORTE6009SAO PAULO62070503***6304${(semente(id) % 65536).toString(16).toUpperCase().padStart(4, '0')}`; };
  const linhaBoleto = () => { let d = ''; for (let i = 0; i < 47; i++) d += Math.floor(Math.random() * 10); return `${d.slice(0, 5)}.${d.slice(5, 10)} ${d.slice(10, 15)}.${d.slice(15, 21)} ${d.slice(21, 26)}.${d.slice(26, 32)} ${d[32]} ${d.slice(33)}`; };

  function totais() {
    const u = G.usuario();
    const end = u.enderecos.find((e) => e.id === ck.endId);
    if (ck.modo === 'assinatura') {
      const pl = D.planos[ck.plano];
      const valor = G.valorPeriodo(ck.plano);
      return { assinatura: true, pl, valor, total: valor, frete: 0, end };
    }
    const c = G.carrinho();
    const r = G.calcular(c, { cep: end ? end.cep : c.cep, frete: ck.frete });
    r.end = end;
    return r;
  }
  function resumo(t) {
    if (t.assinatura) return `<aside class="resumo-ck" aria-label="Resumo"><h2>Resumo</h2><p><b>Clube Grão Norte · ${t.pl.nome}</b></p><p class="dica">${t.pl.resumo}</p>
      <dl class="totais"><div><dt>Por mês</dt><dd>${G.dinheiro(t.pl.mensal)}</dd></div><div><dt>Frete</dt><dd>Incluso</dd></div><div class="total"><dt>Cobrado agora</dt><dd id="ck-total">${G.dinheiro(t.valor)}</dd></div></dl><p class="demo">Demonstração: nenhum pagamento é cobrado.</p></aside>`;
    return `<aside class="resumo-ck" aria-label="Resumo do pedido"><h2>Resumo</h2><ul class="itens-pedido">${t.linhas.map((l) => `<li><span>${l.it.qtd}× ${esc(l.p.nome)} <small>${esc(l.va.rotulo)}${l.it.moagem ? ' · ' + G.rotMoagem(l.it.moagem) : ''}</small></span><b>${G.dinheiro(l.total)}</b></li>`).join('')}</ul>
      <dl class="totais"><div><dt>Subtotal</dt><dd>${G.dinheiro(t.subtotal)}</dd></div>${t.desconto ? `<div class="desc"><dt>Desconto (${esc(t.cupom.cod)})</dt><dd>−${G.dinheiro(t.desconto)}</dd></div>` : ''}
      <div><dt>Frete</dt><dd>${t.freteOpcao ? (t.frete ? G.dinheiro(t.frete) : 'Grátis') : '—'}</dd></div><div class="total"><dt>Total</dt><dd id="ck-total">${G.dinheiro(t.total)}</dd></div></dl>
      ${t.cupom && t.cupom.msg && !t.cupom.ok ? `<p class="erro">${esc(t.cupom.msg)} O cupom não será aplicado.</p>` : ''}<p class="demo">Demonstração: nenhum pagamento é cobrado.</p></aside>`;
  }

  G.rota(/^\/checkout$/, (app, m, q) => {
    const u = G.usuario();
    const plano = q.get('plano');
    const modo = plano && D.planos[plano] ? 'assinatura' : 'pedido';
    if (!ck || ck.modo !== modo || ck.plano !== plano || ck.uid !== u.id) ck = { uid: u.id, modo, plano: modo === 'assinatura' ? plano : null, passo: 1, endId: u.enderecos[0] ? u.enderecos[0].id : 'novo', frete: G.carrinho().frete || 'eco', moagem: 'grao', pag: 'pix' };
    if (modo === 'assinatura' && G.ehMembro(u)) { app.innerHTML = `<section class="band vazio"><h1>Você já é assinante</h1><p>Para mudar de plano, use a página de gerenciamento — o valor é recalculado de forma proporcional.</p><a class="btn" href="#/clube/gerenciar">Gerenciar assinatura</a></section>`; return; }
    if (modo === 'pedido' && !G.calcular(G.carrinho()).linhas.length) { app.innerHTML = `<section class="band vazio"><h1>Seu carrinho está vazio</h1><p>Adicione um café para finalizar a compra.</p><a class="btn" href="#/">Ir para a loja</a></section>`; ck = null; return; }
    desenhar(app);
  });

  function desenhar(app) {
    app = app || document.getElementById('app');
    const u = G.usuario();
    const t = totais();
    const titulo = ck.modo === 'assinatura' ? 'Assinar o clube' : 'Finalizar compra';
    app.innerHTML = `<section class="band"><div class="in">
      <h1>${titulo}</h1>
      <ol class="passos" aria-label="Etapas do checkout">${PASSOS.map((p, i) => `<li class="${i + 1 < ck.passo ? 'feito' : ''}${i + 1 === ck.passo ? ' atual' : ''}" ${i + 1 === ck.passo ? 'aria-current="step"' : ''}><span>${i + 1}</span> ${p}</li>`).join('')}</ol>
      <div class="checkout"><form id="form-ck" class="painel-form" novalidate><h2 id="passo-titulo">${ck.passo}. ${PASSOS[ck.passo - 1]}</h2><p class="resumo-erro" role="alert"></p><div id="passo-corpo">${corpoPasso(u, t)}</div>
        <div class="acoes">${ck.passo > 1 ? '<button class="btn ghost" type="button" id="ck-voltar">Voltar</button>' : ''}<button class="btn" type="submit" id="ck-seguir">${ck.passo < 4 ? 'Continuar' : ck.modo === 'assinatura' ? 'Confirmar assinatura' : 'Confirmar pedido'}</button></div></form>
        ${resumo(t)}</div></div></section>`;
    const f = $('#form-ck');
    ligarPasso(f, u, t);
    f.addEventListener('submit', (e) => { e.preventDefault(); seguir(f); });
    const bv = $('#ck-voltar'); if (bv) bv.addEventListener('click', () => { ck.passo--; desenhar(); });
  }
  function corpoPasso(u, t) {
    if (ck.passo === 1) {
      return `<fieldset class="lista-radio"><legend class="sr">Escolha o endereço de entrega</legend>
        ${u.enderecos.map((e) => `<label class="radio-card"><input type="radio" name="end" value="${e.id}" ${ck.endId === e.id ? 'checked' : ''}><span><b>${esc(e.apelido)}</b><small>${G.textoEndereco(e)}</small></span></label>`).join('')}
        <label class="radio-card"><input type="radio" name="end" value="novo" ${ck.endId === 'novo' ? 'checked' : ''}><span><b>Usar um novo endereço</b></span></label></fieldset>
        <div id="novo-end" ${ck.endId === 'novo' ? '' : 'hidden'}>${G.formEndereco('ck')}</div>`;
    }
    if (ck.passo === 2) {
      if (ck.modo === 'assinatura') {
        const ent = G.somarDias(new Date(), 5);
        return `<p>Entrega mensal com <b>frete incluso</b> em ${G.textoEndereco(t.end)}.</p><p>Primeira entrega prevista para <b>${G.dataLonga(ent.toISOString())}</b>; as próximas, a cada mês.</p>
          ${G.campo({ id: 'ck-moagem', rotulo: 'Como você quer receber o café do mês?', type: 'select', opcoes: D.moagens.map((mo) => `<option value="${mo.id}" ${ck.moagem === mo.id ? 'selected' : ''}>${mo.rotulo}</option>`).join('') })}`;
      }
      return `<p class="dica">Entregar em: ${G.textoEndereco(t.end)}</p>
        <fieldset class="lista-radio"><legend class="sr">Forma de entrega</legend>${t.opcoes.map((o) => `<label class="radio-card"><input type="radio" name="frete" value="${o.id}" ${t.freteOpcao.id === o.id ? 'checked' : ''}><span><b>${o.nome} · ${o.valor ? G.dinheiro(o.valor) : 'Grátis'}</b><small>até ${o.prazo} dias úteis</small></span></label>`).join('')}</fieldset>
        ${t.falta > 0 ? `<p class="dica">Faltam ${G.dinheiro(t.falta)} para o frete grátis na entrega econômica.</p>` : ''}`;
    }
    if (ck.passo === 3) {
      const opc = ck.modo === 'assinatura' ? [['pix', 'Pix'], ['cartao', 'Cartão de crédito']] : [['pix', 'Pix'], ['cartao', 'Cartão de crédito'], ['boleto', 'Boleto']];
      return `<fieldset class="abas-pag"><legend class="sr">Forma de pagamento</legend>${opc.map(([v, tx]) => `<label class="radio-card"><input type="radio" name="pag" value="${v}" ${ck.pag === v ? 'checked' : ''}><span><b>${tx}</b></span></label>`).join('')}</fieldset>
        <div id="pag-corpo">${corpoPagamento(t)}</div>`;
    }
    // revisão
    const pg = ck.pag === 'pix' ? 'Pix (aprovação imediata simulada)' : ck.pag === 'boleto' ? 'Boleto bancário (compensação simulada)' : `${ck.cartao.bandeira} final ${ck.cartao.final} · ${ck.cartao.parcelas}x de ${G.dinheiro(t.total / ck.cartao.parcelas)} sem juros`;
    return `<dl class="revisao">
      <div><dt>Entrega</dt><dd>${G.textoEndereco(t.end)} <button type="button" class="lnk" data-ir-passo="1">Alterar</button></dd></div>
      <div><dt>${ck.modo === 'assinatura' ? 'Moagem' : 'Frete'}</dt><dd>${ck.modo === 'assinatura' ? G.rotMoagem(ck.moagem) : `${t.freteOpcao.nome}, até ${t.freteOpcao.prazo} dias úteis`} <button type="button" class="lnk" data-ir-passo="2">Alterar</button></dd></div>
      <div><dt>Pagamento</dt><dd id="rev-pag">${esc(pg)} <button type="button" class="lnk" data-ir-passo="3">Alterar</button></dd></div>
      <div><dt>Total</dt><dd><b>${G.dinheiro(t.total)}</b>${ck.modo === 'assinatura' ? ` <small>renova em ${G.dataLonga(G.somarMeses(new Date(), t.pl.meses).toISOString())}</small>` : ''}</dd></div></dl>
      <p class="dica">Ao confirmar, ${ck.modo === 'assinatura' ? 'a assinatura começa hoje e você pode pausar ou cancelar quando quiser.' : 'o estoque é reservado e o pedido aparece em Minha conta.'}</p>`;
  }
  function corpoPagamento(t) {
    if (ck.pag === 'pix') {
      if (!ck.pix || ck.pix.valor !== t.total || Date.now() > ck.pix.expira) ck.pix = { codigo: codigoPix(t.total), expira: Date.now() + 15 * 60e3, valor: t.total };
      return `<div class="pix"><div>${G.qrSvg(ck.pix.codigo)}</div><div><p>Escaneie o QR Code ou copie o código Pix. Valor: <b>${G.dinheiro(t.total)}</b>.</p>
        <label for="pix-codigo">Código Pix copia e cola</label><textarea id="pix-codigo" readonly rows="3">${ck.pix.codigo}</textarea>
        <button type="button" class="btn ghost peq" id="copiar-pix">Copiar código</button>
        <p class="tempo-pix">Expira em <b id="pix-tempo" aria-live="off">15:00</b></p><p class="dica">Na revisão, confirme o pedido: nesta demonstração, o Pix é aprovado na hora.</p></div></div>`;
    }
    if (ck.pag === 'boleto') return `<div class="boleto"><p>O boleto vence em <b>3 dias úteis</b>. Nesta demonstração, a compensação é simulada como imediata para o pedido seguir.</p><p class="dica">Você verá a linha digitável na confirmação.</p></div>`;
    const parc = ck.modo === 'assinatura' ? [1] : [1, 2, 3, 4, 5, 6].filter((n) => n === 1 || t.total / n >= 25);
    return `<div class="g2 cartao">
      ${G.campo({ id: 'cc-numero', rotulo: 'Número do cartão', auto: 'cc-number', attrs: 'inputmode="numeric" data-mascara="cartao" placeholder="0000 0000 0000 0000"', classe: 'larga', dica: 'Teste com 4111 1111 1111 1111. O número não é guardado.' })}
      ${G.campo({ id: 'cc-nome', rotulo: 'Nome impresso no cartão', auto: 'cc-name', classe: 'larga' })}
      ${G.campo({ id: 'cc-validade', rotulo: 'Validade (MM/AA)', auto: 'cc-exp', attrs: 'inputmode="numeric" data-mascara="validade" placeholder="MM/AA"' })}
      ${G.campo({ id: 'cc-cvv', rotulo: 'Código de segurança', auto: 'cc-csc', attrs: 'inputmode="numeric" maxlength="4"' })}
      ${G.campo({ id: 'cc-parcelas', rotulo: 'Parcelas', type: 'select', opcoes: parc.map((n) => `<option value="${n}">${n}x de ${G.dinheiro(t.total / n)} sem juros</option>`).join(''), classe: 'larga' })}
    </div><p id="cc-bandeira" class="dica" aria-live="polite"></p>`;
  }
  function ligarPasso(f, u, t) {
    $$('[data-ir-passo]', f).forEach((b) => b.addEventListener('click', () => { ck.passo = +b.dataset.irPasso; desenhar(); }));
    if (ck.passo === 1) {
      if ($('#ck-cep')) G.ligarEndereco(f, 'ck');
      f.addEventListener('change', (e) => { if (e.target.name === 'end') { ck.endId = e.target.value; $('#novo-end').hidden = ck.endId !== 'novo'; } });
    }
    if (ck.passo === 2 && ck.modo === 'pedido') f.addEventListener('change', (e) => { if (e.target.name === 'frete') { ck.frete = e.target.value; const c = G.carrinho(); c.frete = ck.frete; G.salvarCarrinho(c); desenhar(); } });
    if (ck.passo === 3) {
      const ligar = () => {
        G.aplicarMascaras(f);
        if (ck.pag === 'pix') {
          const tick = () => { const el = $('#pix-tempo'); if (!el) return; const s = Math.max(0, Math.round((ck.pix.expira - Date.now()) / 1000)); el.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; if (s === 0) { el.textContent = 'expirado — volte e gere outro código'; } };
          tick(); G.timers.push(setInterval(tick, 1000));
          $('#copiar-pix').addEventListener('click', () => { const fim = () => G.avisar('Código Pix copiado.'); if (navigator.clipboard) navigator.clipboard.writeText(ck.pix.codigo).then(fim, () => { $('#pix-codigo').select(); G.avisar('Selecione e copie o código manualmente.', 'erro'); }); else { $('#pix-codigo').select(); fim(); } });
        }
        if (ck.pag === 'cartao') $('#cc-numero').addEventListener('input', (e) => { const d = G.digitos(e.target.value); $('#cc-bandeira').textContent = d.length >= 4 ? 'Bandeira: ' + G.bandeira(d) : ''; });
      };
      f.addEventListener('change', (e) => { if (e.target.name === 'pag') { ck.pag = e.target.value; G.timers.forEach(clearInterval); G.timers = []; $('#pag-corpo').innerHTML = corpoPagamento(totais()); ligar(); } });
      ligar();
    }
  }
  function seguir(f) {
    const u = G.usuario();
    const resumoErro = $('.resumo-erro', f);
    if (ck.passo === 1) {
      const sel = $('input[name=end]:checked', f);
      ck.endId = sel ? sel.value : 'novo';
      if (ck.endId === 'novo') {
        const { e, er } = G.lerEndereco('ck');
        if (!G.marcarErros(f, er, '.resumo-erro')) return;
        if (!G.faixaCep(e.cep)) { G.marcarErros(f, { 'ck-cep': 'Não entregamos neste CEP.' }, '.resumo-erro'); return; }
        e.apelido = e.apelido === 'Endereço' ? 'Entrega' : e.apelido;
        G.atualizarUsuario(u.id, (x) => x.enderecos.push(e));
        ck.endId = e.id;
      }
      ck.passo = 2;
    } else if (ck.passo === 2) {
      if (ck.modo === 'assinatura') ck.moagem = $('#ck-moagem').value;
      else { const s = $('input[name=frete]:checked', f); if (!s) { resumoErro.textContent = 'Escolha uma forma de entrega.'; return; } ck.frete = s.value; }
      ck.passo = 3;
    } else if (ck.passo === 3) {
      if (ck.pag === 'cartao') {
        const num = G.digitos($('#cc-numero').value), nome = $('#cc-nome').value.trim(), val = $('#cc-validade').value, cvv = G.digitos($('#cc-cvv').value);
        const er = {};
        if (!G.luhn(num)) er['cc-numero'] = 'Número de cartão inválido. Confira os dígitos.';
        if (nome.length < 3 || !/\s/.test(nome)) er['cc-nome'] = 'Digite o nome como está no cartão.';
        const mv = /^(\d{2})\/(\d{2})$/.exec(val);
        if (!mv || +mv[1] < 1 || +mv[1] > 12) er['cc-validade'] = 'Use o formato MM/AA.';
        else { const fimMes = new Date(2000 + +mv[2], +mv[1], 0, 23, 59); if (fimMes < new Date()) er['cc-validade'] = 'Cartão vencido.'; }
        const precisa = G.bandeira(num) === 'Amex' ? 4 : 3;
        if (cvv.length !== precisa) er['cc-cvv'] = `O código tem ${precisa} números.`;
        if (!G.marcarErros(f, er, '.resumo-erro')) return;
        ck.cartao = { bandeira: G.bandeira(num), final: num.slice(-4), parcelas: +$('#cc-parcelas').value };
        $('#cc-numero').value = ''; $('#cc-cvv').value = '';
      }
      ck.passo = 4;
    } else return confirmar();
    desenhar();
  }
  function confirmar() {
    const u = G.usuario();
    const t = totais();
    const detalhe = ck.pag === 'pix' ? 'Pix' : ck.pag === 'boleto' ? 'Boleto bancário' : `${ck.cartao.bandeira} final ${ck.cartao.final} · ${ck.cartao.parcelas}x`;
    if (ck.modo === 'assinatura') {
      G.criarAssinatura(u, ck.plano, ck.moagem, t.end, detalhe);
      ck = null;
      G.avisar('Assinatura confirmada! Boas-vindas ao Clube Grão Norte.');
      G.ir('/clube/area');
      return;
    }
    // revalida estoque
    const prods = G.produtos();
    const falta = t.linhas.find((l) => { const va = prods.find((p) => p.id === l.p.id).variantes.find((v) => v.id === l.va.id); return va.estoque < G.noCarrinho(G.carrinho(), l.p.id, l.va.id); });
    if (falta) { $('.resumo-erro').textContent = `O estoque de ${falta.p.nome} (${falta.va.rotulo}) mudou. Ajuste o carrinho.`; G.abrirCarrinho(); return; }
    t.linhas.forEach((l) => { prods.find((p) => p.id === l.p.id).variantes.find((v) => v.id === l.va.id).estoque -= l.it.qtd; });
    G.salvarProdutos(prods);
    const agora = new Date().toISOString();
    const ped = { id: G.proximoNumero(), userId: u.id, cliente: u.nome, email: u.email, data: agora,
      itens: t.linhas.map((l) => ({ pid: l.p.id, vid: l.va.id, nome: l.p.nome, variante: l.va.rotulo, moagem: l.it.moagem, qtd: l.it.qtd, preco: l.preco })),
      subtotal: t.subtotal, desconto: t.desconto, cupom: t.cupom.ok ? t.cupom.cod : '', frete: t.frete, entrega: { id: t.freteOpcao.id, nome: t.freteOpcao.nome, prazo: t.freteOpcao.prazo }, total: t.total,
      pagamento: { tipo: ck.pag, detalhe, linha: ck.pag === 'boleto' ? linhaBoleto() : undefined }, endereco: t.end, status: 'pago', historico: [{ status: 'pago', data: agora }] };
    const l = G.pedidos(); l.push(ped); G.salvarPedidos(l);
    G.salvarCarrinho({ itens: [], cupom: '', cep: t.end.cep, frete: ck.frete });
    ck = null;
    G.ir('/pedido-confirmado/' + ped.id);
  }

  G.rota(/^\/pedido-confirmado\/([\w-]+)$/, (app, m) => {
    const u = G.usuario();
    const p = G.pedidos().find((x) => x.id === m[1] && x.userId === u.id);
    if (!p) { app.innerHTML = '<section class="band vazio"><h1>Pedido não encontrado</h1><a class="btn" href="#/conta">Meus pedidos</a></section>'; return; }
    app.innerHTML = `<section class="band"><div class="in estreito confirmado">
      <svg viewBox="0 0 80 80" width="72" height="72" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="var(--verde)"/><path d="M24 41l11 11 22-24" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <h1>Pedido confirmado!</h1>
      <p class="lead">Número do pedido: <b id="numero-pedido">${p.id}</b></p>
      <p>Enviamos o resumo para <b>${esc(p.email)}</b> (simulado). Total: <b>${G.dinheiro(p.total)}</b> · ${esc(p.pagamento.detalhe)}.</p>
      ${p.pagamento.linha ? `<div class="codigo-box"><p>Linha digitável do boleto (simulado):</p><p class="codigo pequeno">${p.pagamento.linha}</p></div>` : ''}
      ${G.linhaTempo(p)}
      <div class="acoes"><a class="btn" href="#/conta/pedido/${p.id}">Acompanhar pedido</a><a class="btn ghost" href="#/">Continuar comprando</a></div>
    </div></section>`;
  }, { auth: true });
})();
