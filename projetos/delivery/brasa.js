/* Brasa & Massa — cardápio digital com pedido online (demonstração). */
(() => {
  'use strict';

  /* ---------- utilitários ---------- */
  const P = 'brasa-';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const fmt = (v) => brl.format(v).replace(/\s/g, ' ');
  const arred = (v) => Math.round(v * 100) / 100;
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const WHATS = '5500900000000'; // número fictício de exemplo
  const WHATS_ROTULO = '(00) 90000-0000';

  function ler(k, padrao) {
    try { const v = localStorage.getItem(P + k); return v == null ? padrao : JSON.parse(v); }
    catch (e) { return padrao; }
  }
  function gravar(k, v) {
    try { localStorage.setItem(P + k, JSON.stringify(v)); return true; }
    catch (e) { toast('Não foi possível salvar neste navegador (armazenamento cheio ou bloqueado).'); return false; }
  }
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 3800);
  }

  /* ---------- tempo (com hora injetável) ---------- */
  let deslocamento = 0;
  function lerAgoraInjetada() {
    let txt = null;
    try { txt = new URLSearchParams(location.search).get('agora'); } catch (e) { /* sem URL */ }
    if (!txt) { try { txt = localStorage.getItem(P + 'agora'); } catch (e) { txt = null; } }
    deslocamento = 0;
    if (txt) { const d = new Date(txt); if (!isNaN(d)) deslocamento = d.getTime() - Date.now(); }
  }
  const agora = () => new Date(Date.now() + deslocamento);
  const addMin = (d, m) => new Date(d.getTime() + m * 60000);
  const hora = (d) => d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  const dataCurta = (d) => d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  const mesmoDia = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

  /* minutos do dia: [abre, fecha) */
  const HORARIOS = {
    0: [[690, 900], [1080, 1380]],
    1: [],
    2: [[1080, 1380]],
    3: [[1080, 1380]],
    4: [[1080, 1380]],
    5: [[1080, 1440]],
    6: [[1080, 1440]],
  };
  const DIAS = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  const mm = (m) => (m >= 1440 ? '00:00' : String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'));

  function proximaAbertura(d) {
    for (let i = 0; i < 8; i++) {
      const dia = new Date(d); dia.setDate(d.getDate() + i); dia.setHours(0, 0, 0, 0);
      for (const [a, b] of HORARIOS[dia.getDay()]) {
        const ini = addMin(dia, a);
        if (ini > d) return { inicio: ini, fim: addMin(dia, b) };
      }
    }
    return null;
  }
  function statusLoja(d = agora()) {
    const m = d.getHours() * 60 + d.getMinutes();
    const iv = HORARIOS[d.getDay()].find(([a, b]) => m >= a && m < b);
    if (iv) return { aberto: true, fechaEm: iv[1] };
    return { aberto: false, proxima: proximaAbertura(d) };
  }
  function quandoTexto(ini, ref = agora()) {
    const amanha = new Date(ref); amanha.setDate(ref.getDate() + 1);
    const dia = mesmoDia(ini, ref) ? 'hoje' : mesmoDia(ini, amanha) ? 'amanhã' : DIAS[ini.getDay()];
    return `${dia} às ${hora(ini)}`;
  }
  function horariosAgendamento(d = agora()) {
    const px = proximaAbertura(d); if (!px) return [];
    const lista = [];
    for (let t = addMin(px.inicio, 30); t <= addMin(px.fim, -30); t = addMin(t, 30)) lista.push(t);
    return lista;
  }

  /* ---------- cardápio ---------- */
  const CATS = [
    { id: 'tradicionais', nome: 'Pizzas tradicionais' },
    { id: 'especiais', nome: 'Pizzas especiais' },
    { id: 'doces', nome: 'Pizzas doces' },
    { id: 'burgers', nome: 'Burgers' },
    { id: 'porcoes', nome: 'Porções' },
    { id: 'bebidas', nome: 'Bebidas' },
    { id: 'sobremesas', nome: 'Sobremesas' },
  ];
  const TAMANHOS = [
    { id: 'broto', nome: 'Broto', info: '4 fatias, 25 cm' },
    { id: 'media', nome: 'Média', info: '6 fatias, 30 cm' },
    { id: 'grande', nome: 'Grande', info: '8 fatias, 35 cm' },
  ];
  const op = (id, nome, preco = 0) => ({ id, nome, preco });
  const BORDA_SALGADA = { id: 'borda', nome: 'Borda', tipo: 'unico', obrigatorio: true, itens: [op('sem', 'Sem borda'), op('requeijao', 'Recheada de requeijão', 9), op('cheddar', 'Recheada de cheddar', 9), op('chocolate', 'Recheada de chocolate', 12)] };
  const BORDA_DOCE = { id: 'borda', nome: 'Borda', tipo: 'unico', obrigatorio: true, itens: [op('sem', 'Sem borda'), op('chocolate', 'Recheada de chocolate', 12), op('doceleite', 'Recheada de doce de leite', 12)] };
  const ADIC_PIZZA = { id: 'adic', nome: 'Adicionais', tipo: 'multi', obrigatorio: false, max: 3, itens: [op('bacon', 'Bacon', 6), op('calabresa', 'Calabresa', 5), op('azeitona', 'Azeitona preta', 3), op('cebolacar', 'Cebola caramelizada', 4), op('rucula', 'Rúcula', 3), op('queijo', 'Queijo extra', 7)] };
  const ADIC_DOCE = { id: 'adic', nome: 'Adicionais', tipo: 'multi', obrigatorio: false, max: 2, itens: [op('morango', 'Morango', 6), op('granulado', 'Granulado', 3), op('coco', 'Coco ralado', 3)] };
  const PONTO = { id: 'ponto', nome: 'Ponto da carne', tipo: 'unico', obrigatorio: true, itens: [op('mal', 'Malpassado'), op('ponto', 'Ao ponto'), op('bem', 'Bem-passado')] };
  const ACOMP = { id: 'acomp', nome: 'Acompanhamento', tipo: 'unico', obrigatorio: false, itens: [op('fritas', 'Porção pequena de fritas', 9), op('aneis', 'Porção pequena de anéis de cebola', 10)] };
  const ADIC_BURGER = { id: 'adic', nome: 'Adicionais', tipo: 'multi', obrigatorio: false, max: 4, itens: [op('bacon', 'Bacon', 6), op('cheddar', 'Cheddar extra', 5), op('ovo', 'Ovo', 3), op('cebolacar', 'Cebola caramelizada', 4), op('picles', 'Picles', 2), op('blend', 'Blend extra 120 g', 11)] };
  const MOLHOS = { id: 'molhos', nome: 'Molhos', tipo: 'multi', obrigatorio: false, max: 2, itens: [op('cheddar', 'Cheddar cremoso', 5), op('barbecue', 'Barbecue da casa', 3), op('maionese', 'Maionese temperada', 3)] };
  const pizza = (id, cat, nome, desc, precos, selos = [], arte = {}) => ({ id, cat, nome, desc, precos, selos, tipo: 'pizza', familia: cat === 'doces' ? 'doce' : 'salgada', grupos: [cat === 'doces' ? BORDA_DOCE : BORDA_SALGADA, cat === 'doces' ? ADIC_DOCE : ADIC_PIZZA], arte });
  const prod = (id, cat, nome, desc, preco, selos = [], grupos = [], tipo = cat) => ({ id, cat, nome, desc, preco, selos, grupos, tipo });

  const MENU = [
    pizza('margherita', 'tradicionais', 'Margherita', 'Molho de tomate italiano, muçarela, tomate fresco e manjericão.', { broto: 39.9, media: 54.9, grande: 69.9 }, ['veg'], { cor: '#e74c3c', top: '#3c9d4a' }),
    pizza('calabresa', 'tradicionais', 'Calabresa acebolada', 'Calabresa fatiada, cebola roxa, azeitona e orégano.', { broto: 37.9, media: 52.9, grande: 66.9 }, ['top'], { cor: '#c0392b', top: '#8e2b1f' }),
    pizza('portuguesa', 'tradicionais', 'Portuguesa', 'Presunto, ovo, cebola, ervilha, azeitona e muçarela.', { broto: 41.9, media: 57.9, grande: 72.9 }, [], { cor: '#e67e22', top: '#f4d03f' }),
    pizza('quatroqueijos', 'tradicionais', 'Quatro queijos', 'Muçarela, gorgonzola, parmesão e requeijão cremoso.', { broto: 44.9, media: 61.9, grande: 78.9 }, ['veg'], { cor: '#f5cd5b', top: '#fff2c4' }),
    pizza('frango', 'tradicionais', 'Frango com requeijão', 'Frango desfiado temperado, requeijão cremoso e milho.', { broto: 42.9, media: 58.9, grande: 74.9 }, ['top'], { cor: '#f0b44c', top: '#fffbe9' }),
    pizza('diavola', 'especiais', 'Diavola', 'Salame picante, pimenta calabresa, muçarela e fio de mel.', { broto: 49.9, media: 67.9, grande: 86.9 }, ['picante'], { cor: '#b83227', top: '#6d1a12' }),
    pizza('costela', 'especiais', 'Costela na brasa', 'Costela desfiada no forno a lenha, cebola roxa e barbecue da casa.', { broto: 52.9, media: 71.9, grande: 92.9 }, ['top'], { cor: '#8e4a2a', top: '#5a2c17' }),
    pizza('abobrinha', 'especiais', 'Abobrinha e ricota', 'Abobrinha grelhada, ricota temperada, hortelã e raspas de limão.', { broto: 46.9, media: 63.9, grande: 81.9 }, ['veg'], { cor: '#f3e3b0', top: '#5f9e3c' }),
    pizza('sertaneja', 'especiais', 'Sertaneja', 'Carne seca, queijo coalho, cebola e pimenta biquinho.', { broto: 51.9, media: 69.9, grande: 89.9 }, ['picante'], { cor: '#c96b2c', top: '#e4572e' }),
    pizza('chocomorango', 'doces', 'Chocolate com morango', 'Chocolate ao leite, morangos frescos e açúcar de confeiteiro.', { broto: 38.9, media: 52.9, grande: 66.9 }, ['veg'], { cor: '#5b3423', top: '#e84a5f' }),
    pizza('romeu', 'doces', 'Romeu e Julieta', 'Goiabada cascão derretida com muçarela de búfala.', { broto: 36.9, media: 50.9, grande: 63.9 }, ['veg'], { cor: '#f2d7a0', top: '#b5313d' }),
    prod('classico', 'burgers', 'Clássico da Brasa', 'Blend bovino 160 g, queijo prato, alface, tomate e maionese da casa no pão brioche.', 32.9, ['top'], [PONTO, ACOMP, ADIC_BURGER], 'burger'),
    prod('baconduplo', 'burgers', 'Bacon duplo', 'Dois blends de 120 g, cheddar, bacon crocante e cebola caramelizada.', 41.9, [], [PONTO, ACOMP, ADIC_BURGER], 'burger'),
    prod('fogo', 'burgers', 'Fogo no Pão', 'Blend 160 g, queijo, jalapeño, cebola crispy e maionese de pimenta defumada.', 36.9, ['picante'], [PONTO, ACOMP, ADIC_BURGER], 'burger'),
    prod('grao', 'burgers', 'Grão Smash', 'Hambúrguer de grão-de-bico, queijo, picles, rúcula e molho de iogurte.', 34.9, ['veg'], [ACOMP, ADIC_BURGER], 'burger'),
    prod('fritas', 'porcoes', 'Batata rústica 400 g', 'Batata com casca, alecrim e sal grosso.', 22.9, ['veg', 'top'], [MOLHOS], 'porcao'),
    prod('aneis', 'porcoes', 'Anéis de cebola', 'Empanados na cerveja, com molho barbecue.', 26.9, ['veg'], [MOLHOS], 'porcao'),
    prod('asinhas', 'porcoes', 'Asinhas apimentadas (12 un.)', 'Coxinhas da asa assadas na brasa com molho picante.', 34.9, ['picante'], [], 'porcao'),
    prod('refri', 'bebidas', 'Refrigerante lata 350 ml', 'Gelado, escolha o sabor.', 7, [], [{ id: 'sabor', nome: 'Sabor', tipo: 'unico', obrigatorio: true, itens: [op('cola', 'Cola'), op('colazero', 'Cola sem açúcar'), op('guarana', 'Guaraná'), op('laranja', 'Laranja'), op('limao', 'Limão')] }], 'bebida'),
    prod('suco', 'bebidas', 'Suco natural 500 ml', 'Feito na hora, sem açúcar (adoce como preferir).', 11.9, ['veg'], [{ id: 'sabor', nome: 'Sabor', tipo: 'unico', obrigatorio: true, itens: [op('laranja', 'Laranja'), op('limao', 'Limão'), op('maracuja', 'Maracujá'), op('abacaxi', 'Abacaxi com hortelã')] }], 'bebida'),
    prod('agua', 'bebidas', 'Água mineral 500 ml', 'Com ou sem gás.', 4.5, [], [{ id: 'gas', nome: 'Tipo', tipo: 'unico', obrigatorio: true, itens: [op('sem', 'Sem gás'), op('com', 'Com gás')] }], 'bebida'),
    prod('brownie', 'sobremesas', 'Brownie com sorvete', 'Brownie quente de chocolate meio amargo com sorvete de creme.', 19.9, ['veg', 'top'], [], 'sobremesa'),
    prod('pudim', 'sobremesas', 'Pudim de leite', 'Fatia generosa, calda de caramelo.', 14.9, ['veg'], [], 'sobremesa'),
  ];
  const ITEM = Object.fromEntries(MENU.map((i) => [i.id, i]));
  const SELOS = { veg: 'Vegetariano', picante: 'Picante', top: 'Mais pedido' };

  const BAIRROS = [
    { id: 'centro', nome: 'Centro', taxa: 4, min: 25, max: 35 },
    { id: 'aurora', nome: 'Vila Nova Aurora', taxa: 5, min: 30, max: 40 },
    { id: 'operaria', nome: 'Vila Operária', taxa: 5, min: 30, max: 40 },
    { id: 'palmeiras', nome: 'Jardim das Palmeiras', taxa: 6, min: 35, max: 45 },
    { id: 'lago', nome: 'Parque do Lago', taxa: 7, min: 35, max: 50 },
    { id: 'belavista', nome: 'Residencial Bela Vista', taxa: 8, min: 40, max: 55 },
    { id: 'serra', nome: 'Alto da Serra', taxa: 9.5, min: 45, max: 60 },
  ];
  const RETIRADA = { min: 20, max: 25 };
  const PEDIDO_MINIMO = 30; // para entrega
  const CUPONS = {
    BRASA10: { tipo: 'pct', valor: 10, min: 50, desc: '10% de desconto nos itens (a partir de R$ 50,00)' },
    PRIMEIRA: { tipo: 'valor', valor: 15, min: 70, desc: 'R$ 15,00 de desconto (a partir de R$ 70,00)' },
    FRETEGRATIS: { tipo: 'frete', valor: 0, min: 60, desc: 'entrega grátis (a partir de R$ 60,00)' },
  };
  const STATUS = ['recebido', 'preparo', 'saiu', 'entregue'];
  const STATUS_NOME = { recebido: 'Recebido', preparo: 'Em preparo', saiu: 'Saiu para entrega', entregue: 'Entregue' };
  const statusNome = (s, tipo) => (tipo === 'retirada' ? { saiu: 'Pronto para retirada', entregue: 'Retirado' }[s] : null) || STATUS_NOME[s];
  const PAG_NOME = { pix: 'Pix', cartao: 'Cartão (maquininha)', dinheiro: 'Dinheiro' };

  /* ---------- estado salvo ---------- */
  const loja = () => ({ pausada: false, esgotados: [], ...ler('loja', {}) });
  const salvarLoja = (l) => gravar('loja', l);
  const esgotado = (id) => loja().esgotados.includes(id);
  const sacola = () => { const s = ler('sacola', []); return Array.isArray(s) ? s : []; };
  const salvarSacola = (s) => { gravar('sacola', s); atualizarContador(); };
  const pedidos = () => { const p = ler('pedidos', []); return Array.isArray(p) ? p : []; };
  const salvarPedidos = (p) => gravar('pedidos', p);

  /* ---------- preço de um item ---------- */
  function calcular(item, esc) {
    const erros = [];
    const partes = [];
    let base = item.preco || 0;
    let nome = item.nome;
    const indisponivel = esgotado(item.id) || (esc.metade && (!ITEM[esc.metade] || esgotado(esc.metade)));
    if (item.precos) {
      if (!esc.tam || !item.precos[esc.tam]) erros.push('Tamanho');
      else {
        base = item.precos[esc.tam];
        partes.push(TAMANHOS.find((t) => t.id === esc.tam).nome);
        const outra = esc.metade && ITEM[esc.metade];
        if (outra && outra.precos) {
          base = Math.max(base, outra.precos[esc.tam]);
          nome = `Pizza ½ ${item.nome} + ½ ${outra.nome}`;
        }
      }
      if (!esc.metade) nome = `Pizza ${item.nome}`;
    }
    let extras = 0;
    for (const g of item.grupos) {
      const sel = (esc.sel && esc.sel[g.id]) || [];
      if (g.obrigatorio && !sel.length) erros.push(g.nome);
      if (g.max && sel.length > g.max) erros.push(`${g.nome} (máximo ${g.max})`);
      const nomes = [];
      for (const oid of sel) { const o = g.itens.find((x) => x.id === oid); if (o) { extras += o.preco; nomes.push(o.nome); } }
      if (nomes.length) partes.push(`${g.nome}: ${nomes.join(', ')}`);
    }
    const unit = arred(base + extras);
    const qtd = Math.max(1, esc.qtd || 1);
    return { nome, unit, total: arred(unit * qtd), qtd, desc: partes.join(' · '), erros, indisponivel };
  }

  /* ---------- totais ---------- */
  function totais(linhas, tipo, bairroId, cupomCod) {
    const calc = linhas.map((l) => ({ l, c: ITEM[l.itemId] ? calcular(ITEM[l.itemId], l.esc) : null }));
    const subtotal = arred(calc.reduce((s, x) => s + (x.c ? x.c.total : 0), 0));
    const bairro = BAIRROS.find((b) => b.id === bairroId);
    let taxa = tipo === 'entrega' && bairro ? bairro.taxa : 0;
    const tempo = tipo === 'retirada' ? RETIRADA : bairro ? { min: bairro.min, max: bairro.max } : null;
    let desconto = 0; let cupomMsg = ''; let cupomOk = false;
    const cup = cupomCod && CUPONS[cupomCod];
    if (cupomCod && !cup) cupomMsg = 'Cupom inválido.';
    else if (cup) {
      if (subtotal < cup.min) cupomMsg = `O cupom ${cupomCod} vale a partir de ${fmt(cup.min)} em itens.`;
      else if (cup.tipo === 'frete' && tipo !== 'entrega') cupomMsg = `O cupom ${cupomCod} vale só para entrega.`;
      else {
        cupomOk = true;
        if (cup.tipo === 'pct') desconto = arred(subtotal * cup.valor / 100);
        else if (cup.tipo === 'valor') desconto = Math.min(cup.valor, subtotal);
        else taxa = 0;
        cupomMsg = `Cupom ${cupomCod} aplicado: ${cup.desc}.`;
      }
    }
    const freteGratis = cupomOk && cup.tipo === 'frete';
    const total = arred(subtotal - desconto + taxa);
    const falta = tipo === 'entrega' ? Math.max(0, arred(PEDIDO_MINIMO - subtotal)) : 0;
    return { calc, subtotal, desconto, taxa, total, tempo, bairro, cupomOk, cupom: cupomOk ? cupomCod : '', freteGratis, cupomMsg, falta, minimoOk: falta === 0 };
  }

  /* ---------- ilustrações SVG ---------- */
  function arte(item, tam = 120) {
    const t = item.tipo;
    const a = item.arte || {};
    if (t === 'pizza') {
      const dots = [[42, 40], [70, 34], [58, 58], [80, 60], [38, 66], [64, 80], [86, 44]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${a.top}"/>`).join('');
      return `<svg viewBox="0 0 120 120" width="${tam}" height="${tam}" aria-hidden="true"><circle cx="62" cy="62" r="50" fill="#d9a05b"/><circle cx="62" cy="62" r="42" fill="${a.cor}"/><circle cx="62" cy="62" r="42" fill="#fff" opacity=".12"/>${dots}<path d="M62 62 112 62A50 50 0 0 1 98 97z" fill="#000" opacity=".08"/></svg>`;
    }
    if (t === 'burger') {
      const queijo = item.id === 'fogo' ? '#ff9f1c' : '#f6c343';
      return `<svg viewBox="0 0 120 120" width="${tam}" height="${tam}" aria-hidden="true"><path d="M20 56c0-24 18-34 40-34s40 10 40 34z" fill="#d98a3a"/><g fill="#fff4d6"><ellipse cx="44" cy="38" rx="3" ry="1.6"/><ellipse cx="62" cy="32" rx="3" ry="1.6"/><ellipse cx="78" cy="40" rx="3" ry="1.6"/></g><path d="M16 60h88l-6 8H22z" fill="${item.id === 'grao' ? '#7fb24a' : '#56a94b'}"/><path d="M18 68h84l-12 10H30z" fill="${queijo}"/><rect x="18" y="74" width="84" height="14" rx="7" fill="${item.id === 'grao' ? '#b58b4c' : '#6b3420'}"/><path d="M20 92h80c0 10-10 14-40 14S20 102 20 92z" fill="#d98a3a"/></svg>`;
    }
    if (t === 'porcao') {
      const cor = item.id === 'asinhas' ? '#c4512b' : item.id === 'aneis' ? '#e2ad5a' : '#f4c75a';
      const pecas = item.id === 'aneis' ? '<g fill="none" stroke="#e2ad5a" stroke-width="7"><circle cx="46" cy="40" r="12"/><circle cx="72" cy="34" r="12"/><circle cx="60" cy="52" r="11"/></g>'
        : item.id === 'asinhas' ? '<g fill="#c4512b"><ellipse cx="44" cy="44" rx="12" ry="8" transform="rotate(-30 44 44)"/><ellipse cx="66" cy="38" rx="12" ry="8" transform="rotate(20 66 38)"/><ellipse cx="80" cy="50" rx="11" ry="7"/></g>'
          : '<g fill="#f4c75a">' + [30, 40, 50, 60, 70, 80].map((x, i) => `<rect x="${x}" y="${20 + (i % 3) * 6}" width="8" height="44" rx="3"/>`).join('') + '</g>';
      return `<svg viewBox="0 0 120 120" width="${tam}" height="${tam}" aria-hidden="true">${pecas}<path d="M24 54h72l-8 50H32z" fill="${cor === '#c4512b' ? '#3d3a39' : '#c0392b'}"/><path d="M24 54h72l-2 10H26z" fill="#fff" opacity=".25"/></svg>`;
    }
    if (t === 'bebida') {
      const cor = item.id === 'suco' ? '#f39c12' : item.id === 'agua' ? '#7fc8f8' : '#b03a2e';
      if (item.id === 'refri') return `<svg viewBox="0 0 120 120" width="${tam}" height="${tam}" aria-hidden="true"><rect x="38" y="16" width="44" height="90" rx="10" fill="${cor}"/><rect x="42" y="12" width="36" height="8" rx="4" fill="#bbb"/><path d="M38 50h44v22H38z" fill="#fff" opacity=".85"/><path d="M48 61h24" stroke="${cor}" stroke-width="5" stroke-linecap="round"/></svg>`;
      return `<svg viewBox="0 0 120 120" width="${tam}" height="${tam}" aria-hidden="true"><path d="M34 22h52l-8 84H42z" fill="${cor}" opacity=".9"/><path d="M34 22h52l-2 16H36z" fill="#fff" opacity=".45"/><path d="M70 8l-6 40" stroke="#2c3e50" stroke-width="4" stroke-linecap="round"/></svg>`;
    }
    const pudim = item.id === 'pudim';
    return `<svg viewBox="0 0 120 120" width="${tam}" height="${tam}" aria-hidden="true">${pudim
      ? '<path d="M30 92 40 40h40l10 52z" fill="#f2c46d"/><path d="M40 40h40l2 12c-14 6-30 6-44 0z" fill="#8a4b14"/><ellipse cx="60" cy="96" rx="40" ry="8" fill="#e9e1d4"/>'
      : '<rect x="24" y="56" width="62" height="40" rx="6" fill="#4a2a1a"/><path d="M24 62h62" stroke="#6b3d26" stroke-width="4"/><circle cx="78" cy="48" r="18" fill="#fff6dc"/><path d="M66 44c6 6 14 6 24 0" stroke="#4a2a1a" stroke-width="4" fill="none"/>'}</svg>`;
  }
  function arteHeroi() {
    return `<svg viewBox="0 0 420 320" width="420" height="320" role="img" aria-label=""><defs><radialGradient id="hb" cx=".5" cy=".6" r=".6"><stop offset="0" stop-color="#ffb347"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs><ellipse cx="210" cy="200" rx="200" ry="120" fill="url(#hb)" opacity=".5"/><path d="M110 280c-30-40-10-80 20-100-5 25 10 40 25 40-10-40 15-70 40-90 0 40 40 60 40 110z" fill="#ff7a1a"/><path d="M150 280c-12-24 0-44 18-56-2 16 8 24 16 24-4-24 8-40 22-52 0 26 22 38 22 84z" fill="#ffd36b"/><circle cx="270" cy="170" r="110" fill="#d9a05b"/><circle cx="270" cy="170" r="94" fill="#e2482d"/>${[[230, 130], [300, 120], [270, 170], [320, 190], [220, 200], [280, 230], [240, 165], [310, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#fff3d0"/>`).join('')}${[[255, 105], [335, 165], [205, 165], [300, 250]].map(([x, y]) => `<path d="M${x} ${y}c6-8 14-8 18 0-6 6-12 6-18 0z" fill="#3c9d4a"/>`).join('')}<path d="M270 170 380 170A110 110 0 0 1 348 248z" fill="#000" opacity=".08"/></svg>`;
  }

  /* ---------- views ---------- */
  const VIEWS = ['vCardapio', 'vPedidos', 'vAcomp', 'vPainel'];
  let viewAtual = 'vCardapio';
  let acompId = null;
  function mostrar(v) {
    if (v === 'vPainel' && !painelLogado()) { abrirPin(); return; }
    viewAtual = v;
    for (const id of VIEWS) $('#' + id).hidden = id !== v;
    $('#barraCats').hidden = v !== 'vCardapio';
    $$('.btn-topo').forEach((b) => b.removeAttribute('aria-current'));
    const mapa = { vCardapio: '#btnCardapio', vPedidos: '#btnMeusPedidos', vAcomp: '#btnMeusPedidos', vPainel: '#btnPainel' };
    $(mapa[v]).setAttribute('aria-current', 'page');
    if (v === 'vPedidos') renderPedidos();
    if (v === 'vAcomp') renderAcomp();
    if (v === 'vPainel') renderPainel();
    if (v === 'vCardapio') renderCardapio();
    window.scrollTo(0, 0);
    $('#conteudo').focus({ preventScroll: true });
  }

  /* ---------- status da loja ---------- */
  function renderStatus() {
    const st = statusLoja();
    const l = loja();
    const pill = $('#statusLoja');
    const aviso = $('#avisoLoja');
    let txtAviso = '';
    if (l.pausada) {
      pill.className = 'pill pausada'; pill.textContent = 'Pausada pelo restaurante';
      txtAviso = 'A loja está pausada no momento e não está recebendo pedidos. Você pode montar a sacola e finalizar quando reabrir.';
    } else if (st.aberto) {
      pill.className = 'pill aberta'; pill.textContent = `Aberto agora · fecha às ${mm(st.fechaEm)}`;
    } else {
      pill.className = 'pill fechada';
      pill.textContent = st.proxima ? `Fechado · abre ${quandoTexto(st.proxima.inicio)}` : 'Fechado';
      txtAviso = st.proxima ? `Estamos fechados agora. Você pode agendar seu pedido para ${quandoTexto(st.proxima.inicio)} em diante.` : 'Estamos fechados.';
    }
    if (aviso.textContent !== txtAviso) aviso.textContent = txtAviso;
    aviso.classList.toggle('on', !!txtAviso);
    aviso.classList.toggle('pausa', l.pausada);
    const hoje = agora().getDay();
    $('#tabHorarios').innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => `<tr${d === hoje ? ' class="hoje"' : ''}><th scope="row">${DIAS[d]}</th><td>${HORARIOS[d].length ? HORARIOS[d].map(([a, b]) => `${mm(a)}–${mm(b)}`).join(' e ') : 'fechado'}</td></tr>`).join('');
  }

  /* ---------- cardápio ---------- */
  const filtro = { q: '', selos: new Set() };
  const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  function precoDesde(i) { return i.precos ? i.precos.broto : i.preco; }
  function renderCardapio() {
    const q = norm(filtro.q.trim());
    const visiveis = MENU.filter((i) => (!q || norm(i.nome + ' ' + i.desc).includes(q)) && [...filtro.selos].every((s) => i.selos.includes(s)));
    const html = [];
    const nav = [];
    for (const c of CATS) {
      const itens = visiveis.filter((i) => i.cat === c.id);
      if (!itens.length) continue;
      nav.push(`<a href="#cat-${c.id}" data-cat="${c.id}">${c.nome}</a>`);
      html.push(`<section class="cat" id="cat-${c.id}" aria-labelledby="h-${c.id}"><h2 id="h-${c.id}">${c.nome}</h2><ul class="grade-itens">${itens.map(cartao).join('')}</ul></section>`);
    }
    $('#listaCardapio').innerHTML = html.join('');
    $('#navCats').innerHTML = nav.join('');
    const vazio = !visiveis.length;
    $('#vazioBusca').hidden = !vazio;
    $('#vazioTermo').textContent = filtro.q.trim() ? `“${filtro.q.trim()}”` : 'esses filtros';
    $('#buscaInfo').textContent = filtro.q || filtro.selos.size ? (vazio ? 'Nenhum item encontrado.' : `${visiveis.length} ${visiveis.length === 1 ? 'item encontrado' : 'itens encontrados'}.`) : '';
    observarCats();
  }
  function cartao(i) {
    const esg = esgotado(i.id);
    const selos = i.selos.map((s) => `<span class="selo selo-${s}">${SELOS[s]}</span>`).join('');
    return `<li class="item${esg ? ' esgotado' : ''}" data-id="${i.id}">
      <div class="item-arte">${arte(i, 96)}</div>
      <div class="item-info">
        <h3>${esc(i.nome)}</h3>
        <p>${esc(i.desc)}</p>
        <div class="selos">${selos}${esg ? '<span class="selo selo-esg">Esgotado</span>' : ''}</div>
        <div class="item-pe"><span class="preco">${i.precos ? '<small>a partir de</small> ' : ''}${fmt(precoDesde(i))}</span>
        <button type="button" class="btn peq" data-escolher="${i.id}" ${esg ? 'disabled' : ''} aria-label="${esg ? `${esc(i.nome)} esgotado` : `Escolher ${esc(i.nome)}`}">${esg ? 'Esgotado' : 'Escolher'}</button></div>
      </div></li>`;
  }
  let obs;
  function observarCats() {
    if (obs) obs.disconnect();
    if (!('IntersectionObserver' in window)) return;
    obs = new IntersectionObserver((ents) => {
      for (const e of ents) if (e.isIntersecting) {
        $$('#navCats a').forEach((a) => a.classList.toggle('ativo', a.dataset.cat === e.target.id.slice(4)));
      }
    }, { rootMargin: '-40% 0px -55% 0px' });
    $$('.cat').forEach((s) => obs.observe(s));
  }

  /* ---------- diálogo do item ---------- */
  let itemAtual = null;
  let escAtual = null;
  function abrirItem(id) {
    const item = ITEM[id];
    if (!item) return;
    if (esgotado(id)) { toast(`${item.nome} está esgotado no momento.`); return; }
    itemAtual = item;
    escAtual = { tam: '', metade: '', sel: {}, obs: '', qtd: 1 };
    $('#itemTitulo').textContent = item.precos ? `Pizza ${item.nome}` : item.nome;
    const partes = [`<div class="item-topo">${arte(item, 88)}<p>${esc(item.desc)}</p></div>`];
    if (item.precos) {
      partes.push(`<fieldset class="grupo" data-grupo="tam"><legend>Tamanho <span class="tag obrig">Obrigatório</span></legend>
        ${TAMANHOS.map((t) => `<label class="opc"><input type="radio" name="tam" value="${t.id}"> <span>${t.nome} <small>${t.info}</small></span> <b>${fmt(item.precos[t.id])}</b></label>`).join('')}</fieldset>`);
      const outras = MENU.filter((o) => o.tipo === 'pizza' && o.familia === item.familia && o.id !== item.id && !esgotado(o.id));
      partes.push(`<fieldset class="grupo" data-grupo="metade"><legend>Meio a meio <span class="tag">Opcional</span></legend>
        <p class="sutil">Escolha outro sabor para metade da pizza. Cobramos pelo preço da metade mais cara.</p>
        <label for="itMetade">Segundo sabor</label>
        <select id="itMetade" name="metade"><option value="">Pizza inteira de ${esc(item.nome)}</option>${outras.map((o) => `<option value="${o.id}">½ ${esc(o.nome)}</option>`).join('')}</select></fieldset>`);
    }
    for (const g of item.grupos) {
      const tag = g.obrigatorio ? '<span class="tag obrig">Obrigatório</span>' : `<span class="tag">Opcional${g.max ? ` · até ${g.max}` : ''}</span>`;
      const tipo = g.tipo === 'multi' ? 'checkbox' : 'radio';
      partes.push(`<fieldset class="grupo" data-grupo="${g.id}" data-max="${g.max || ''}"><legend>${g.nome} ${tag}</legend>
        ${g.tipo === 'unico' && !g.obrigatorio ? `<label class="opc"><input type="radio" name="g-${g.id}" value="" checked> <span>Sem ${g.nome.toLowerCase()}</span></label>` : ''}
        ${g.itens.map((o) => `<label class="opc"><input type="${tipo}" name="g-${g.id}" value="${o.id}"> <span>${o.nome}</span> <b>${o.preco ? '+ ' + fmt(o.preco) : ''}</b></label>`).join('')}
        ${g.max ? `<p class="limite" id="lim-${g.id}" aria-live="polite"></p>` : ''}</fieldset>`);
    }
    partes.push(`<div class="campo"><label for="itObs">Observação <span class="sutil">(opcional)</span></label><textarea id="itObs" name="obs" rows="2" maxlength="140" placeholder="Ex.: sem cebola, bem assada…"></textarea></div>`);
    $('#itemCorpo').innerHTML = partes.join('');
    $('#itemErro').textContent = '';
    $('#itemQtd').textContent = '1';
    atualizarItem();
    abrirDlg('#dlgItem');
  }
  function lerEscolhas() {
    const f = $('#formItem');
    const e = { tam: '', metade: '', sel: {}, obs: '', qtd: escAtual.qtd };
    const tam = f.querySelector('input[name=tam]:checked'); if (tam) e.tam = tam.value;
    const met = f.querySelector('#itMetade'); if (met) e.metade = met.value;
    for (const g of itemAtual.grupos) e.sel[g.id] = $$(`input[name="g-${g.id}"]:checked`, f).map((i) => i.value).filter(Boolean);
    e.obs = ($('#itObs').value || '').trim().slice(0, 140);
    return e;
  }
  function atualizarItem() {
    if (!itemAtual) return null;
    escAtual = lerEscolhas();
    for (const g of itemAtual.grupos) {
      if (!g.max) continue;
      const caixas = $$(`input[name="g-${g.id}"]`, $('#formItem'));
      const n = caixas.filter((c) => c.checked).length;
      caixas.forEach((c) => { c.disabled = !c.checked && n >= g.max; });
      $('#lim-' + g.id).textContent = n >= g.max ? `Você chegou ao limite de ${g.max} ${g.nome.toLowerCase()}.` : `${n} de ${g.max} escolhidos.`;
    }
    const c = calcular(itemAtual, escAtual);
    const btn = $('#itemAdicionar');
    btn.textContent = `Adicionar · ${fmt(c.total)}`;
    btn.classList.toggle('pendente', c.erros.length > 0);
    btn.setAttribute('aria-describedby', 'itemErro');
    return c;
  }
  function onItemChange(ev) {
    if (!itemAtual) return;
    const t = ev.target;
    if (t.type === 'checkbox' && t.checked) {
      const fs = t.closest('fieldset'); const max = +fs.dataset.max;
      if (max && $$('input:checked', fs).length > max) {
        t.checked = false;
        $('#itemErro').textContent = `Máximo de ${max} itens em ${fs.querySelector('legend').firstChild.textContent.trim()}.`;
      }
    }
    if (t.name === 'tam' || t.name.startsWith('g-')) t.closest('fieldset').classList.remove('invalido');
    atualizarItem();
  }
  function adicionarItem(ev) {
    ev.preventDefault();
    if (!itemAtual) return;
    const c = atualizarItem();
    $$('#formItem fieldset.grupo').forEach((f) => f.classList.remove('invalido'));
    if (c.erros.length) {
      $('#itemErro').textContent = `Escolha antes de adicionar: ${c.erros.join(', ')}.`;
      const faltando = [];
      if (c.erros.includes('Tamanho')) faltando.push('tam');
      for (const g of itemAtual.grupos) if (g.obrigatorio && !(escAtual.sel[g.id] || []).length) faltando.push(g.id);
      faltando.forEach((id) => $(`#formItem fieldset[data-grupo="${id}"]`)?.classList.add('invalido'));
      const primeiro = $(`#formItem fieldset[data-grupo="${faltando[0]}"] input, #formItem fieldset[data-grupo="${faltando[0]}"] select`);
      if (primeiro) primeiro.focus();
      return;
    }
    if (c.indisponivel) { $('#itemErro').textContent = 'Este item (ou o segundo sabor) acabou de esgotar.'; return; }
    const s = sacola();
    s.push({ uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), itemId: itemAtual.id, esc: escAtual });
    salvarSacola(s);
    fecharDlg('#dlgItem');
    toast(`${c.qtd}× ${c.nome} na sacola · ${fmt(c.total)}`);
  }

  /* ---------- sacola ---------- */
  function atualizarContador() {
    const n = sacola().reduce((s, l) => s + (l.esc.qtd || 1), 0);
    $('#sacolaQtd').textContent = n;
    $('#btnSacola').setAttribute('aria-label', `Abrir sacola, ${n} ${n === 1 ? 'item' : 'itens'}`);
  }
  function renderSacola() {
    const s = sacola();
    const corpo = $('#sacolaCorpo'); const rod = $('#sacolaRodape');
    if (!s.length) {
      corpo.innerHTML = `<div class="vazio"><svg viewBox="0 0 120 100" width="110" height="90" aria-hidden="true"><path d="M24 30h72l6 62H18z" fill="none" stroke="currentColor" stroke-width="6" stroke-linejoin="round"/><path d="M44 30a16 16 0 0 1 32 0" fill="none" stroke="currentColor" stroke-width="6"/></svg><p>Sua sacola está vazia.</p></div>`;
      rod.innerHTML = '<button type="button" class="btn" data-fechar>Ver o cardápio</button>';
      return;
    }
    const t = totais(s, 'entrega', '', '');
    corpo.innerHTML = `<ul class="linhas">${t.calc.map(({ l, c }) => {
      if (!c) return `<li class="linha indisp" data-uid="${l.uid}"><div><b>Item que saiu do cardápio</b></div><button type="button" class="link" data-remover="${l.uid}">Remover</button></li>`;
      return `<li class="linha${c.indisponivel ? ' indisp' : ''}" data-uid="${l.uid}">
        <div class="linha-info"><b>${esc(c.nome)}</b>${c.desc ? `<span>${esc(c.desc)}</span>` : ''}${l.esc.obs ? `<span class="obs">Obs.: ${esc(l.esc.obs)}</span>` : ''}${c.indisponivel ? '<span class="aviso-indisp">Esgotado: remova para continuar</span>' : ''}</div>
        <div class="linha-acoes"><div class="qtd peq" role="group" aria-label="Quantidade de ${esc(c.nome)}">
          <button type="button" class="q" data-menos="${l.uid}" aria-label="Diminuir ${esc(c.nome)}">−</button><output>${c.qtd}</output><button type="button" class="q" data-mais="${l.uid}" aria-label="Aumentar ${esc(c.nome)}">+</button></div>
          <span class="preco">${fmt(c.total)}</span>
          <button type="button" class="link" data-remover="${l.uid}" aria-label="Remover ${esc(c.nome)}">Remover</button></div></li>`;
    }).join('')}</ul>`;
    const pct = Math.min(100, Math.round((t.subtotal / PEDIDO_MINIMO) * 100));
    rod.innerHTML = `<div class="linha-total"><span>Subtotal</span><b id="sacolaSubtotal">${fmt(t.subtotal)}</b></div>
      <div class="minimo" id="sacolaMinimo">${t.falta > 0 ? `Faltam <b>${fmt(t.falta)}</b> para o pedido mínimo de ${fmt(PEDIDO_MINIMO)} na entrega. Retirada no balcão não tem mínimo.` : `Pedido mínimo de ${fmt(PEDIDO_MINIMO)} atingido.`}
      <div class="barra" role="progressbar" aria-label="Pedido mínimo" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i></i></div></div>
      <div class="rod-botoes"><button type="button" class="btn sec" id="btnLimpar">Esvaziar</button><button type="button" class="btn" id="btnContinuar">Continuar</button></div>`;
    rod.querySelector('.barra i').style.width = pct + '%'; // via CSSOM: a CSP não permite style="" no HTML
  }
  function onSacolaClick(ev) {
    const b = ev.target.closest('button'); if (!b) return;
    const s = sacola();
    const acha = (uid) => s.findIndex((l) => l.uid === uid);
    if (b.dataset.mais) { const i = acha(b.dataset.mais); if (i > -1) { s[i].esc.qtd = Math.min(20, (s[i].esc.qtd || 1) + 1); salvarSacola(s); } }
    else if (b.dataset.menos) { const i = acha(b.dataset.menos); if (i > -1) { if ((s[i].esc.qtd || 1) <= 1) s.splice(i, 1); else s[i].esc.qtd--; salvarSacola(s); } }
    else if (b.dataset.remover) { const i = acha(b.dataset.remover); if (i > -1) { s.splice(i, 1); salvarSacola(s); toast('Item removido da sacola.'); } }
    else if (b.id === 'btnLimpar') { salvarSacola([]); toast('Sacola esvaziada.'); }
    else if (b.id === 'btnContinuar') { fecharDlg('#dlgSacola'); abrirCheckout(); return; }
    else return;
    renderSacola();
  }

  /* ---------- checkout ---------- */
  let cupomAplicado = '';
  function cliente() { return ler('cliente', null); }
  function abrirCheckout() {
    const s = sacola();
    if (!s.length) { toast('Sua sacola está vazia.'); return; }
    $('#ckBairro').innerHTML = '<option value="">Selecione o bairro</option>' + BAIRROS.map((b) => `<option value="${b.id}">${b.nome} · ${fmt(b.taxa)} · ${b.min}–${b.max} min</option>`).join('');
    const c = cliente();
    if (c) {
      $('#ckNome').value = c.nome || ''; $('#ckTel').value = c.tel || '';
      $('#ckBairro').value = c.bairro || ''; $('#ckRua').value = c.rua || ''; $('#ckNum').value = c.numero || '';
      $('#ckCompl').value = c.complemento || ''; $('#ckRef').value = c.referencia || '';
      $$('#formCheckout input[name=tipo]').forEach((r) => { r.checked = r.value === (c.tipo || 'entrega'); });
      $$('#formCheckout input[name=pag]').forEach((r) => { r.checked = r.value === c.pag; });
      $('#ckSalvar').checked = true;
    }
    limparErros();
    $('#ckErro').textContent = '';
    renderAgenda();
    atualizarCheckout();
    abrirDlg('#dlgCheckout');
  }
  function renderAgenda() {
    const st = statusLoja();
    const box = $('#agendaBox');
    box.hidden = st.aberto;
    if (st.aberto) return;
    const sel = $('#ckAgenda'); const ant = sel.value;
    const lista = horariosAgendamento();
    $('#agendaTexto').innerHTML = `<b>Estamos fechados agora.</b> Seu pedido fica agendado e entra na cozinha no horário escolhido (abrimos ${esc(quandoTexto(st.proxima.inicio))}).`;
    sel.innerHTML = '<option value="">Escolha um horário</option>' + lista.map((d) => `<option value="${d.toISOString()}">${DIAS[d.getDay()]}, ${dataCurta(d)} às ${hora(d)}</option>`).join('');
    if (ant && lista.some((d) => d.toISOString() === ant)) sel.value = ant;
  }
  function dadosCheckout() {
    const radio = (n) => { const r = $(`#formCheckout input[name=${n}]:checked`); return r ? r.value : ''; };
    return {
      nome: $('#ckNome').value.trim(), tel: $('#ckTel').value.trim(), tipo: radio('tipo') || 'entrega',
      bairro: $('#ckBairro').value, rua: $('#ckRua').value.trim(), numero: $('#ckNum').value.trim(),
      complemento: $('#ckCompl').value.trim(), referencia: $('#ckRef').value.trim(),
      pag: radio('pag'), troco: $('#ckTroco').value.trim(), agenda: $('#ckAgenda').value,
    };
  }
  function atualizarCheckout() {
    const d = dadosCheckout();
    $('#boxEntrega').hidden = d.tipo !== 'entrega';
    $('#boxRetirada').hidden = d.tipo !== 'retirada';
    $('#boxTroco').hidden = d.pag !== 'dinheiro';
    const t = totais(sacola(), d.tipo, d.bairro, cupomAplicado);
    if (cupomAplicado) $('#cupomMsg').textContent = t.cupomMsg;
    $('#cupomMsg').className = cupomAplicado ? (t.cupomOk ? 'ok-msg' : 'erro-texto') : 'sutil';
    const linhas = t.calc.filter((x) => x.c).map(({ c }) => `<li><span>${c.qtd}× ${esc(c.nome)}</span><span>${fmt(c.total)}</span></li>`).join('');
    const tempo = t.tempo ? `${t.tempo.min}–${t.tempo.max} min` : 'escolha o bairro';
    $('#ckResumo').innerHTML = `<h3>Resumo</h3><ul class="res-itens">${linhas}</ul>
      <dl class="res-tot">
        <div><dt>Subtotal</dt><dd id="ckSubtotal">${fmt(t.subtotal)}</dd></div>
        ${t.desconto ? `<div class="desc"><dt>Desconto (${esc(cupomAplicado)})</dt><dd id="ckDesconto">− ${fmt(t.desconto)}</dd></div>` : ''}
        <div><dt>${d.tipo === 'retirada' ? 'Retirada no balcão' : `Taxa de entrega${t.bairro ? ` (${esc(t.bairro.nome)})` : ''}`}</dt><dd id="ckTaxa">${d.tipo === 'retirada' ? 'Grátis' : !t.bairro ? '—' : t.freteGratis ? 'Grátis (cupom)' : fmt(t.taxa)}</dd></div>
        <div><dt>Tempo estimado</dt><dd id="ckTempo">${tempo}</dd></div>
        <div class="total"><dt>Total</dt><dd id="ckTotal">${fmt(t.total)}</dd></div>
      </dl>
      ${d.tipo === 'entrega' && t.falta > 0 ? `<p class="erro-texto" id="ckMinimo">Faltam ${fmt(t.falta)} para o pedido mínimo de ${fmt(PEDIDO_MINIMO)} na entrega.</p>` : ''}`;
    return t;
  }
  function aplicarCupom() {
    const cod = $('#ckCupom').value.trim().toUpperCase();
    $('#ckCupom').value = cod;
    if (!cod) { cupomAplicado = ''; $('#cupomMsg').textContent = 'Digite o código do cupom.'; $('#cupomMsg').className = 'erro-texto'; atualizarCheckout(); return; }
    if (!CUPONS[cod]) { cupomAplicado = ''; atualizarCheckout(); $('#cupomMsg').textContent = `Cupom “${cod}” inválido.`; $('#cupomMsg').className = 'erro-texto'; return; }
    cupomAplicado = cod;
    atualizarCheckout();
  }
  function limparErros() {
    $$('#formCheckout .erro-campo').forEach((e) => { e.textContent = ''; });
    $$('#formCheckout [aria-invalid]').forEach((e) => e.removeAttribute('aria-invalid'));
  }
  function erroCampo(id, msg, alvo) {
    $('#err-' + id).textContent = msg;
    const el = alvo || $('#' + id); if (el) el.setAttribute('aria-invalid', 'true');
  }
  const soDigitos = (s) => s.replace(/\D/g, '');
  function lerValor(s) {
    if (!s) return null;
    const limpo = s.replace(/[R$\s]/g, '').replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
    if (!/^\d+(\.\d{1,2})?$/.test(limpo)) return NaN;
    return parseFloat(limpo);
  }
  function validarCheckout() {
    limparErros();
    const d = dadosCheckout();
    const t = atualizarCheckout();
    const erros = [];
    const l = loja();
    if (l.pausada) erros.push(['', 'A loja está pausada pelo restaurante e não está recebendo pedidos agora.']);
    if (t.calc.some((x) => !x.c || x.c.indisponivel)) erros.push(['', 'Há itens esgotados na sacola. Volte e remova-os.']);
    if (!statusLoja().aberto && !d.agenda) erros.push(['ckAgenda', 'Escolha um horário para agendar, pois a loja está fechada.']);
    if (d.nome.length < 2) erros.push(['ckNome', 'Informe seu nome.']);
    const dig = soDigitos(d.tel);
    if (dig.length < 10 || dig.length > 11) erros.push(['ckTel', 'Informe um telefone com DDD (10 ou 11 dígitos).']);
    if (d.tipo === 'entrega') {
      if (!d.bairro) erros.push(['ckBairro', 'Escolha o bairro de entrega.']);
      if (!d.rua) erros.push(['ckRua', 'Informe a rua.']);
      if (!d.numero) erros.push(['ckNum', 'Informe o número (ou “s/n”).']);
      if (t.falta > 0) erros.push(['', `O pedido mínimo para entrega é ${fmt(PEDIDO_MINIMO)}. Faltam ${fmt(t.falta)} (ou escolha retirar no balcão).`]);
    }
    if (!d.pag) erros.push(['pag', 'Escolha a forma de pagamento.']);
    let troco = null;
    if (d.pag === 'dinheiro' && d.troco) {
      troco = lerValor(d.troco);
      if (isNaN(troco)) erros.push(['ckTroco', 'Informe o valor do troco em reais, por exemplo 100,00.']);
      else if (troco < t.total) erros.push(['ckTroco', `O troco precisa ser para um valor igual ou maior que o total de ${fmt(t.total)}.`]);
    }
    for (const [id, msg] of erros) {
      if (id === 'pag') erroCampo('pag', msg, $('#formCheckout input[name=pag]'));
      else if (id) erroCampo(id, msg);
    }
    return { ok: !erros.length, erros, d, t, troco };
  }
  function formatarTel(s) {
    const d = soDigitos(s);
    if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
    if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return s;
  }
  function proximoId() {
    const n = (ler('seq', 1040) || 1040) + 1;
    gravar('seq', n);
    return 'BM-' + n;
  }
  function montarPedido({ d, t, troco, meu = true, criadoEm = agora() }) {
    const id = proximoId();
    const agendado = d.agenda ? new Date(d.agenda) : null;
    const base = agendado || criadoEm;
    const tempo = t.tempo || RETIRADA;
    const itens = t.calc.filter((x) => x.c).map(({ l, c }) => ({ itemId: l.itemId, esc: l.esc, nome: c.nome, desc: c.desc, obs: l.esc.obs || '', qtd: c.qtd, unit: c.unit, total: c.total }));
    const endereco = d.tipo === 'entrega' ? `${d.rua}, ${d.numero}${d.complemento ? ' – ' + d.complemento : ''} – ${t.bairro.nome}` : '';
    const p = {
      id, meu, criadoEm: criadoEm.toISOString(), agendadoPara: agendado ? agendado.toISOString() : null,
      status: 'recebido', historico: [{ status: 'recebido', em: criadoEm.toISOString() }],
      cliente: { nome: d.nome, tel: formatarTel(d.tel) },
      entrega: { tipo: d.tipo, bairro: t.bairro ? t.bairro.nome : null, endereco, referencia: d.referencia || '', tempoMin: tempo.min, tempoMax: tempo.max },
      itens, subtotal: t.subtotal, desconto: t.desconto, cupom: t.cupom, taxa: t.taxa, total: t.total,
      pagamento: { forma: d.pag, troco },
      previsaoMin: addMin(base, tempo.min).toISOString(), previsaoMax: addMin(base, tempo.max).toISOString(),
    };
    p.mensagem = mensagemWhats(p);
    return p;
  }
  function mensagemWhats(p) {
    const L = [];
    L.push(`*Novo pedido · Brasa & Massa* (${p.id})`);
    L.push(`Cliente: ${p.cliente.nome}`);
    L.push(`Telefone: ${p.cliente.tel}`);
    if (p.agendadoPara) { const a = new Date(p.agendadoPara); L.push(`*Agendado para ${DIAS[a.getDay()]}, ${dataCurta(a)} às ${hora(a)}*`); }
    L.push('');
    L.push('*Itens*');
    for (const i of p.itens) {
      L.push(`${i.qtd}x ${i.nome} — ${fmt(i.total)}`);
      if (i.desc) L.push(`   ${i.desc}`);
      if (i.obs) L.push(`   Obs.: ${i.obs}`);
    }
    L.push('');
    L.push(`Subtotal: ${fmt(p.subtotal)}`);
    if (p.desconto) L.push(`Desconto (${p.cupom}): -${fmt(p.desconto)}`);
    if (p.entrega.tipo === 'entrega') L.push(`Taxa de entrega (${p.entrega.bairro}): ${p.taxa ? fmt(p.taxa) : 'grátis' + (p.cupom ? ` (${p.cupom})` : '')}`);
    L.push(`*Total: ${fmt(p.total)}*`);
    L.push('');
    if (p.entrega.tipo === 'entrega') {
      L.push(`Entrega: ${p.entrega.endereco}`);
      if (p.entrega.referencia) L.push(`Referência: ${p.entrega.referencia}`);
    } else L.push('Retirada no balcão: Rua das Brasas, 120 – Centro');
    L.push(`Previsão: ${hora(new Date(p.previsaoMin))} a ${hora(new Date(p.previsaoMax))}`);
    let pag = `Pagamento na entrega: ${PAG_NOME[p.pagamento.forma]}`;
    if (p.pagamento.forma === 'dinheiro') pag += p.pagamento.troco ? ` · troco para ${fmt(p.pagamento.troco)} (levar ${fmt(arred(p.pagamento.troco - p.total))})` : ' · sem troco';
    L.push(pag);
    return L.join('\n');
  }
  const linkWhats = (msg) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`;
  function finalizar(ev) {
    ev.preventDefault();
    const v = validarCheckout();
    if (!v.ok) {
      $('#ckErro').textContent = v.erros.map((e) => e[1]).join(' ');
      const primeiro = $('#formCheckout [aria-invalid="true"]');
      if (primeiro) primeiro.focus();
      return;
    }
    $('#ckErro').textContent = '';
    const p = montarPedido(v);
    const lista = pedidos(); lista.push(p);
    if (!salvarPedidos(lista)) { $('#ckErro').textContent = 'Não foi possível registrar o pedido neste navegador.'; return; }
    if ($('#ckSalvar').checked) {
      const { nome, tel, tipo, bairro, rua, numero, complemento, referencia, pag } = v.d;
      gravar('cliente', { nome, tel: formatarTel(tel), tipo, bairro, rua, numero, complemento, referencia, pag });
    } else localStorage.removeItem(P + 'cliente');
    salvarSacola([]);
    cupomAplicado = ''; $('#ckCupom').value = ''; $('#ckTroco').value = '';
    $('#cupomMsg').textContent = 'Cupons de exemplo: BRASA10, PRIMEIRA, FRETEGRATIS.'; $('#cupomMsg').className = 'sutil';
    fecharDlg('#dlgCheckout');
    window.open(linkWhats(p.mensagem), '_blank', 'noopener');
    acompId = p.id;
    mostrar('vAcomp');
    toast(`Pedido ${p.id} registrado. Abrimos o WhatsApp com a mensagem.`);
  }

  /* ---------- acompanhamento ---------- */
  const ultimoStatus = {};
  function renderAcomp() {
    const p = pedidos().find((x) => x.id === acompId);
    const box = $('#acomp');
    if (!p) { box.innerHTML = '<div class="vazio"><p>Pedido não encontrado.</p><button type="button" class="btn" data-ir="vPedidos">Ver meus pedidos</button></div>'; return; }
    const idx = STATUS.indexOf(p.status);
    const ag = p.agendadoPara ? new Date(p.agendadoPara) : null;
    const quando = (s) => { const h = p.historico.find((x) => x.status === s); return h ? hora(new Date(h.em)) : ''; };
    const prev = p.status === 'entregue'
      ? `${p.entrega.tipo === 'retirada' ? 'Retirado' : 'Entregue'} às ${quando('entregue')}.`
      : `Previsão: entre ${hora(new Date(p.previsaoMin))} e ${hora(new Date(p.previsaoMax))}${ag ? ` (agendado para ${DIAS[ag.getDay()]}, ${dataCurta(ag)} às ${hora(ag)})` : ''}.`;
    box.innerHTML = `<div class="acomp-cab">
        <div><p class="sobre">Pedido ${esc(p.id)} · ${dataCurta(new Date(p.criadoEm))} às ${hora(new Date(p.criadoEm))}</p>
        <p class="acomp-status" id="acompStatus" aria-live="polite">${esc(statusNome(p.status, p.entrega.tipo))}</p>
        <p id="acompPrev">${prev}</p></div>
        <div class="acomp-acoes"><button type="button" class="btn" data-repetir="${esc(p.id)}">Pedir de novo</button></div></div>
      <ol class="passos" aria-label="Andamento do pedido">${STATUS.map((s, i) => `<li class="${i < idx ? 'feito' : i === idx ? 'atual' : ''}"${i === idx ? ' aria-current="step"' : ''}><span class="bola" aria-hidden="true">${i < idx ? '✓' : i + 1}</span><span>${esc(statusNome(s, p.entrega.tipo))}${quando(s) ? `<small>${quando(s)}</small>` : ''}</span></li>`).join('')}</ol>
      <div class="acomp-grade">
        <section class="cartao-info" aria-labelledby="hItensAcomp"><h2 id="hItensAcomp">Itens</h2><ul class="res-itens">${p.itens.map((i) => `<li><span>${i.qtd}× ${esc(i.nome)}${i.desc ? `<small>${esc(i.desc)}</small>` : ''}${i.obs ? `<small>Obs.: ${esc(i.obs)}</small>` : ''}</span><span>${fmt(i.total)}</span></li>`).join('')}</ul>
          <dl class="res-tot"><div><dt>Subtotal</dt><dd>${fmt(p.subtotal)}</dd></div>${p.desconto ? `<div class="desc"><dt>Desconto (${esc(p.cupom)})</dt><dd>− ${fmt(p.desconto)}</dd></div>` : ''}<div><dt>${p.entrega.tipo === 'entrega' ? 'Entrega' : 'Retirada'}</dt><dd>${p.entrega.tipo === 'entrega' ? fmt(p.taxa) : 'Grátis'}</dd></div><div class="total"><dt>Total</dt><dd>${fmt(p.total)}</dd></div></dl></section>
        <section class="cartao-info" aria-labelledby="hEntregaAcomp"><h2 id="hEntregaAcomp">${p.entrega.tipo === 'entrega' ? 'Entrega' : 'Retirada'}</h2>
          <p>${p.entrega.tipo === 'entrega' ? esc(p.entrega.endereco) : 'Balcão: Rua das Brasas, 120 – Centro'}</p>
          <p>Pagamento na entrega: <b>${PAG_NOME[p.pagamento.forma]}</b>${p.pagamento.troco ? ` · troco para ${fmt(p.pagamento.troco)}` : ''}</p>
          ${p.meu ? `<details class="msg-whats"><summary>Mensagem enviada pelo WhatsApp</summary><pre id="acompMsg">${esc(p.mensagem)}</pre>
          <div class="rod-botoes"><button type="button" class="btn sec peq" data-whats="${esc(p.id)}">Abrir WhatsApp de novo</button><button type="button" class="btn sec peq" data-copiar="${esc(p.id)}">Copiar mensagem</button></div>
          <p class="sutil">Número de exemplo ${WHATS_ROTULO}: nada é enviado de verdade.</p></details>` : ''}</section>
      </div>`;
    ultimoStatus[p.id] = p.status;
  }

  /* ---------- meus pedidos ---------- */
  function renderPedidos() {
    const meus = pedidos().filter((p) => p.meu).sort((a, b) => b.criadoEm.localeCompare(a.criadoEm));
    $('#vazioPedidos').hidden = meus.length > 0;
    $('#listaPedidos').innerHTML = meus.length ? `<ul class="hist">${meus.map((p) => `<li class="hist-item">
        <div><b>${esc(p.id)}</b> <span class="badge st-${p.status}">${esc(statusNome(p.status, p.entrega.tipo))}</span>
        <p class="sutil">${dataCurta(new Date(p.criadoEm))} às ${hora(new Date(p.criadoEm))} · ${p.entrega.tipo === 'entrega' ? 'Entrega' : 'Retirada'} · ${fmt(p.total)}</p>
        <p>${p.itens.map((i) => `${i.qtd}× ${esc(i.nome)}`).join(', ')}</p></div>
        <div class="hist-acoes"><button type="button" class="btn sec peq" data-acompanhar="${esc(p.id)}">Acompanhar</button><button type="button" class="btn peq" data-repetir="${esc(p.id)}">Pedir de novo</button></div></li>`).join('')}</ul>` : '';
    const c = cliente();
    $('#clienteSalvo').innerHTML = c ? `<p><b>${esc(c.nome)}</b> · ${esc(c.tel)}${c.rua ? `<br>${esc(c.rua)}, ${esc(c.numero)}${c.bairro ? ' – ' + esc(BAIRROS.find((b) => b.id === c.bairro)?.nome || '') : ''}` : ''}</p><button type="button" class="btn sec peq" id="btnEsquecer">Esquecer meus dados</button>`
      : '<p class="sutil">Nenhum dado salvo. Marque “Salvar meus dados” ao finalizar um pedido para preencher tudo automaticamente da próxima vez.</p>';
  }
  function pedirDeNovo(id) {
    const p = pedidos().find((x) => x.id === id);
    if (!p) return;
    const s = sacola();
    let ok = 0; const fora = [];
    for (const i of p.itens) {
      const item = ITEM[i.itemId];
      if (!item || esgotado(i.itemId) || (i.esc.metade && esgotado(i.esc.metade))) { fora.push(i.nome); continue; }
      s.push({ uid: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), itemId: i.itemId, esc: JSON.parse(JSON.stringify(i.esc)) });
      ok++;
    }
    salvarSacola(s);
    const msg = ok ? `${ok} ${ok === 1 ? 'item voltou' : 'itens voltaram'} para a sacola com as mesmas escolhas.` : 'Nenhum item pôde ser adicionado.';
    toast(fora.length ? `${msg} Esgotado agora: ${fora.join(', ')}.` : msg);
    renderSacola();
    abrirDlg('#dlgSacola');
  }

  /* ---------- painel ---------- */
  /* PIN da cozinha: destrava o painel num terminal compartilhado (não é a senha de uma pessoa).
     PIN de demonstração 457893 (aparece no diálogo); aqui fica só o hash PBKDF2-SHA256 com 600.000 iterações,
     calculado uma vez com ../comum/seguranca.js (SegDemo.gerarHash). Seis dígitos + bloqueio após 5 erros. */
  const S = window.SegDemo;
  const PIN = { alg: 'pbkdf2-sha256', it: 600000, salt: '68a476b4653a8afac733319931eb3758', hash: '37c1eddb4168fefd5382094aeecae8cf75e027be8e6ccc9306d68bc605bd56fc' };
  const CONTA_PIN = 'painel-cozinha';
  // sessão do painel na aba (sessionStorage): 15 min parada ou 12 h no total
  const lerPainel = () => { try { const s = JSON.parse(sessionStorage.getItem(P + 'painel')); return s && typeof s === 'object' ? s : null; } catch (e) { return null; } };
  const gravarPainel = (s) => { try { if (s) sessionStorage.setItem(P + 'painel', JSON.stringify(s)); else sessionStorage.removeItem(P + 'painel'); } catch (e) { /* ok */ } };
  let msgPainel = '';
  const painelLogado = () => {
    const s = lerPainel(); if (!s) { gravarPainel(null); return false; }
    const e = S.estadoSessao(s);
    if (e === 'ok') return true;
    gravarPainel(null); msgPainel = S.msgExpirou(e); S.registrar(P, 'sessao-expirada');
    return false;
  };
  function abrirPin() { $('#pin').value = ''; $('#pinErro').textContent = msgPainel; msgPainel = ''; abrirDlg('#dlgPin'); setTimeout(() => $('#pin').focus(), 30); }
  async function entrarPainel(ev) {
    ev.preventDefault();
    const v = $('#pin').value.trim();
    if (!v) { $('#pinErro').textContent = 'Digite o PIN.'; return; }
    const bloq = S.bloqueio(P, CONTA_PIN);
    if (bloq) { $('#pinErro').textContent = S.msgBloqueio(bloq).replace('a esta conta', 'ao painel'); $('#pin').value = ''; return; }
    const r = await S.verificar(v, PIN);
    if (!r.ok) {
      const f = S.falhou(P, CONTA_PIN);
      S.registrar(P, f.bloqueadoMs ? 'bloqueio' : 'login-falhou', CONTA_PIN);
      $('#pinErro').textContent = f.bloqueadoMs ? S.msgBloqueio(f.bloqueadoMs).replace('a esta conta', 'ao painel') : 'PIN incorreto. Use o PIN de exemplo exibido acima.';
      $('#pin').select(); return;
    }
    S.acertou(P, CONTA_PIN); S.registrar(P, 'login', CONTA_PIN);
    gravarPainel(S.novaSessao({ painel: true }));
    fecharDlg('#dlgPin');
    mostrar('vPainel');
  }
  // atividade renova o prazo; a cada 20 s confere se a sessão do painel expirou
  S.vigiar(() => { const s = lerPainel(); if (s && S.estadoSessao(s) === 'ok') gravarPainel(S.tocar(s)); },
    () => { if (viewAtual === 'vPainel' && !painelLogado()) { pedidosVistos = null; const m = msgPainel || S.msgExpirou('ociosa'); msgPainel = ''; mostrar('vCardapio'); toast(m); } });
  let pedidosVistos = null;
  function bip() {
    try { const ac = new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(); const g = ac.createGain(); o.frequency.value = 880; g.gain.value = 0.05; o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + 0.15); } catch (e) { /* sem áudio */ }
  }
  function renderPainel() {
    const lista = pedidos();
    const l = loja();
    const hoje = agora();
    $('#btnPausar').textContent = l.pausada ? 'Retomar pedidos' : 'Pausar loja';
    $('#btnPausar').setAttribute('aria-pressed', String(l.pausada));
    $('#btnPausar').classList.toggle('alerta', l.pausada);
    // resumo
    const doDia = lista.filter((p) => mesmoDia(new Date(p.criadoEm), hoje));
    const fat = arred(doDia.reduce((s, p) => s + p.total, 0));
    const cont = {};
    for (const p of doDia) for (const i of p.itens) { const n = ITEM[i.itemId] ? ITEM[i.itemId].nome : i.nome; cont[n] = (cont[n] || 0) + i.qtd; }
    const top = Object.entries(cont).sort((a, b) => b[1] - a[1])[0];
    $('#resumoData').textContent = '· ' + hoje.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' });
    $('#resumo').innerHTML = `<div class="kpi"><span>Pedidos</span><b id="kpiPedidos">${doDia.length}</b></div>
      <div class="kpi"><span>Faturamento</span><b id="kpiFat">${fmt(fat)}</b></div>
      <div class="kpi"><span>Ticket médio</span><b id="kpiTicket">${fmt(doDia.length ? fat / doDia.length : 0)}</b></div>
      <div class="kpi"><span>Mais vendido</span><b id="kpiTop">${top ? `${esc(top[0])} <small>(${top[1]})</small>` : '—'}</b></div>`;
    // quadro
    $('#quadro').innerHTML = STATUS.map((s) => {
      const col = lista.filter((p) => p.status === s).sort((a, b) => a.criadoEm.localeCompare(b.criadoEm));
      const visiveis = s === 'entregue' ? col.slice(-8).reverse() : col;
      return `<section class="coluna" data-status="${s}" aria-labelledby="col-${s}"><h3 id="col-${s}">${STATUS_NOME[s]} <span class="cont">${col.length}</span></h3>
        ${visiveis.length ? visiveis.map(cartaoPedido).join('') : '<p class="sutil vazio-col">Nenhum pedido.</p>'}</section>`;
    }).join('');
    // disponibilidade
    $('#disp').innerHTML = CATS.map((c) => `<fieldset><legend>${c.nome}</legend>${MENU.filter((i) => i.cat === c.id).map((i) => `<label class="opc disp-item"><input type="checkbox" data-esgotar="${i.id}" ${l.esgotados.includes(i.id) ? 'checked' : ''}> <span>${esc(i.nome)}</span> <small>${l.esgotados.includes(i.id) ? 'esgotado' : 'disponível'}</small></label>`).join('')}</fieldset>`).join('');
    // novos pedidos
    const ids = lista.map((p) => p.id);
    if (pedidosVistos) {
      const novos = ids.filter((id) => !pedidosVistos.includes(id));
      if (novos.length) { $('#painelAviso').textContent = `Novo pedido: ${novos.join(', ')}`; toast(`Novo pedido chegou: ${novos.join(', ')}`); bip(); }
    }
    pedidosVistos = ids;
  }
  function cartaoPedido(p) {
    const i = STATUS.indexOf(p.status);
    const prox = STATUS[i + 1];
    const ag = p.agendadoPara ? new Date(p.agendadoPara) : null;
    return `<article class="ped" data-pedido="${esc(p.id)}">
      <header><b>${esc(p.id)}</b><span class="sutil">${hora(new Date(p.criadoEm))}</span></header>
      ${ag ? `<p class="tag-ag">Agendado: ${DIAS[ag.getDay()]} ${hora(ag)}</p>` : ''}
      <p><b>${esc(p.cliente.nome)}</b> · ${p.entrega.tipo === 'entrega' ? esc(p.entrega.bairro) : 'Retirada'}</p>
      <ul>${p.itens.map((x) => `<li>${x.qtd}× ${esc(x.nome)}${x.desc ? `<small>${esc(x.desc)}</small>` : ''}${x.obs ? `<small class="obs">Obs.: ${esc(x.obs)}</small>` : ''}</li>`).join('')}</ul>
      <p class="ped-tot">${fmt(p.total)} · ${PAG_NOME[p.pagamento.forma]}${p.pagamento.troco ? ` (troco p/ ${fmt(p.pagamento.troco)})` : ''}</p>
      ${prox ? `<button type="button" class="btn peq" data-avancar="${esc(p.id)}">Avançar para ${esc(statusNome(prox, p.entrega.tipo))}</button>` : ''}
    </article>`;
  }
  function avancar(id) {
    const lista = pedidos();
    const p = lista.find((x) => x.id === id); if (!p) return;
    const i = STATUS.indexOf(p.status); if (i >= STATUS.length - 1) return;
    p.status = STATUS[i + 1];
    p.historico.push({ status: p.status, em: agora().toISOString() });
    salvarPedidos(lista);
    $('#painelAviso').textContent = `${p.id} agora está em ${statusNome(p.status, p.entrega.tipo)}.`;
    renderPainel();
    const btn = $(`[data-pedido="${id}"] button`); if (btn) btn.focus();
  }
  function alternarPausa() {
    const l = loja(); l.pausada = !l.pausada; salvarLoja(l);
    toast(l.pausada ? 'Loja pausada: o cardápio não aceita novos pedidos.' : 'Loja reaberta para pedidos.');
    renderStatus(); renderPainel();
  }
  function marcarEsgotado(id, valor) {
    const l = loja();
    l.esgotados = valor ? [...new Set([...l.esgotados, id])] : l.esgotados.filter((x) => x !== id);
    salvarLoja(l);
    toast(`${ITEM[id].nome} ${valor ? 'marcado como esgotado' : 'disponível de novo'}.`);
    renderPainel();
  }

  /* ---------- pedidos de exemplo (primeira visita) ---------- */
  function semear() {
    if (localStorage.getItem(P + 'pedidos') !== null) return;
    const ex = [
      { min: 55, status: 'entregue', d: { nome: 'Marina Lopes', tel: '14998880011', tipo: 'entrega', bairro: 'centro', rua: 'Rua das Acácias', numero: '45', pag: 'pix' }, itens: [['calabresa', { tam: 'grande', metade: 'margherita', sel: { borda: ['requeijao'], adic: [] } }, 1], ['refri', { sel: { sabor: ['guarana'] } }, 2]] },
      { min: 24, status: 'preparo', d: { nome: 'Rafael Couto', tel: '14997770022', tipo: 'retirada', pag: 'cartao' }, itens: [['classico', { sel: { ponto: ['ponto'], acomp: ['fritas'], adic: ['bacon'] } }, 2]] },
      { min: 7, status: 'recebido', d: { nome: 'Júlia Andrade', tel: '14996660033', tipo: 'entrega', bairro: 'palmeiras', rua: 'Av. do Lago', numero: '910', pag: 'dinheiro' }, itens: [['costela', { tam: 'media', sel: { borda: ['sem'], adic: ['cebolacar'] } }, 1], ['brownie', { sel: {} }, 1]], troco: 120 },
    ];
    salvarPedidos([]);
    const lista = [];
    for (const e of ex) {
      const linhas = e.itens.map(([itemId, esc2, qtd]) => ({ uid: itemId, itemId, esc: { tam: '', metade: '', obs: '', ...esc2, qtd } }));
      const t = totais(linhas, e.d.tipo, e.d.bairro, '');
      const criado = addMin(agora(), -e.min);
      const p = montarPedido({ d: { ...e.d, agenda: '' }, t, troco: e.troco || null, meu: false, criadoEm: criado });
      const idx = STATUS.indexOf(e.status);
      for (let k = 1; k <= idx; k++) { p.historico.push({ status: STATUS[k], em: addMin(criado, k * 12).toISOString() }); }
      p.status = e.status;
      lista.push(p);
    }
    salvarPedidos(lista);
  }

  /* ---------- diálogos ---------- */
  function abrirDlg(sel) { const d = $(sel); if (!d.open) d.showModal(); }
  function fecharDlg(sel) { const d = $(sel); if (d.open) d.close(); }

  /* ---------- tempo real (outras abas) ---------- */
  function sincronizar(ev) {
    if (ev && ev.key && !ev.key.startsWith(P)) return;
    renderStatus();
    atualizarContador();
    if (viewAtual === 'vCardapio') renderCardapio();
    if (viewAtual === 'vPedidos') renderPedidos();
    if (viewAtual === 'vAcomp') {
      const antes = ultimoStatus[acompId];
      renderAcomp();
      const p = pedidos().find((x) => x.id === acompId);
      if (p && antes && antes !== p.status) toast(`Pedido ${p.id}: ${statusNome(p.status, p.entrega.tipo)}`);
    }
    if (viewAtual === 'vPainel' && painelLogado()) renderPainel();
    if ($('#dlgSacola').open) renderSacola();
    if ($('#dlgCheckout').open) { renderAgenda(); atualizarCheckout(); }
  }

  /* ---------- tema ---------- */
  function aplicarTema(t) {
    if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
  }

  /* ---------- eventos ---------- */
  function ligar() {
    $('#btnCardapio').addEventListener('click', () => mostrar('vCardapio'));
    $('#btnMeusPedidos').addEventListener('click', () => mostrar('vPedidos'));
    $('#btnPainel').addEventListener('click', () => mostrar('vPainel'));
    $('#btnSacola').addEventListener('click', () => { renderSacola(); abrirDlg('#dlgSacola'); });
    $('#btnTema').addEventListener('click', () => {
      const atual = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const novo = atual === 'dark' ? 'light' : 'dark';
      aplicarTema(novo); gravar('tema', novo);
    });
    $('#busca').addEventListener('input', (e) => { filtro.q = e.target.value; renderCardapio(); });
    $$('.chip[data-selo]').forEach((b) => b.addEventListener('click', () => {
      const s = b.dataset.selo;
      if (filtro.selos.has(s)) filtro.selos.delete(s); else filtro.selos.add(s);
      b.setAttribute('aria-pressed', String(filtro.selos.has(s)));
      renderCardapio();
    }));
    $('#limparBusca').addEventListener('click', () => {
      filtro.q = ''; filtro.selos.clear(); $('#busca').value = '';
      $$('.chip[data-selo]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      renderCardapio(); $('#busca').focus();
    });
    $('#listaCardapio').addEventListener('click', (e) => { const b = e.target.closest('[data-escolher]'); if (b && !b.disabled) abrirItem(b.dataset.escolher); });
    $('#formItem').addEventListener('change', onItemChange);
    $('#formItem').addEventListener('input', (e) => { if (itemAtual && e.target.id === 'itObs') atualizarItem(); });
    $('#formItem').addEventListener('submit', adicionarItem);
    $('#itemMais').addEventListener('click', () => { if (!itemAtual) return; escAtual.qtd = Math.min(20, escAtual.qtd + 1); $('#itemQtd').textContent = escAtual.qtd; atualizarItem(); });
    $('#itemMenos').addEventListener('click', () => { if (!itemAtual) return; escAtual.qtd = Math.max(1, escAtual.qtd - 1); $('#itemQtd').textContent = escAtual.qtd; atualizarItem(); });
    $('#dlgSacola').addEventListener('click', onSacolaClick);
    const ck = $('#formCheckout');
    ck.addEventListener('change', (e) => { if (e.target.name === 'pag' || e.target.name === 'tipo' || e.target.id === 'ckBairro') { const id = e.target.name === 'pag' ? 'pag' : e.target.id; if ($('#err-' + id)) $('#err-' + id).textContent = ''; } atualizarCheckout(); });
    ck.addEventListener('input', (e) => { if (e.target.id && $('#err-' + e.target.id)) { $('#err-' + e.target.id).textContent = ''; e.target.removeAttribute('aria-invalid'); } });
    ck.addEventListener('submit', finalizar);
    $('#ckTel').addEventListener('blur', (e) => { e.target.value = formatarTel(e.target.value); });
    $('#btnCupom').addEventListener('click', aplicarCupom);
    $('#ckCupom').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); aplicarCupom(); } });
    $('#ckVoltar').addEventListener('click', () => { fecharDlg('#dlgCheckout'); renderSacola(); abrirDlg('#dlgSacola'); });
    $('#formPin').addEventListener('submit', (e) => { entrarPainel(e).catch(() => { $('#pinErro').textContent = 'Não foi possível verificar o PIN neste navegador.'; }); });
    $('#btnSairPainel').addEventListener('click', () => { if (lerPainel()) S.registrar(P, 'logout', CONTA_PIN); gravarPainel(null); pedidosVistos = null; mostrar('vCardapio'); toast('Você saiu do painel.'); });
    $('#btnPausar').addEventListener('click', alternarPausa);
    $('#quadro').addEventListener('click', (e) => { const b = e.target.closest('[data-avancar]'); if (b) avancar(b.dataset.avancar); });
    $('#disp').addEventListener('change', (e) => { const c = e.target.closest('[data-esgotar]'); if (c) marcarEsgotado(c.dataset.esgotar, c.checked); });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-fechar')) { const d = b.closest('dialog'); if (d) d.close(); }
      else if (b.dataset.ir) mostrar(b.dataset.ir);
      else if (b.dataset.acompanhar) { acompId = b.dataset.acompanhar; mostrar('vAcomp'); }
      else if (b.dataset.repetir) pedirDeNovo(b.dataset.repetir);
      else if (b.dataset.whats) { const p = pedidos().find((x) => x.id === b.dataset.whats); if (p) window.open(linkWhats(p.mensagem), '_blank', 'noopener'); }
      else if (b.dataset.copiar) {
        const p = pedidos().find((x) => x.id === b.dataset.copiar);
        if (p && navigator.clipboard) navigator.clipboard.writeText(p.mensagem).then(() => toast('Mensagem copiada.'), () => toast('Não foi possível copiar. Selecione o texto manualmente.'));
      } else if (b.id === 'btnEsquecer') { localStorage.removeItem(P + 'cliente'); renderPedidos(); toast('Seus dados foram apagados deste navegador.'); }
    });
    window.addEventListener('storage', sincronizar);
  }

  /* ---------- início ---------- */
  function iniciar() {
    lerAgoraInjetada();
    aplicarTema(ler('tema', null));
    $('#heroiArte').innerHTML = arteHeroi();
    semear();
    ligar();
    renderStatus();
    renderCardapio();
    atualizarContador();
    setInterval(() => { renderStatus(); if ($('#dlgCheckout').open) renderAgenda(); }, 30000);
  }

  window.Brasa = { statusLoja, proximaAbertura, horariosAgendamento, calcular, totais, mensagemWhats, linkWhats, agora, lerAgoraInjetada, ITEM, sincronizar };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
