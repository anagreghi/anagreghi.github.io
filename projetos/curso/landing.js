/* Trilha Aquarela · landing page de vendas */
(function () {
'use strict';
const T = window.TRILHA;
const { LS, brl, esc, seg, horas, CURSO, PRECO, CUPONS, S } = T;
const $ = (id) => document.getElementById(id);
const r2 = (v) => Math.round(v * 100) / 100;

$('marca').innerHTML = T.LOGO + '<span>Trilha Aquarela</span>';
T.iniciarTema($('tema'));

/* números e vídeo */
$('n-aulas').textContent = CURSO.aulasPrincipais.length;
$('n-horas').textContent = horas(CURSO.durTotal);
T.criarPlayer($('video-apresentacao'), { titulo: 'Conheça a Trilha Aquarela', duracao: 150 });

/* acordeão */
const acc = $('acordeao');
acc.innerHTML = CURSO.principais.map((m, i) => `<div class="acc-item">
  <h3><button type="button" class="acc-btn" id="acc-b-${m.id}" aria-expanded="false" aria-controls="acc-p-${m.id}">
    <span class="acc-n" aria-hidden="true">${i + 1}</span><span class="acc-t">${esc(m.titulo)}</span>
    <span class="acc-meta">${m.aulas.length} aulas · ${horas(CURSO.durModulo(m))}</span><span class="acc-seta" aria-hidden="true">▾</span></button></h3>
  <div class="acc-painel" id="acc-p-${m.id}" role="region" aria-labelledby="acc-b-${m.id}" hidden>
    <ol>${m.aulas.map((a) => `<li><span>${esc(a.titulo)}</span><span class="dur" data-dur="${a.dur}">${a.dur}</span></li>`).join('')}</ol></div></div>`).join('');
$('total-curso').textContent = `${CURSO.principais.length} módulos · ${CURSO.aulasPrincipais.length} aulas · ${horas(CURSO.durTotal)} de conteúdo + módulo bônus`;
const abrirAcc = (btn, abrir) => { btn.setAttribute('aria-expanded', String(abrir)); $(btn.getAttribute('aria-controls')).hidden = !abrir; };
const sincTodos = () => { const todos = [...acc.querySelectorAll('.acc-btn')].every((b) => b.getAttribute('aria-expanded') === 'true'); $('acc-todos').textContent = todos ? 'Fechar todos os módulos' : 'Abrir todos os módulos'; $('acc-todos').setAttribute('aria-pressed', String(todos)); };
acc.addEventListener('click', (e) => { const b = e.target.closest('.acc-btn'); if (!b) return; abrirAcc(b, b.getAttribute('aria-expanded') !== 'true'); sincTodos(); });
$('acc-todos').addEventListener('click', () => { const abrir = $('acc-todos').getAttribute('aria-pressed') !== 'true'; acc.querySelectorAll('.acc-btn').forEach((b) => abrirAcc(b, abrir)); sincTodos(); });

/* depoimentos */
const DEPOS = [
  { n: 'Rosana Prates', c: 'Londrina (PR)', cor: '#4b4fa8', t: 'Eu tinha 58 anos e nunca tinha pintado. Na terceira semana fiz um céu que hoje está emoldurado na sala.' },
  { n: 'Diego Albernaz', c: 'Recife (PE)', cor: '#22715f', t: 'As aulas curtas cabem no meu horário de almoço. O exercício de escala de valores mudou tudo pra mim.' },
  { n: 'Tainá Mourão', c: 'Belém (PA)', cor: '#b8452e', t: 'Finalmente entendi por que minhas pinturas ficavam “sujas”. A Clarice explica a água como ninguém.' },
  { n: 'Heloísa Barcellos', c: 'Pelotas (RS)', cor: '#7a4fa8', t: 'Fiz os cartões do módulo bônus para o Natal da família inteira. Todo mundo pediu mais!' },
  { n: 'Caio Fontoura', c: 'Uberlândia (MG)', cor: '#a87a1f', t: 'Comprei achando que era só passatempo e virou terapia. O certificado no fim foi um orgulho.' },
];
let dep = 0;
function mostrarDepo(i, focar) {
  dep = (i + DEPOS.length) % DEPOS.length; const d = DEPOS[dep];
  $('car-trilho').innerHTML = `<figure class="depo cartao" role="group" aria-roledescription="depoimento" aria-label="${dep + 1} de ${DEPOS.length}">
    <span class="avatar" aria-hidden="true">${esc(d.n[0])}</span>
    <blockquote><p>“${esc(d.t)}”</p></blockquote><span class="estrelas" role="img" aria-label="5 de 5 estrelas">★★★★★</span>
    <figcaption><b>${esc(d.n)}</b> · ${esc(d.c)}</figcaption></figure>`;
  $('car-trilho').querySelector('.avatar').style.background = d.cor; // CSSOM: a CSP não permite style="" no HTML
  $('car-pontos').querySelectorAll('button').forEach((b, k) => b.setAttribute('aria-current', String(k === dep)));
  if (focar) $('car-pontos').querySelectorAll('button')[dep].focus();
}
$('car-pontos').innerHTML = DEPOS.map((d, k) => `<button type="button" aria-label="Depoimento ${k + 1}: ${esc(d.n)}"></button>`).join('');
$('car-pontos').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) mostrarDepo([...$('car-pontos').children].indexOf(b)); });
$('car-ant').addEventListener('click', () => mostrarDepo(dep - 1));
$('car-prox').addEventListener('click', () => mostrarDepo(dep + 1));
document.querySelector('.carrossel').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft') { e.preventDefault(); mostrarDepo(dep - 1, e.target.closest('.car-pontos')); }
  if (e.key === 'ArrowRight') { e.preventDefault(); mostrarDepo(dep + 1, e.target.closest('.car-pontos')); }
});
mostrarDepo(0);

