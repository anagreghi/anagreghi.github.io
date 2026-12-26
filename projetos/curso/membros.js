/* Trilha Aquarela · área de membros (rotas por hash) */
(function () {
'use strict';
const T = window.TRILHA;
const { LS, brl, esc, seg, horas, relogio, CURSO, S } = T;
const $ = (id) => document.getElementById(id);
const app = $('app');
let player = null, avisoLogin = '';

$('marca').innerHTML = T.LOGO + '<span>Trilha Aquarela</span>';
T.iniciarTema($('tema'));
const anunciar = (m) => { $('anuncio').textContent = ''; setTimeout(() => { $('anuncio').textContent = m; }, 30); };

/* ---------- dados do aluno ---------- */
const aluno = () => { const s = T.sessao(); return s ? T.acharAluno(s.email) : null; };
const chaveProg = (email) => 'progresso:' + email;
const prog = () => {
  const p = LS.get(chaveProg(aluno().email), {});
  return { concluidas: [], ultima: null, anot: {}, quiz: {}, pos: {}, certificado: null, ...p };
};
const salvarProg = (p) => LS.set(chaveProg(aluno().email), p);
const feita = (p, id) => p.concluidas.includes(id);
const pct = (p) => Math.round((CURSO.aulasPrincipais.filter((a) => feita(p, a.id)).length / CURSO.aulasPrincipais.length) * 100);
const bonusLiberado = (p) => pct(p) >= 50;
const moduloCompleto = (p, m) => m.aulas.every((a) => feita(p, a.id));
function marcar(id, valor) {
  const p = prog(), antes = pct(p), bonusAntes = bonusLiberado(p);
  p.concluidas = p.concluidas.filter((x) => x !== id); if (valor) p.concluidas.push(id);
  const depois = pct(p);
  if (depois === 100 && !p.certificado) p.certificado = { data: Date.now(), codigo: 'TA-' + Math.random().toString(36).slice(2, 8).toUpperCase() };
  salvarProg(p);
  let msg = valor ? 'Aula marcada como concluída.' : 'Aula desmarcada.';
  if (!bonusAntes && bonusLiberado(p)) msg += ' Você chegou a 50%: o módulo bônus foi liberado!';
  if (antes < 100 && depois === 100) msg += ' Parabéns, curso concluído! Seu certificado está disponível.';
  return msg;
}
function comentarios() {
  let c = LS.get('comentarios');
  if (!c) {
    c = {
      m1a1: [{ id: 's1', autor: 'Rosana P.', email: '', texto: 'Que acolhedora essa primeira aula! Já separei meu cantinho de pintura.', data: Date.now() - 86400000 * 6 }],
      m1a2: [{ id: 's2', autor: 'Diego A.', email: '', texto: 'Dá para usar pincel de cerda sintética barato? Comprei um kit de papelaria.', data: Date.now() - 86400000 * 4 },
             { id: 's3', autor: 'Clarice (professora)', email: '', texto: 'Dá sim, Diego! Para começar, o sintético redondo nº 8 resolve quase tudo.', data: Date.now() - 86400000 * 3 }],
    };
    LS.set('comentarios', c);
  }
  return c;
}
const proxima = (p) => {
  const ord = CURSO.todas.filter((a) => !a.modulo.bonus || bonusLiberado(p));
  if (p.ultima && !feita(p, p.ultima) && ord.some((a) => a.id === p.ultima)) return CURSO.aula(p.ultima);
  return ord.find((a) => !feita(p, a.id)) || null;
};

/* ---------- roteador ---------- */
const PUBLICAS = ['entrar', 'recuperar'];
function rota() {
  if (player) { player.destruir(); player = null; }
  const [, nome = 'painel', arg] = (location.hash || '#/painel').split('/');
  const a = aluno();
  if (!PUBLICAS.includes(nome) && !a) {
    if (T.sessao()) T.sair();
    avisoLogin = T.motivoFim() || 'Entre com sua conta para acessar a área de membros.';
    history.replaceState(null, '', '#/entrar');
    return render('entrar');
  }
  if (PUBLICAS.includes(nome) && a) { history.replaceState(null, '', '#/painel'); return render('painel'); }
  render(Object.prototype.hasOwnProperty.call(VIEWS, nome) ? nome : 'naoEncontrada', arg);
}
function render(nome, arg) {
  const a = aluno();
  $('nav-aluno').hidden = !a; $('sair').hidden = !a;
  document.querySelectorAll('#nav-aluno a').forEach((l) => { if (l.dataset.rota === nome) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current'); });
  VIEWS[nome](arg);
  app.querySelectorAll('[data-pct]').forEach((el) => { el.style.width = el.dataset.pct + '%'; }); // CSSOM: a CSP não permite style="" no HTML
  const h = app.querySelector('h1'); if (h) { h.tabIndex = -1; document.title = h.textContent + ' · Trilha Aquarela'; }
  if (window.__trilhaIniciado) (h || app).focus();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', rota);
// sessão: atividade renova o prazo; a cada 20 s confere se passou de 15 min parada ou 12 h no total
S.vigiar(T.tocarSessao, () => { if (T.sessao() === null && !$('sair').hidden) rota(); });
$('sair').addEventListener('click', () => { T.sair(); avisoLogin = 'Você saiu da sua conta.'; location.hash = '#/entrar'; });

const erroCampo = (input, msg) => { const el = $(input.id + '-e'); if (el) el.textContent = msg || ''; input.setAttribute('aria-invalid', msg ? 'true' : 'false'); return !msg; };
const campo = (id, rot, tipo, extra = '') => `<div class="campo"><label for="${id}">${rot}</label><input type="${tipo}" id="${id}" aria-describedby="${id}-e" ${extra}><span class="erro" id="${id}-e"></span></div>`;
// senha nova: só tamanho (15 a 128 caracteres), sem regra de composição; medidor em vez de checklist
const campoSenhaNova = (id, rot) => `<div class="campo"><label for="${id}">${rot}</label><input type="password" id="${id}" autocomplete="new-password" aria-describedby="${id}-d ${id}-e"><span class="dica" id="${id}-d">${S.DICA}</span>${S.medidorHTML(id)}<span class="erro" id="${id}-e"></span></div>`;
const ligarMedidor = (id) => S.ligarMedidor($(id), $(id + '-medidor'), $(id + '-tamanho'));
// tamanho + vazamentos (Have I Been Pwned); se a consulta falhar, aceita e só avisa
async function conferirNova(senha, btn) {
  const txt = btn.textContent; btn.disabled = true; btn.textContent = 'Conferindo a senha…';
  try { return await S.conferirNova(senha); } finally { btn.disabled = false; btn.textContent = txt; }
}
const NOTA_SEG = '<p class="dica nota-seg"><b>Segurança desta demonstração:</b> senhas guardadas só como hash PBKDF2 (600 mil iterações), mínimo de 15 caracteres, senha nova conferida contra vazamentos conhecidos, bloqueio após 5 tentativas erradas e sessão que expira em 15 minutos parada. Os dados ficam só neste navegador. Login por passkey precisa de servidor, por isso não está nesta demo.</p>';

const VIEWS = {
  entrar() {
    app.innerHTML = `<div class="auth">
      <svg class="ilu" viewBox="0 0 120 80" aria-hidden="true"><circle cx="40" cy="40" r="30" fill="var(--p-azul)" opacity=".6"/><circle cx="72" cy="44" r="26" fill="var(--p-terra)" opacity=".55"/><circle cx="58" cy="28" r="18" fill="var(--p-verde)" opacity=".6"/></svg>
      <h1>Área do aluno</h1>
      ${avisoLogin ? `<p class="alerta" role="status">${esc(avisoLogin)}</p>` : ''}
      <form id="f-login" class="cartao" novalidate>
        ${campo('lg-email', 'E-mail', 'email', 'autocomplete="email" required')}
        ${campo('lg-senha', 'Senha', 'password', 'autocomplete="current-password" required')}
        <p class="erro" id="lg-erro" role="alert"></p>
        <button class="btn" type="submit">Entrar</button>
        <a href="#/recuperar">Esqueci minha senha</a>
      </form>
      <p class="dica">Ainda não é aluno? <a href="index.html#oferta">Conheça a Trilha Aquarela</a>.</p>${NOTA_SEG}</div>`;
    avisoLogin = '';
    $('f-login').addEventListener('submit', async (e) => {
      e.preventDefault(); $('lg-erro').textContent = '';
      const email = $('lg-email').value.trim().toLowerCase(), senha = $('lg-senha').value;
      const ok = [erroCampo($('lg-email'), T.emailOk(email) ? '' : 'Digite um e-mail válido.'), erroCampo($('lg-senha'), senha ? '' : 'Digite sua senha.')];
      if (ok.includes(false)) { app.querySelector('[aria-invalid=true]').focus(); return; }
      const btn = e.target.querySelector('[type=submit]'); btn.disabled = true;
      const r = await T.login(email, senha);
      btn.disabled = false;
      if (r.erro) { $('lg-erro').textContent = r.erro; $('lg-senha').value = ''; $('lg-senha').focus(); return; }
      anunciar('Login feito. Bem-vinda(o) de volta!' + (r.senhaCurta ? ' Sua senha tem menos de 15 caracteres: troque em Perfil.' : ''));
      location.hash = '#/painel';
    });
  },

  recuperar() {
    app.innerHTML = `<div class="auth"><h1>Recuperar senha</h1>
      <form id="f-rec1" class="cartao" novalidate>
        <p>Informe o e-mail da sua conta. Enviaremos um código para criar uma nova senha.</p>
        ${campo('rc-email', 'E-mail', 'email', 'autocomplete="email" required')}
        <button class="btn" type="submit">Enviar código</button>
      </form>
      <div id="rec-caixa" aria-live="polite"></div>
      <form id="f-rec2" class="cartao" novalidate hidden>
        ${campo('rc-codigo', 'Código de 6 dígitos', 'text', 'inputmode="numeric" maxlength="6" autocomplete="one-time-code"')}
        ${campoSenhaNova('rc-nova', 'Nova senha')}
        ${campo('rc-nova2', 'Confirme a nova senha', 'password', 'autocomplete="new-password"')}
        <button class="btn" type="submit">Salvar nova senha</button>
      </form>
      <a href="#/entrar">Voltar para o login</a></div>`;
    ligarMedidor('rc-nova');
    $('f-rec1').addEventListener('submit', (e) => {
      e.preventDefault();
      const email = $('rc-email').value.trim().toLowerCase();
      if (!erroCampo($('rc-email'), T.emailOk(email) ? '' : 'Digite um e-mail válido.')) return $('rc-email').focus();
      const existe = T.acharAluno(email);
      let html = `<p class="alerta">Se houver uma conta com ${esc(email)}, o código foi enviado.</p>`;
      if (existe) {
        const codigo = S.codigo(6);
        LS.set('recuperacao', { email, codigo, expira: Date.now() + 15 * 60000, tentativas: 0 });
        html += `<div class="caixa-email"><b>Caixa de entrada simulada</b><span>Numa plataforma real o código chegaria por e-mail. Seu código de demonstração:</span><code id="rc-codigo-demo">${codigo}</code><small>Válido por 15 minutos.</small></div>`;
        $('f-rec2').hidden = false;
      }
      $('rec-caixa').innerHTML = html;
    });
    $('f-rec2').addEventListener('submit', async (e) => {
      e.preventDefault();
      const r = LS.get('recuperacao'), cod = $('rc-codigo').value.trim(), s1 = $('rc-nova').value, s2 = $('rc-nova2').value;
      const erroCod = !r || r.expira < Date.now() ? 'Código expirado. Peça um novo.' : (r.tentativas || 0) >= 5 ? 'Muitas tentativas. Peça um novo código.' : !S.iguais(cod, r.codigo) ? 'Código incorreto.' : '';
      if (erroCod === 'Código incorreto.') { r.tentativas = (r.tentativas || 0) + 1; LS.set('recuperacao', r); }
      const ok = [
        erroCampo($('rc-codigo'), erroCod),
        erroCampo($('rc-nova'), S.erroTamanho(s1)),
        erroCampo($('rc-nova2'), s1 && s1 === s2 ? '' : 'As senhas não conferem.'),
      ];
      if (ok.includes(false)) return app.querySelector('[aria-invalid=true]').focus();
      const cn = await conferirNova(s1, e.target.querySelector('[type=submit]'));
      if (cn.erro) { erroCampo($('rc-nova'), cn.erro); return $('rc-nova').focus(); }
      await T.trocarSenha(r.email, s1); LS.del('recuperacao');
      avisoLogin = 'Senha alterada. Entre com a nova senha.' + (cn.aviso ? ' ' + cn.aviso : '');
      location.hash = '#/entrar';
    });
  },

  painel() {
    const a = aluno(), p = prog(), pc = pct(p), nx = proxima(p), lib = bonusLiberado(p);
    const feitas = CURSO.aulasPrincipais.filter((x) => feita(p, x.id)).length;
    app.innerHTML = `<div class="vista">
      <div class="ola">
        <section class="cartao prog-geral" aria-labelledby="h-painel">
          <h1 id="h-painel">Olá, ${esc(a.nome.split(' ')[0])}!</h1>
          <p><span class="pct" id="pct-geral">${pc}%</span> do curso concluído</p>
          <div class="prog" role="progressbar" aria-label="Progresso geral" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}"><i data-pct="${pc}"></i></div>
          <p class="dica" id="aulas-feitas">${feitas} de ${CURSO.aulasPrincipais.length} aulas · ${lib ? 'módulo bônus liberado' : 'bônus libera em 50%'}</p>
        </section>
        <section class="cartao continuar" aria-labelledby="h-cont">
          ${nx ? `<small>${p.concluidas.length ? 'Continuar de onde parou' : 'Comece por aqui'}</small><h2 id="h-cont">${esc(nx.titulo)}</h2><small>${esc(nx.modulo.titulo)} · ${nx.dur}</small><a class="btn" id="continuar" href="#/aula/${nx.id}">${p.concluidas.length ? 'Continuar aula' : 'Assistir à primeira aula'}</a>`
               : `<small>Tudo concluído</small><h2 id="h-cont">Você terminou a Trilha!</h2><a class="btn" id="continuar" href="#/certificado">Ver certificado</a>`}
        </section>
      </div>
      <h2>Módulos</h2>
      <div class="mods">${CURSO.modulos.map((m, i) => {
        const tranc = m.bonus && !lib, n = m.aulas.filter((x) => feita(p, x.id)).length, q = p.quiz[m.id];
        return `<section class="cartao mod ${tranc ? 'trancado' : ''}" id="mod-${m.id}" aria-labelledby="h-${m.id}">
          <div class="mod-cab"><h3 id="h-${m.id}">${m.bonus ? '' : 'Módulo ' + (i + 1) + ' · '}${esc(m.titulo)}</h3><span>${n}/${m.aulas.length} aulas · ${horas(CURSO.durModulo(m))}</span></div>
          ${tranc ? `<p class="cadeado"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2" fill="none"/></svg>Bloqueado: conclua 50% do curso para liberar (você está em ${pc}%).</p>`
          : `<ol>${m.aulas.map((x) => `<li class="${feita(p, x.id) ? 'feita' : ''}"><a href="#/aula/${x.id}"><span class="marca-aula" aria-hidden="true">${feita(p, x.id) ? '✓' : ''}</span><span>${esc(x.titulo)}<span class="sr">${feita(p, x.id) ? ' (concluída)' : ''}</span></span><span class="dur">${x.dur}</span></a></li>`).join('')}</ol>
          ${CURSO.quiz[m.id] ? `<div class="quiz-linha"><span>${q ? `Quiz: nota <b>${q.melhor.toFixed(1).replace('.', ',')}</b> (melhor de ${q.tentativas})` : moduloCompleto(p, m) ? 'Quiz do módulo liberado' : 'Quiz libera ao concluir as aulas'}</span>${moduloCompleto(p, m) ? `<a class="btn vazado peq" href="#/quiz/${m.id}">${q ? 'Refazer quiz' : 'Fazer quiz'}</a>` : ''}</div>` : ''}`}
        </section>`;
      }).join('')}</div>
      <section class="cartao" aria-labelledby="h-cert-p"><h2 id="h-cert-p">Certificado</h2><p>${pc === 100 ? 'Disponível! ' : `Conclua 100% das aulas para liberar (faltam ${CURSO.aulasPrincipais.length - feitas}).`} <a href="#/certificado">${pc === 100 ? 'Ver e baixar certificado' : 'Ver detalhes'}</a></p></section>
    </div>`;
  },

  aula(id) {
    const aula = CURSO.aula(id), p = prog();
    if (!aula) return VIEWS.naoEncontrada();
    if (aula.modulo.bonus && !bonusLiberado(p)) {
      app.innerHTML = `<div class="vista auth"><h1>Aula bloqueada</h1><p>As aulas do módulo bônus liberam quando você concluir 50% do curso. Você está em ${pct(p)}%.</p><a class="btn" href="#/painel">Voltar ao painel</a></div>`;
      return;
    }
    p.ultima = id; salvarProg(p);
    const lista = CURSO.todas.filter((a) => !a.modulo.bonus || bonusLiberado(p)), idx = lista.findIndex((a) => a.id === id);
    const ant = lista[idx - 1], prox = lista[idx + 1], ehFeita = feita(p, id), coms = comentarios()[id] || [];
    const nMod = CURSO.modulos.indexOf(aula.modulo) + 1;
    app.innerHTML = `<div class="vista">
      <p class="migalha"><a href="#/painel">Painel</a> › ${aula.modulo.bonus ? 'Bônus' : 'Módulo ' + nMod} › ${esc(aula.titulo)}</p>
      <div class="aula-grid">
        <div>
          <h1 id="h-aula">${esc(aula.titulo)}</h1>
          <div id="player-aula"></div>
          <p class="dica">Player simulado e acelerado: a aula termina em poucos segundos. Ao chegar ao fim, ela é marcada como concluída.</p>
          <div class="aula-acoes">
            <button type="button" class="btn" id="marcar" aria-pressed="${ehFeita}">${ehFeita ? '✓ Concluída' : 'Marcar como concluída'}</button>
            <div class="linha-btns">${ant ? `<a class="btn vazado peq" href="#/aula/${ant.id}" id="aula-ant">← Anterior</a>` : ''}${prox ? `<a class="btn vazado peq" href="#/aula/${prox.id}" id="aula-prox">Próxima →</a>` : ''}</div>
          </div>
          <section class="cartao" aria-labelledby="h-com"><h2 id="h-com">Comentários <span class="dica" id="n-com">(${coms.length})</span></h2>
            <form id="f-com" class="pilha" novalidate>
              <div class="campo"><label for="com-texto">Deixe uma dúvida ou comentário</label><textarea id="com-texto" maxlength="500" aria-describedby="com-texto-e"></textarea><span class="erro" id="com-texto-e"></span></div>
              <button class="btn peq" type="submit">Publicar comentário</button>
            </form>
            <ul class="coms" id="lista-com"></ul>
          </section>
        </div>
        <aside class="lado">
          <section class="cartao" aria-labelledby="h-anot"><h2 id="h-anot">Minhas anotações</h2>
            <div class="campo"><label for="anotacao" class="sr">Anotações desta aula</label><textarea id="anotacao" placeholder="Cores usadas, dúvidas, ideias…">${esc(p.anot[id] || '')}</textarea></div>
            <p class="dica" id="anot-status" aria-live="polite">${p.anot[id] ? 'Anotação salva.' : 'Salva automaticamente enquanto você digita.'}</p>
          </section>
          <section class="cartao" aria-labelledby="h-mat"><h2 id="h-mat">Materiais de apoio</h2>
            <ul class="mat">
              <li><span>Roteiro da aula (PDF)</span><button type="button" class="btn vazado peq" data-mat="pdf">Baixar</button></li>
              <li><span>Exercício para praticar (TXT)</span><button type="button" class="btn vazado peq" data-mat="txt">Baixar</button></li>
            </ul>
            <p class="dica" id="mat-msg" aria-live="polite"></p>
          </section>
        </aside>
      </div></div>`;
    const btn = $('marcar');
    const setBtn = (v) => { btn.setAttribute('aria-pressed', String(v)); btn.textContent = v ? '✓ Concluída' : 'Marcar como concluída'; };
    btn.addEventListener('click', () => { const v = btn.getAttribute('aria-pressed') !== 'true'; anunciar(marcar(id, v)); setBtn(v); });
    let ultimoSalvo = 0;
    player = T.criarPlayer($('player-aula'), {
      titulo: aula.titulo, duracao: seg(aula.dur), inicial: (p.pos[id] && p.pos[id] < seg(aula.dur)) ? p.pos[id] : 0, ticks: 120,
      aoProgresso(t) { if (Math.abs(t - ultimoSalvo) > 20 || t >= seg(aula.dur)) { ultimoSalvo = t; const q = prog(); q.pos[id] = t >= seg(aula.dur) ? 0 : t; salvarProg(q); } },
      aoTerminar() { if (!feita(prog(), id)) { anunciar(marcar(id, true)); setBtn(true); } },
    });
    let tmr = null;
    $('anotacao').addEventListener('input', (e) => {
      $('anot-status').textContent = 'Salvando…'; clearTimeout(tmr);
      tmr = setTimeout(() => { const q = prog(), v = e.target.value; if (v.trim()) q.anot[id] = v; else delete q.anot[id]; salvarProg(q); $('anot-status').textContent = 'Anotação salva às ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) + '.'; }, 400);
    });
    app.querySelector('.mat').addEventListener('click', (e) => {
      const b = e.target.closest('[data-mat]'); if (!b) return;
      const slug = id + '-' + aula.titulo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
      const blob = b.dataset.mat === 'pdf'
        ? T.gerarPDF('Trilha Aquarela · ' + aula.titulo, [{ t: aula.titulo, b: 1, s: 18 }, aula.modulo.titulo + ' · duração ' + aula.dur, '', { t: 'Roteiro', b: 1, s: 13 }, '1. Prepare a mesa: papel preso com fita, dois potes de água, papel toalha.', '2. Assista à aula uma vez inteira antes de pintar.', '3. Pinte junto, pausando a cada etapa.', '4. Anote o que funcionou e o que quer repetir.', '', 'Aluno(a): ' + aluno().nome])
        : new Blob([`TRILHA AQUARELA · ${aula.titulo}\n\nExercício\n- Faça 3 versões pequenas (10 x 10 cm) do tema da aula.\n- Em cada uma, mude só uma coisa: quantidade de água, cor ou papel.\n- Fotografe as três lado a lado e compare.\n\nBons traços!\n`], { type: 'text/plain;charset=utf-8' });
      const ok = T.baixar(blob, slug + (b.dataset.mat === 'pdf' ? '.pdf' : '.txt'));
      $('mat-msg').textContent = ok ? 'Download iniciado.' : 'Seu navegador não permitiu o download.';
    });
    const desenharComs = () => {
      const l = comentarios()[id] || [], eu = aluno().email;
      $('n-com').textContent = `(${l.length})`;
      $('lista-com').innerHTML = l.length ? l.slice().reverse().map((c) => `<li><div class="quem"><b>${esc(c.autor)}</b><span>${T.dataCurta.format(new Date(c.data))}</span></div><p>${esc(c.texto)}</p>${c.email === eu ? `<button type="button" class="link" data-del="${c.id}">Excluir meu comentário</button>` : ''}</li>`).join('')
        : '<li class="vazio">Ainda não há comentários nesta aula. Seja a primeira pessoa a comentar!</li>';
    };
    desenharComs();
    $('f-com').addEventListener('submit', (e) => {
      e.preventDefault(); const txt = $('com-texto').value.trim();
      if (!erroCampo($('com-texto'), txt.length < 3 ? 'Escreva pelo menos 3 caracteres.' : '')) return $('com-texto').focus();
      const c = comentarios(); (c[id] = c[id] || []).push({ id: 'c' + Date.now().toString(36), autor: aluno().nome, email: aluno().email, texto: txt.slice(0, 500), data: Date.now() });
      LS.set('comentarios', c); $('com-texto').value = ''; desenharComs(); anunciar('Comentário publicado.');
    });
    $('lista-com').addEventListener('click', (e) => {
      const b = e.target.closest('[data-del]'); if (!b) return;
      const c = comentarios(); c[id] = (c[id] || []).filter((x) => !(x.id === b.dataset.del && x.email === aluno().email)); LS.set('comentarios', c);
      desenharComs(); anunciar('Comentário excluído.'); $('com-texto').focus();
    });
  },

  quiz(mid) {
    const m = CURSO.modulos.find((x) => x.id === mid), qs = CURSO.quiz[mid], p = prog();
    if (!m || !qs) return VIEWS.naoEncontrada();
    if (!moduloCompleto(p, m)) {
      app.innerHTML = `<div class="vista auth"><h1>Quiz bloqueado</h1><p>Conclua todas as aulas de “${esc(m.titulo)}” para fazer o quiz.</p><a class="btn" href="#/painel">Voltar ao painel</a></div>`;
      return;
    }
    const q = p.quiz[mid];
    app.innerHTML = `<div class="vista vista-quiz"><p class="migalha"><a href="#/painel">Painel</a> › Quiz</p>
      <h1>Quiz: ${esc(m.titulo)}</h1>
      <p class="dica">${qs.length} perguntas · nota de 0 a 10 · aprovação a partir de 7${q ? ` · sua melhor nota: ${q.melhor.toFixed(1).replace('.', ',')}` : ''}</p>
      <form id="f-quiz" class="quiz" novalidate>
        ${qs.map((x, i) => `<fieldset id="q${i}"><legend>${i + 1}. ${esc(x.p)}</legend>${x.o.map((o, k) => `<label><input type="radio" name="q${i}" value="${k}"> <span>${esc(o)}</span></label>`).join('')}</fieldset>`).join('')}
        <p class="erro" id="quiz-erro" role="alert"></p>
        <button class="btn" type="submit">Enviar respostas</button>
      </form>
      <section id="quiz-res" class="cartao" hidden tabindex="-1" aria-live="polite"></section></div>`;
    $('f-quiz').addEventListener('submit', (e) => {
      e.preventDefault();
      const resp = qs.map((_, i) => { const r = app.querySelector(`[name=q${i}]:checked`); return r ? Number(r.value) : null; });
      const falta = resp.findIndex((r) => r === null);
      if (falta >= 0) { $('quiz-erro').textContent = `Responda à pergunta ${falta + 1} antes de enviar.`; app.querySelector(`[name=q${falta}]`).focus(); return; }
      $('quiz-erro').textContent = '';
      const acertos = resp.filter((r, i) => r === qs[i].c).length, nota = Math.round((acertos / qs.length) * 100) / 10;
      const pp = prog(), ant = pp.quiz[mid];
      pp.quiz[mid] = { nota, melhor: Math.max(nota, ant ? ant.melhor : 0), tentativas: (ant ? ant.tentativas : 0) + 1, data: Date.now() };
      salvarProg(pp);
      qs.forEach((x, i) => {
        app.querySelectorAll(`[name=q${i}]`).forEach((inp) => { inp.disabled = true; const k = Number(inp.value), sp = inp.nextElementSibling; if (k === x.c) { sp.className = 'certa'; sp.textContent = x.o[k] + ' (resposta certa)'; } else if (k === resp[i]) sp.className = 'errada'; });
      });
      app.querySelector('#f-quiz button[type=submit]').hidden = true;
      const r = $('quiz-res'); r.hidden = false;
      r.innerHTML = `<p class="nota" id="quiz-nota">${nota.toFixed(1).replace('.', ',')}</p><p>Você acertou ${acertos} de ${qs.length}. ${nota >= 7 ? 'Aprovado(a)! Siga para o próximo módulo.' : 'Revise as aulas e tente de novo.'}</p>
        <div class="linha-btns"><button type="button" class="btn vazado peq" id="quiz-refazer">Refazer quiz</button><a class="btn peq" href="#/painel">Voltar ao painel</a></div>`;
      r.focus();
      $('quiz-refazer').addEventListener('click', () => render('quiz', mid));
    });
  },

  certificado() {
    const a = aluno(), p = prog(), pc = pct(p);
    if (pc < 100 || !p.certificado) {
      app.innerHTML = `<div class="vista auth"><h1>Certificado</h1><p>Seu certificado fica disponível ao concluir 100% das aulas. Você está em <b>${pc}%</b>.</p><div class="prog" role="progressbar" aria-label="Progresso geral" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pc}"><i data-pct="${pc}"></i></div><a class="btn" href="#/painel">Continuar estudando</a></div>`;
      return;
    }
    const svg = certificadoSVG(a.nome, p.certificado);
    app.innerHTML = `<div class="vista"><h1>Seu certificado</h1><p class="lead">Parabéns por concluir a Trilha Aquarela! O nome vem do seu perfil: se precisar corrigir, <a href="#/perfil">edite no perfil</a>.</p>
      <div class="cert-wrap" id="cert">${svg}</div>
      <div class="linha-btns"><button type="button" class="btn terra" id="baixar-cert">Baixar certificado (SVG)</button><span id="cert-msg" aria-live="polite" class="dica"></span></div></div>`;
    $('baixar-cert').addEventListener('click', () => {
      const ok = T.baixar(new Blob([svg], { type: 'image/svg+xml' }), 'certificado-trilha-aquarela.svg');
      $('cert-msg').textContent = ok ? 'Download iniciado.' : 'Seu navegador não permitiu o download.';
    });
  },

  perfil() {
    const a = aluno(), p = prog(), ped = (LS.get('pedidos', []) || []).find((x) => x.id === a.pedido);
    app.innerHTML = `<div class="vista"><h1>Meu perfil</h1>
      <div class="perfil-grid">
        <section class="cartao" aria-labelledby="h-dados"><h2 id="h-dados">Dados</h2>
          <form id="f-perfil" class="pilha" novalidate>
            <div class="campo"><label for="pf-nome">Nome (aparece no certificado)</label><input type="text" id="pf-nome" autocomplete="name" value="${esc(a.nome)}" aria-describedby="pf-nome-e"><span class="erro" id="pf-nome-e"></span></div>
            <dl class="dl"><dt>E-mail</dt><dd>${esc(a.email)}</dd><dt>Aluna(o) desde</dt><dd>${T.dataFmt.format(new Date(a.criado))}</dd>
            ${ped ? `<dt>Pedido</dt><dd>${esc(ped.id)} · ${brl(ped.valor)} · ${ped.metodo === 'pix' ? 'Pix' : ped.parcelas + '× cartão'}</dd>` : ''}
            <dt>Progresso</dt><dd>${pct(p)}% · quizzes feitos: ${Object.keys(p.quiz).length}</dd></dl>
            <button class="btn" type="submit">Salvar nome</button>
            <p class="ok" id="pf-msg" aria-live="polite"></p>
          </form>
        </section>
        <section class="cartao" aria-labelledby="h-senha"><h2 id="h-senha">Trocar senha</h2>
          <form id="f-senha" class="pilha" novalidate>
            ${campo('ps-atual', 'Senha atual', 'password', 'autocomplete="current-password"')}
            ${campoSenhaNova('ps-nova', 'Nova senha')}
            ${campo('ps-nova2', 'Confirme a nova senha', 'password', 'autocomplete="new-password"')}
            <button class="btn" type="submit">Trocar senha</button>
            <p class="ok" id="ps-msg" aria-live="polite"></p>
          </form>
        </section>
      </div></div>`;
    ligarMedidor('ps-nova');
    $('f-perfil').addEventListener('submit', (e) => {
      e.preventDefault(); const nome = $('pf-nome').value.trim().replace(/\s+/g, ' ');
      if (!erroCampo($('pf-nome'), nome.split(' ').length < 2 ? 'Informe nome e sobrenome.' : nome.length > 60 ? 'Use até 60 caracteres.' : '')) return $('pf-nome').focus();
      const l = T.alunos(); l.find((x) => x.email === a.email).nome = nome; T.salvarAlunos(l);
      $('pf-msg').textContent = 'Nome atualizado.';
    });
    $('f-senha').addEventListener('submit', async (e) => {
      e.preventDefault(); $('ps-msg').textContent = '';
      const at = $('ps-atual').value, s1 = $('ps-nova').value, s2 = $('ps-nova2').value;
      // a senha atual vale como reautenticação; erros contam para o bloqueio da conta
      const bloq = S.bloqueio(T.PFX, a.email);
      let erroAtual = bloq ? S.msgBloqueio(bloq) : '';
      if (!bloq && !(at && (await T.conferirSenha(a.email, at)))) {
        const f = S.falhou(T.PFX, a.email);
        if (f.bloqueadoMs) { S.registrar(T.PFX, 'bloqueio', a.email); T.sair(); avisoLogin = S.msgBloqueio(f.bloqueadoMs); location.hash = '#/entrar'; return; }
        erroAtual = 'Senha atual incorreta.';
      }
      const ok = [erroCampo($('ps-atual'), erroAtual), erroCampo($('ps-nova'), S.erroTamanho(s1)), erroCampo($('ps-nova2'), s1 && s1 === s2 ? '' : 'As senhas não conferem.')];
      if (ok.includes(false)) return app.querySelector('[aria-invalid=true]').focus();
      const cn = await conferirNova(s1, e.target.querySelector('[type=submit]'));
      if (cn.erro) { erroCampo($('ps-nova'), cn.erro); return $('ps-nova').focus(); }
      await T.trocarSenha(a.email, s1); e.target.reset(); $('ps-nova').dispatchEvent(new Event('input'));
      const ss = T.sessao(); if (ss) LS.set('sessao', S.reautenticou(ss));
      $('ps-msg').textContent = 'Senha alterada com sucesso.' + (cn.aviso ? ' ' + cn.aviso : '');
    });
  },

  naoEncontrada() {
    app.innerHTML = `<div class="vista auth"><h1>Página não encontrada</h1><p>Esse endereço não existe na área de membros.</p><a class="btn" href="#/painel">Ir para o painel</a></div>`;
  },
};

function certificadoSVG(nome, cert) {
  const data = T.dataFmt.format(new Date(cert.data));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 850" role="img" aria-labelledby="cert-t"><title id="cert-t">Certificado de conclusão da Trilha Aquarela para ${esc(nome)}</title>
  <defs><filter id="cf"><feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="3" seed="3"/><feDisplacementMap in="SourceGraphic" scale="30"/></filter></defs>
  <rect width="1200" height="850" fill="#fffaf1"/>
  <g filter="url(#cf)" opacity=".55"><circle cx="90" cy="90" r="170" fill="#7fb4e6"/><circle cx="1130" cy="780" r="190" fill="#e07a5f"/><circle cx="1110" cy="110" r="90" fill="#8cc7a3"/><circle cx="110" cy="800" r="80" fill="#4b4fa8"/></g>
  <rect x="50" y="50" width="1100" height="750" fill="none" stroke="#3b3f8f" stroke-width="3"/><rect x="64" y="64" width="1072" height="722" fill="none" stroke="#e9b949" stroke-width="1.5"/>
  <text x="600" y="190" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="30" letter-spacing="8" fill="#b8452e">CERTIFICADO DE CONCLUSÃO</text>
  <text x="600" y="270" text-anchor="middle" font-family="Figtree,Arial,sans-serif" font-size="26" fill="#5f5a72">Certificamos que</text>
  <text x="600" y="370" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-size="68" font-weight="700" fill="#25223b" id="cert-nome">${esc(nome)}</text>
  <path d="M300 400h600" stroke="#3b3f8f" stroke-width="2"/>
  <text x="600" y="460" text-anchor="middle" font-family="Figtree,Arial,sans-serif" font-size="26" fill="#25223b">concluiu o curso online <tspan font-weight="700">Trilha Aquarela: aquarela para iniciantes</tspan>,</text>
  <text x="600" y="500" text-anchor="middle" font-family="Figtree,Arial,sans-serif" font-size="26" fill="#25223b">com carga horária de ${horas(CURSO.durTotal)} e ${CURSO.aulasPrincipais.length} aulas.</text>
  <text x="600" y="560" text-anchor="middle" font-family="Figtree,Arial,sans-serif" font-size="24" fill="#5f5a72" id="cert-data">Concluído em ${data}</text>
  <path d="M220 690h300M680 690h300" stroke="#25223b" stroke-width="1.5"/>
  <text x="370" y="680" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-style="italic" font-size="34" fill="#3b3f8f">Clarice Monteval</text>
  <text x="370" y="722" text-anchor="middle" font-family="Figtree,Arial,sans-serif" font-size="20" fill="#5f5a72">Professora (personagem fictícia)</text>
  <text x="830" y="680" text-anchor="middle" font-family="Figtree,Arial,sans-serif" font-size="26" font-weight="700" fill="#3b3f8f">${esc(cert.codigo)}</text>
  <text x="830" y="722" text-anchor="middle" font-family="Figtree,Arial,sans-serif" font-size="20" fill="#5f5a72">Código de verificação · demonstração</text>
</svg>`;
}

rota();
window.__trilhaIniciado = true;
})();
