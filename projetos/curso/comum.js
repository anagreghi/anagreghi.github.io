/* Trilha Aquarela · código compartilhado entre a landing e a área de membros */
(function () {
'use strict';
const PFX = 'trilha-';
const LS = {
  get(k, padrao = null) { try { const v = localStorage.getItem(PFX + k); return v === null ? padrao : JSON.parse(v); } catch (e) { return padrao; } },
  set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
  del(k) { try { localStorage.removeItem(PFX + k); } catch (e) {} },
};

const brlFmt = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const brl = (v) => brlFmt.format(v);
const dataFmt = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
const dataCurta = new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const seg = (mmss) => { const [m, s] = mmss.split(':').map(Number); return m * 60 + s; };
const relogio = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const horas = (s) => { const h = Math.floor(s / 3600), m = Math.round((s % 3600) / 60); return (h ? h + 'h ' : '') + String(m).padStart(h ? 2 : 1, '0') + 'min'; };
const emailOk = (e) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(e).trim());

/* ---------- conteúdo do curso ---------- */
const A = (id, titulo, dur) => ({ id, titulo, dur });
const CURSO = {
  nome: 'Trilha Aquarela',
  professora: 'Clarice Monteval',
  modulos: [
    { id: 'm1', titulo: 'Primeiros passos: materiais e pinceladas', aulas: [
      A('m1a1', 'Boas-vindas e como estudar', '06:40'), A('m1a2', 'Papel, tintas e pincéis: o kit mínimo', '14:25'),
      A('m1a3', 'Montando a paleta e a mesa de trabalho', '11:10'), A('m1a4', 'Exercício de pinceladas básicas', '18:35')] },
    { id: 'm2', titulo: 'Água e pigmento: o controle', aulas: [
      A('m2a1', 'Proporção de água e tinta', '12:50'), A('m2a2', 'Lavagem chapada', '15:20'), A('m2a3', 'Lavagem em degradê', '16:05'),
      A('m2a4', 'Corrigindo poças e marcas', '10:45'), A('m2a5', 'Exercício: escala de valores', '19:30')] },
    { id: 'm3', titulo: 'Cor sem medo', aulas: [
      A('m3a1', 'Círculo cromático com três cores', '13:15'), A('m3a2', 'Misturas no papel e na paleta', '17:40'),
      A('m3a3', 'Neutros e sombras vivas', '14:55'), A('m3a4', 'Harmonias para iniciantes', '12:30'), A('m3a5', 'Exercício: cartela de misturas', '20:10')] },
    { id: 'm4', titulo: 'Técnicas essenciais', aulas: [
      A('m4a1', 'Molhado sobre molhado', '16:45'), A('m4a2', 'Molhado sobre seco', '14:20'), A('m4a3', 'Pincel seco e texturas', '11:35'),
      A('m4a4', 'Reservas de branco', '13:50'), A('m4a5', 'Sal, esponja e outras texturas', '12:25')] },
    { id: 'm5', titulo: 'Projetos guiados', aulas: [
      A('m5a1', 'Céu de fim de tarde', '22:40'), A('m5a2', 'Paisagem com montanhas', '26:15'), A('m5a3', 'Folhagens e flores soltas', '24:30'),
      A('m5a4', 'Xícara de café: um objeto simples', '21:55'), A('m5a5', 'Sua primeira composição completa', '28:20')] },
    { id: 'bonus', bonus: true, titulo: 'Bônus: presentes em aquarela', aulas: [
      A('b1', 'Cartões de aniversário', '15:10'), A('b2', 'Marcadores de página', '11:40'), A('b3', 'Fotografando e vendendo suas peças', '18:25')] },
  ],
  quiz: {
    m1: [
      { p: 'Qual papel é o mais indicado para começar em aquarela?', o: ['Sulfite comum', 'Papel próprio para aquarela, 300 g/m²', 'Papel cartão brilhante'], c: 1 },
      { p: 'Para que serve a segunda vasilha de água?', o: ['Para deixar a tinta mais forte', 'Para enxaguar o pincel e ter água limpa para diluir', 'Não serve para nada'], c: 1 },
      { p: 'Ao fazer pinceladas básicas, o que define a espessura do traço?', o: ['A pressão sobre o pincel', 'A cor da tinta', 'O tamanho da mesa'], c: 0 },
    ],
    m2: [
      { p: 'Mais água na mistura deixa a cor…', o: ['mais clara e transparente', 'mais escura', 'opaca'], c: 0 },
      { p: 'Uma lavagem chapada é…', o: ['uma área de cor uniforme', 'uma textura com sal', 'um desenho a lápis'], c: 0 },
      { p: 'O que costuma causar “couve-flor” (marcas de retorno)?', o: ['Papel seco demais', 'Água pingando numa área que já está secando', 'Pincel novo'], c: 1 },
    ],
    m3: [
      { p: 'Com quais cores dá para montar um círculo cromático básico?', o: ['Preto, branco e cinza', 'Amarelo, magenta e ciano', 'Verde, laranja e roxo'], c: 1 },
      { p: 'Misturar uma cor com sua complementar resulta em…', o: ['um tom neutralizado', 'uma cor mais saturada', 'branco'], c: 0 },
      { p: 'Uma harmonia análoga usa cores…', o: ['opostas no círculo', 'vizinhas no círculo', 'só tons de cinza'], c: 1 },
    ],
    m4: [
      { p: 'Na técnica molhado sobre molhado, a tinta…', o: ['se espalha de forma suave e difusa', 'fica com bordas duras', 'não pega no papel'], c: 0 },
      { p: 'Como se “pinta” o branco na aquarela tradicional?', o: ['Com tinta branca', 'Reservando o papel sem tinta', 'Raspando o papel'], c: 1 },
      { p: 'O pincel seco serve principalmente para…', o: ['texturas e brilhos', 'lavagens grandes', 'limpar a paleta'], c: 0 },
    ],
    m5: [
      { p: 'Num céu de fim de tarde, por onde começar?', o: ['Pelos detalhes escuros', 'Pelas áreas mais claras, ainda úmidas', 'Pela assinatura'], c: 1 },
      { p: 'Para dar sensação de distância nas montanhas, as do fundo devem ser…', o: ['mais claras e frias', 'mais escuras e quentes', 'iguais às da frente'], c: 0 },
      { p: 'Antes de uma composição completa, vale fazer…', o: ['um estudo pequeno de valores', 'nada, é melhor ir direto', 'a moldura'], c: 0 },
    ],
  },
};
CURSO.principais = CURSO.modulos.filter((m) => !m.bonus);
CURSO.aulasPrincipais = CURSO.principais.flatMap((m) => m.aulas);
CURSO.todas = CURSO.modulos.flatMap((m) => m.aulas.map((a) => ({ ...a, modulo: m })));
CURSO.durModulo = (m) => m.aulas.reduce((s, a) => s + seg(a.dur), 0);
CURSO.durTotal = CURSO.principais.reduce((s, m) => s + CURSO.durModulo(m), 0);
CURSO.aula = (id) => CURSO.todas.find((a) => a.id === id) || null;

const PRECO = { cheio: 597, lote1: 297, lote2: 347, pixDesc: 0.05, jurosMes: 0.0199, semJuros: 6 };
const CUPONS = { AQUARELA20: { desc: 0.2, rotulo: '20% de desconto' }, AMIGADAARTE: { desc: 0.1, rotulo: '10% de desconto' } };
const parcela = (v, n) => n <= PRECO.semJuros ? v / n : (v * PRECO.jurosMes) / (1 - Math.pow(1 + PRECO.jurosMes, -n));

/* lote: data fixa relativa à primeira visita, salva */
function loteFim() {
  let fim = LS.get('lote-fim');
  if (typeof fim !== 'number') { fim = Date.now() + 72 * 3600 * 1000; LS.set('lote-fim', fim); }
  return fim;
}
const precoAtual = () => (Date.now() < loteFim() ? PRECO.lote1 : PRECO.lote2);

/* ---------- senhas (PBKDF2-SHA256, regras e vazamentos em ../comum/seguranca.js) ---------- */
const S = window.SegDemo;
// Formato antigo (SHA-256 de "salt:senha"): só serve para migrar contas criadas antes neste navegador.
const legado = async (senha, reg) => !!(reg.salt && reg.hash) && S.iguais(await S.sha256(reg.salt + ':' + senha), reg.hash);
const registrar = (tipo, conta) => S.registrar(PFX, tipo, conta);

/* ---------- alunos e sessão ---------- */
const alunos = () => LS.get('alunos', []);
const salvarAlunos = (l) => LS.set('alunos', l);
const acharAluno = (email) => alunos().find((a) => a.email === String(email).trim().toLowerCase()) || null;
async function criarAluno({ nome, email, senha, pedido }) {
  email = email.trim().toLowerCase();
  if (acharAluno(email)) throw new Error('Já existe uma conta com este e-mail. Entre na área do aluno.');
  const aluno = { nome: nome.trim(), email, senha: await S.gerarHash(senha), criado: Date.now(), pedido };
  if (acharAluno(email)) throw new Error('Já existe uma conta com este e-mail. Entre na área do aluno.');
  const l = alunos(); l.push(aluno); salvarAlunos(l);
  registrar('conta-criada', email);
  return aluno;
}
// confere a senha (com o mesmo custo exista ou não a conta) e migra o hash antigo para PBKDF2
async function conferirSenha(email, senha) {
  const a = acharAluno(email);
  const r = await S.verificar(senha, a ? a.senha || { salt: a.salt, hash: a.hash } : null, legado);
  if (!r.ok) return null;
  if (r.novo) { const l = alunos(); const x = l.find((y) => y.email === a.email); x.senha = r.novo; delete x.salt; delete x.hash; salvarAlunos(l); registrar('senha-migrada', a.email); }
  return acharAluno(email);
}
// login com bloqueio: 5 erros na mesma conta = 5 min; mesma mensagem para e-mail inexistente e senha errada
async function login(email, senha) {
  email = String(email).trim().toLowerCase();
  const bloq = S.bloqueio(PFX, email);
  if (bloq) return { erro: S.msgBloqueio(bloq) };
  const a = await conferirSenha(email, senha);
  if (!a) {
    const f = S.falhou(PFX, email);
    registrar(f.bloqueadoMs ? 'bloqueio' : 'login-falhou', email);
    return { erro: f.bloqueadoMs ? S.msgBloqueio(f.bloqueadoMs) : 'E-mail ou senha incorretos.' };
  }
  S.acertou(PFX, email); entrar(a.email);
  return { aluno: a, senhaCurta: S.tamanho(senha) < S.MIN };
}
async function trocarSenha(email, nova) {
  const l = alunos(); const a = l.find((x) => x.email === email);
  if (!a) return false;
  a.senha = await S.gerarHash(nova); delete a.salt; delete a.hash; salvarAlunos(l);
  S.acertou(PFX, email); registrar('senha-trocada', email);
  return true;
}
/* sessão: expira com 15 min parada ou 12 h no total */
let fimSessao = '';
const lerSessao = () => { const s = LS.get('sessao'); return s && typeof s === 'object' && s.email ? s : null; };
function sessao() {
  const s = lerSessao();
  if (!s) return null;
  const e = S.estadoSessao(s);
  if (e === 'ok') return s;
  LS.del('sessao'); registrar('sessao-expirada');
  fimSessao = e ? S.msgExpirou(e) : ''; // e === null: formato antigo, só sai
  return null;
}
const motivoFim = () => { const m = fimSessao; fimSessao = ''; return m; };
const entrar = (email) => { LS.set('sessao', S.novaSessao({ email })); registrar('login', email); };
const sair = () => { if (lerSessao()) registrar('logout'); LS.del('sessao'); };
const tocarSessao = () => { const s = lerSessao(); if (s && S.estadoSessao(s) === 'ok') LS.set('sessao', S.tocar(s)); };

/* ---------- PDF simples gerado na hora (texto, Helvetica, WinAnsi) ---------- */
const MAPA_WIN = { '\u2022': '\x95', '\u2014': '\x97', '\u2013': '\x96', '\u201C': '\x93', '\u201D': '\x94', '\u2018': '\x91', '\u2019': '\x92', '\u2026': '\x85' };
const pdfTxt = (s) => String(s).replace(/[\u0100-\uffff]/g, (c) => MAPA_WIN[c] || '-').replace(/[\\()]/g, '\\$&');
function gerarPDF(titulo, linhas) {
  // linhas: string ou { t, b (negrito), s (tamanho) }
  const itens = linhas.map((l) => (typeof l === 'string' ? { t: l } : l));
  const paginas = []; let atual = [], usado = 0;
  for (const it of itens) { const h = (it.s || 11) * 1.6; if (usado + h > 700) { paginas.push(atual); atual = []; usado = 0; } atual.push(it); usado += h; }
  paginas.push(atual);
  const objs = [];
  objs[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  objs[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>';
  objs[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>';
  const kids = [];
  paginas.forEach((pg, i) => {
    const po = 5 + i * 2, co = po + 1; kids.push(po + ' 0 R');
    let y = 790, s = '0.23 0.25 0.56 rg 0 812 595 30 re f 1 1 1 rg BT /F2 12 Tf 40 822 Td (' + pdfTxt(titulo) + ') Tj ET 0.13 0.12 0.2 rg\n';
    for (const it of pg) {
      const tam = it.s || 11; y -= tam * 1.6;
      s += 'BT /' + (it.b ? 'F2' : 'F1') + ' ' + tam + ' Tf 40 ' + y.toFixed(1) + ' Td (' + pdfTxt(it.t) + ') Tj ET\n';
    }
    s += 'BT /F1 8 Tf 40 30 Td (' + pdfTxt('Trilha Aquarela · material de demonstração · página ' + (i + 1) + ' de ' + paginas.length) + ') Tj ET';
    objs[po] = '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + co + ' 0 R >>';
    objs[co] = '<< /Length ' + s.length + ' >>\nstream\n' + s + '\nendstream';
  });
  objs[2] = '<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + kids.length + ' >>';
  let out = '%PDF-1.4\n'; const offs = [];
  for (let i = 1; i < objs.length; i++) { offs[i] = out.length; out += i + ' 0 obj\n' + objs[i] + '\nendobj\n'; }
  const xref = out.length;
  out += 'xref\n0 ' + objs.length + '\n0000000000 65535 f \n' + offs.slice(1).map((o) => String(o).padStart(10, '0') + ' 00000 n \n').join('');
  out += 'trailer\n<< /Size ' + objs.length + ' /Root 1 0 R >>\nstartxref\n' + xref + '\n%%EOF';
  const bytes = new Uint8Array(out.length); for (let i = 0; i < out.length; i++) bytes[i] = out.charCodeAt(i) & 255;
  return new Blob([bytes], { type: 'application/pdf' });
}
function guiaMateriais(nome) {
  return gerarPDF('Trilha Aquarela · Guia de materiais', [
    { t: 'Guia de materiais para começar em aquarela', b: 1, s: 18 },
    nome ? 'Preparado para ' + nome + ' · aula grátis da Trilha Aquarela' : 'Aula grátis da Trilha Aquarela',
    '',
    { t: '1. Papel', b: 1, s: 13 },
    '• Bloco de aquarela 300 g/m², 100% celulose para estudos (A5 ou A4).',
    '• Se puder, uma folha de 100% algodão para os projetos finais.',
    { t: '2. Tintas', b: 1, s: 13 },
    '• Estojo escolar de pastilhas serve para começar; o importante é praticar.',
    '• Paleta mínima: amarelo limão, magenta, azul ciano, terra de siena queimada.',
    { t: '3. Pincéis', b: 1, s: 13 },
    '• Redondo nº 8 sintético (faz quase tudo) e redondo nº 2 para detalhes.',
    '• Um pincel chato de 2 cm para lavagens grandes.',
    { t: '4. Acessórios', b: 1, s: 13 },
    '• Dois potes de água (um para enxaguar, outro limpo), papel toalha,',
    '  fita crepe, lápis 2B e borracha macia.',
    { t: '5. Exercício da aula grátis', b: 1, s: 13 },
    '• Pinte 10 quadradinhos do mais escuro ao mais claro só com água e uma cor.',
    '• Repita com outra cor e compare: isso é a sua primeira escala de valores.',
    '',
    'Bons traços! · Clarice Monteval, professora da Trilha Aquarela (personagem fictícia).',
  ]);
}

function baixar(blob, nome) {
  if (typeof URL.createObjectURL !== 'function') return false;
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = nome; a.hidden = true;
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => { if (typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(url); }, 4000);
  return true;
}

/* ---------- player simulado (SVG que vai sendo "pintado") ---------- */
const PINCELADAS = [
  { d: 'M40 250 C160 200 260 290 380 240 S560 220 600 250', c: 'var(--p-azul)', w: 46, a: 0, b: .25 },
  { d: 'M60 300 C200 270 330 330 470 290 S590 300 610 310', c: 'var(--p-verde)', w: 40, a: .2, b: .45 },
  { d: 'M90 200 L200 110 L290 200 L380 90 L520 210', c: 'var(--p-indigo)', w: 18, a: .4, b: .65 },
  { d: 'M470 90 m-32 0 a32 32 0 1 0 64 0 a32 32 0 1 0 -64 0', c: 'var(--p-terra)', w: 16, a: .6, b: .8 },
  { d: 'M120 330 C180 320 230 345 300 330', c: 'var(--p-terra)', w: 10, a: .78, b: 1 },
];
function criarPlayer(el, { titulo, duracao, inicial = 0, ticks = 150, aoProgresso, aoTerminar }) {
  let t = Math.min(inicial, duracao), timer = null;
  const uid = 'pl' + Math.random().toString(36).slice(2, 8);
  el.innerHTML = `<div class="player">
    <svg viewBox="0 0 640 360" role="img" aria-labelledby="${uid}-t"><title id="${uid}-t">Vídeo simulado: ${esc(titulo)}</title>
      <defs><filter id="${uid}-f"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="14"/></filter></defs>
      <rect width="640" height="360" fill="var(--p-papel)"/>
      <g filter="url(#${uid}-f)" fill="none" stroke-linecap="round" opacity=".85">${PINCELADAS.map((p) => `<path d="${p.d}" stroke="${p.c}" stroke-width="${p.w}" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>`).join('')}</g>
      <text x="24" y="40" class="pl-tit">${esc(titulo)}</text>
      <g class="pl-big"><circle cx="320" cy="180" r="44"/><path d="M306 158 L344 180 L306 202Z"/></g>
    </svg>
    <div class="pl-ctrl">
      <button type="button" class="pl-pp" aria-label="Reproduzir vídeo"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-play" d="M7 4l13 8-13 8z"/><path class="i-pause" d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg></button>
      <input type="range" class="pl-bar" min="0" max="1000" step="1" value="0" aria-label="Posição do vídeo">
      <span class="pl-tempo" aria-hidden="true"></span>
    </div></div>`;
  const paths = el.querySelectorAll('g[filter] path'), btn = el.querySelector('.pl-pp'), bar = el.querySelector('.pl-bar'), tempo = el.querySelector('.pl-tempo'), raiz = el.querySelector('.player');
  function pintar() {
    const p = duracao ? t / duracao : 0;
    PINCELADAS.forEach((pc, i) => { const k = Math.max(0, Math.min(1, (p - pc.a) / (pc.b - pc.a))); paths[i].setAttribute('stroke-dashoffset', String(100 - k * 100)); });
    bar.value = String(Math.round(p * 1000));
    bar.setAttribute('aria-valuetext', relogio(t) + ' de ' + relogio(duracao));
    tempo.textContent = relogio(t) + ' / ' + relogio(duracao);
  }
  function estado(tocando) { raiz.classList.toggle('tocando', tocando); btn.setAttribute('aria-label', tocando ? 'Pausar vídeo' : 'Reproduzir vídeo'); btn.setAttribute('aria-pressed', String(tocando)); }
  function pausar() { clearInterval(timer); timer = null; estado(false); }
  function fim() { pausar(); t = duracao; pintar(); aoTerminar && aoTerminar(); }
  function tocar() {
    if (t >= duracao) t = 0;
    estado(true);
    timer = setInterval(() => { t = Math.min(duracao, t + duracao / ticks); pintar(); aoProgresso && aoProgresso(t); if (t >= duracao) fim(); }, 100);
  }
  btn.addEventListener('click', () => (timer ? pausar() : tocar()));
  el.querySelector('.pl-big').addEventListener('click', () => (timer ? pausar() : tocar()));
  bar.addEventListener('input', () => { t = (Number(bar.value) / 1000) * duracao; pintar(); aoProgresso && aoProgresso(t); if (t >= duracao) fim(); });
  estado(false); pintar();
  return { pausar, tocar, get tempo() { return t; }, destruir() { clearInterval(timer); } };
}

/* ---------- tema ---------- */
function iniciarTema(botao) {
  const raiz = document.documentElement;
  const aplicar = (t) => { if (t) raiz.dataset.theme = t; else delete raiz.dataset.theme; if (botao) { const escuro = t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; botao.setAttribute('aria-pressed', String(escuro)); botao.setAttribute('aria-label', escuro ? 'Usar tema claro' : 'Usar tema escuro'); } };
  aplicar(LS.get('tema'));
  if (botao) botao.addEventListener('click', () => { const t = botao.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark'; LS.set('tema', t); aplicar(t); });
}

const LOGO = `<svg viewBox="0 0 40 40" aria-hidden="true" width="34" height="34"><path d="M8 30c4-14 14-22 26-24-6 6-9 14-12 22-3 6-9 7-14 2z" fill="var(--indigo)"/><circle cx="12" cy="31" r="5" fill="var(--terra)" opacity=".85"/><path d="M34 6 20 26" stroke="var(--papel)" stroke-width="2"/></svg>`;

window.TRILHA = { PFX, LS, brl, esc, seg, relogio, horas, emailOk, dataFmt, dataCurta, CURSO, PRECO, CUPONS, parcela, loteFim, precoAtual,
  S, alunos, acharAluno, criarAluno, conferirSenha, login, trocarSenha, sessao, motivoFim, entrar, sair, tocarSessao, salvarAlunos,
  gerarPDF, guiaMateriais, baixar, criarPlayer, iniciarTema, LOGO };
})();
