/* Grão Norte — entrar, cadastro, recuperação de senha e Minha conta */
(function () {
  'use strict';
  const G = window.GN, D = window.GN_DADOS, S = G.S, esc = G.esc, $ = G.$, $$ = G.$$;
  const UFS = 'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
  const volta = (q) => { const v = q.get('volta'); return v && v.startsWith('/') ? v : null; };

  // senha nova: só tamanho (15 a 128), sem regra de composição; medidor de tamanho em vez de checklist
  function senhaNova(id, rotulo) {
    return `${G.campo({ id, rotulo, type: 'password', auto: 'new-password', dica: S.DICA })}${S.medidorHTML(id)}`;
  }
  function ligarMedidor(id) { S.ligarMedidor(document.getElementById(id), document.getElementById(id + '-medidor'), document.getElementById(id + '-tamanho')); }
  // tamanho + conferência em vazamentos (Have I Been Pwned); se a consulta falhar, aceita e só avisa
  async function conferirNova(senha, btn) {
    const txt = btn.textContent; btn.disabled = true; btn.textContent = 'Conferindo a senha…';
    try { return await S.conferirNova(senha); } finally { btn.disabled = false; btn.textContent = txt; }
  }
  function dicaDemo() {
    return `<aside class="demo-box" aria-label="Contas de demonstração"><p><b>Contas de demonstração</b></p>
      <p>Painel de vendas: <code>${esc(D.admin.email)}</code> / <code>${esc(D.admin.senha)}</code></p>
      <p>Cliente assinante: <code>${esc(D.clientesSeed[0].email)}</code> / <code>${esc(D.senhaClientes)}</code></p>
      <p class="dica"><b>Segurança desta demonstração:</b> senhas guardadas só como hash PBKDF2 (600 mil iterações), mínimo de 15 caracteres, senha nova conferida contra vazamentos conhecidos, bloqueio após 5 tentativas erradas e sessão que expira em 15 minutos parada. Os dados ficam só neste navegador. Login por passkey precisa de servidor, por isso não está nesta demo.</p></aside>`;
  }

  /* ---------- entrar ---------- */
  G.rota(/^\/entrar$/, (app, m, q) => {
    if (G.usuario()) { G.ir(volta(q) || '/conta'); return; }
    const v = volta(q);
    app.innerHTML = `<section class="band"><div class="in estreito duas">
      <form id="form-entrar" class="painel-form" novalidate>
        <h1>Entrar</h1>${v && v.startsWith('/checkout') ? '<p class="dica">Entre ou crie sua conta para finalizar a compra. Seu carrinho continua salvo.</p>' : ''}
        ${G.msgSessao ? `<p class="dica" role="status">${esc(G.msgSessao)}</p>` : ''}
        <p class="resumo-erro" role="alert"></p>
        ${G.campo({ id: 'en-email', rotulo: 'E-mail', type: 'email', auto: 'username' })}
        ${G.campo({ id: 'en-senha', rotulo: 'Senha', type: 'password', auto: 'current-password' })}
        <button class="btn largo" type="submit">Entrar</button>
        <p class="links"><a href="#/esqueci">Esqueci minha senha</a> · <a href="#/cadastro${v ? '?volta=' + encodeURIComponent(v) : ''}">Criar conta</a></p>
      </form>${dicaDemo()}</div></section>`;
    G.msgSessao = '';
    const f = $('#form-entrar');
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = $('#en-email').value.trim(); const senha = $('#en-senha').value;
      const er = {};
      if (!G.emailValido(email)) er['en-email'] = 'Digite um e-mail válido.';
      if (!senha) er['en-senha'] = 'Digite sua senha.';
      if (!G.marcarErros(f, er, '.resumo-erro')) return;
      const btn = $('button[type=submit]', f); btn.disabled = true;
      const r = await G.entrar(email, senha);
      btn.disabled = false;
      if (r.erro) { $('.resumo-erro', f).textContent = r.erro; $('#en-senha').value = ''; $('#en-senha').focus(); return; }
      G.avisar(`Olá, ${r.u.nome.split(' ')[0]}! Você entrou na sua conta.${r.mesclados ? ` ${r.mesclados} ${r.mesclados === 1 ? 'item do carrinho foi juntado' : 'itens do carrinho foram juntados'} à sua conta.` : ''}${r.senhaCurta ? ' Sua senha tem menos de 15 caracteres: troque em Dados pessoais.' : ''}`);
      G.ir(v || (r.u.admin ? '/admin' : '/conta'));
    });
  });

  /* ---------- cadastro ---------- */
  G.rota(/^\/cadastro$/, (app, m, q) => {
    if (G.usuario()) { G.ir('/conta'); return; }
    const v = volta(q);
    app.innerHTML = `<section class="band"><div class="in estreito">
      <form id="form-cadastro" class="painel-form" novalidate>
        <h1>Criar conta</h1><p class="dica">Todos os campos são obrigatórios.</p>
        <p class="resumo-erro" role="alert"></p>
        <div class="g2">
          ${G.campo({ id: 'ca-nome', rotulo: 'Nome completo', auto: 'name' })}
          ${G.campo({ id: 'ca-email', rotulo: 'E-mail', type: 'email', auto: 'email' })}
          ${G.campo({ id: 'ca-cpf', rotulo: 'CPF', auto: 'off', attrs: 'inputmode="numeric" data-mascara="cpf" placeholder="000.000.000-00"' })}
          ${G.campo({ id: 'ca-tel', rotulo: 'Celular', type: 'tel', auto: 'tel-national', attrs: 'data-mascara="tel" placeholder="(11) 91234-5678"' })}
          <div>${senhaNova('ca-senha', 'Senha')}</div>
          ${G.campo({ id: 'ca-senha2', rotulo: 'Confirmar senha', type: 'password', auto: 'new-password' })}
        </div>
        <details class="termos"><summary>Ler os termos de uso e a política de privacidade</summary><p>Esta é uma loja fictícia de demonstração. Seus dados ficam apenas no armazenamento local deste navegador, não são enviados a nenhum servidor e podem ser apagados no botão "Restaurar dados da demonstração". Nenhuma compra é cobrada.</p></details>
        <div class="campo"><label class="chk"><input type="checkbox" id="ca-termos" aria-describedby="ca-termos-erro"> Li e aceito os termos de uso e a política de privacidade</label><p class="erro" id="ca-termos-erro"></p></div>
        <button class="btn largo" type="submit">Criar minha conta</button>
        <p class="links">Já tem conta? <a href="#/entrar${v ? '?volta=' + encodeURIComponent(v) : ''}">Entrar</a></p>
      </form></div></section>`;
    const f = $('#form-cadastro');
    G.aplicarMascaras(f); ligarMedidor('ca-senha');
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const d = { nome: $('#ca-nome').value.trim().replace(/\s+/g, ' '), email: $('#ca-email').value.trim().toLowerCase(), cpf: G.digitos($('#ca-cpf').value), tel: G.digitos($('#ca-tel').value), senha: $('#ca-senha').value, senha2: $('#ca-senha2').value };
      const er = {};
      if (d.nome.split(' ').length < 2 || d.nome.length < 5) er['ca-nome'] = 'Digite nome e sobrenome.';
      if (!G.emailValido(d.email)) er['ca-email'] = 'Digite um e-mail válido, como nome@exemplo.com.';
      else if (G.usuarios().some((u) => u.email === d.email)) er['ca-email'] = 'Já existe uma conta com este e-mail. Entre ou recupere a senha.';
      if (!G.cpfValido(d.cpf)) er['ca-cpf'] = 'CPF inválido. Confira os 11 números.';
      else if (G.usuarios().some((u) => u.cpf === d.cpf)) er['ca-cpf'] = 'Este CPF já está cadastrado.';
      if (!G.telValido(d.tel)) er['ca-tel'] = 'Digite um celular com DDD.';
      const et = S.erroTamanho(d.senha); if (et) er['ca-senha'] = et;
      if (!d.senha2) er['ca-senha2'] = 'Repita a senha.';
      else if (d.senha2 !== d.senha) er['ca-senha2'] = 'As senhas não são iguais.';
      if (!$('#ca-termos').checked) er['ca-termos'] = 'É preciso aceitar os termos para criar a conta.';
      if (!G.marcarErros(f, er, '.resumo-erro')) return;
      const btn = $('button[type=submit]', f);
      const cn = await conferirNova(d.senha, btn);
      if (cn.erro) { G.marcarErros(f, { 'ca-senha': cn.erro }, '.resumo-erro'); return; }
      if (G.usuarios().some((u) => u.email === d.email)) { G.marcarErros(f, { 'ca-email': 'Já existe uma conta com este e-mail. Entre ou recupere a senha.' }, '.resumo-erro'); return; }
      btn.disabled = true;
      const u = { id: 'u-' + G.uid(), nome: d.nome, email: d.email, cpf: d.cpf, tel: d.tel, senha: await S.gerarHash(d.senha), enderecos: [], favoritos: [], criado: new Date().toISOString() };
      const l = G.usuarios(); l.push(u); G.salvarUsuarios(l);
      S.registrar(G.PREF, 'conta-criada', d.email);
      await G.entrar(d.email, d.senha);
      G.avisar(`Conta criada! Boas-vindas à Grão Norte, ${d.nome.split(' ')[0]}. Use BEMVINDO10 na primeira compra.${cn.aviso ? ' ' + cn.aviso : ''}`);
      G.ir(v || '/conta');
    });
  });

  /* ---------- esqueci a senha ---------- */
  G.rota(/^\/esqueci$/, (app) => {
    app.innerHTML = `<section class="band"><div class="in estreito">
      <div class="painel-form"><h1>Recuperar senha</h1>
      <form id="form-esqueci" novalidate><p class="dica">Informe o e-mail da sua conta. Vamos gerar um código de 6 dígitos.</p>
        ${G.campo({ id: 'es-email', rotulo: 'E-mail da conta', type: 'email', auto: 'email' })}
        <button class="btn" type="submit">Gerar código</button></form>
      <div id="codigo-demo" aria-live="polite"></div>
      <form id="form-redefinir" novalidate hidden><h2>Nova senha</h2><p class="resumo-erro" role="alert"></p>
        ${G.campo({ id: 're-codigo', rotulo: 'Código de 6 dígitos', auto: 'one-time-code', attrs: 'inputmode="numeric" maxlength="6"' })}
        ${senhaNova('re-senha', 'Nova senha')}
        ${G.campo({ id: 're-senha2', rotulo: 'Confirmar nova senha', type: 'password', auto: 'new-password' })}
        <button class="btn" type="submit">Salvar nova senha</button></form>
      <p class="links"><a href="#/entrar">Voltar para entrar</a></p></div></div></section>`;
    const f1 = $('#form-esqueci'), f2 = $('#form-redefinir');
    ligarMedidor('re-senha');
    f1.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('#es-email').value.trim().toLowerCase();
      if (!G.marcarErros(f1, G.emailValido(email) ? {} : { 'es-email': 'Digite um e-mail válido.' })) return;
      // mesma resposta exista ou não a conta (não revela quem tem cadastro); sem conta, o código simplesmente não funciona
      const codigo = S.codigo(6);
      G.ls.set('reset', { email, codigo, expira: Date.now() + 15 * 60e3, tentativas: 0 });
      $('#codigo-demo').innerHTML = `<div class="codigo-box"><p>Se houver uma conta com <b>${esc(email)}</b>, o código foi enviado e vale por 15 minutos. Demonstração: numa loja real ele chegaria por e-mail; aqui aparece abaixo.</p><p class="codigo" id="codigo-gerado">${codigo}</p></div>`;
      f2.hidden = false; $('#re-codigo').focus();
    });
    f2.addEventListener('submit', async (e) => {
      e.preventDefault();
      const r = G.ls.get('reset', null);
      const cod = G.digitos($('#re-codigo').value); const s = $('#re-senha').value, s2 = $('#re-senha2').value;
      const er = {};
      const u = r && G.usuarios().find((x) => x.email === r.email);
      if (!r || Date.now() > r.expira) er['re-codigo'] = 'Código expirado. Gere um novo.';
      else if (r.tentativas >= 5) er['re-codigo'] = 'Muitas tentativas. Gere um novo código.';
      else if (!u || !S.iguais(cod, r.codigo)) { er['re-codigo'] = 'Código incorreto.'; r.tentativas++; G.ls.set('reset', r); }
      const et = S.erroTamanho(s); if (et) er['re-senha'] = et;
      if (s2 !== s || !s2) er['re-senha2'] = 'As senhas não são iguais.';
      if (!G.marcarErros(f2, er, '.resumo-erro')) return;
      const cn = await conferirNova(s, $('button[type=submit]', f2));
      if (cn.erro) { G.marcarErros(f2, { 're-senha': cn.erro }, '.resumo-erro'); return; }
      await G.definirSenha(u.id, s);
      S.acertou(G.PREF, u.email); S.registrar(G.PREF, 'senha-redefinida', u.email);
      G.ls.del('reset');
      G.avisar('Senha redefinida. Entre com a nova senha.' + (cn.aviso ? ' ' + cn.aviso : ''));
      G.ir('/entrar');
    });
  });

  /* ---------- endereço (reutilizado no checkout) ---------- */
  G.formEndereco = (px, e) => {
    e = e || {};
    return `<div class="g2 endereco">
      ${G.campo({ id: px + '-apelido', rotulo: 'Apelido (ex.: Casa, Trabalho)', valor: e.apelido || '' })}
      ${G.campo({ id: px + '-cep', rotulo: 'CEP', valor: G.mascara.cep(e.cep || ''), auto: 'postal-code', attrs: 'inputmode="numeric" data-mascara="cep" placeholder="00000-000"', dica: 'Exemplos: 01310-100, 20040-020, 30130-010, 40020-000, 80010-010' })}
      ${G.campo({ id: px + '-rua', rotulo: 'Rua', valor: e.rua || '', auto: 'address-line1', classe: 'larga' })}
      ${G.campo({ id: px + '-numero', rotulo: 'Número', valor: e.numero || '' })}
      ${G.campo({ id: px + '-comp', rotulo: 'Complemento (opcional)', valor: e.complemento || '', auto: 'address-line2' })}
      ${G.campo({ id: px + '-bairro', rotulo: 'Bairro', valor: e.bairro || '' })}
      ${G.campo({ id: px + '-cidade', rotulo: 'Cidade', valor: e.cidade || '', auto: 'address-level2' })}
      ${G.campo({ id: px + '-uf', rotulo: 'UF', type: 'select', opcoes: '<option value="">Selecione</option>' + UFS.map((u) => `<option ${e.uf === u ? 'selected' : ''}>${u}</option>`).join('') })}
    </div><p class="dica" id="${px}-cep-msg" aria-live="polite"></p>`;
  };
  G.ligarEndereco = (raiz, px) => {
    G.aplicarMascaras(raiz);
    const cep = document.getElementById(px + '-cep');
    cep.addEventListener('input', () => {
      const d = G.digitos(cep.value); const msg = document.getElementById(px + '-cep-msg');
      if (d.length !== 8) { msg.textContent = ''; return; }
      const e = D.ceps[d];
      if (e) {
        document.getElementById(px + '-rua').value = e.rua; document.getElementById(px + '-bairro').value = e.bairro;
        document.getElementById(px + '-cidade').value = e.cidade; document.getElementById(px + '-uf').value = e.uf;
        msg.textContent = `Endereço encontrado: ${e.rua}, ${e.cidade}/${e.uf}. Falta o número.`;
        document.getElementById(px + '-numero').focus();
      } else msg.textContent = 'CEP fora da tabela de exemplo: preencha o endereço manualmente.';
    });
  };
  G.lerEndereco = (px) => {
    const v = (s) => document.getElementById(px + '-' + s).value.trim();
    const e = { id: G.uid(), apelido: v('apelido') || 'Endereço', cep: G.digitos(v('cep')), rua: v('rua'), numero: v('numero'), complemento: v('comp'), bairro: v('bairro'), cidade: v('cidade'), uf: v('uf') };
    const er = {};
    if (e.cep.length !== 8) er[px + '-cep'] = 'Digite um CEP com 8 números.';
    if (e.rua.length < 3) er[px + '-rua'] = 'Informe a rua.';
    if (!e.numero) er[px + '-numero'] = 'Informe o número (ou "s/n").';
    if (!e.bairro) er[px + '-bairro'] = 'Informe o bairro.';
    if (!e.cidade) er[px + '-cidade'] = 'Informe a cidade.';
    if (!e.uf) er[px + '-uf'] = 'Selecione a UF.';
    return { e, er };
  };
  G.textoEndereco = (e) => `${esc(e.rua)}, ${esc(e.numero)}${e.complemento ? ' – ' + esc(e.complemento) : ''} · ${esc(e.bairro)} · ${esc(e.cidade)}/${esc(e.uf)} · CEP ${G.mascara.cep(e.cep)}`;

  /* ---------- Minha conta ---------- */
  function moldura(app, ativa, titulo, corpo) {
    const u = G.usuario();
    const membro = G.ehMembro(u);
    const abas = [['pedidos', 'Meus pedidos', '#/conta'], ['assinatura', 'Assinatura', membro ? '#/clube/gerenciar' : '#/clube'], ['favoritos', 'Favoritos', '#/conta/favoritos'], ['enderecos', 'Endereços', '#/conta/enderecos'], ['perfil', 'Dados pessoais', '#/conta/perfil']];
    app.innerHTML = `<section class="band"><div class="in conta">
      <aside class="menu-conta"><p class="ola">Olá, <b>${esc(u.nome.split(' ')[0])}</b></p>${membro ? '<p class="selo-membro">Assinante do clube</p>' : ''}
        <nav aria-label="Minha conta">${abas.map(([id, t, h]) => `<a href="${h}" ${id === ativa ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
        <button type="button" class="btn ghost peq" data-acao="sair">Sair da conta</button></aside>
      <div class="conteudo-conta"><h1>${titulo}</h1>${corpo}</div></div></section>`;
  }
  G.linhaTempo = (p) => {
    if (p.status === 'cancelado') {
      const c = p.historico.find((h) => h.status === 'cancelado');
      return `<ol class="tempo cancelado"><li class="feito"><span>Pedido feito</span><small>${G.dataHora(p.data)}</small></li><li class="feito x"><span>Cancelado</span><small>${c ? G.dataHora(c.data) : ''}</small></li></ol>`;
    }
    return `<ol class="tempo" aria-label="Andamento do pedido">${G.STATUS.map((s) => {
      const h = p.historico.find((x) => x.status === s);
      const atual = p.status === s;
      return `<li class="${h ? 'feito' : ''}${atual ? ' atual' : ''}" ${atual ? 'aria-current="step"' : ''}><span>${G.CURTO_STATUS[s]}</span><small>${h ? G.dataHora(h.data) : 'pendente'}</small></li>`;
    }).join('')}</ol>`;
  };
  G.chip = (s) => `<span class="status s-${s}">${G.CURTO_STATUS[s]}</span>`;
  G.rota(/^\/conta(?:\/pedidos)?$/, (app) => {
    const u = G.usuario();
    const l = G.pedidos().filter((p) => p.userId === u.id).sort((a, b) => b.data.localeCompare(a.data));
    moldura(app, 'pedidos', 'Meus pedidos', l.length ? `<ul class="lista-pedidos">${l.map((p) => `<li class="pedido-card" data-pedido="${p.id}">
        <div class="pc-topo"><b>Pedido ${p.id}</b>${G.chip(p.status)}</div>
        <p><small>${G.dataLonga(p.data)} · ${p.itens.reduce((s, i) => s + i.qtd, 0)} itens · ${G.dinheiro(p.total)}</small></p>
        ${G.linhaTempo(p)}
        <a class="btn ghost peq" href="#/conta/pedido/${p.id}">Ver detalhes</a></li>`).join('')}</ul>`
      : `<div class="vazio"><p><b>Você ainda não fez nenhum pedido.</b></p><p>Os pedidos aparecem aqui com o andamento da entrega.</p><a class="btn" href="#/">Escolher um café</a></div>`);
  });
  G.rota(/^\/conta\/pedido\/([\w-]+)$/, (app, m) => {
    const u = G.usuario();
    const p = G.pedidos().find((x) => x.id === m[1] && x.userId === u.id);
    if (!p) { moldura(app, 'pedidos', 'Pedido não encontrado', '<p>Esse pedido não existe ou não é da sua conta.</p><a class="btn" href="#/conta">Ver meus pedidos</a>'); return; }
    const cancelavel = p.status === 'pago' || p.status === 'separacao';
    moldura(app, 'pedidos', `Pedido ${p.id}`, `
      <p>${G.chip(p.status)} feito em ${G.dataHora(p.data)}</p>
      ${G.linhaTempo(p)}
      <div class="g2 blocos">
        <section><h2>Itens</h2><ul class="itens-pedido">${p.itens.map((i) => `<li><span>${i.qtd}× ${esc(i.nome)} <small>${esc(i.variante)}${i.moagem ? ' · ' + G.rotMoagem(i.moagem) : ''}</small></span><b>${G.dinheiro(i.preco * i.qtd)}</b></li>`).join('')}</ul>
          <dl class="totais"><div><dt>Subtotal</dt><dd>${G.dinheiro(p.subtotal)}</dd></div>${p.desconto ? `<div class="desc"><dt>Desconto${p.cupom ? ' (' + esc(p.cupom) + ')' : ''}</dt><dd>−${G.dinheiro(p.desconto)}</dd></div>` : ''}<div><dt>Frete (${esc(p.entrega.nome)})</dt><dd>${p.frete ? G.dinheiro(p.frete) : 'Grátis'}</dd></div><div class="total"><dt>Total</dt><dd id="pd-total">${G.dinheiro(p.total)}</dd></div></dl></section>
        <section><h2>Entrega</h2><p>${G.textoEndereco(p.endereco)}</p><p><small>${esc(p.entrega.nome)}: até ${p.entrega.prazo} dias úteis</small></p>
          <h2>Pagamento</h2><p>${esc(p.pagamento.detalhe)}</p></section>
      </div>
      <div class="acoes"><button class="btn" type="button" id="recomprar">Comprar de novo</button>
        ${cancelavel ? '<button class="btn ghost perigo" type="button" id="cancelar-pedido">Cancelar pedido</button>' : p.status !== 'cancelado' ? '<p class="dica">Pedidos já enviados não podem ser cancelados por aqui.</p>' : ''}</div>`);
    $('#recomprar').addEventListener('click', () => {
      let n = 0; const falhas = [];
      p.itens.forEach((i) => { const r = G.adicionar(i.pid, i.vid, i.moagem, i.qtd); if (r.ok) n += r.qtd; else falhas.push(i.nome); });
      G.avisar(n ? `${n} ${n === 1 ? 'item adicionado' : 'itens adicionados'} ao carrinho.${falhas.length ? ' Indisponível: ' + falhas.join(', ') + '.' : ''}` : 'Nenhum item deste pedido está disponível agora.', n ? 'ok' : 'erro');
      if (n) G.abrirCarrinho();
    });
    const bc = $('#cancelar-pedido');
    if (bc) bc.addEventListener('click', async () => {
      if (!(await G.confirmar('Cancelar o pedido?', `O pedido ${p.id} será cancelado e o valor de ${G.dinheiro(p.total)} estornado (simulação).`, 'Sim, cancelar', true))) return;
      G.cancelarPedido(p.id);
      G.avisar(`Pedido ${p.id} cancelado. O estoque foi devolvido e o estorno é simulado.`);
      G.render();
    });
  });
  G.cancelarPedido = (id) => {
    const l = G.pedidos(); const p = l.find((x) => x.id === id);
    if (!p || !(p.status === 'pago' || p.status === 'separacao')) return false;
    p.status = 'cancelado'; p.historico.push({ status: 'cancelado', data: new Date().toISOString() });
    G.salvarPedidos(l);
    const prods = G.produtos();
    p.itens.forEach((i) => { const pr = prods.find((x) => x.id === i.pid); const va = pr && pr.variantes.find((v) => v.id === i.vid); if (va) va.estoque += i.qtd; });
    G.salvarProdutos(prods);
    return true;
  };
  G.rota(/^\/conta\/favoritos$/, (app) => {
    const u = G.usuario();
    const l = u.favoritos.map(G.produto).filter((p) => p && p.ativo);
    moldura(app, 'favoritos', 'Favoritos', l.length ? `<ul class="favs">${l.map((p) => `<li><div class="mini">${G.svgProduto(p, '')}</div><div><a href="#/produto/${p.id}"><b>${esc(p.nome)}</b></a><small>a partir de ${G.dinheiro(Math.min(...p.variantes.map((v) => G.precoUnit(p, v))))}</small></div><button type="button" class="lnk" data-desfav="${p.id}">Remover</button></li>`).join('')}</ul>`
      : '<div class="vazio"><p><b>Nenhum favorito ainda.</b></p><p>Toque em “Favoritar” na página de um café para guardá-lo aqui.</p><a class="btn" href="#/">Explorar a loja</a></div>');
    $$('[data-desfav]', app).forEach((b) => b.addEventListener('click', () => { G.atualizarUsuario(u.id, (x) => { x.favoritos = x.favoritos.filter((f) => f !== b.dataset.desfav); }); G.avisar('Removido dos favoritos.'); G.render(); }));
  });
  G.rota(/^\/conta\/enderecos$/, (app) => {
    const u = G.usuario();
    moldura(app, 'enderecos', 'Endereços', `
      ${u.enderecos.length ? `<ul class="enderecos">${u.enderecos.map((e, i) => `<li><p><b>${esc(e.apelido)}</b>${i === 0 ? ' <span class="status s-entregue">Principal</span>' : ''}</p><p>${G.textoEndereco(e)}</p>
        <div class="acoes">${i ? `<button type="button" class="lnk" data-principal="${e.id}">Tornar principal</button>` : ''}<button type="button" class="lnk perigo" data-remover-end="${e.id}">Remover</button></div></li>`).join('')}</ul>` : '<p class="vazio-txt">Nenhum endereço salvo ainda.</p>'}
      <form id="form-endereco" class="painel-form" novalidate><h2>Novo endereço</h2>${G.formEndereco('ne')}<button class="btn" type="submit">Salvar endereço</button></form>`);
    const f = $('#form-endereco');
    G.ligarEndereco(f, 'ne');
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const { e: end, er } = G.lerEndereco('ne');
      if (!G.marcarErros(f, er)) return;
      G.atualizarUsuario(u.id, (x) => x.enderecos.push(end));
      G.avisar('Endereço salvo.'); G.render();
    });
    $$('[data-principal]', app).forEach((b) => b.addEventListener('click', () => { G.atualizarUsuario(u.id, (x) => { const i = x.enderecos.findIndex((e) => e.id === b.dataset.principal); x.enderecos.unshift(x.enderecos.splice(i, 1)[0]); }); G.avisar('Endereço principal atualizado.'); G.render(); }));
    $$('[data-remover-end]', app).forEach((b) => b.addEventListener('click', async () => {
      if (!(await G.confirmar('Remover endereço?', 'Ele deixa de aparecer no checkout. Pedidos antigos não mudam.', 'Remover', true))) return;
      G.atualizarUsuario(u.id, (x) => { x.enderecos = x.enderecos.filter((e) => e.id !== b.dataset.removerEnd); }); G.avisar('Endereço removido.'); G.render();
    }));
  });
  G.rota(/^\/conta\/perfil$/, (app) => {
    const u = G.usuario();
    moldura(app, 'perfil', 'Dados pessoais', `
      <form id="form-perfil" class="painel-form" novalidate><p class="resumo-erro" role="alert"></p><div class="g2">
        ${G.campo({ id: 'pf-nome', rotulo: 'Nome completo', valor: u.nome, auto: 'name' })}
        ${G.campo({ id: 'pf-email', rotulo: 'E-mail', type: 'email', valor: u.email, auto: 'email' })}
        ${G.campo({ id: 'pf-tel', rotulo: 'Celular', type: 'tel', valor: G.mascara.tel(u.tel), attrs: 'data-mascara="tel"' })}
        ${G.campo({ id: 'pf-cpf', rotulo: 'CPF', valor: u.cpf ? G.mascara.cpf(u.cpf) : '—', attrs: 'readonly', dica: 'O CPF não pode ser alterado.' })}
      </div><button class="btn" type="submit">Salvar alterações</button></form>
      <form id="form-senha" class="painel-form" novalidate><h2>Trocar senha</h2><p class="resumo-erro" role="alert"></p>
        ${G.campo({ id: 'ps-atual', rotulo: 'Senha atual', type: 'password', auto: 'current-password' })}
        ${senhaNova('ps-nova', 'Nova senha')}
        ${G.campo({ id: 'ps-nova2', rotulo: 'Confirmar nova senha', type: 'password', auto: 'new-password' })}
        <button class="btn ghost" type="submit">Trocar senha</button></form>`);
    const f = $('#form-perfil'); G.aplicarMascaras(f);
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nome = $('#pf-nome').value.trim().replace(/\s+/g, ' '), email = $('#pf-email').value.trim().toLowerCase(), tel = G.digitos($('#pf-tel').value);
      const er = {};
      if (nome.split(' ').length < 2) er['pf-nome'] = 'Digite nome e sobrenome.';
      if (!G.emailValido(email)) er['pf-email'] = 'Digite um e-mail válido.';
      else if (G.usuarios().some((x) => x.email === email && x.id !== u.id)) er['pf-email'] = 'Este e-mail já é usado por outra conta.';
      if (!u.admin && !G.telValido(tel)) er['pf-tel'] = 'Digite um celular com DDD.';
      if (!G.marcarErros(f, er, '.resumo-erro')) return;
      // trocar o e-mail (que é o login) é ação sensível: pede a senha se o último login tiver mais de 10 min
      if (email !== u.email && !(await G.reautenticar('Para trocar o e-mail de acesso, confirme sua senha.'))) { G.avisar('O e-mail não foi alterado.', 'erro'); return; }
      if (!G.usuario()) return;
      G.atualizarUsuario(u.id, (x) => { x.nome = nome; x.email = email; x.tel = tel; });
      if (email !== u.email) S.registrar(G.PREF, 'email-trocado', email);
      G.avisar('Dados atualizados.'); G.atualizarTopo();
    });
    const fs = $('#form-senha'); ligarMedidor('ps-nova');
    fs.addEventListener('submit', async (e) => {
      e.preventDefault();
      const atual = $('#ps-atual').value, nova = $('#ps-nova').value, nova2 = $('#ps-nova2').value;
      const er = {};
      const et = S.erroTamanho(nova); if (et) er['ps-nova'] = et;
      if (nova !== nova2 || !nova2) er['ps-nova2'] = 'As senhas não são iguais.';
      // a senha atual vale como reautenticação; erros contam para o bloqueio da conta
      const bloq = S.bloqueio(G.PREF, u.email);
      if (bloq) er['ps-atual'] = S.msgBloqueio(bloq);
      else if (!atual || !(await G.conferirSenha(u, atual))) {
        const fl = S.falhou(G.PREF, u.email);
        if (fl.bloqueadoMs) { S.registrar(G.PREF, 'bloqueio', u.email); G.sair(); G.msgSessao = S.msgBloqueio(fl.bloqueadoMs); G.render(); return; }
        er['ps-atual'] = 'Senha atual incorreta.';
      }
      if (!G.marcarErros(fs, er, '.resumo-erro')) return;
      S.acertou(G.PREF, u.email);
      const cn = await conferirNova(nova, $('button[type=submit]', fs));
      if (cn.erro) { G.marcarErros(fs, { 'ps-nova': cn.erro }, '.resumo-erro'); return; }
      await G.definirSenha(u.id, nova);
      const s = G.sessao(); if (s) G.ls.set('sessao', S.reautenticou(s));
      S.registrar(G.PREF, 'senha-trocada', u.email);
      fs.reset(); $('#ps-nova').dispatchEvent(new Event('input')); G.avisar('Senha alterada.' + (cn.aviso ? ' ' + cn.aviso : ''));
    });
  });
})();
