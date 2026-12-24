/* Segurança compartilhada pelas demonstrações (só navegador, sem servidor).
   - Senhas: PBKDF2-SHA256 com 600.000 iterações e salt aleatório de 16 bytes (WebCrypto).
   - Regras: 15 a 128 caracteres, sem exigir maiúscula/número/símbolo, sem troca periódica.
   - Senha nova conferida no Have I Been Pwned (k-anonymity: só os 5 primeiros hex do SHA-1 saem do navegador).
   - Bloqueio por conta: 5 erros seguidos = 5 minutos bloqueado.
   - Sessão: 15 min parada ou 12 h no total; reautenticação nos últimos 10 min antes de ações sensíveis.
   - Registro de eventos de segurança encadeado por hash (cada item guarda o hash do anterior).
   Tudo fica no localStorage deste navegador: é uma demonstração, não substitui um servidor. */
(function (g) {
  'use strict';
  const S = {};
  const subtle = () => g.crypto.subtle;
  const te = new TextEncoder();

  S.ALG = 'pbkdf2-sha256';
  S.ITERACOES = 600000;
  S.MIN = 15;
  S.MAX = 128;
  S.MAX_TENTATIVAS = 5;
  S.BLOQUEIO_MS = 5 * 60e3;
  S.OCIOSA_MS = 15 * 60e3;
  S.TOTAL_MS = 12 * 3600e3;
  S.REAUT_MS = 10 * 60e3;
  S.DICA = 'Use 15 caracteres ou mais. Uma frase que você lembre funciona bem.';
  S.agora = () => Date.now(); // substituível nos testes

  /* ---------- utilidades ---------- */
  S.hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
  const deHex = (h) => new Uint8Array((h.match(/../g) || []).map((x) => parseInt(x, 16)));
  S.aleatorio = (n) => { const a = new Uint8Array(n); g.crypto.getRandomValues(a); return a; };
  S.novoSalt = () => S.hex(S.aleatorio(16));
  // comparação sem atalho (o tempo não depende de onde as strings diferem)
  S.iguais = (a, b) => {
    a = String(a); b = String(b);
    let d = a.length ^ b.length;
    for (let i = 0; i < Math.max(a.length, b.length); i++) d |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
    return d === 0;
  };
  // resumo curto e síncrono de um identificador (para não guardar e-mails digitados nas tentativas)
  S.chave = (s) => {
    let h = 0x811c9dc5;
    for (const c of String(s || '').trim().toLowerCase()) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(36);
  };
  S.codigo = (digitos) => { const a = new Uint32Array(1); g.crypto.getRandomValues(a); return String(a[0] % 10 ** digitos).padStart(digitos, '0'); };
  const armazem = () => g.localStorage;
  const ler = (k, d) => { try { const v = armazem().getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const gravar = (k, v) => { try { armazem().setItem(k, JSON.stringify(v)); } catch (e) { /* navegação privada */ } };

  /* ---------- hash de senha ---------- */
  S.pbkdf2 = async (senha, saltHex, iteracoes) => {
    const chave = await subtle().importKey('raw', te.encode(String(senha).normalize('NFC')), 'PBKDF2', false, ['deriveBits']);
    const bits = await subtle().deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: deHex(saltHex), iterations: iteracoes }, chave, 256);
    return S.hex(bits);
  };
  S.gerarHash = async (senha) => {
    const salt = S.novoSalt();
    return { alg: S.ALG, it: S.ITERACOES, salt, hash: await S.pbkdf2(senha, salt, S.ITERACOES) };
  };
  S.ehAtual = (reg) => !!(reg && reg.alg === S.ALG && reg.it >= S.ITERACOES && reg.salt && reg.hash);
  S.sha256 = async (txt) => S.hex(await subtle().digest('SHA-256', te.encode(txt)));
  /* Confere a senha. `legado(senha, reg)` (opcional) confere formatos antigos; se bater, devolve `novo`
     com o hash no formato atual para a demo gravar no lugar do antigo (migração no login). */
  S.verificar = async (senha, reg, legado) => {
    if (!reg) { await S.pbkdf2(senha, '00'.repeat(16), S.ITERACOES); return { ok: false }; } // mesmo custo sem conta
    if (reg.alg === S.ALG) {
      const ok = S.iguais(await S.pbkdf2(senha, reg.salt, reg.it), reg.hash);
      return ok && reg.it < S.ITERACOES ? { ok, novo: await S.gerarHash(senha) } : { ok };
    }
    if (legado && (await legado(senha, reg))) return { ok: true, novo: await S.gerarHash(senha), migrou: true };
    return { ok: false };
  };

  /* ---------- regras da senha ---------- */
  S.tamanho = (s) => Array.from(String(s || '')).length; // conta caracteres, não unidades UTF-16
  S.erroTamanho = (s) => {
    const n = S.tamanho(s);
    if (!n) return 'Crie uma senha.';
    if (n < S.MIN) return `Use pelo menos ${S.MIN} caracteres (faltam ${S.MIN - n}).`;
    if (n > S.MAX) return `Use no máximo ${S.MAX} caracteres.`;
    return '';
  };
  S.medir = (s) => {
    const n = S.tamanho(s);
    const texto = !n ? `0 de ${S.MIN} caracteres` : n < S.MIN ? `${n} de ${S.MIN} caracteres · faltam ${S.MIN - n}` : n > S.MAX ? `${n} caracteres · acima do máximo de ${S.MAX}` : n < 20 ? `${n} caracteres · tamanho bom` : `${n} caracteres · ótimo`;
    return { n, ok: n >= S.MIN && n <= S.MAX, texto };
  };
  /* Liga um medidor de tamanho: `campo` é o input; `medidor` um <meter>; `texto` o elemento de texto. */
  S.ligarMedidor = (campo, medidor, texto) => {
    const at = () => { const m = S.medir(campo.value); if (medidor) medidor.value = Math.min(m.n, 24); if (texto) { texto.textContent = m.texto; texto.dataset.ok = String(m.ok); } };
    campo.addEventListener('input', at); at();
    return at;
  };
  S.medidorHTML = (id) => `<span class="medidor-senha"><meter id="${id}-medidor" min="0" max="24" low="14.5" high="15" optimum="24" value="0" aria-hidden="true"></meter><small id="${id}-tamanho" class="medidor-texto"></small></span>`;

  /* ---------- senhas vazadas (Have I Been Pwned, API de faixa) ---------- */
  S.HIBP = 'https://api.pwnedpasswords.com/range/';
  // true = apareceu em vazamento; false = não apareceu; null = não deu para conferir (não bloqueia)
  S.senhaVazada = async (senha, opcoes) => {
    const o = opcoes || {};
    const busca = o.fetch || (g.fetch && g.fetch.bind(g));
    if (!busca) return null;
    try {
      const sha1 = S.hex(await subtle().digest('SHA-1', te.encode(String(senha).normalize('NFC')))).toUpperCase();
      const prefixo = sha1.slice(0, 5), sufixo = sha1.slice(5);
      const ctl = typeof AbortController === 'function' ? new AbortController() : null;
      let t = null;
      const limite = new Promise((_, falha) => { t = setTimeout(() => { if (ctl) ctl.abort(); falha(new Error('tempo esgotado')); }, o.limiteMs || 6000); });
      let r;
      try { r = await Promise.race([busca(S.HIBP + prefixo, { headers: { 'Add-Padding': 'true' }, signal: ctl ? ctl.signal : undefined, referrerPolicy: 'no-referrer', credentials: 'omit', cache: 'no-store' }), limite]); }
      finally { clearTimeout(t); }
      if (!r || !r.ok) return null;
      const corpo = await r.text();
      for (const linha of corpo.split('\n')) {
        const [suf, qtd] = linha.trim().split(':');
        if (suf === sufixo && Number(qtd) > 0) return true; // linhas de enchimento vêm com contagem 0
      }
      return false;
    } catch (e) { return null; }
  };
  /* Confere uma senha nova: tamanho + vazamento. Devolve { erro, aviso }. */
  S.conferirNova = async (senha, opcoes) => {
    const erro = S.erroTamanho(senha);
    if (erro) return { erro, aviso: '' };
    const v = await S.senhaVazada(senha, opcoes);
    if (v === true) return { erro: 'Esta senha já apareceu em vazamentos de dados conhecidos. Escolha outra: uma frase que só você conheça.', aviso: '' };
    if (v === null) return { erro: '', aviso: 'Não deu para conferir a senha contra vazamentos agora. Ela foi aceita mesmo assim.' };
    return { erro: '', aviso: '' };
  };

  /* ---------- tentativas e bloqueio por conta ---------- */
  const kT = (ns) => ns + 'tentativas';
  S.bloqueio = (ns, conta) => {
    const t = ler(kT(ns), {})[S.chave(conta)];
    return t && t.ate && t.ate > S.agora() ? t.ate - S.agora() : 0;
  };
  S.falhou = (ns, conta) => {
    const todas = ler(kT(ns), {}); const k = S.chave(conta); const agora = S.agora();
    let t = todas[k];
    if (!t || (t.ate && t.ate <= agora) || agora - (t.ultima || 0) > 15 * 60e3) t = { n: 0 };
    t.n += 1; t.ultima = agora; delete t.ate;
    if (t.n >= S.MAX_TENTATIVAS) t.ate = agora + S.BLOQUEIO_MS;
    todas[k] = t; gravar(kT(ns), todas);
    return { bloqueadoMs: t.ate ? t.ate - agora : 0, restantes: Math.max(0, S.MAX_TENTATIVAS - t.n) };
  };
  S.acertou = (ns, conta) => { const todas = ler(kT(ns), {}); delete todas[S.chave(conta)]; gravar(kT(ns), todas); };
  S.msgBloqueio = (ms) => { const min = Math.max(1, Math.ceil(ms / 60e3)); return `Muitas tentativas erradas. Por segurança, o acesso a esta conta ficou bloqueado por alguns minutos. Tente de novo em ${min} ${min === 1 ? 'minuto' : 'minutos'}.`; };

  /* ---------- sessão ---------- */
  S.novaSessao = (dados) => { const a = S.agora(); return Object.assign({}, dados, { criada: a, ultima: a, autenticada: a }); };
  // 'ok' | 'ociosa' | 'total' | null (sem sessão)
  S.estadoSessao = (s) => {
    if (!s || typeof s !== 'object' || !s.criada || !s.ultima) return null;
    const a = S.agora();
    if (a - s.criada > S.TOTAL_MS) return 'total';
    if (a - s.ultima > S.OCIOSA_MS) return 'ociosa';
    return 'ok';
  };
  S.tocar = (s) => Object.assign({}, s, { ultima: S.agora() });
  S.recente = (s) => !!(s && s.autenticada && S.agora() - s.autenticada <= S.REAUT_MS);
  S.reautenticou = (s) => Object.assign({}, s, { autenticada: S.agora(), ultima: S.agora() });
  S.msgExpirou = (motivo) => motivo === 'total' ? 'Sua sessão passou de 12 horas e foi encerrada por segurança. Entre de novo.' : 'Sua sessão foi encerrada depois de 15 minutos sem uso. Entre de novo.';
  /* Vigia atividade (clique, tecla, toque) e confere a sessão a cada 20 s.
     `aoAgir` é chamado no máximo a cada 10 s; `aoConferir` sempre no intervalo e ao voltar para a aba. */
  S.vigiar = (aoAgir, aoConferir) => {
    let ult = 0;
    const agir = () => { const a = S.agora(); if (a - ult < 10e3) return; ult = a; aoAgir(); };
    ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => g.addEventListener(ev, agir, { passive: true, capture: true }));
    g.document.addEventListener('visibilitychange', () => { if (!g.document.hidden) aoConferir(); });
    return g.setInterval(aoConferir, 20e3);
  };

  /* ---------- registro de eventos (só inclusão, encadeado por hash) ---------- */
  const kL = (ns) => ns + 'log-seguranca';
  const corpoLog = (e) => JSON.stringify([e.n, e.data, e.tipo, e.conta, e.anterior]);
  let fila = Promise.resolve(); // um registro por vez, para o encadeamento não se perder
  S.registrar = (ns, tipo, conta) => (fila = fila.then(() => registrar1(ns, tipo, conta)).catch(() => null));
  const registrar1 = async (ns, tipo, conta) => {
    const l = ler(kL(ns), []);
    const ant = l.length ? l[l.length - 1] : null;
    const e = { n: ant ? ant.n + 1 : 1, data: new Date(S.agora()).toISOString(), tipo, conta: conta ? S.chave(conta) : '', anterior: ant ? ant.hash : '0'.repeat(64) };
    e.hash = await S.sha256(corpoLog(e));
    l.push(e);
    gravar(kL(ns), l.slice(-300)); // guarda só os últimos 300; o encadeamento continua valendo
    return e;
  };
  S.conferirLog = async (ns) => {
    const l = ler(kL(ns), []);
    for (let i = 0; i < l.length; i++) {
      if (i && l[i].anterior !== l[i - 1].hash) return false;
      if ((await S.sha256(corpoLog(l[i]))) !== l[i].hash) return false;
    }
    return true;
  };

  g.SegDemo = S;
})(typeof window !== 'undefined' ? window : globalThis);