/* oferta e contagem */
const fim = T.loteFim();
function pintarPrecos() {
  const p = T.precoAtual(), encerrado = Date.now() >= fim;
  $('preco-cheio').textContent = brl(PRECO.cheio);
  $('parcelas-txt').textContent = `12× de ${brl(r2(T.parcela(p, 12)))}`;
  $('vista-txt').textContent = `ou ${brl(p)} à vista (${brl(r2(p * (1 - PRECO.pixDesc)))} no Pix)`;
  $('lote-nome').textContent = encerrado ? 'Lote 2 · valor atual' : 'Lote 1 · vagas com desconto';
  $('barra-preco').textContent = brl(p);
  $('barra-parc').textContent = `ou 12× de ${brl(r2(T.parcela(p, 12)))}`;
}
let estavaAberto = Date.now() < fim;
function contar() {
  const resta = fim - Date.now();
  const box = document.querySelector('.contagem');
  if (resta <= 0) {
    box.classList.add('encerrado');
    $('cont-rot').textContent = `O lote 1 encerrou. O valor agora é o do lote 2 (${brl(PRECO.lote2)}).`;
    $('cont-sr').textContent = '';
    if (estavaAberto) { estavaAberto = false; pintarPrecos(); if ($('checkout').open) resumo(); }
    return false;
  }
  const s = Math.floor(resta / 1000), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
  const set = (u, v) => { document.querySelector(`[data-u="${u}"]`).textContent = v; };
  set('d', d); set('h', String(h).padStart(2, '0')); set('m', String(m).padStart(2, '0')); set('s', String(ss).padStart(2, '0'));
  $('cont-sr').textContent = `${d} dias, ${h} horas e ${m} minutos`;
  return true;
}
pintarPrecos();
if (contar()) { const iv = setInterval(() => { if (!contar()) clearInterval(iv); }, 1000); }

/* WhatsApp: número fictício de exemplo (DDD 00 não existe) */
$('whats').href = 'https://wa.me/5500000000000?text=' + encodeURIComponent('Olá! Vim pela página da Trilha Aquarela e quero tirar uma dúvida sobre o curso.');

