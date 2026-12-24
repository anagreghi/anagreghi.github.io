/* Grão Norte — núcleo: armazenamento, segurança, sessão, carrinho, rotas e utilidades */
(function () {
  'use strict';
  const D = window.GN_DADOS;
  const G = (window.GN = {});
  const PREF = 'grao-';
  const VERSAO = 3;
  G.PREF = PREF;

  /* ---------- armazenamento ---------- */
  const ls = {
    get(k, def) { try { const v = localStorage.getItem(PREF + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
    set(k, v) { localStorage.setItem(PREF + k, JSON.stringify(v)); },
    del(k) { localStorage.removeItem(PREF + k); },
  };
  G.ls = ls;

  /* ---------- utilidades ---------- */
  const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  G.dinheiro = (n) => brl.format(Math.round(n * 100) / 100);
  G.r2 = (n) => Math.round(n * 100) / 100;
  G.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  G.norm = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  G.$ = (s, r) => (r || document).querySelector(s);
  G.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  G.data = (iso) => new Date(iso).toLocaleDateString('pt-BR');
  G.dataLonga = (iso) => new Date(iso).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' });
  G.dataHora = (iso) => new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  G.somarMeses = (d, n) => { const x = new Date(d); const dia = x.getDate(); x.setDate(1); x.setMonth(x.getMonth() + n); const ult = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(); x.setDate(Math.min(dia, ult)); return x; };
  G.somarDias = (d, n) => new Date(new Date(d).getTime() + n * 864e5);
  G.digitos = (s) => String(s || '').replace(/\D/g, '');
  G.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  /* ---------- validações ---------- */
  G.cpfValido = (v) => {
    const c = G.digitos(v);
    if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;
    const dv = (n) => { let s = 0; for (let i = 0; i < n; i++) s += +c[i] * (n + 1 - i); const r = (s * 10) % 11; return r === 10 ? 0 : r; };
    return dv(9) === +c[9] && dv(10) === +c[10];
  };
  G.emailValido = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim());
  G.telValido = (v) => { const d = G.digitos(v); return (d.length === 10 || d.length === 11) && +d.slice(0, 2) >= 11; };
  G.luhn = (v) => {
    const d = G.digitos(v); if (d.length < 13 || d.length > 19) return false;
    let s = 0, dobra = false;
    for (let i = d.length - 1; i >= 0; i--) { let n = +d[i]; if (dobra) { n *= 2; if (n > 9) n -= 9; } s += n; dobra = !dobra; }
    return s % 10 === 0;
  };
  G.bandeira = (v) => { const d = G.digitos(v); if (/^4/.test(d)) return 'Visa'; if (/^(5[1-5]|2[2-7])/.test(d)) return 'Mastercard'; if (/^3[47]/.test(d)) return 'Amex'; if (/^(636368|438935|504175|451416|636297|5067|4576|4011)/.test(d)) return 'Elo'; return 'Cartão'; };
  G.mascara = {
    cpf: (v) => G.digitos(v).slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
    tel: (v) => { const d = G.digitos(v).slice(0, 11); if (d.length <= 2) return d.length ? '(' + d : ''; if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`; if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`; return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`; },
    cep: (v) => { const d = G.digitos(v).slice(0, 8); return d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d; },
    cartao: (v) => G.digitos(v).slice(0, 19).replace(/(\d{4})(?=\d)/g, '$1 '),
    validade: (v) => { const d = G.digitos(v).slice(0, 4); return d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d; },
  };
  G.aplicarMascaras = (raiz) => {
    G.$$('[data-mascara]', raiz).forEach((el) => el.addEventListener('input', () => { el.value = G.mascara[el.dataset.mascara](el.value); }));
  };

  /* ---------- formulários acessíveis ---------- */
  G.campo = (o) => {
    const t = o.type || 'text';
    const attrs = o.attrs || '';
    const dica = o.dica ? `<small class="dica" id="${o.id}-dica">${o.dica}</small>` : '';
    const desc = [o.dica ? o.id + '-dica' : '', o.id + '-erro'].filter(Boolean).join(' ');
    const ctrl = t === 'select'
      ? `<select id="${o.id}" name="${o.nome || o.id}" aria-describedby="${desc}" ${attrs}>${o.opcoes}</select>`
      : t === 'textarea'
        ? `<textarea id="${o.id}" name="${o.nome || o.id}" aria-describedby="${desc}" rows="3" ${attrs}>${G.esc(o.valor || '')}</textarea>`
        : `<input id="${o.id}" name="${o.nome || o.id}" type="${t}" value="${G.esc(o.valor || '')}" aria-describedby="${desc}" ${o.auto ? `autocomplete="${o.auto}"` : ''} ${attrs}>`;
    return `<div class="campo ${o.classe || ''}"><label for="${o.id}">${o.rotulo}</label>${ctrl}${dica}<p class="erro" id="${o.id}-erro"></p></div>`;
  };
  // erros: { idDoCampo: 'mensagem' }. Retorna true se não houver erros.
  G.marcarErros = (form, erros, resumoSel) => {
    G.$$('[aria-invalid]', form).forEach((el) => el.removeAttribute('aria-invalid'));
    G.$$('.erro', form).forEach((p) => (p.textContent = ''));
    const ids = Object.keys(erros);
    ids.forEach((id) => {
      const el = document.getElementById(id); const p = document.getElementById(id + '-erro');
      if (el) el.setAttribute('aria-invalid', 'true');
      if (p) p.textContent = erros[id];
    });
    const resumo = resumoSel ? G.$(resumoSel, form) : null;
    if (resumo) resumo.textContent = ids.length ? (ids.length === 1 ? 'Corrija o campo destacado.' : `Corrija os ${ids.length} campos destacados.`) : '';
    if (ids.length) { const el = document.getElementById(ids[0]); if (el && el.focus) el.focus(); }
    return ids.length === 0;
  };

  /* ---------- segurança: senhas (PBKDF2-SHA256, ver ../comum/seguranca.js) ---------- */
  const S = (G.S = window.SegDemo);
  const NS = PREF; // tentativas, bloqueio e registro de eventos usam o mesmo prefixo
  const CRED_VERSAO = 2; // 2 = senhas em PBKDF2; suba ao trocar as senhas de demonstração
  // Formato antigo (SHA-256 de "salt:senha"): só serve para migrar contas criadas antes neste navegador.
  const legado = async (senha, reg) => !!(reg.salt && reg.hash) && S.iguais(await S.sha256(reg.salt + ':' + senha), reg.hash);
  const gravarSenha = (x, reg) => { x.senha = reg; delete x.salt; delete x.hash; };
  G.conferirSenha = async (u, senha) => {
    const r = await S.verificar(senha, u ? u.senha || { salt: u.salt, hash: u.hash } : null, legado);
    if (r.ok && r.novo) { G.atualizarUsuario(u.id, (x) => gravarSenha(x, r.novo)); S.registrar(NS, 'senha-migrada', u.email); }
    return r.ok;
  };
  G.definirSenha = async (id, senha) => { const reg = await S.gerarHash(senha); G.atualizarUsuario(id, (x) => gravarSenha(x, reg)); };

  /* ---------- dados ---------- */
  G.produtos = () => ls.get('produtos', []);
  G.salvarProdutos = (l) => ls.set('produtos', l);
  G.produto = (id) => G.produtos().find((p) => p.id === id);
  G.usuarios = () => ls.get('usuarios', []);
  G.salvarUsuarios = (l) => ls.set('usuarios', l);
  G.pedidos = () => ls.get('pedidos', []);
  G.salvarPedidos = (l) => ls.set('pedidos', l);
  G.assinaturas = () => ls.get('assinaturas', []);
  G.salvarAssinaturas = (l) => ls.set('assinaturas', l);
  G.proximoNumero = () => { const n = ls.get('seq', 10000) + 1; ls.set('seq', n); return 'GN-' + n; };
  G.usuario = () => { const s = G.sessao(); return s ? G.usuarios().find((u) => u.id === s.uid) || null : null; };
  G.atualizarUsuario = (id, fn) => { const l = G.usuarios(); const u = l.find((x) => x.id === id); if (u) { fn(u); G.salvarUsuarios(l); } return u; };

  G.STATUS = ['pago', 'separacao', 'enviado', 'entregue'];
  G.ROTULO_STATUS = { pago: 'Pagamento aprovado', separacao: 'Em separação', enviado: 'Enviado', entregue: 'Entregue', cancelado: 'Cancelado' };
  G.CURTO_STATUS = { pago: 'Pago', separacao: 'Separação', enviado: 'Enviado', entregue: 'Entregue', cancelado: 'Cancelado' };

  /* ---------- clube ---------- */
  G.assinaturaDe = (uid) => G.assinaturas().filter((a) => a.userId === uid && a.status !== 'cancelada').pop() || null;
  G.ehMembro = (u) => { u = u === undefined ? G.usuario() : u; return !!(u && G.assinaturaDe(u.id)); };
  G.valorPeriodo = (plano) => G.r2(D.planos[plano].mensal * D.planos[plano].meses);
  G.precoMembro = (preco) => G.r2(preco * 0.9);
  G.precoUnit = (p, va, membro) => (p.tipo === 'cafe' && (membro === undefined ? G.ehMembro() : membro) ? G.precoMembro(va.preco) : va.preco);

  /* ---------- frete e carrinho ---------- */
  G.FRETE_GRATIS = 199;
  G.faixaCep = (cep) => { const d = G.digitos(cep); if (d.length !== 8) return null; const p = +d[0]; return D.faixas.find((f) => p >= f.de && p <= f.ate) || null; };
  G.opcoesFrete = (cep) => {
    const f = G.faixaCep(cep); if (!f) return [];
    return [{ id: 'eco', nome: 'Econômica', valor: f.eco[0], prazo: f.eco[1] }, { id: 'exp', nome: 'Expressa', valor: f.exp[0], prazo: f.exp[1] }];
  };
  const dono = () => { const u = G.usuario(); return u ? u.id : 'convidado'; };
  const vazio = () => ({ itens: [], cupom: '', cep: '', frete: 'eco' });
  G.carrinho = (d) => Object.assign(vazio(), ls.get('carrinho-' + (d || dono()), {}));
  G.salvarCarrinho = (c, d) => { ls.set('carrinho-' + (d || dono()), c); G.atualizarContador && G.atualizarContador(); };
  G.noCarrinho = (c, pid, vid) => c.itens.filter((i) => i.pid === pid && i.vid === vid).reduce((s, i) => s + i.qtd, 0);
  G.adicionar = (pid, vid, moagem, qtd, d) => {
    const p = G.produto(pid); const va = p && p.variantes.find((v) => v.id === vid);
    if (!p || !va || !p.ativo) return { ok: false, msg: 'Produto indisponível.' };
    const c = G.carrinho(d);
    const ja = G.noCarrinho(c, pid, vid);
    const cabe = Math.max(0, va.estoque - ja);
    if (cabe <= 0) return { ok: false, msg: va.estoque === 0 ? 'Esta opção está esgotada.' : `Você já tem todo o estoque disponível (${va.estoque}) no carrinho.` };
    const q = Math.min(qtd, cabe);
    const m = p.tipo === 'cafe' ? moagem || 'grao' : '';
    const it = c.itens.find((i) => i.pid === pid && i.vid === vid && i.moagem === m);
    if (it) it.qtd += q; else c.itens.push({ pid, vid, moagem: m, qtd: q });
    G.salvarCarrinho(c, d);
    return { ok: true, qtd: q, msg: q < qtd ? `Só havia ${q} em estoque; adicionamos ${q}.` : `${p.nome} adicionado ao carrinho.` };
  };
  G.validarCupom = (codigo, subtotal, u) => {
    const cod = String(codigo || '').trim().toUpperCase(); if (!cod) return { ok: false, msg: '' };
    const c = D.cupons[cod];
    if (!c) return { ok: false, msg: `O cupom ${cod} não existe.` };
    if (c.assinante && !G.ehMembro(u === undefined ? G.usuario() : u)) return { ok: false, msg: `${cod} é exclusivo para assinantes ativos do Clube Grão Norte.` };
    if (subtotal < c.minimo) return { ok: false, msg: `${cod} vale para compras a partir de ${G.dinheiro(c.minimo)}.` };
    return { ok: true, cod, cupom: c, msg: `Cupom ${cod} aplicado: ${c.desc}.` };
  };
  G.calcular = (c, opt) => {
    opt = opt || {};
    const membro = G.ehMembro();
    const linhas = [];
    c.itens.forEach((it) => {
      const p = G.produto(it.pid); const va = p && p.variantes.find((v) => v.id === it.vid);
      if (!p || !va || !p.ativo) return;
      const preco = G.precoUnit(p, va, membro);
      linhas.push({ it, p, va, preco, total: G.r2(preco * it.qtd) });
    });
    const subtotal = G.r2(linhas.reduce((s, l) => s + l.total, 0));
    const cv = G.validarCupom(c.cupom, subtotal);
    const desconto = cv.ok && cv.cupom.tipo === 'pct' ? G.r2((subtotal * cv.cupom.valor) / 100) : 0;
    const base = G.r2(subtotal - desconto);
    const cep = opt.cep || c.cep;
    const gratis = base >= G.FRETE_GRATIS || (cv.ok && cv.cupom.tipo === 'frete');
    const opcoes = G.opcoesFrete(cep).map((o) => (o.id === 'eco' && gratis ? Object.assign({}, o, { valor: 0, gratis: true }) : o));
    const escolhida = opcoes.find((o) => o.id === (opt.frete || c.frete)) || opcoes[0] || null;
    const frete = escolhida ? escolhida.valor : 0;
    return { linhas, subtotal, desconto, cupom: cv, frete, freteOpcao: escolhida, opcoes, total: G.r2(base + frete), falta: Math.max(0, G.r2(G.FRETE_GRATIS - base)), qtd: linhas.reduce((s, l) => s + l.it.qtd, 0), membro };
  };
  G.mesclarCarrinho = (uid) => {
    const conv = G.carrinho('convidado'); if (!conv.itens.length && !conv.cupom) return 0;
    const meu = G.carrinho(uid);
    if (!meu.cupom && conv.cupom) meu.cupom = conv.cupom;
    if (!meu.cep && conv.cep) { meu.cep = conv.cep; meu.frete = conv.frete; }
    G.salvarCarrinho(meu, uid);
    let n = 0;
    conv.itens.forEach((i) => { const r = G.adicionar(i.pid, i.vid, i.moagem, i.qtd, uid); if (r.ok) n += r.qtd; });
    ls.del('carrinho-convidado');
    return n;
  };

  /* ---------- sessão: 15 min parada, 12 h no total ---------- */
  const lerSessao = () => { const s = ls.get('sessao', null); return s && typeof s === 'object' && s.uid ? s : null; };
  G.sessao = () => {
    const s = lerSessao();
    if (!s) { if (ls.get('sessao', null) != null) ls.del('sessao'); return null; } // formato antigo (só o id): sai
    const e = S.estadoSessao(s);
    if (e !== 'ok') { G.encerrarSessao(e); return null; }
    return s;
  };
  G.encerrarSessao = (motivo) => {
    ls.del('sessao'); G.msgSessao = S.msgExpirou(motivo); G._expirou = true;
    S.registrar(NS, 'sessao-expirada');
    G.atualizarContador && G.atualizarContador();
  };
  G.tocarSessao = () => { const s = lerSessao(); if (s && S.estadoSessao(s) === 'ok') ls.set('sessao', S.tocar(s)); };
  // chamada a cada 20 s: se a sessão expirou fora de uma navegação, avisa e redesenha (rota protegida vai para Entrar)
  G.conferirSessao = () => {
    const s = lerSessao(); const e = s && S.estadoSessao(s);
    if (s && e !== 'ok') G.encerrarSessao(e);
    if (G._expirou) { G._expirou = false; G.avisar(G.msgSessao, 'erro'); G.render(); }
  };
  // mesma mensagem para e-mail inexistente e senha errada; bloqueio de 5 min após 5 erros na mesma conta
  G.entrar = async (email, senha) => {
    email = String(email).trim().toLowerCase();
    const bloq = S.bloqueio(NS, email);
    if (bloq) return { erro: S.msgBloqueio(bloq) };
    const u = G.usuarios().find((x) => x.email === email) || null;
    if (!(await G.conferirSenha(u, senha))) {
      const f = S.falhou(NS, email);
      S.registrar(NS, f.bloqueadoMs ? 'bloqueio' : 'login-falhou', email);
      return { erro: f.bloqueadoMs ? S.msgBloqueio(f.bloqueadoMs) : 'E-mail ou senha incorretos. Confira e tente de novo.' };
    }
    S.acertou(NS, email);
    ls.set('sessao', S.novaSessao({ uid: u.id }));
    G.msgSessao = '';
    S.registrar(NS, 'login', email);
    const n = G.mesclarCarrinho(u.id);
    G.atualizarContador && G.atualizarContador();
    return { u, mesclados: n, senhaCurta: S.tamanho(senha) < S.MIN };
  };
  G.sair = () => { if (lerSessao()) S.registrar(NS, 'logout'); ls.del('sessao'); G.atualizarContador && G.atualizarContador(); };
  // pede a senha de novo antes de ação sensível, se o último login/confirmação tiver mais de 10 minutos
  G.reautenticar = (texto) => new Promise((res) => {
    const s = G.sessao(); const u = G.usuario();
    if (!s || !u) return res(false);
    if (S.recente(s)) return res(true);
    const d = G.$('#reautenticar'), f = G.$('#form-reaut'), campo = G.$('#reaut-senha'), erro = G.$('#reaut-senha-erro');
    G.$('#reaut-texto').textContent = texto || 'Por segurança, digite sua senha de novo para continuar.';
    G.$('#reaut-usuario').value = u.email;
    campo.value = ''; erro.textContent = ''; campo.removeAttribute('aria-invalid');
    let ok = false;
    const fim = () => { d.removeEventListener('close', fim); f.onsubmit = null; G.$('#reaut-nao').onclick = null; res(ok); };
    d.addEventListener('close', fim);
    G.$('#reaut-nao').onclick = () => d.close();
    f.onsubmit = async (e) => {
      e.preventDefault();
      const bloq = S.bloqueio(NS, u.email);
      if (!bloq && campo.value && (await G.conferirSenha(u, campo.value))) {
        S.acertou(NS, u.email); ls.set('sessao', S.reautenticou(G.sessao() || s)); S.registrar(NS, 'reautenticacao', u.email);
        ok = true; d.close(); return;
      }
      const fl = bloq ? { bloqueadoMs: bloq } : S.falhou(NS, u.email);
      if (fl.bloqueadoMs) { S.registrar(NS, 'bloqueio', u.email); d.close(); G.sair(); G.msgSessao = S.msgBloqueio(fl.bloqueadoMs); G.avisar(G.msgSessao, 'erro'); G.render(); return; }
      campo.setAttribute('aria-invalid', 'true'); erro.textContent = 'Senha incorreta.'; campo.value = ''; campo.focus();
    };
    d.showModal(); campo.focus();
  });

  /* ---------- carga inicial / restauração ---------- */
  function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  G.enderecoDeCep = (cep, numero, apelido) => { const d = G.digitos(cep); const e = D.ceps[d]; return { id: G.uid(), apelido: apelido || 'Casa', cep: d, rua: e.rua, numero, complemento: '', bairro: e.bairro, cidade: e.cidade, uf: e.uf }; };
  async function semear() {
    Object.keys(localStorage).filter((k) => k.startsWith(PREF) && k !== PREF + 'tema').forEach((k) => localStorage.removeItem(k));
    const produtos = JSON.parse(JSON.stringify(D.produtos));
    ls.set('produtos', produtos);
    const agora = Date.now();
    const usuarios = [];
    usuarios.push({ id: 'u-admin', admin: true, nome: D.admin.nome, email: D.admin.email, cpf: '', tel: '', senha: D.credenciais.admin, enderecos: [], favoritos: [], criado: new Date(agora - 90 * 864e5).toISOString() });
    for (let i = 0; i < D.clientesSeed.length; i++) {
      const c = D.clientesSeed[i];
      usuarios.push({ id: 'u-seed' + i, nome: c.nome, email: c.email, cpf: c.cpf, tel: c.tel, senha: D.credenciais.clientes[i], enderecos: [G.enderecoDeCep(c.cep, c.num)], favoritos: [], criado: new Date(agora - (60 - i * 7) * 864e5).toISOString() });
    }
    // pedidos históricos
    const r = rng(20261);
    const cafes = produtos.filter((p) => p.tipo === 'cafe');
    const pedidos = [];
    let seq = 10000;
    const total = 30;
    for (let k = 0; k < total; k++) {
      const dias = 13 - Math.floor((k * 14) / total);
      const quando = new Date(agora - dias * 864e5 - Math.floor(r() * 8 + 1) * 36e5);
      const cli = usuarios[1 + Math.floor(r() * 4)];
      const n = 1 + Math.floor(r() * 3);
      const itens = [];
      for (let j = 0; j < n; j++) {
        const p = r() < 0.82 ? cafes[Math.floor(r() * cafes.length)] : produtos[8 + Math.floor(r() * 4)];
        const va = p.variantes[Math.floor(r() * p.variantes.length)];
        if (itens.some((i) => i.pid === p.id && i.vid === va.id)) continue;
        itens.push({ pid: p.id, vid: va.id, nome: p.nome, variante: va.rotulo, moagem: p.tipo === 'cafe' ? D.moagens[Math.floor(r() * 4)].id : '', qtd: 1 + Math.floor(r() * 2), preco: va.preco });
      }
      const subtotal = G.r2(itens.reduce((s, i) => s + i.preco * i.qtd, 0));
      const cupom = r() < 0.2 && subtotal >= 80 ? 'BEMVINDO10' : '';
      const desconto = cupom ? G.r2(subtotal * 0.1) : 0;
      const end = cli.enderecos[0];
      const f = G.opcoesFrete(end.cep)[r() < 0.75 ? 0 : 1];
      const frete = f.id === 'eco' && subtotal - desconto >= G.FRETE_GRATIS ? 0 : f.valor;
      const etapas = dias >= 7 ? 3 : dias >= 4 ? 2 : dias >= 2 ? 1 : 0;
      const cancelado = k === 9 || k === 21;
      const historico = [];
      for (let e = 0; e <= etapas; e++) historico.push({ status: G.STATUS[e], data: new Date(quando.getTime() + e * 1.3 * 864e5).toISOString() });
      if (cancelado) { historico.length = 1; historico.push({ status: 'cancelado', data: new Date(quando.getTime() + 5 * 36e5).toISOString() }); }
      const tipos = ['pix', 'cartao', 'boleto'];
      const tp = tipos[Math.floor(r() * 3)];
      pedidos.push({ id: 'GN-' + ++seq, userId: cli.id, cliente: cli.nome, email: cli.email, data: quando.toISOString(), itens, subtotal, desconto, cupom, frete, entrega: { id: f.id, nome: f.nome, prazo: f.prazo }, total: G.r2(subtotal - desconto + frete), pagamento: { tipo: tp, detalhe: tp === 'cartao' ? 'Visa final 4242 · 1x' : tp === 'pix' ? 'Pix' : 'Boleto' }, endereco: end, status: historico[historico.length - 1].status, historico });
    }
    ls.set('usuarios', usuarios);
    ls.set('pedidos', pedidos);
    ls.set('seq', seq);
    // assinaturas de exemplo
    const ass = [['u-seed0', 'anual', 140, 'media'], ['u-seed1', 'mensal', 45, 'grao'], ['u-seed2', 'trimestral', 70, 'fina']].map(([uid, plano, diasAtras, moagem]) => {
      const inicio = new Date(agora - diasAtras * 864e5);
      const meses = D.planos[plano].meses;
      const cobrancas = []; let ci = inicio;
      while (ci.getTime() <= agora) { cobrancas.push({ data: ci.toISOString(), valor: G.valorPeriodo(plano), descricao: `Plano ${D.planos[plano].nome}`, status: 'paga' }); const prox = G.somarMeses(ci, meses); if (prox.getTime() > agora) break; ci = prox; }
      let ent = G.somarMeses(inicio, 1); while (ent.getTime() <= agora) ent = G.somarMeses(ent, 1);
      return { id: 'as-' + uid, userId: uid, plano, moagem, status: 'ativa', inicio: inicio.toISOString(), cicloInicio: ci.toISOString(), cicloFim: G.somarMeses(ci, meses).toISOString(), proximaEntrega: ent.toISOString(), cobrancas, credito: 0, eventos: [{ data: inicio.toISOString(), texto: 'Assinatura criada' }] };
    });
    ls.set('assinaturas', ass);
    ls.set('versao', VERSAO);
    ls.set('cred-versao', CRED_VERSAO);
  }
  // Quem já visitou mantém pedidos e contas: as contas de demonstração ganham as senhas novas (PBKDF2)
  // e as contas criadas pelo visitante migram do SHA-256 antigo no próximo login certo.
  function migrarCredenciais() {
    const l = G.usuarios();
    l.forEach((u) => {
      if (u.id === 'u-admin') gravarSenha(u, D.credenciais.admin);
      const m = /^u-seed(\d+)$/.exec(u.id); if (m && D.credenciais.clientes[+m[1]]) gravarSenha(u, D.credenciais.clientes[+m[1]]);
    });
    G.salvarUsuarios(l);
    if (typeof ls.get('sessao', null) !== 'object') ls.del('sessao');
    ls.set('cred-versao', CRED_VERSAO);
  }
  G.restaurar = semear;
  G.pronto = (async () => { if (ls.get('versao', 0) !== VERSAO) await semear(); else if (ls.get('cred-versao', 1) !== CRED_VERSAO) migrarCredenciais(); })();

  /* ---------- rotas ---------- */
  G.rotas = [];
  G.timers = [];
  G.rota = (re, fn, opts) => G.rotas.push({ re, fn, opts: opts || {} });
  G.ir = (rota) => { const alvo = '#' + rota; if (location.hash === alvo) G.render(); else location.hash = alvo; };
  G.rotaAtual = () => (location.hash.startsWith('#/') ? location.hash.slice(1) : '/');
  G.render = () => {
    if (location.hash.length > 1 && !location.hash.startsWith('#/') && G._renderizou) {
      const alvo = document.getElementById(location.hash.slice(1));
      if (alvo) { alvo.scrollIntoView({ behavior: 'smooth' }); if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1'); alvo.focus({ preventScroll: true }); }
      return;
    }
    G._renderizou = true;
    G.timers.forEach((t) => clearInterval(t)); G.timers = [];
    const h = G.rotaAtual();
    const [caminho, qs] = h.split('?');
    const q = new URLSearchParams(qs || '');
    const app = document.getElementById('app');
    const u = G.usuario();
    G._expirou = false; // se expirou agora, esta navegação já trata (vai para Entrar com o motivo)
    for (const r of G.rotas) {
      const m = caminho.match(r.re); if (!m) continue;
      if ((r.opts.auth || r.opts.admin) && !u) {
        G.avisar(G.msgSessao || (r.opts.admin ? 'Área administrativa: entre com a conta de administrador.' : 'Entre na sua conta para continuar.'), G.msgSessao ? 'erro' : 'ok');
        G.ir('/entrar?volta=' + encodeURIComponent(h));
        return;
      }
      app.innerHTML = '';
      if (r.opts.admin && !u.admin) { G.semAcesso(app); } else r.fn(app, m, q);
      G.atualizarTopo();
      const h1 = app.querySelector('h1');
      if (h1 && G.focarTitulo) { h1.setAttribute('tabindex', '-1'); h1.focus({ preventScroll: true }); }
      G.focarTitulo = true;
      window.scrollTo(0, 0);
      return;
    }
    app.innerHTML = `<section class="vazio band"><h1>Página não encontrada</h1><p>O endereço <code>${G.esc(h)}</code> não existe nesta loja.</p><a class="btn" href="#/">Voltar para a loja</a></section>`;
    G.atualizarTopo();
  };
  G.semAcesso = (app) => {
    app.innerHTML = `<section class="vazio band"><h1>Acesso restrito</h1><p>Esta área é só para a equipe da Grão Norte. Você está conectado como cliente.</p><div class="acoes"><a class="btn" href="#/">Voltar para a loja</a><button class="btn ghost" type="button" data-acao="sair-admin">Entrar com outra conta</button></div></section>`;
  };

  /* ---------- avisos e confirmação ---------- */
  G.avisar = (msg, tipo) => {
    const a = document.getElementById('aviso'); if (!a) return;
    a.textContent = msg; a.dataset.tipo = tipo || 'ok'; a.classList.add('ver');
    clearTimeout(G._av); G._av = setTimeout(() => { a.classList.remove('ver'); }, 4500);
  };
  G.confirmar = (titulo, texto, rotuloOk, perigo) => new Promise((res) => {
    const d = document.getElementById('confirmar');
    G.$('#confirmar-titulo').textContent = titulo;
    G.$('#confirmar-texto').textContent = texto;
    const ok = G.$('#confirmar-ok'); ok.textContent = rotuloOk || 'Confirmar'; ok.classList.toggle('perigo', !!perigo);
    const fim = (v) => { d.removeEventListener('close', aoFechar); ok.onclick = null; G.$('#confirmar-nao').onclick = null; res(v); };
    const aoFechar = () => fim(d.returnValue === 'ok');
    d.returnValue = '';
    d.addEventListener('close', aoFechar);
    ok.onclick = () => d.close('ok');
    G.$('#confirmar-nao').onclick = () => d.close('nao');
    d.showModal();
  });
})();
