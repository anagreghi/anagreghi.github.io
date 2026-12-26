/* Grão Norte — inicialização: proteção de rotas, tema, restauração e eventos globais */
(function () {
  'use strict';
  const G = window.GN, $ = G.$;
  $('#logo-svg').innerHTML = G.svgLogo();
  $('#pular').addEventListener('click', (e) => { e.preventDefault(); $('#app').focus(); });
  G.rotas.forEach((r) => {
    const s = r.re.source;
    if (/^\^\\\/admin/.test(s)) r.opts.admin = true;
    else if (/^\^\\\/(conta|checkout|pedido-confirmado|clube\\\/(area|gerenciar))/.test(s)) r.opts.auth = true;
  });
  // tema
  const TEMAS = { auto: 'automático', light: 'claro', dark: 'escuro' };
  const aplicarTema = () => {
    const t = G.ls.get('tema', 'auto');
    if (t === 'auto') document.documentElement.removeAttribute('data-tema'); else document.documentElement.setAttribute('data-tema', t);
    const b = $('#temaBtn'); b.setAttribute('aria-label', `Tema: ${TEMAS[t]}. Trocar tema`); b.title = `Tema ${TEMAS[t]}`;
    b.dataset.tema = t;
  };
  $('#temaBtn').addEventListener('click', () => { const ord = ['auto', 'light', 'dark']; const t = G.ls.get('tema', 'auto'); G.ls.set('tema', ord[(ord.indexOf(t) + 1) % 3]); aplicarTema(); G.avisar('Tema ' + TEMAS[G.ls.get('tema')] + '.'); });
  aplicarTema();
  $('#carrinhoBtn').addEventListener('click', G.abrirCarrinho);
  $('#fechar-carrinho').addEventListener('click', () => $('#carrinho').close());
  $('#carrinho').addEventListener('click', (e) => { if (e.target.id === 'carrinho') e.target.close(); });
  $('#restaurar').addEventListener('click', async () => {
    if (!(await G.confirmar('Restaurar dados da demonstração?', 'Contas criadas, pedidos, carrinhos e assinaturas voltam ao estado inicial. Você sai da conta.', 'Restaurar', true))) return;
    await G.restaurar();
    G.avisar('Dados da demonstração restaurados.');
    G.ir('/');
  });
  window.addEventListener('hashchange', G.render);
  // sessão: atividade renova o prazo de 15 min; a cada 20 s confere se expirou (15 min parada ou 12 h no total)
  G.S.vigiar(G.tocarSessao, G.conferirSessao);
  G.pronto.then(() => { G.focarTitulo = false; G.render(); });
})();