/* captura de lead */
const leadForm = $('form-lead');
function erroCampo(input, msg) {
  const el = $(input.id + '-e'); if (el) el.textContent = msg || '';
  input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  return !msg;
}
function mostrarLeadOk(focar) {
  const l = LS.get('lead-atual');
  leadForm.hidden = !!l; $('lead-ok').hidden = !l;
  if (l) { $('lead-ok-nome').textContent = l.nome.split(' ')[0]; $('lead-ok-email').textContent = l.email; if (focar) $('lead-ok').focus(); }
}
leadForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = $('lead-nome').value.trim(), email = $('lead-email').value.trim().toLowerCase();
  const ok = [
    erroCampo($('lead-nome'), nome.length < 2 ? 'Informe seu nome.' : ''),
    erroCampo($('lead-email'), !email ? 'Informe seu e-mail.' : !T.emailOk(email) ? 'Digite um e-mail válido, como nome@exemplo.com.' : ''),
    erroCampo($('lead-lgpd'), $('lead-lgpd').checked ? '' : 'É preciso concordar para receber a aula grátis.'),
  ];
  if (ok.includes(false)) { $('lead-msg').textContent = 'Corrija os campos destacados.'; leadForm.querySelector('[aria-invalid=true]').focus(); return; }
  const leads = LS.get('leads', []).filter((l) => l.email !== email);
  leads.push({ nome, email, consentimento: true, data: new Date().toISOString(), origem: 'aula-gratis' });
  LS.set('leads', leads); LS.set('lead-atual', { nome, email });
  $('lead-msg').textContent = 'Cadastro feito. A aula grátis foi liberada.';
  mostrarLeadOk(true);
});
$('baixar-guia').addEventListener('click', () => {
  const l = LS.get('lead-atual');
  const ok = T.baixar(T.guiaMateriais(l && l.nome), 'trilha-aquarela-guia-de-materiais.pdf');
  $('lead-msg').textContent = ok ? 'Download do guia iniciado.' : 'Seu navegador não permitiu o download.';
});
$('lead-limpar').addEventListener('click', () => {
  const l = LS.get('lead-atual');
  if (l) LS.set('leads', LS.get('leads', []).filter((x) => x.email !== l.email));
  LS.del('lead-atual'); leadForm.reset(); mostrarLeadOk(false);
  $('lead-msg').textContent = 'Seus dados foram excluídos deste navegador.';
  $('lead-nome').focus();
});
mostrarLeadOk(false);

/* checkout */
const dlg = $('checkout'), form = $('form-co');
let cupom = null, senhaTemp = '', pedidoTemp = null, avisoSenha = '';
S.ligarMedidor($('co-senha'), $('co-senha-medidor'), $('co-senha-tamanho'));
const metodo = () => form.querySelector('[name=pag]:checked').value;
function totais() {
  const base = T.precoAtual();
  const desc = cupom ? r2(base * CUPONS[cupom].desc) : 0;
  const sub = r2(base - desc);
  const pix = metodo() === 'pix' ? r2(sub * PRECO.pixDesc) : 0;
  const n = metodo() === 'cartao' ? Number($('co-parc').value || 1) : 1;
  const total = r2(sub - pix);
  const parc = r2(T.parcela(total, n));
  return { base, desc, sub, pix, total, n, parc, final: n > PRECO.semJuros ? r2(parc * n) : total };
}
function opcoesParcelas() {
  const t = totais(); const atual = $('co-parc').value || '1';
  $('co-parc').innerHTML = Array.from({ length: 12 }, (_, i) => { const n = i + 1, p = T.parcela(t.total, n); return `<option value="${n}">${n}× de ${brl(r2(p))}${n <= PRECO.semJuros ? ' sem juros' : ' (' + brl(r2(p) * n) + ')'}</option>`; }).join('');
  $('co-parc').value = atual;
}
function resumo() {
  const t = totais();
  $('co-resumo').innerHTML = `<div class="ln"><span>Trilha Aquarela · ${Date.now() < fim ? 'lote 1' : 'lote 2'}</span><span>${brl(t.base)}</span></div>
    ${t.desc ? `<div class="ln ok"><span>Cupom ${cupom}</span><span>−${brl(t.desc)}</span></div>` : ''}
    ${t.pix ? `<div class="ln ok"><span>Desconto Pix (5%)</span><span>−${brl(t.pix)}</span></div>` : ''}
    ${t.n > 1 ? `<div class="ln"><span>Parcelamento</span><span>${t.n}× de ${brl(t.parc)}</span></div>` : ''}
    <div class="ln total"><span>Total</span><span id="co-total">${brl(t.final)}</span></div>`;
  $('co-enviar').textContent = `Finalizar compra · ${brl(t.final)}`;
}
function abrirCheckout() {
  $('co-etapa-form').hidden = false; $('co-etapa-pix').hidden = true; $('co-etapa-ok').hidden = true;
  opcoesParcelas(); resumo(); dlg.showModal(); $('co-nome').focus();
}
$('abrir-checkout').addEventListener('click', abrirCheckout);
$('barra-btn').addEventListener('click', abrirCheckout);
$('co-fechar').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
form.addEventListener('change', (e) => {
  if (e.target.name === 'pag') { $('co-cartao').hidden = metodo() !== 'cartao'; opcoesParcelas(); }
  resumo();
});
$('co-aplicar').addEventListener('click', () => {
  const c = $('co-cupom').value.trim().toUpperCase(), msg = $('co-cupom-msg');
  if (!c) { cupom = null; msg.className = 'erro'; msg.textContent = 'Digite um cupom.'; }
  else if (CUPONS[c]) { cupom = c; msg.className = 'ok'; msg.textContent = `Cupom ${c} aplicado: ${CUPONS[c].rotulo}.`; }
  else { cupom = null; msg.className = 'erro'; msg.textContent = `O cupom “${c}” não existe ou expirou.`; }
  $('co-cupom').setAttribute('aria-invalid', String(!!c && !CUPONS[c]));
  opcoesParcelas(); resumo();
});
$('co-cupom').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); $('co-aplicar').click(); } });
$('co-cc').addEventListener('input', (e) => { const d = e.target.value.replace(/\D/g, '').slice(0, 19); e.target.value = d.replace(/(\d{4})(?=\d)/g, '$1 '); });
$('co-val').addEventListener('input', (e) => { const d = e.target.value.replace(/\D/g, '').slice(0, 4); e.target.value = d.length > 2 ? d.slice(0, 2) + '/' + d.slice(2) : d; });
$('co-cvv').addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4); });

