/* Morada Serra — imobiliária fictícia (demonstração). Dados em localStorage com prefixo "morada-". */
(() => {
  'use strict';
  const D = window.MORADA_DADOS, F = window.MoradaFotos;
  const P = 'morada-';
  const POR_PAGINA = 6;
  const WA_NUM = '5500900000000'; // número fictício de exemplo
  const WA_TXT = '(00) 90000-0000';

  /* ---------- utilitários ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(P + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); } catch (e) { avisar('Não foi possível salvar neste navegador.'); } },
  };
  const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const brl0 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  const num = new Intl.NumberFormat('pt-BR');
  const moeda = (v) => brl.format(v);
  const moeda0 = (v) => brl0.format(v);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
  const uid = (pre) => pre + '-' + Date.now().toString(36).slice(-3).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, '0');
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const dataBR = (iso, op = { day: '2-digit', month: 'long', year: 'numeric' }) => new Date(iso.length === 10 ? iso + 'T12:00:00' : iso).toLocaleDateString('pt-BR', op);
  const chaveDia = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  function telValido(t) {
    const d = String(t).replace(/\D/g, '');
    if (!/^\d{10,11}$/.test(d)) return false;
    if (+d.slice(0, 2) < 11) return false;
    if (d.length === 11 && d[2] !== '9') return false;
    if (d.length === 10 && !/[2-5]/.test(d[2])) return false;
    return true;
  }
  const emailValido = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(e).trim());
  let avisoT;
  function avisar(msg) {
    const a = $('#aviso'); a.textContent = msg; a.classList.add('on');
    clearTimeout(avisoT); avisoT = setTimeout(() => a.classList.remove('on'), 3500);
  }
  function marcarErro(el, msg, alvo) {
    el.setAttribute('aria-invalid', 'true');
    if (alvo) alvo.textContent = msg;
    return false;
  }
  function limparErros(form) { $$('[aria-invalid]', form).forEach((e) => e.removeAttribute('aria-invalid')); }
  const ICO_CORACAO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.8 4.5c2.2 0 3.6 1.2 5.2 3 1.6-1.8 3-3 5.2-3 3.8 0 5.9 3.9 4.4 7.3C19.5 16.4 12 21 12 21z"/></svg>';
  const ICO_VAZIO = '<svg viewBox="0 0 90 70" aria-hidden="true"><polygon points="0,70 30,20 50,46 64,30 90,70" fill="var(--line)"/><polygon points="34,70 34,48 48,36 62,48 62,70" fill="var(--telha)" opacity=".5"/></svg>';

  /* ---------- catálogo ---------- */
  const catalogo = () => ls.get('catalogo', null) || D.imoveis.map((i) => ({ ...i, extras: [...i.extras] }));
  const salvarCatalogo = (a) => ls.set('catalogo', a);
  const publicos = () => catalogo().filter((i) => !i.oculto);
  const porId = (id) => catalogo().find((i) => i.id === id);
  const precoTxt = (im) => im.op === 'aluguel' ? `${moeda0(im.preco)}<small>/mês</small>` : moeda0(im.preco);
  const iptuMensal = (im) => im.iptuAnual / 12;

  /* ---------- favoritos e comparador ---------- */
  const favs = () => ls.get('favs', []);
  const cmps = () => ls.get('comparar', []);
  function atualizarBadges() {
    const vis = new Set(publicos().map((i) => i.id));
    $('#nFav').textContent = favs().filter((id) => vis.has(id)).length;
    $('#nCmp').textContent = cmps().filter((id) => vis.has(id)).length;
  }
  function alternarFav(id) {
    const f = favs(); const i = f.indexOf(id);
    if (i >= 0) f.splice(i, 1); else f.push(id);
    ls.set('favs', f);
    const im = porId(id);
    avisar(i >= 0 ? `Removido dos favoritos: ${im.titulo}` : `Salvo nos favoritos: ${im.titulo}`);
    $$(`.fav[data-id="${id}"]`).forEach((b) => { b.setAttribute('aria-pressed', String(i < 0)); });
    atualizarBadges();
    if (rotaAtual().nome === 'favoritos') renderFavoritos();
  }
  function alternarCmp(id) {
    const vis = new Set(publicos().map((i) => i.id));
    const c = cmps().filter((x) => vis.has(x)); const i = c.indexOf(id);
    if (i >= 0) c.splice(i, 1);
    else {
      if (c.length >= 3) { avisar('Você pode comparar até 3 imóveis. Remova um para adicionar outro.'); return false; }
      c.push(id);
    }
    ls.set('comparar', c);
    $$(`.cmp[data-id="${id}"]`).forEach((b) => { b.setAttribute('aria-pressed', String(i < 0)); b.textContent = i < 0 ? 'No comparador' : 'Comparar'; });
    avisar(i >= 0 ? 'Removido do comparador.' : `Adicionado ao comparador (${c.length}/3).`);
    atualizarBadges();
    if (rotaAtual().nome === 'comparar') renderComparar();
    return true;
  }

  /* ---------- cartão de imóvel ---------- */
  function cartao(im, comId = false) {
    const fav = favs().includes(im.id), cmp = cmps().includes(im.id);
    return `<article class="card" data-id="${im.id}"${comId ? ` id="card-${im.id}"` : ''}>
      <div class="foto">${F.foto(im, 0)}</div>
      <span class="tag">${im.op === 'venda' ? 'Venda' : 'Aluguel'} · ${esc(cap(im.tipo))}</span>
      <button type="button" class="fav" data-id="${im.id}" aria-pressed="${fav}" aria-label="Favoritar ${esc(im.titulo)}">${ICO_CORACAO}</button>
      <div class="corpo">
        <p class="preco">${precoTxt(im)}</p>
        <h3><a href="#/imovel/${im.id}">${esc(im.titulo)}</a></h3>
        <p class="loc">${esc(im.bairro)} · ${esc(im.cidade)}</p>
        <ul class="specs"><li>${num.format(im.area)} m²</li><li>${plural(im.quartos, 'quarto', 'quartos')}</li><li>${plural(im.vagas, 'vaga', 'vagas')}</li>${im.pet ? '<li>Aceita pet</li>' : ''}${im.mobiliado ? '<li>Mobiliado</li>' : ''}</ul>
        <button type="button" class="cmp" data-id="${im.id}" aria-pressed="${cmp}">${cmp ? 'No comparador' : 'Comparar'}</button>
      </div>
    </article>`;
  }
  const vazio = (txt, acao = '') => `<div class="vazio">${ICO_VAZIO}<p>${txt}</p>${acao}</div>`;

  /* ---------- filtros ---------- */
  const PADRAO = { op: 'comprar', tipo: '', cidade: '', bairro: '', pmin: '', pmax: '', q: '', v: '', amin: '', amax: '', pet: false, mob: false, ord: 'recentes', p: 1 };
  const ORDENS = ['recentes', 'menor', 'maior', 'area', 'm2'];
  function lerFiltros(qs) {
    const u = new URLSearchParams(qs || '');
    const f = { ...PADRAO };
    f.op = u.get('op') === 'alugar' ? 'alugar' : 'comprar';
    const tipo = u.get('tipo') || ''; f.tipo = D.tipos.includes(tipo) ? tipo : '';
    const cid = u.get('cidade') || ''; f.cidade = D.cidades[cid] ? cid : '';
    const b = u.get('bairro') || ''; f.bairro = f.cidade && D.cidades[f.cidade][b] ? b : '';
    for (const k of ['pmin', 'pmax', 'amin', 'amax', 'q', 'v']) { const n = parseInt(u.get(k), 10); f[k] = Number.isFinite(n) && n >= 0 ? String(n) : ''; }
    f.pet = u.get('pet') === '1'; f.mob = u.get('mob') === '1';
    f.ord = ORDENS.includes(u.get('ord')) ? u.get('ord') : 'recentes';
    const p = parseInt(u.get('p'), 10); f.p = p > 0 ? p : 1;
    return f;
  }
  function filtrosQS(f) {
    const u = new URLSearchParams();
    u.set('op', f.op);
    for (const k of ['tipo', 'cidade', 'bairro', 'pmin', 'pmax', 'q', 'v', 'amin', 'amax']) if (f[k] !== '' && f[k] != null) u.set(k, f[k]);
    if (f.pet) u.set('pet', '1'); if (f.mob) u.set('mob', '1');
    if (f.ord !== 'recentes') u.set('ord', f.ord);
    if (f.p > 1) u.set('p', f.p);
    return u.toString();
  }
  function filtrar(lista, f) {
    const op = f.op === 'alugar' ? 'aluguel' : 'venda';
    const n = (k) => f[k] === '' ? null : +f[k];
    return lista.filter((i) => i.op === op
      && (!f.tipo || i.tipo === f.tipo) && (!f.cidade || i.cidade === f.cidade) && (!f.bairro || i.bairro === f.bairro)
      && (n('pmin') == null || i.preco >= n('pmin')) && (n('pmax') == null || i.preco <= n('pmax'))
      && (n('q') == null || i.quartos >= n('q')) && (n('v') == null || i.vagas >= n('v'))
      && (n('amin') == null || i.area >= n('amin')) && (n('amax') == null || i.area <= n('amax'))
      && (!f.pet || i.pet) && (!f.mob || i.mobiliado));
  }
  function ordenar(lista, ord) {
    const a = [...lista];
    const fn = {
      recentes: (x, y) => y.desde.localeCompare(x.desde) || x.id.localeCompare(y.id),
      menor: (x, y) => x.preco - y.preco, maior: (x, y) => y.preco - x.preco,
      area: (x, y) => y.area - x.area, m2: (x, y) => x.preco / x.area - y.preco / y.area,
    }[ord];
    return a.sort(fn);
  }
  function resumoFiltros(f) {
    const p = [f.op === 'alugar' ? 'Alugar' : 'Comprar'];
    if (f.tipo) p.push(cap(f.tipo)); if (f.bairro) p.push(f.bairro); if (f.cidade) p.push(f.cidade);
    if (f.pmin) p.push('a partir de ' + moeda0(+f.pmin)); if (f.pmax) p.push('até ' + moeda0(+f.pmax));
    if (f.q) p.push(f.q + '+ quartos'); if (f.v) p.push(f.v + '+ vagas');
    if (f.amin) p.push('mín. ' + f.amin + ' m²'); if (f.amax) p.push('máx. ' + f.amax + ' m²');
    if (f.pet) p.push('aceita pet'); if (f.mob) p.push('mobiliado');
    return p.join(' · ');
  }

  /* ---------- rotas ---------- */
  let filtrosAtuais = { ...PADRAO };
  let ultimaBusca = '#/?op=comprar';
  function rotaAtual() {
    const h = location.hash.replace(/^#/, '') || '/';
    const [caminho, qs = ''] = h.split('?');
    const partes = caminho.split('/').filter(Boolean);
    if (!partes.length) return { nome: 'busca', qs };
    if (partes[0] === 'imovel' && partes[1]) { let id = partes[1]; try { id = decodeURIComponent(id); } catch (e) { /* endereço cortado: cai em "não disponível" */ } return { nome: 'imovel', id }; }
    if (['favoritos', 'comparar', 'visitas', 'alertas', 'anuncie', 'corretor'].includes(partes[0])) return { nome: partes[0] };
    return { nome: 'busca', qs: '' };
  }
  function mostrar(nome) {
    $$('[data-view]').forEach((s) => { s.hidden = s.dataset.view !== nome; });
    $$('#nav a').forEach((a) => { if (a.dataset.rota === nome) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $('#nav').classList.remove('aberto'); $('#menuBtn').setAttribute('aria-expanded', 'false');
  }
  let rotaAnterior = '';
  function render() {
    const r = rotaAtual();
    mostrar(r.nome);
    atualizarBadges();
    if (r.nome === 'busca') { filtrosAtuais = lerFiltros(r.qs); preencherForm(filtrosAtuais); renderBusca(); }
    else if (r.nome === 'imovel') renderImovel(r.id);
    else if (r.nome === 'favoritos') renderFavoritos();
    else if (r.nome === 'comparar') renderComparar();
    else if (r.nome === 'visitas') renderVisitas();
    else if (r.nome === 'alertas') renderAlertas();
    else if (r.nome === 'anuncie') prepararAnuncio();
    else if (r.nome === 'corretor') renderCorretor();
    const chave = r.nome + (r.id || '');
    if (chave !== rotaAnterior && rotaAnterior) { window.scrollTo(0, 0); $('#app').focus({ preventScroll: true }); }
    rotaAnterior = chave;
  }
  window.addEventListener('hashchange', render);

  /* ---------- busca ---------- */
  const form = $('#filtros');
  function opcoes(sel, lista, primeira) { sel.innerHTML = `<option value="">${primeira}</option>` + lista.map((v) => `<option value="${esc(v)}">${esc(cap(v))}</option>`).join(''); }
  function preencherBairros(selB, cidade, primeira) {
    const bs = cidade ? Object.keys(D.cidades[cidade]) : [];
    selB.innerHTML = `<option value="">${cidade ? primeira : (primeira === 'Todos' ? 'Todos' : 'Escolha a cidade primeiro')}</option>` + bs.map((b) => `<option value="${esc(b)}">${esc(b)}</option>`).join('');
    selB.disabled = !cidade && primeira !== 'Todos';
  }
  opcoes($('#f-tipo'), D.tipos, 'Todos');
  opcoes($('#f-cidade'), Object.keys(D.cidades), 'Todas');
  function preencherForm(f) {
    form.elements.op.value = f.op;
    $('#f-tipo').value = f.tipo; $('#f-cidade').value = f.cidade;
    preencherBairros($('#f-bairro'), f.cidade, 'Todos'); $('#f-bairro').value = f.bairro;
    for (const k of ['pmin', 'pmax', 'amin', 'amax', 'q', 'v']) $('#f-' + k).value = f[k];
    $('#f-pet').checked = f.pet; $('#f-mob').checked = f.mob; $('#f-ord').value = f.ord;
    const alug = f.op === 'alugar';
    $('#f-pmin').step = $('#f-pmax').step = alug ? '100' : '1000';
  }
  function lerForm() {
    const f = { ...PADRAO };
    f.op = form.elements.op.value === 'alugar' ? 'alugar' : 'comprar';
    f.tipo = $('#f-tipo').value; f.cidade = $('#f-cidade').value; f.bairro = $('#f-bairro').value;
    if (f.cidade && f.bairro && !D.cidades[f.cidade][f.bairro]) f.bairro = '';
    for (const k of ['pmin', 'pmax', 'amin', 'amax', 'q', 'v']) { const v = $('#f-' + k).value.trim(); const n = parseInt(v, 10); f[k] = v !== '' && Number.isFinite(n) && n >= 0 ? String(n) : ''; }
    f.pet = $('#f-pet').checked; f.mob = $('#f-mob').checked; f.ord = $('#f-ord').value;
    return f;
  }
  function aplicarFiltros(f, manterPagina) {
    if (!manterPagina) f.p = 1;
    filtrosAtuais = f;
    const qs = filtrosQS(f);
    history.replaceState(null, '', '#/?' + qs);
    renderBusca();
  }
  function aoMudarFiltro(e) {
    if (e.target.id === 'f-cidade') { preencherBairros($('#f-bairro'), $('#f-cidade').value, 'Todos'); }
    if (e.target.name === 'op') { $('#f-pmin').value = ''; $('#f-pmax').value = ''; }
    aplicarFiltros(lerForm());
  }
  form.addEventListener('change', aoMudarFiltro);
  form.addEventListener('input', (e) => { if (e.target.type === 'number') aplicarFiltros(lerForm()); });
  form.addEventListener('submit', (e) => { e.preventDefault(); aplicarFiltros(lerForm()); });
  $('#f-ord').addEventListener('change', () => aplicarFiltros({ ...lerForm(), p: 1 }));
  $('#limpar').addEventListener('click', () => { const f = { ...PADRAO, op: form.elements.op.value === 'alugar' ? 'alugar' : 'comprar' }; preencherForm(f); aplicarFiltros(f); avisar('Filtros limpos.'); });

  let selecionado = null;
  function resultadoAtual() { return ordenar(filtrar(publicos(), filtrosAtuais), filtrosAtuais.ord); }
  function renderBusca() {
    const f = filtrosAtuais;
    ultimaBusca = '#/?' + filtrosQS(f);
    const erro = (f.pmin && f.pmax && +f.pmin > +f.pmax) ? 'O preço mínimo está maior que o máximo.' : (f.amin && f.amax && +f.amin > +f.amax) ? 'A área mínima está maior que a máxima.' : '';
    $('#f-erro').textContent = erro;
    $('#f-pmin').toggleAttribute('aria-invalid', !!erro && erro.includes('preço'));
    $('#f-amin').toggleAttribute('aria-invalid', !!erro && erro.includes('área'));
    const res = resultadoAtual();
    const paginas = Math.max(1, Math.ceil(res.length / POR_PAGINA));
    if (f.p > paginas) f.p = paginas;
    const ini = (f.p - 1) * POR_PAGINA, pag = res.slice(ini, ini + POR_PAGINA);
    $('#contagem').textContent = res.length
      ? `${plural(res.length, 'imóvel encontrado', 'imóveis encontrados')} para ${f.op === 'alugar' ? 'alugar' : 'comprar'} · mostrando ${ini + 1}–${ini + pag.length}`
      : 'Nenhum imóvel encontrado com esses filtros.';
    $('#lista').innerHTML = pag.length ? pag.map((i) => cartao(i, true)).join('') : vazio('Nenhum imóvel combina com todos os filtros. Tente ampliar a faixa de preço ou remover algum critério.', '<button type="button" class="btn peq" data-acao="limpar">Limpar filtros</button>');
    // pinos: todos os resultados filtrados
    $('#pinos').innerHTML = res.map((im) => `<button type="button" class="pino${im.id === selecionado ? ' ativo' : ''}" data-id="${im.id}" data-x="${im.x / 10}" data-y="${im.y / 6.2}" aria-label="${esc(im.titulo)}, ${esc(im.bairro)}, ${im.op === 'aluguel' ? moeda0(im.preco) + ' por mês' : moeda0(im.preco)}"><span>${moeda0(im.preco)}</span></button>`).join('');
    // posição dos pinos via CSSOM: a CSP não permite style="" no HTML
    $$('#pinos .pino').forEach((b) => { b.style.left = b.dataset.x + '%'; b.style.top = b.dataset.y + '%'; });
    // paginação
    const pg = $('#paginacao');
    if (paginas <= 1) pg.innerHTML = '';
    else {
      let h = `<button type="button" data-pagina="${f.p - 1}" ${f.p === 1 ? 'disabled' : ''} aria-label="Página anterior">‹ Anterior</button>`;
      for (let i = 1; i <= paginas; i++) h += `<button type="button" data-pagina="${i}" ${i === f.p ? 'aria-current="page"' : ''} aria-label="Página ${i}">${i}</button>`;
      h += `<button type="button" data-pagina="${f.p + 1}" ${f.p === paginas ? 'disabled' : ''} aria-label="Próxima página">Próxima ›</button>`;
      pg.innerHTML = h;
    }
    if (selecionado) marcarAtivo(selecionado);
  }
  $('#paginacao').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-pagina]'); if (!b || b.disabled) return;
    aplicarFiltros({ ...filtrosAtuais, p: +b.dataset.pagina }, true);
    $('#contagem').scrollIntoView({ block: 'start' });
  });
  function marcarAtivo(id) {
    $$('.pino').forEach((p) => p.classList.toggle('ativo', p.dataset.id === id));
    $$('#lista .card').forEach((c) => c.classList.toggle('ativo', c.dataset.id === id));
  }
  function selecionar(id, focar = true) {
    selecionado = id;
    const res = resultadoAtual();
    const idx = res.findIndex((i) => i.id === id); if (idx < 0) return;
    const pagina = Math.floor(idx / POR_PAGINA) + 1;
    if (pagina !== filtrosAtuais.p) aplicarFiltros({ ...filtrosAtuais, p: pagina }, true);
    marcarAtivo(id);
    const card = $('#card-' + id);
    if (card) { card.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); if (focar) $('h3 a', card).focus({ preventScroll: true }); }
  }
  $('#pinos').addEventListener('click', (e) => { const b = e.target.closest('.pino'); if (b) selecionar(b.dataset.id); });
  const lista = $('#lista');
  const destacarDoCard = (e) => { const c = e.target.closest('.card'); if (c) { selecionado = c.dataset.id; marcarAtivo(c.dataset.id); } };
  lista.addEventListener('mouseover', destacarDoCard);
  lista.addEventListener('focusin', destacarDoCard);

  $('#copiarBusca').addEventListener('click', () => copiar(location.href, 'Link da busca copiado. Quem abrir verá os mesmos filtros.'));
  function copiar(txt, msg) {
    const ok = () => avisar(msg);
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, () => avisar('Copie o link: ' + txt));
    else avisar('Copie o link: ' + txt);
  }

  /* ---------- cliques globais ---------- */
  document.addEventListener('click', (e) => {
    const fav = e.target.closest('.fav[data-id]'); if (fav) { e.preventDefault(); alternarFav(fav.dataset.id); return; }
    const cmp = e.target.closest('.cmp[data-id]'); if (cmp) { e.preventDefault(); alternarCmp(cmp.dataset.id); return; }
    const lp = e.target.closest('[data-acao="limpar"]'); if (lp) { $('#limpar').click(); }
  });
  $('#menuBtn').addEventListener('click', () => { const n = $('#nav'); const ab = n.classList.toggle('aberto'); $('#menuBtn').setAttribute('aria-expanded', String(ab)); });
  // tema
  function aplicarTema(t) {
    if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
    const escuro = t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    $('#temaBtn').setAttribute('aria-pressed', String(escuro));
  }
  aplicarTema(ls.get('tema', ''));
  $('#temaBtn').addEventListener('click', () => {
    const atual = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const novo = atual === 'dark' ? 'light' : 'dark'; ls.set('tema', novo); aplicarTema(novo);
    avisar(novo === 'dark' ? 'Tema escuro ativado.' : 'Tema claro ativado.');
  });

  /* ---------- alertas ---------- */
  const dlgA = $('#dlgAlerta');
  $('#salvarAlerta').addEventListener('click', () => {
    $('#al-desc').textContent = resumoFiltros(filtrosAtuais) + ` · ${plural(resultadoAtual().length, 'imóvel hoje', 'imóveis hoje')}`;
    $('#al-nome').value = ''; $('#al-erro').textContent = ''; $('#al-nome').removeAttribute('aria-invalid');
    dlgA.showModal(); $('#al-nome').focus();
  });
  $('#al-cancelar').addEventListener('click', () => dlgA.close());
  $('#formAlerta').addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = $('#al-nome').value.trim();
    const al = ls.get('alertas', []);
    if (nome.length < 3) return marcarErro($('#al-nome'), 'Dê um nome com pelo menos 3 letras.', $('#al-erro'));
    if (al.some((a) => a.nome.toLowerCase() === nome.toLowerCase())) return marcarErro($('#al-nome'), 'Já existe um alerta com esse nome.', $('#al-erro'));
    al.push({ id: uid('A'), nome, qs: filtrosQS({ ...filtrosAtuais, p: 1 }), resumo: resumoFiltros(filtrosAtuais), criado: new Date().toISOString() });
    ls.set('alertas', al);
    dlgA.close();
    avisar(`Alerta "${nome}" salvo. Veja em Alertas.`);
  });
  function renderAlertas() {
    const al = ls.get('alertas', []);
    const box = $('#listaAlertas');
    if (!al.length) { box.innerHTML = vazio('Nenhum alerta salvo ainda. Faça uma busca e toque em “Salvar alerta”.', '<a class="btn peq" href="#/">Ir para a busca</a>'); return; }
    box.innerHTML = `<div class="itens">${al.map((a) => {
      const n = filtrar(publicos(), lerFiltros(a.qs)).length;
      return `<div class="item" data-id="${a.id}"><div><p><strong>${esc(a.nome)}</strong></p><p class="meta">${esc(a.resumo)}</p><p class="meta">Criado em ${dataBR(a.criado)} · <span class="al-n">${plural(n, 'imóvel', 'imóveis')} agora</span></p></div>
        <div class="im-acoes"><a class="btn peq" href="#/?${esc(a.qs)}">Abrir busca</a><button type="button" class="btn ghost peq al-excluir" data-id="${a.id}">Excluir</button></div></div>`;
    }).join('')}</div>`;
  }
  $('#listaAlertas').addEventListener('click', (e) => {
    const b = e.target.closest('.al-excluir'); if (!b) return;
    const al = ls.get('alertas', []); const a = al.find((x) => x.id === b.dataset.id);
    ls.set('alertas', al.filter((x) => x.id !== b.dataset.id));
    renderAlertas(); avisar(`Alerta "${a ? a.nome : ''}" excluído.`);
  });

  /* ---------- página do imóvel ---------- */
  let galIdx = 0;
  function renderImovel(id) {
    const im = porId(id);
    const box = $('#imovel');
    if (!im || im.oculto) {
      box.innerHTML = vazio('Este imóvel não está mais disponível. Ele pode ter sido vendido, alugado ou retirado do ar.', `<a class="btn peq" href="${esc(ultimaBusca)}">Voltar à busca</a>`);
      document.title = 'Imóvel indisponível · Morada Serra'; return;
    }
    document.title = `${im.titulo} · Morada Serra`;
    galIdx = 0;
    const nomes = F.legendas(im);
    const fav = favs().includes(im.id), cmp = cmps().includes(im.id);
    const m2 = im.preco / im.area;
    const aluguel = im.op === 'aluguel';
    const custoTotal = im.preco + im.condominio + iptuMensal(im);
    box.innerHTML = `
      <nav class="migalha" aria-label="Navegação"><a href="${esc(ultimaBusca)}">‹ Voltar à busca</a><span aria-hidden="true">·</span><span>${esc(im.cidade)} › ${esc(im.bairro)}</span></nav>
      <div class="im-topo">
        <div><p class="kicker">${aluguel ? 'Aluguel' : 'Venda'} · ${esc(cap(im.tipo))} · código ${im.id}</p><h1 id="im-titulo">${esc(im.titulo)}</h1><p class="loc">${esc(im.bairro)}, ${esc(im.cidade)}</p></div>
        <div><p class="preco" id="im-preco">${precoTxt(im)}</p>
          <div class="im-acoes">
            <button type="button" class="fav" data-id="${im.id}" aria-pressed="${fav}" aria-label="Favoritar ${esc(im.titulo)}">${ICO_CORACAO}</button>
            <button type="button" class="cmp" data-id="${im.id}" aria-pressed="${cmp}">${cmp ? 'No comparador' : 'Comparar'}</button>
            <button type="button" class="btn ghost peq" id="compartilhar">Compartilhar</button>
          </div></div>
      </div>
      <div class="im-grid">
        <div>
          <div class="galeria" id="galeria" tabindex="0" role="region" aria-roledescription="galeria" aria-label="Fotos ilustradas do imóvel. Use as setas do teclado para navegar.">
            <div class="palco" id="palco">${F.foto(im, 0, true)}</div>
            <p class="contador" id="gal-cont" aria-live="polite">1 / ${nomes.length} · ${nomes[0]}</p>
            <button type="button" class="gal-seta ant" id="gal-ant" aria-label="Foto anterior">‹</button>
            <button type="button" class="gal-seta prox" id="gal-prox" aria-label="Próxima foto">›</button>
            <div class="thumbs">${nomes.map((n, k) => `<button type="button" data-foto="${k}" aria-label="Ver foto ${k + 1}: ${n}" aria-current="${k === 0}">${F.foto(im, k)}</button>`).join('')}</div>
          </div>
          <section class="cartao mt-20" aria-labelledby="h-ficha">
            <h2 id="h-ficha">Ficha técnica</h2>
            <dl class="ficha" id="ficha">
              <div><dt>Área útil</dt><dd>${num.format(im.area)} m²</dd></div>
              <div><dt>Quartos</dt><dd>${im.quartos}</dd></div>
              <div><dt>Banheiros</dt><dd>${im.banheiros}</dd></div>
              <div><dt>Vagas</dt><dd>${im.vagas}</dd></div>
              <div><dt>Aceita pet</dt><dd>${im.pet ? 'Sim' : 'Não'}</dd></div>
              <div><dt>Mobiliado</dt><dd>${im.mobiliado ? 'Sim' : 'Não'}</dd></div>
              <div><dt>Condomínio</dt><dd id="fi-cond">${im.condominio ? moeda(im.condominio) + '/mês' : 'Isento'}</dd></div>
              <div><dt>IPTU</dt><dd id="fi-iptu">${moeda(iptuMensal(im))}/mês <small>(${moeda(im.iptuAnual)}/ano)</small></dd></div>
              <div><dt>${aluguel ? 'Aluguel por m²' : 'Preço por m²'}</dt><dd>${moeda(m2)}</dd></div>
              <div><dt>Anunciado em</dt><dd>${dataBR(im.desde, { day: '2-digit', month: 'short', year: 'numeric' })}</dd></div>
            </dl>
            <p>${esc(im.desc)}</p>
            ${im.extras && im.extras.length ? `<ul class="extras" aria-label="Diferenciais">${im.extras.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
          </section>
          ${aluguel ? `<section class="cartao" aria-labelledby="h-custo"><h2 id="h-custo">Custo mensal total</h2><div class="custo" id="custo">
              <div class="linha"><span>Aluguel</span><span>${moeda(im.preco)}</span></div>
              <div class="linha"><span>Condomínio</span><span>${moeda(im.condominio)}</span></div>
              <div class="linha"><span>IPTU (mensal)</span><span>${moeda(iptuMensal(im))}</span></div>
              <div class="linha total"><span>Total por mês</span><span id="custo-total">${moeda(custoTotal)}</span></div></div>
              <p class="nota">Valores informados pelo proprietário. Seguro-fiança e seguro incêndio são cotados à parte.</p></section>`
            : simuladorHTML(im)}
        </div>
        <div>
          ${visitaHTML(im)}
          ${contatoHTML(im)}
        </div>
      </div>
      <section class="mt-12" aria-labelledby="h-sem"><h2 id="h-sem">Imóveis semelhantes</h2><div class="lista" id="semelhantes"></div></section>`;
    // semelhantes
    const sem = publicos().filter((x) => x.id !== im.id && x.op === im.op && (x.tipo === im.tipo || x.cidade === im.cidade))
      .sort((a, b) => Math.abs(a.preco - im.preco) - Math.abs(b.preco - im.preco)).slice(0, 3);
    $('#semelhantes').innerHTML = sem.length ? sem.map((i) => cartao(i)).join('') : vazio('Nenhum imóvel parecido no momento.');
    // galeria
    const ir = (k) => {
      galIdx = (k + nomes.length) % nomes.length;
      $('#palco').innerHTML = F.foto(im, galIdx, true);
      $('#gal-cont').textContent = `${galIdx + 1} / ${nomes.length} · ${nomes[galIdx]}`;
      $$('.thumbs button', box).forEach((b, i) => b.setAttribute('aria-current', String(i === galIdx)));
    };
    $('#gal-ant').addEventListener('click', () => ir(galIdx - 1));
    $('#gal-prox').addEventListener('click', () => ir(galIdx + 1));
    $('.thumbs', box).addEventListener('click', (e) => { const b = e.target.closest('[data-foto]'); if (b) ir(+b.dataset.foto); });
    $('#galeria').addEventListener('keydown', (e) => {
      const m = { ArrowLeft: galIdx - 1, ArrowRight: galIdx + 1, Home: 0, End: nomes.length - 1 }[e.key];
      if (m !== undefined) { e.preventDefault(); ir(m); }
    });
    $('#compartilhar').addEventListener('click', () => copiar(location.href.split('#')[0] + '#/imovel/' + im.id, 'Link do imóvel copiado.'));
    if (!aluguel) ligarSimulador(im);
    ligarVisita(im);
    ligarContato(im);
  }

  /* ---------- simulador de financiamento ---------- */
  function simuladorHTML(im) {
    const ent = Math.ceil(im.preco * 0.2);
    return `<section class="cartao" aria-labelledby="h-sim"><h2 id="h-sim">Simulador de financiamento</h2>
      <form id="simForm" class="form" novalidate>
        <div class="par">
          <label for="sim-valor">Valor do imóvel<input id="sim-valor" type="text" value="${moeda0(im.preco)}" readonly></label>
          <label for="sim-entrada">Entrada (mínimo 20%: ${moeda0(ent)})<input id="sim-entrada" type="number" min="${ent}" max="${im.preco}" step="1000" value="${ent}" inputmode="numeric"></label>
        </div>
        <div class="par">
          <label for="sim-prazo">Prazo<select id="sim-prazo">${[10, 15, 20, 25, 30, 35].map((a) => `<option value="${a * 12}" ${a === 30 ? 'selected' : ''}>${a} anos (${a * 12} meses)</option>`).join('')}</select></label>
          <label for="sim-taxa">Taxa de juros (% ao ano)<input id="sim-taxa" type="number" min="1" max="30" step="0.01" value="10.99" inputmode="decimal"></label>
        </div>
        <p class="erro" id="sim-erro" aria-live="polite"></p>
      </form>
      <div id="sim-res" aria-live="polite"></div>
      <p class="nota">Simulação ilustrativa sem seguros e tarifas. Taxa mensal equivalente: (1 + taxa anual)^(1/12) − 1.</p></section>`;
  }
  function calcular(P, n, taxaAnual) {
    const i = Math.pow(1 + taxaAnual / 100, 1 / 12) - 1;
    const amort = P / n;
    const sac = { primeira: amort + P * i, ultima: amort + amort * i, total: P + i * P * (n + 1) / 2 };
    const pmt = P * i / (1 - Math.pow(1 + i, -n));
    const price = { primeira: pmt, ultima: pmt, total: pmt * n };
    return { i, sac, price, pmt, amort };
  }
  function ligarSimulador(im) {
    const atualizar = () => {
      const ent = +$('#sim-entrada').value, n = +$('#sim-prazo').value, taxa = parseFloat(String($('#sim-taxa').value).replace(',', '.'));
      const minimo = Math.ceil(im.preco * 0.2);
      $('#sim-entrada').removeAttribute('aria-invalid'); $('#sim-taxa').removeAttribute('aria-invalid');
      let erro = '';
      if (!Number.isFinite(ent) || $('#sim-entrada').value === '' || ent < minimo) { erro = `A entrada mínima é de 20% do valor: ${moeda0(minimo)}.`; $('#sim-entrada').setAttribute('aria-invalid', 'true'); }
      else if (ent >= im.preco) { erro = 'A entrada precisa ser menor que o valor do imóvel.'; $('#sim-entrada').setAttribute('aria-invalid', 'true'); }
      else if (!Number.isFinite(taxa) || taxa < 1 || taxa > 30) { erro = 'Informe uma taxa entre 1% e 30% ao ano.'; $('#sim-taxa').setAttribute('aria-invalid', 'true'); }
      $('#sim-erro').textContent = erro;
      if (erro) { $('#sim-res').innerHTML = ''; return; }
      const P = im.preco - ent, r = calcular(P, n, taxa);
      $('#sim-res').innerHTML = `<p>Valor financiado: <strong id="sim-fin">${moeda(P)}</strong> em ${n} meses · taxa mensal ${(r.i * 100).toFixed(4).replace('.', ',')}%</p>
        <div class="tabela-wrap"><table id="sim-tabela"><caption class="sr">Comparação SAC e Price</caption>
          <thead><tr><th scope="col">Sistema</th><th scope="col" class="num">1ª parcela</th><th scope="col" class="num">Última parcela</th><th scope="col" class="num">Total pago</th><th scope="col" class="num">Juros</th></tr></thead>
          <tbody>
            <tr data-sis="sac"><th scope="row">SAC</th><td class="num">${moeda(r.sac.primeira)}</td><td class="num">${moeda(r.sac.ultima)}</td><td class="num">${moeda(r.sac.total)}</td><td class="num">${moeda(r.sac.total - P)}</td></tr>
            <tr data-sis="price"><th scope="row">Price</th><td class="num">${moeda(r.price.primeira)}</td><td class="num">${moeda(r.price.ultima)}</td><td class="num">${moeda(r.price.total)}</td><td class="num">${moeda(r.price.total - P)}</td></tr>
          </tbody></table></div>
        <p>No SAC você paga ${moeda(r.price.total - r.sac.total)} a menos de juros, mas a primeira parcela é ${moeda(r.sac.primeira - r.price.primeira)} maior.</p>
        ${grafico(P, n, r)}`;
    };
    $('#simForm').addEventListener('input', atualizar);
    $('#simForm').addEventListener('change', atualizar);
    $('#simForm').addEventListener('submit', (e) => { e.preventDefault(); atualizar(); });
    atualizar();
  }
  function grafico(P, n, r) {
    const W = 560, H = 220, m = { l: 70, r: 12, t: 14, b: 30 };
    const max = r.sac.primeira * 1.05;
    const x = (k) => m.l + (k - 1) / (n - 1) * (W - m.l - m.r);
    const y = (v) => H - m.b - v / max * (H - m.t - m.b);
    const pts = []; for (let k = 1; k <= n; k += Math.max(1, Math.floor(n / 60))) pts.push(k); if (pts[pts.length - 1] !== n) pts.push(n);
    const sac = pts.map((k) => `${x(k).toFixed(1)},${y(r.amort + (P - r.amort * (k - 1)) * r.i).toFixed(1)}`).join(' ');
    const price = `${x(1).toFixed(1)},${y(r.pmt).toFixed(1)} ${x(n).toFixed(1)},${y(r.pmt).toFixed(1)}`;
    let grade = '';
    for (let g = 0; g <= 4; g++) { const v = max * g / 4; grade += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".12"/><text x="${m.l - 6}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="currentColor" opacity=".7">${moeda0(v)}</text>`; }
    const anos = n / 12;
    for (let a = 0; a <= anos; a += anos > 20 ? 10 : 5) { const k = Math.max(1, a * 12); grade += `<text x="${x(k)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="currentColor" opacity=".7">${a} a</text>`; }
    return `<figure class="grafico mt-12"><svg id="sim-grafico" viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico das parcelas ao longo de ${n} meses: SAC começa em ${moeda0(r.sac.primeira)} e cai até ${moeda0(r.sac.ultima)}; Price fica em ${moeda0(r.pmt)}.">${grade}
      <polyline points="${sac}" fill="none" stroke="var(--telha)" stroke-width="3"/><polyline points="${price}" fill="none" stroke="var(--mata)" stroke-width="3" stroke-dasharray="7 5"/></svg>
      <figcaption class="legenda"><span><i class="cor-telha"></i>SAC (parcelas decrescentes)</span><span><i class="cor-mata"></i>Price (parcelas fixas)</span></figcaption></figure>`;
  }

  /* ---------- agendamento de visita ---------- */
  const HORAS_UTEIS = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
  const HORAS_SAB = ['09:00', '10:00', '11:00'];
  const visitas = () => ls.get('visitas', []);
  function diasAgenda() {
    const hoje = new Date(); hoje.setHours(12, 0, 0, 0);
    const dias = [];
    for (let k = 1; k <= 14; k++) { const d = new Date(hoje); d.setDate(hoje.getDate() + k); dias.push(d); }
    return dias;
  }
  const horasDoDia = (d) => d.getDay() === 0 ? [] : d.getDay() === 6 ? HORAS_SAB : HORAS_UTEIS;
  function ocupado(id, dia, hora) {
    if (visitas().some((v) => v.imovelId === id && v.dia === dia && v.hora === hora && v.status === 'confirmada')) return true;
    return F.hashStr(id + '|' + dia + '|' + hora) % 4 === 0; // agenda já preenchida por outros clientes (simulada)
  }
  function visitaHTML(im) {
    return `<section class="cartao" aria-labelledby="h-vis"><h2 id="h-vis">Agendar visita</h2>
      <form id="visForm" class="form" novalidate>
        <p class="nota" id="vis-dica">Segunda a sexta, das 9h às 18h · sábados, só pela manhã.</p>
        <div><p class="sr" id="vis-dias-l">Escolha o dia</p><div class="dias" id="vis-dias" role="group" aria-labelledby="vis-dias-l"></div></div>
        <div><p id="vis-horas-l"><strong>Horário</strong></p><div class="slots" id="vis-horas" role="group" aria-labelledby="vis-horas-l"><p class="nota">Escolha um dia para ver os horários.</p></div></div>
        <label for="vis-nome">Seu nome<input id="vis-nome" type="text" autocomplete="name" required minlength="3" maxlength="60"></label>
        <label for="vis-tel">Telefone com DDD<input id="vis-tel" type="tel" autocomplete="tel" required placeholder="(14) 99999-0000"></label>
        <p class="erro" id="vis-erro" aria-live="assertive"></p>
        <button type="submit" class="btn">Confirmar visita</button>
      </form>
      <div id="vis-ok" aria-live="polite"></div></section>`;
  }
  function ligarVisita(im) {
    let dia = null, hora = null;
    const nomesSem = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
    const desenharDias = () => {
      const dias = diasAgenda();
      const pad = dias[0].getDay();
      let h = nomesSem.map((s) => `<span class="sem" aria-hidden="true">${s}</span>`).join('') + '<span aria-hidden="true"></span>'.repeat(pad);
      h += dias.map((d) => {
        const k = chaveDia(d), hs = horasDoDia(d), livres = hs.filter((x) => !ocupado(im.id, k, x)).length;
        const rot = d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
        const off = !hs.length || !livres;
        return `<button type="button" class="dia" data-dia="${k}" aria-pressed="${k === dia}" ${off ? 'disabled' : ''} aria-label="${rot}${!hs.length ? ', sem visitas' : !livres ? ', lotado' : `, ${plural(livres, 'horário livre', 'horários livres')}`}"><span>${nomesSem[d.getDay()]}</span><b>${d.getDate()}</b></button>`;
      }).join('');
      $('#vis-dias').innerHTML = h;
    };
    const desenharHoras = () => {
      const box = $('#vis-horas');
      if (!dia) { box.innerHTML = '<p class="nota">Escolha um dia para ver os horários.</p>'; return; }
      const d = new Date(dia + 'T12:00:00');
      box.innerHTML = horasDoDia(d).map((x) => {
        const oc = ocupado(im.id, dia, x);
        return `<button type="button" class="slot" data-hora="${x}" ${oc ? 'disabled data-ocupado="1"' : ''} aria-pressed="${x === hora}" aria-label="${x}${oc ? ', ocupado' : ''}">${x}</button>`;
      }).join('');
    };
    desenharDias();
    $('#vis-dias').addEventListener('click', (e) => {
      const b = e.target.closest('.dia'); if (!b || b.disabled) return;
      dia = b.dataset.dia; hora = null; desenharDias(); desenharHoras(); $('#vis-erro').textContent = '';
    });
    $('#vis-horas').addEventListener('click', (e) => {
      const b = e.target.closest('.slot'); if (!b) return;
      if (b.disabled || ocupado(im.id, dia, b.dataset.hora)) { $('#vis-erro').textContent = 'Esse horário já está ocupado. Escolha outro.'; return; }
      hora = b.dataset.hora; desenharHoras(); $('#vis-erro').textContent = '';
    });
    $('#visForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const f = e.currentTarget; limparErros(f);
      const erro = $('#vis-erro'); erro.textContent = '';
      const nome = $('#vis-nome').value.trim(), tel = $('#vis-tel').value.trim();
      if (!dia) { erro.textContent = 'Escolha o dia da visita.'; return; }
      if (!hora) { erro.textContent = 'Escolha um horário disponível.'; return; }
      if (ocupado(im.id, dia, hora)) { erro.textContent = 'Esse horário acabou de ser ocupado. Escolha outro.'; hora = null; desenharHoras(); return; }
      if (nome.length < 3) return marcarErro($('#vis-nome'), 'Informe seu nome (pelo menos 3 letras).', erro);
      if (!telValido(tel)) { marcarErro($('#vis-tel'), 'Telefone inválido. Use DDD + número, ex.: (14) 99999-0000.', erro); $('#vis-tel').focus(); return; }
      const v = { id: uid('V'), imovelId: im.id, titulo: im.titulo, dia, hora, nome, telefone: tel, status: 'confirmada', criado: new Date().toISOString() };
      const lista = visitas(); lista.push(v); ls.set('visitas', lista);
      novoLead({ tipo: 'visita', nome, telefone: tel, imovelId: im.id, detalhe: `Visita em ${dataBR(dia, { day: '2-digit', month: '2-digit', year: 'numeric' })} às ${hora}`, ref: v.id });
      const quando = new Date(dia + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
      $('#vis-ok').innerHTML = `<p class="confirmacao" id="vis-conf"><strong>Visita confirmada!</strong> ${esc(cap(quando))} às ${hora}. Código ${v.id}. Um corretor vai ligar para ${esc(tel)} na véspera. <a href="#/visitas">Ver minhas visitas</a></p>`;
      avisar('Visita confirmada.');
      dia = null; hora = null; f.reset(); desenharDias(); desenharHoras();
    });
  }
  function renderVisitas() {
    const vs = visitas().sort((a, b) => (a.dia + a.hora).localeCompare(b.dia + b.hora));
    const box = $('#listaVisitas');
    if (!vs.length) { box.innerHTML = vazio('Você ainda não agendou visitas. Abra um imóvel e escolha um horário.', '<a class="btn peq" href="#/">Buscar imóveis</a>'); return; }
    box.innerHTML = `<div class="itens">${vs.map((v) => `<div class="item" data-id="${v.id}"><div>
        <p><strong><a href="#/imovel/${esc(v.imovelId)}">${esc(v.titulo)}</a></strong></p>
        <p class="meta">${cap(new Date(v.dia + 'T12:00:00').toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }))} às ${v.hora} · código ${v.id}</p>
        <p class="meta">${esc(v.nome)} · ${esc(v.telefone)}</p></div>
        <div class="im-acoes"><span class="status ${v.status}">${v.status === 'confirmada' ? 'Confirmada' : 'Cancelada'}</span>${v.status === 'confirmada' ? `<button type="button" class="btn ghost peq vis-cancelar" data-id="${v.id}">Cancelar visita</button>` : ''}</div></div>`).join('')}</div>`;
  }
  $('#listaVisitas').addEventListener('click', (e) => {
    const b = e.target.closest('.vis-cancelar'); if (!b) return;
    const vs = visitas(); const v = vs.find((x) => x.id === b.dataset.id); if (!v) return;
    v.status = 'cancelada'; ls.set('visitas', vs);
    const ld = ls.get('leads', []); const l = ld.find((x) => x.ref === v.id);
    if (l) { l.detalhe += ' (cancelada pelo cliente)'; l.status = 'descartado'; ls.set('leads', ld); }
    renderVisitas(); avisar('Visita cancelada. O horário foi liberado.');
  });

  /* ---------- contato / WhatsApp ---------- */
  function mensagemPronta(im) {
    return `Olá! Vi no site da Morada Serra o imóvel ${im.id}, "${im.titulo}" (${im.bairro}, ${im.cidade}), por ${moeda0(im.preco)}${im.op === 'aluguel' ? '/mês' : ''}. Ainda está disponível? Gostaria de mais informações.`.replace(/\u00a0/g, ' ');
  }
  function contatoHTML(im) {
    return `<section class="cartao" aria-labelledby="h-cont"><h2 id="h-cont">Falar com o corretor</h2>
      <form id="contForm" class="form" novalidate>
        <label for="ct-nome">Seu nome<input id="ct-nome" type="text" autocomplete="name" required maxlength="60"></label>
        <label for="ct-tel">Telefone (opcional)<input id="ct-tel" type="tel" autocomplete="tel" placeholder="(14) 99999-0000"></label>
        <label for="ct-msg">Mensagem<textarea id="ct-msg" rows="4" maxlength="500" required>${esc(mensagemPronta(im))}</textarea></label>
        <p class="erro" id="ct-erro" aria-live="assertive"></p>
        <button type="submit" class="btn">Enviar pelo WhatsApp</button>
        <p class="wa-num">WhatsApp da equipe: ${WA_TXT} (número fictício de exemplo)</p>
      </form>
      <div id="ct-ok" aria-live="polite"></div></section>`;
  }
  function ligarContato(im) {
    $('#contForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const f = e.currentTarget; limparErros(f);
      const erro = $('#ct-erro'); erro.textContent = '';
      const nome = $('#ct-nome').value.trim(), tel = $('#ct-tel').value.trim(), msg = $('#ct-msg').value.trim();
      if (nome.length < 3) return marcarErro($('#ct-nome'), 'Informe seu nome.', erro);
      if (tel && !telValido(tel)) return marcarErro($('#ct-tel'), 'Telefone inválido. Use DDD + número.', erro);
      if (msg.length < 10) return marcarErro($('#ct-msg'), 'Escreva uma mensagem um pouco maior.', erro);
      const texto = `${msg}\n\n— ${nome}`;
      const url = `https://wa.me/${WA_NUM}?text=${encodeURIComponent(texto)}`;
      novoLead({ tipo: 'contato', nome, telefone: tel || '—', imovelId: im.id, detalhe: msg.slice(0, 140) });
      $('#ct-ok').innerHTML = `<p class="confirmacao">Mensagem pronta! Se o WhatsApp não abriu, <a id="wa-link" href="${esc(url)}" target="_blank" rel="noopener">toque aqui para abrir a conversa</a>.</p>`;
      window.open(url, '_blank', 'noopener');
    });
  }

  /* ---------- leads ---------- */
  function novoLead(d) {
    const ld = ls.get('leads', []);
    ld.unshift({ id: uid('L'), status: 'novo', data: new Date().toISOString(), ...d });
    ls.set('leads', ld);
  }

  /* ---------- favoritos ---------- */
  function renderFavoritos() {
    const vis = publicos(); const f = favs();
    const lista = f.map((id) => vis.find((i) => i.id === id)).filter(Boolean);
    $('#listaFav').innerHTML = lista.length ? lista.map((i) => cartao(i)).join('') : vazio('Nenhum favorito ainda. Toque no coração de um imóvel para guardar aqui.', '<a class="btn peq" href="#/">Buscar imóveis</a>');
  }

  /* ---------- comparador ---------- */
  function renderComparar() {
    const vis = publicos();
    const lista = cmps().map((id) => vis.find((i) => i.id === id)).filter(Boolean);
    const box = $('#comparador');
    if (!lista.length) { box.innerHTML = vazio('Nenhum imóvel no comparador. Use o botão “Comparar” nos cartões (até 3).', '<a class="btn peq" href="#/">Buscar imóveis</a>'); return; }
    const crit = [
      ['Preço', (i) => i.preco, 'min', (i) => precoTxt(i)],
      ['Preço por m²', (i) => i.preco / i.area, 'min', (i) => moeda(i.preco / i.area)],
      ['Área útil', (i) => i.area, 'max', (i) => num.format(i.area) + ' m²'],
      ['Quartos', (i) => i.quartos, 'max', (i) => i.quartos],
      ['Banheiros', (i) => i.banheiros, 'max', (i) => i.banheiros],
      ['Vagas', (i) => i.vagas, 'max', (i) => i.vagas],
      ['Condomínio', (i) => i.condominio, 'min', (i) => i.condominio ? moeda(i.condominio) : 'Isento'],
      ['IPTU mensal', (i) => iptuMensal(i), 'min', (i) => moeda(iptuMensal(i))],
      ['Aceita pet', (i) => +i.pet, 'max', (i) => i.pet ? 'Sim' : 'Não'],
      ['Mobiliado', (i) => +i.mobiliado, 'max', (i) => i.mobiliado ? 'Sim' : 'Não'],
    ];
    const ops = new Set(lista.map((i) => i.op));
    let h = ops.size > 1 ? '<p class="erro">Atenção: você está comparando imóveis de venda e de aluguel; os preços não são diretamente comparáveis.</p>' : '';
    h += `<div class="tabela-wrap"><table class="cmp-tab" id="tabComparar"><caption class="sr">Comparação de imóveis</caption><thead><tr><th scope="col">Critério</th>${lista.map((i) => `<th scope="col" data-id="${i.id}"><a class="mini" href="#/imovel/${i.id}" aria-hidden="true" tabindex="-1">${F.foto(i, 0)}</a><a href="#/imovel/${i.id}">${esc(i.titulo)}</a><br><small>${esc(i.bairro)} · ${i.op === 'venda' ? 'Venda' : 'Aluguel'}</small><br><button type="button" class="cmp" data-id="${i.id}" aria-pressed="true">Remover</button></th>`).join('')}</tr></thead><tbody>`;
    for (const [nome, val, modo, txt] of crit) {
      const vals = lista.map(val);
      const alvo = modo === 'min' ? Math.min(...vals) : Math.max(...vals);
      const todosIguais = vals.every((v) => v === vals[0]);
      h += `<tr data-crit="${esc(nome)}"><th scope="row">${nome}</th>${lista.map((i, k) => `<td class="${!todosIguais && lista.length > 1 && vals[k] === alvo ? 'melhor' : ''}">${txt(i)}</td>`).join('')}</tr>`;
    }
    h += '</tbody></table></div>';
    if (lista.length < 3) h += `<p class="nota">Você pode adicionar mais ${plural(3 - lista.length, 'imóvel', 'imóveis')}.</p>`;
    box.innerHTML = h;
    // botões "Remover" mantêm o texto
    $$('#tabComparar .cmp').forEach((b) => { b.textContent = 'Remover'; });
  }

  /* ---------- anuncie ---------- */
  let etapa = 1;
  const fa = $('#formAnuncio');
  opcoes($('#an-tipo'), D.tipos, 'Selecione');
  opcoes($('#an-cidade'), Object.keys(D.cidades), 'Selecione');
  preencherBairros($('#an-bairro'), '', 'Selecione');
  $('#an-cidade').addEventListener('change', () => preencherBairros($('#an-bairro'), $('#an-cidade').value, 'Selecione'));
  function prepararAnuncio() { mostrarEtapa(etapa); }
  function mostrarEtapa(n) {
    etapa = n;
    $$('.etapa', fa).forEach((s) => { s.hidden = +s.dataset.etapa !== n; });
    $$('#passos li').forEach((li, i) => { li.classList.toggle('on', i + 1 === n); li.classList.toggle('feito', i + 1 < n); if (i + 1 === n) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
    $('#an-voltar').hidden = n === 1; $('#an-avancar').hidden = n === 4; $('#an-publicar').hidden = n !== 4;
    $('#an-erro').textContent = '';
    if (n === 4) $('#an-resumo').innerHTML = resumoAnuncio();
  }
  function estimativa(d) {
    const m2 = D.cidades[d.cidade][d.bairro].m2;
    const base = d.op === 'aluguel' ? m2 * 0.0045 : m2;
    const valor = base * d.area;
    return { m2: base, valor, min: valor * 0.9, max: valor * 1.1 };
  }
  function dadosAnuncio() {
    return {
      op: fa.querySelector('input[name="an-op"]:checked').value, tipo: $('#an-tipo').value, cidade: $('#an-cidade').value, bairro: $('#an-bairro').value,
      endereco: $('#an-end').value.trim(), area: +$('#an-area').value, quartos: +$('#an-quartos').value, banheiros: +$('#an-banh').value, vagas: +$('#an-vagas').value,
      pet: $('#an-pet').checked, mobiliado: $('#an-mob').checked, nome: $('#an-nome').value.trim(), email: $('#an-email').value.trim(), telefone: $('#an-tel').value.trim(),
      valor: $('#an-valor').value ? +$('#an-valor').value : null,
    };
  }
  function validarEtapa(n) {
    limparErros(fa);
    const erro = $('#an-erro'); erro.textContent = '';
    const d = dadosAnuncio();
    const intEntre = (el, a, b) => { const v = el.value.trim(); return v !== '' && Number.isInteger(+v) && +v >= a && +v <= b; };
    if (n === 1) {
      if (!d.tipo) return marcarErro($('#an-tipo'), 'Escolha o tipo de imóvel.', erro);
      if (!d.cidade) return marcarErro($('#an-cidade'), 'Escolha a cidade.', erro);
      if (!d.bairro) return marcarErro($('#an-bairro'), 'Escolha o bairro.', erro);
      if (d.endereco.length < 5) return marcarErro($('#an-end'), 'Informe a rua e o número.', erro);
    }
    if (n === 2) {
      if (!intEntre($('#an-area'), 15, 5000)) return marcarErro($('#an-area'), 'A área deve estar entre 15 e 5.000 m².', erro);
      if (!intEntre($('#an-quartos'), 0, 10)) return marcarErro($('#an-quartos'), 'Quartos: de 0 a 10.', erro);
      if (!intEntre($('#an-banh'), 1, 10)) return marcarErro($('#an-banh'), 'Banheiros: de 1 a 10.', erro);
      if (!intEntre($('#an-vagas'), 0, 10)) return marcarErro($('#an-vagas'), 'Vagas: de 0 a 10.', erro);
    }
    if (n === 3) {
      if (d.nome.length < 3) return marcarErro($('#an-nome'), 'Informe seu nome completo.', erro);
      if (!emailValido(d.email)) return marcarErro($('#an-email'), 'E-mail inválido. Ex.: nome@exemplo.com', erro);
      if (!telValido(d.telefone)) return marcarErro($('#an-tel'), 'Telefone inválido. Use DDD + número.', erro);
      if ($('#an-valor').value && !(+$('#an-valor').value > 0)) return marcarErro($('#an-valor'), 'O valor pretendido precisa ser positivo.', erro);
    }
    return true;
  }
  function resumoAnuncio() {
    const d = dadosAnuncio(), e = estimativa(d), alug = d.op === 'aluguel';
    const f = alug ? (v) => moeda0(v) + '/mês' : moeda0;
    return `<dl class="ficha" id="an-ficha">
      <div><dt>Operação</dt><dd>${alug ? 'Aluguel' : 'Venda'}</dd></div><div><dt>Tipo</dt><dd>${esc(cap(d.tipo))}</dd></div>
      <div><dt>Local</dt><dd>${esc(d.bairro)}, ${esc(d.cidade)}</dd></div><div><dt>Endereço</dt><dd>${esc(d.endereco)}</dd></div>
      <div><dt>Área</dt><dd>${num.format(d.area)} m²</dd></div><div><dt>Quartos · banheiros · vagas</dt><dd>${d.quartos} · ${d.banheiros} · ${d.vagas}</dd></div>
      <div><dt>Contato</dt><dd>${esc(d.nome)}</dd></div><div><dt>Telefone</dt><dd>${esc(d.telefone)}</dd></div></dl>
      <div class="estimativa" id="an-estimativa"><span>Estimativa de ${alug ? 'aluguel' : 'valor de venda'}</span><strong id="an-est-valor">${f(e.valor)}</strong>
      <span>Faixa provável: ${f(e.min)} a ${f(e.max)} · base de ${moeda(e.m2)}/m² em ${esc(d.bairro)}</span>
      ${d.valor ? `<p class="mt-6">Seu valor pretendido (${f(d.valor)}) está ${d.valor > e.max ? 'acima' : d.valor < e.min ? 'abaixo' : 'dentro'} da faixa estimada.</p>` : ''}</div>`;
  }
  $('#an-avancar').addEventListener('click', () => { if (validarEtapa(etapa)) { mostrarEtapa(etapa + 1); $('.etapa:not([hidden]) legend', fa).scrollIntoView({ block: 'center' }); } });
  $('#an-voltar').addEventListener('click', () => mostrarEtapa(Math.max(1, etapa - 1)));
  fa.addEventListener('submit', (e) => {
    e.preventDefault();
    if (etapa !== 4) { $('#an-avancar').click(); return; }
    for (let n = 1; n <= 3; n++) if (!validarEtapa(n)) { mostrarEtapa(n); validarEtapa(n); return; }
    const d = dadosAnuncio(), est = estimativa(d);
    const an = { id: uid('AN'), ...d, estimativa: Math.round(est.valor), criado: new Date().toISOString() };
    const lista = ls.get('anuncios', []); lista.push(an); ls.set('anuncios', lista);
    novoLead({ tipo: 'anuncio', nome: d.nome, telefone: d.telefone, email: d.email, imovelId: '', detalhe: `${cap(d.tipo)} para ${d.op === 'aluguel' ? 'alugar' : 'vender'} em ${d.bairro}, ${d.cidade} · ${d.area} m² · estimativa ${moeda0(est.valor)}`, ref: an.id });
    fa.hidden = true; $('#passos').hidden = true;
    const ok = $('#an-ok');
    ok.hidden = false;
    ok.innerHTML = `<h2>Anúncio recebido!</h2><p>Protocolo <strong id="an-protocolo">${an.id}</strong>. Um corretor da Morada Serra vai entrar em contato em até um dia útil para agendar as fotos e a avaliação presencial.</p><button type="button" class="btn ghost" id="an-novo">Anunciar outro imóvel</button>`;
    ok.focus();
    $('#an-novo').addEventListener('click', () => { fa.reset(); preencherBairros($('#an-bairro'), '', 'Selecione'); fa.hidden = false; $('#passos').hidden = false; ok.hidden = true; mostrarEtapa(1); });
  });

  /* ---------- área do corretor ---------- */
  // Senha de demonstração (aparece na página): regador-pandeiro-lanterna-limao. Aqui fica só o hash PBKDF2-SHA256
  // (600.000 iterações), calculado uma vez com ../comum/seguranca.js (SegDemo.gerarHash).
  const S = window.SegDemo;
  const CRED = { email: 'corretor@moradaserra.exemplo', senha: { alg: 'pbkdf2-sha256', it: 600000, salt: '57ce8c7008c9cb72eb4036f4172999b1', hash: '26870f2f6831a10fbbbf37f007fb6179afd31efb1ab3c4b5bed332468e2261e9' } };
  const apagar = (k) => { try { localStorage.removeItem(P + k); } catch (e) { /* ok */ } };
  apagar('corretor-cred'); // hash SHA-256 da senha antiga: não é mais usado
  let msgSessao = '';
  const lerSessao = () => { const s = ls.get('sessao', null); return s && typeof s === 'object' && s.email ? s : null; };
  // sessão: 15 min parada ou 12 h no total (a do formato antigo, com "ate", é descartada)
  const sessao = () => {
    const s = lerSessao(); if (!s) return null;
    const e = S.estadoSessao(s);
    if (e === 'ok') return s;
    apagar('sessao');
    if (e) { msgSessao = S.msgExpirou(e); S.registrar(P, 'sessao-expirada'); }
    return null;
  };
  function renderCorretor() {
    const s = sessao();
    $('#loginBox').hidden = !!s; $('#painel').hidden = !s;
    if (s) { $('#pn-user').textContent = s.email; renderLeads(); renderImoveisAdm(); }
    else if (msgSessao) { $('#lg-erro').textContent = msgSessao; msgSessao = ''; }
  }
  $('#formLogin').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.currentTarget; limparErros(f);
    const erro = $('#lg-erro'); erro.textContent = '';
    const email = $('#lg-email').value.trim().toLowerCase(), senha = $('#lg-senha').value;
    if (!emailValido(email)) return marcarErro($('#lg-email'), 'Informe um e-mail válido.', erro);
    if (!senha) return marcarErro($('#lg-senha'), 'Informe a senha.', erro);
    // bloqueio de 5 min após 5 erros na mesma conta; mesma mensagem para e-mail inexistente e senha errada
    const bloq = S.bloqueio(P, email);
    if (bloq) { $('#lg-senha').value = ''; return marcarErro($('#lg-senha'), S.msgBloqueio(bloq), erro); }
    const btn = $('button[type=submit]', f); btn.disabled = true;
    const r = await S.verificar(senha, email === CRED.email ? CRED.senha : null);
    btn.disabled = false;
    if (!r.ok) {
      const fl = S.falhou(P, email);
      S.registrar(P, fl.bloqueadoMs ? 'bloqueio' : 'login-falhou', email);
      $('#lg-senha').value = ''; marcarErro($('#lg-senha'), fl.bloqueadoMs ? S.msgBloqueio(fl.bloqueadoMs) : 'E-mail ou senha incorretos.', erro); return;
    }
    S.acertou(P, email); S.registrar(P, 'login', email);
    ls.set('sessao', S.novaSessao({ email }));
    f.reset(); renderCorretor(); avisar('Bem-vindo à área do corretor.');
  });
  $('#sair').addEventListener('click', () => { if (lerSessao()) S.registrar(P, 'logout'); apagar('sessao'); renderCorretor(); avisar('Você saiu da área do corretor.'); });
  // atividade renova o prazo de 15 min; a cada 20 s confere se a sessão expirou
  S.vigiar(() => { const s = lerSessao(); if (s && S.estadoSessao(s) === 'ok') ls.set('sessao', S.tocar(s)); },
    () => { if ($('#painel').hidden || sessao()) return; const m = msgSessao || S.msgExpirou('ociosa'); renderCorretor(); avisar(m); });
  function abrirAba(qual) {
    const leads = qual === 'leads';
    $('#aba-leads').setAttribute('aria-selected', String(leads)); $('#aba-imoveis').setAttribute('aria-selected', String(!leads));
    $('#aba-leads').tabIndex = leads ? 0 : -1; $('#aba-imoveis').tabIndex = leads ? -1 : 0;
    $('#pn-leads').hidden = !leads; $('#pn-imoveis').hidden = leads;
  }
  $('#aba-leads').addEventListener('click', () => abrirAba('leads'));
  $('#aba-imoveis').addEventListener('click', () => abrirAba('imoveis'));
  $('.abas').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const vaiImoveis = $('#aba-leads').getAttribute('aria-selected') === 'true';
    abrirAba(vaiImoveis ? 'imoveis' : 'leads'); $(vaiImoveis ? '#aba-imoveis' : '#aba-leads').focus();
  });
  const STATUS = { novo: 'Novo', atendimento: 'Em atendimento', concluido: 'Concluído', descartado: 'Descartado' };
  const TIPOS_LEAD = { visita: 'Visita', contato: 'Contato', anuncio: 'Anúncio' };
  function renderLeads() {
    const todos = ls.get('leads', []);
    const filtro = $('#ld-filtro').value;
    const ld = todos.filter((l) => !filtro || l.tipo === filtro);
    const novos = todos.filter((l) => l.status === 'novo').length;
    $('#ld-resumo').textContent = `${plural(todos.length, 'lead', 'leads')} no total · ${plural(novos, 'novo', 'novos')}`;
    if (!ld.length) { $('#ld-lista').innerHTML = vazio(todos.length ? 'Nenhum lead desse tipo.' : 'Nenhum lead ainda. Visitas agendadas, contatos e anúncios aparecem aqui.'); return; }
    $('#ld-lista').innerHTML = `<div class="tabela-wrap"><table id="tabLeads"><caption class="sr">Leads recebidos</caption><thead><tr><th scope="col">Data</th><th scope="col">Tipo</th><th scope="col">Cliente</th><th scope="col">Imóvel / detalhe</th><th scope="col">Status</th></tr></thead><tbody>${ld.map((l) => {
      const im = l.imovelId ? porId(l.imovelId) : null;
      return `<tr data-id="${l.id}" data-tipo="${l.tipo}"><td>${new Date(l.data).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</td><td>${TIPOS_LEAD[l.tipo] || esc(l.tipo)}</td>
        <td><strong>${esc(l.nome)}</strong><br><small>${esc(l.telefone || '')}${l.email ? ' · ' + esc(l.email) : ''}</small></td>
        <td>${im ? `<a href="#/imovel/${im.id}">${im.id} · ${esc(im.titulo)}</a><br>` : ''}<small>${esc(l.detalhe || '')}</small></td>
        <td><label class="sr" for="st-${l.id}">Status do lead de ${esc(l.nome)}</label><select id="st-${l.id}" class="lead-status" data-id="${l.id}">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${k === l.status ? 'selected' : ''}>${v}</option>`).join('')}</select></td></tr>`;
    }).join('')}</tbody></table></div>`;
  }
  $('#ld-filtro').addEventListener('change', renderLeads);
  $('#ld-lista').addEventListener('change', (e) => {
    const s = e.target.closest('.lead-status'); if (!s) return;
    const ld = ls.get('leads', []); const l = ld.find((x) => x.id === s.dataset.id); if (!l) return;
    l.status = s.value; ls.set('leads', ld);
    avisar(`Lead de ${l.nome}: ${STATUS[l.status]}.`);
    const novos = ld.filter((x) => x.status === 'novo').length;
    $('#ld-resumo').textContent = `${plural(ld.length, 'lead', 'leads')} no total · ${plural(novos, 'novo', 'novos')}`;
  });
  function renderImoveisAdm() {
    const cat = catalogo();
    $('#im-resumo').textContent = `${plural(cat.length, 'imóvel', 'imóveis')} · ${cat.filter((i) => i.oculto).length} oculto(s)`;
    $('#im-lista').innerHTML = `<div class="tabela-wrap"><table id="tabImoveis"><caption class="sr">Imóveis do catálogo</caption><thead><tr><th scope="col">Código</th><th scope="col">Imóvel</th><th scope="col" class="num">Preço</th><th scope="col">Situação</th><th scope="col">Ações</th></tr></thead><tbody>${cat.map((i) => `<tr data-id="${i.id}">
      <td>${i.id}</td><td><strong>${esc(i.titulo)}</strong><br><small>${i.op === 'venda' ? 'Venda' : 'Aluguel'} · ${esc(cap(i.tipo))} · ${esc(i.bairro)}, ${esc(i.cidade)}</small></td>
      <td class="num">${precoTxt(i)}</td><td><span class="status ${i.oculto ? 'oculto' : ''}">${i.oculto ? 'Oculto' : 'Visível'}</span></td>
      <td><div class="im-acoes"><button type="button" class="btn ghost peq im-editar" data-id="${i.id}">Editar</button><button type="button" class="btn ghost peq im-ocultar" data-id="${i.id}">${i.oculto ? 'Mostrar' : 'Ocultar'}</button></div></td></tr>`).join('')}</tbody></table></div>`;
  }
  $('#im-lista').addEventListener('click', (e) => {
    const oc = e.target.closest('.im-ocultar');
    if (oc) {
      const cat = catalogo(); const im = cat.find((x) => x.id === oc.dataset.id); im.oculto = !im.oculto; salvarCatalogo(cat);
      renderImoveisAdm(); atualizarBadges();
      avisar(im.oculto ? `${im.id} oculto: não aparece mais na busca.` : `${im.id} visível novamente na busca.`);
      return;
    }
    const ed = e.target.closest('.im-editar'); if (ed) abrirEditor(ed.dataset.id);
  });
  // editor de imóvel
  const dlgI = $('#dlgImovel');
  opcoes($('#ed-tipo'), D.tipos, 'Selecione');
  $('#ed-cidade').innerHTML = Object.keys(D.cidades).map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  const bairrosEd = () => { $('#ed-bairro').innerHTML = Object.keys(D.cidades[$('#ed-cidade').value]).map((b) => `<option value="${esc(b)}">${esc(b)}</option>`).join(''); };
  $('#ed-cidade').addEventListener('change', bairrosEd);
  function abrirEditor(id) {
    const im = id ? porId(id) : null;
    limparErros($('#formImovel')); $('#ed-erro').textContent = '';
    $('#dlgImovelT').textContent = im ? `Editar ${im.id}` : 'Cadastrar imóvel';
    $('#ed-id').value = im ? im.id : '';
    $('#ed-titulo').value = im ? im.titulo : ''; $('#ed-op').value = im ? im.op : 'venda'; $('#ed-tipo').value = im ? im.tipo : '';
    $('#ed-cidade').value = im ? im.cidade : Object.keys(D.cidades)[0]; bairrosEd(); if (im) $('#ed-bairro').value = im.bairro;
    $('#ed-preco').value = im ? im.preco : ''; $('#ed-area').value = im ? im.area : '';
    $('#ed-quartos').value = im ? im.quartos : 2; $('#ed-banh').value = im ? im.banheiros : 1; $('#ed-vagas').value = im ? im.vagas : 1;
    $('#ed-cond').value = im ? im.condominio : 0; $('#ed-iptu').value = im ? im.iptuAnual : 0;
    $('#ed-pet').checked = im ? im.pet : false; $('#ed-mob').checked = im ? im.mobiliado : false; $('#ed-desc').value = im ? im.desc : '';
    dlgI.showModal(); $('#ed-titulo').focus();
  }
  $('#novoImovel').addEventListener('click', () => abrirEditor(null));
  $('#ed-cancelar').addEventListener('click', () => dlgI.close());
  $('#formImovel').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget; limparErros(f);
    const erro = $('#ed-erro'); erro.textContent = '';
    const intEntre = (el, a, b) => { const v = el.value.trim(); return v !== '' && Number.isInteger(+v) && +v >= a && +v <= b; };
    const titulo = $('#ed-titulo').value.trim();
    if (titulo.length < 5) return marcarErro($('#ed-titulo'), 'O título precisa de pelo menos 5 letras.', erro);
    if (!$('#ed-tipo').value) return marcarErro($('#ed-tipo'), 'Escolha o tipo.', erro);
    if (!(+$('#ed-preco').value > 0)) return marcarErro($('#ed-preco'), 'Informe um preço maior que zero.', erro);
    if (!(+$('#ed-area').value >= 10)) return marcarErro($('#ed-area'), 'A área mínima é 10 m².', erro);
    if (!intEntre($('#ed-quartos'), 0, 10)) return marcarErro($('#ed-quartos'), 'Quartos: de 0 a 10.', erro);
    if (!intEntre($('#ed-banh'), 1, 10)) return marcarErro($('#ed-banh'), 'Banheiros: de 1 a 10.', erro);
    if (!intEntre($('#ed-vagas'), 0, 10)) return marcarErro($('#ed-vagas'), 'Vagas: de 0 a 10.', erro);
    if (+$('#ed-cond').value < 0) return marcarErro($('#ed-cond'), 'Condomínio não pode ser negativo.', erro);
    if (+$('#ed-iptu').value < 0) return marcarErro($('#ed-iptu'), 'IPTU não pode ser negativo.', erro);
    const cat = catalogo();
    const id = $('#ed-id').value;
    const cidade = $('#ed-cidade').value, bairro = $('#ed-bairro').value;
    const dados = {
      titulo, op: $('#ed-op').value, tipo: $('#ed-tipo').value, cidade, bairro, preco: Math.round(+$('#ed-preco').value), area: Math.round(+$('#ed-area').value),
      quartos: +$('#ed-quartos').value, banheiros: +$('#ed-banh').value, vagas: +$('#ed-vagas').value, condominio: Math.round(+$('#ed-cond').value || 0),
      iptuAnual: Math.round(+$('#ed-iptu').value || 0), pet: $('#ed-pet').checked, mobiliado: $('#ed-mob').checked, desc: $('#ed-desc').value.trim() || 'Imóvel cadastrado pela equipe Morada Serra.',
    };
    let im;
    if (id) {
      im = cat.find((x) => x.id === id);
      const mudouBairro = im.bairro !== bairro || im.cidade !== cidade;
      Object.assign(im, dados);
      if (mudouBairro) { const c = D.cidades[cidade][bairro]; im.x = c.x; im.y = c.y; }
    } else {
      const maior = cat.reduce((m, x) => Math.max(m, parseInt(x.id.replace(/\D/g, ''), 10) || 0), 100);
      const c = D.cidades[cidade][bairro], r = Math.random;
      im = { id: 'MS-' + (maior + 1), ...dados, x: Math.round(c.x + (r() - .5) * 40), y: Math.round(c.y + (r() - .5) * 30), desde: chaveDia(new Date()), extras: [], oculto: false };
      cat.push(im);
    }
    salvarCatalogo(cat);
    dlgI.close();
    renderImoveisAdm();
    avisar(id ? `${im.id} atualizado.` : `${im.id} cadastrado e já aparece na busca.`);
  });

  /* ---------- início ---------- */
  render();
})();