function luhn(num) {
  const d = num.replace(/\D/g, ''); if (d.length < 13 || d.length > 19) return false;
  let soma = 0;
  for (let i = 0; i < d.length; i++) { let n = Number(d[d.length - 1 - i]); if (i % 2) { n *= 2; if (n > 9) n -= 9; } soma += n; }
  return soma % 10 === 0;
}
function validadeOk(v) {
  const m = /^(\d{2})\/(\d{2})$/.exec(v); if (!m) return 'Use o formato MM/AA.';
  const mes = Number(m[1]), ano = 2000 + Number(m[2]); if (mes < 1 || mes > 12) return 'Mês inválido.';
  const agora = new Date(); if (ano < agora.getFullYear() || (ano === agora.getFullYear() && mes < agora.getMonth() + 1)) return 'Cartão vencido.';
  return '';
}
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  $('co-erro').textContent = '';
  const nome = $('co-nome').value.trim(), email = $('co-email').value.trim().toLowerCase(), s1 = $('co-senha').value, s2 = $('co-senha2').value;
  const oks = [
    erroCampo($('co-nome'), nome.split(/\s+/).length < 2 ? 'Informe nome e sobrenome.' : ''),
    erroCampo($('co-email'), !T.emailOk(email) ? 'Digite um e-mail válido.' : T.acharAluno(email) ? 'Já existe uma conta com este e-mail. Entre pela área do aluno.' : ''),
    erroCampo($('co-senha'), S.erroTamanho(s1)),
    erroCampo($('co-senha2'), s2 && s1 === s2 ? '' : 'As senhas não conferem.'),
  ];
  if (metodo() === 'cartao') {
    oks.push(erroCampo($('co-cc'), luhn($('co-cc').value) ? '' : 'Número de cartão inválido. Confira os dígitos.'));
    oks.push(erroCampo($('co-titular'), $('co-titular').value.trim().length < 3 ? 'Informe o nome impresso no cartão.' : ''));
    oks.push(erroCampo($('co-val'), validadeOk($('co-val').value.trim())));
    oks.push(erroCampo($('co-cvv'), /^\d{3,4}$/.test($('co-cvv').value) ? '' : 'O CVV tem 3 ou 4 dígitos.'));
  }
  if (oks.includes(false)) { $('co-erro').textContent = 'Confira os campos destacados.'; form.querySelector('[aria-invalid=true]').focus(); return; }
  // senha nova conferida contra vazamentos (Have I Been Pwned); se a consulta falhar, aceita e só avisa
  const btn = $('co-enviar'), rotulo = btn.textContent;
  btn.disabled = true; btn.textContent = 'Conferindo a senha…';
  const cn = await S.conferirNova(s1);
  btn.disabled = false; btn.textContent = rotulo;
  if (cn.erro) { erroCampo($('co-senha'), cn.erro); $('co-erro').textContent = 'Confira os campos destacados.'; $('co-senha').focus(); return; }
  avisoSenha = cn.aviso;
  const t = totais();
  senhaTemp = s1;
  pedidoTemp = { id: 'TA-' + Date.now().toString(36).toUpperCase().slice(-6), nome, email, valor: t.final, metodo: metodo(), parcelas: t.n, cupom, data: new Date().toISOString() };
  if (metodo() === 'pix') {
    const cod = '00020126580014BR.GOV.BCB.PIX-DEMO-TRILHA-AQUARELA-' + pedidoTemp.id + '5204000053039865406' + t.final.toFixed(2) + '5802BR6304DEMO';
    $('co-pix-cod').value = cod; $('co-pix-valor').textContent = brl(t.final); desenharQR(cod); $('co-pix-msg').textContent = '';
    $('co-etapa-form').hidden = true; $('co-etapa-pix').hidden = false; $('co-pix-tit').focus();
  } else {
    $('co-enviar').disabled = true; $('co-enviar').textContent = 'Processando pagamento…';
    setTimeout(() => { $('co-enviar').disabled = false; concluir(); }, 500);
  }
});
function desenharQR(txt) {
  let h = 0; for (const ch of txt) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const rnd = () => { h = (h * 1103515245 + 12345) >>> 0; return h / 4294967296; };
  let s = '';
  const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) { const emF = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12); if (!emF && rnd() > 0.52) s += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }
  $('co-qr').innerHTML = `<g fill="#15141c">${s}${finder(0, 0)}${finder(14, 0)}${finder(0, 14)}</g>`;
}
$('co-copiar').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('co-pix-cod').value); $('co-pix-msg').textContent = 'Código copiado.'; }
  catch (err) { $('co-pix-cod').select(); $('co-pix-msg').textContent = 'Selecione e copie o código manualmente.'; }
});
$('co-pix-pago').addEventListener('click', concluir);
async function concluir() {
  if (!pedidoTemp) return;
  try {
    await T.criarAluno({ nome: pedidoTemp.nome, email: pedidoTemp.email, senha: senhaTemp, pedido: pedidoTemp.id });
  } catch (err) {
    $('co-etapa-pix').hidden = true; $('co-etapa-form').hidden = false; $('co-erro').textContent = err.message; return;
  }
  const pedidos = LS.get('pedidos', []); pedidos.push(pedidoTemp); LS.set('pedidos', pedidos); // sem dados de cartão
  T.entrar(pedidoTemp.email);
  $('co-ok-txt').textContent = `Bem-vinda(o), ${pedidoTemp.nome.split(' ')[0]}! Sua conta foi criada com o e-mail ${pedidoTemp.email} e o acesso ao curso já está liberado.${avisoSenha ? ' ' + avisoSenha : ''}`;
  $('co-ok-ped').textContent = `Pedido ${pedidoTemp.id} · ${brl(pedidoTemp.valor)} · ${pedidoTemp.metodo === 'pix' ? 'Pix' : pedidoTemp.parcelas + '× no cartão'} · demonstração, nada foi cobrado.`;
  senhaTemp = ''; pedidoTemp = null; avisoSenha = ''; form.reset(); $('co-senha').dispatchEvent(new Event('input')); cupom = null; $('co-cupom-msg').textContent = ''; $('co-cartao').hidden = true;
  $('co-etapa-form').hidden = true; $('co-etapa-pix').hidden = true; $('co-etapa-ok').hidden = false; $('co-ok-tit').focus();
}
})();
