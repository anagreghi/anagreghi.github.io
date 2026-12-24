/* Morada Serra — fotos ilustradas geradas por código (SVG inline, sem ids internos) */
window.MoradaFotos = (() => {
  function hashStr(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const pick = (r, a) => a[Math.floor(r() * a.length)];
  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const PAREDES = ['#efe4cf', '#dbe6d6', '#f2d8c8', '#dde3ec', '#f1e9d6', '#d4ddd1', '#eadbd3'];
  const ACENTOS = ['#c8643b', '#2f6b55', '#3d5f91', '#b8893a', '#8b4f6b', '#4d7c8a', '#a6513a'];
  const CEUS = ['#bcdcef', '#f6d9b8', '#cfe5ea', '#e3d6ef', '#d5e8f3'];
  const MADEIRA = ['#9b6a43', '#b07d52', '#7d5236', '#c49a6c'];
  const svg = (inner, label, bg) => `<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true" focusable="false"'} preserveAspectRatio="xMidYMid slice"><rect width="400" height="260" fill="${bg}"/>${inner}</svg>`;
  const montanhas = (r, y) => `<polygon points="0,${y} 70,${y - 70 - r() * 30} 140,${y - 20} 220,${y - 95 - r() * 25} 300,${y - 30} 360,${y - 80} 400,${y - 40} 400,${y} " fill="#7f9c8c" opacity=".55"/><polygon points="0,${y} 90,${y - 40} 170,${y - 10} 260,${y - 55} 340,${y - 15} 400,${y - 35} 400,${y}" fill="#5d7f6c" opacity=".7"/>`;
  const pinheiro = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="0" width="6" height="16" fill="#6b4a30"/><polygon points="0,-46 -16,-14 -8,-14 -20,6 20,6 8,-14 16,-14" fill="#2f5e45"/></g>`;
  const arbusto = (x, y, c) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}"/><circle cx="${x + 14}" cy="${y + 3}" r="10" fill="${c}"/>`;
  const janela = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="#cfe6f2" stroke="${c}" stroke-width="3"/><line x1="${x + w / 2}" y1="${y}" x2="${x + w / 2}" y2="${y + h}" stroke="${c}" stroke-width="2"/>`;

  function fachada(im, r) {
    const ceu = pick(r, CEUS), par = pick(r, PAREDES), ac = pick(r, ACENTOS), m = pick(r, MADEIRA);
    let g = montanhas(r, 200) + `<rect y="200" width="400" height="60" fill="#8fb27b"/><rect x="0" y="232" width="400" height="28" fill="#c9bca5"/>`;
    const t = im.tipo;
    if (t === 'casa') {
      g += `<rect x="110" y="120" width="180" height="90" fill="${par}"/><polygon points="96,124 200,62 304,124" fill="${ac}"/>` + janela(130, 140, 40, 34, m) + janela(230, 140, 40, 34, m) + `<rect x="184" y="150" width="32" height="60" rx="3" fill="${m}"/><circle cx="210" cy="182" r="2.5" fill="#f3d27a"/>` + arbusto(80, 205, '#4f8a5b') + arbusto(300, 205, '#5c9a63') + pinheiro(48, 190, 1);
    } else if (t === 'sobrado') {
      g += `<rect x="120" y="70" width="160" height="140" fill="${par}"/><polygon points="108,74 200,30 292,74" fill="${ac}"/>` + janela(138, 88, 40, 32, m) + janela(222, 88, 40, 32, m) + `<rect x="120" y="134" width="160" height="6" fill="${m}"/>` + janela(138, 152, 40, 32, m) + `<rect x="214" y="156" width="58" height="54" fill="#d9d4c8" stroke="${m}" stroke-width="3"/><line x1="214" y1="170" x2="272" y2="170" stroke="${m}"/><line x1="214" y1="184" x2="272" y2="184" stroke="${m}"/><line x1="214" y1="198" x2="272" y2="198" stroke="${m}"/>` + arbusto(86, 205, '#4f8a5b') + pinheiro(330, 195, 1.1);
    } else if (t === 'chalé') {
      g += pinheiro(60, 190, 1.4) + pinheiro(345, 192, 1.3) + pinheiro(300, 186, .9) + `<polygon points="120,212 200,52 280,212" fill="${m}"/><polygon points="140,212 200,92 260,212" fill="${pick(r, MADEIRA)}" opacity=".85"/>`;
      for (let i = 0; i < 6; i++) g += `<line x1="${150 + i * 2}" y1="${200 - i * 18}" x2="${250 - i * 2}" y2="${200 - i * 18}" stroke="#5a3a24" stroke-width="1.5" opacity=".5"/>`;
      g += `<polygon points="200,104 176,152 224,152" fill="#cfe6f2" stroke="#5a3a24" stroke-width="3"/><rect x="186" y="170" width="28" height="42" fill="${ac}"/><rect x="110" y="208" width="180" height="8" fill="#5a3a24"/>`;
    } else {
      const andares = t === 'studio' ? 3 : t === 'cobertura' ? 7 : 5 + Math.floor(r() * 2);
      const h = andares * 26 + 14, y0 = 212 - h, x0 = t === 'studio' ? 100 : 130, w = t === 'studio' ? 200 : 140;
      g += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" fill="${par}" stroke="#00000022"/>`;
      if (t === 'studio') g += `<rect x="${x0 - 6}" y="${y0 - 10}" width="${w + 12}" height="12" fill="${ac}"/>`;
      const cols = Math.floor(w / 34);
      for (let a = 0; a < andares; a++) for (let c = 0; c < cols; c++) {
        const wx = x0 + 12 + c * ((w - 24) / cols), wy = y0 + 12 + a * 26;
        g += t === 'studio' ? `<path d="M${wx} ${wy + 18} v-10 a8 8 0 0 1 16 0 v10z" fill="#cfe6f2" stroke="${m}" stroke-width="2"/>` : `<rect x="${wx}" y="${wy}" width="${(w - 24) / cols - 8}" height="15" fill="${r() > .3 ? '#cfe6f2' : '#f6dc8f'}"/>`;
      }
      if (t === 'cobertura') g += `<rect x="${x0 - 8}" y="${y0 - 6}" width="${w + 16}" height="6" fill="${ac}"/>` + arbusto(x0 + 10, y0 - 12, '#4f8a5b') + arbusto(x0 + w - 30, y0 - 12, '#5c9a63');
      g += `<rect x="${x0 + w / 2 - 16}" y="186" width="32" height="26" fill="${ac}"/>` + pinheiro(70, 196, 1.1) + arbusto(320, 205, '#4f8a5b');
    }
    return { g, bg: ceu };
  }
  function sala(r) {
    const par = pick(r, PAREDES), ac = pick(r, ACENTOS), m = pick(r, MADEIRA);
    return { bg: par, g: `<rect y="196" width="400" height="64" fill="${m}"/><rect x="40" y="40" width="130" height="100" fill="#bcdcef" stroke="#fff" stroke-width="6"/><polygon points="40,140 70,96 92,118 122,78 170,128 170,140" fill="#6f907d"/><line x1="105" y1="40" x2="105" y2="140" stroke="#fff" stroke-width="4"/><ellipse cx="230" cy="232" rx="140" ry="18" fill="${pick(r, ACENTOS)}" opacity=".35"/><rect x="170" y="150" width="170" height="54" rx="12" fill="${ac}"/><rect x="160" y="130" width="190" height="34" rx="12" fill="${ac}" opacity=".85"/><rect x="180" y="204" width="8" height="12" fill="#3b2a1e"/><rect x="322" y="204" width="8" height="12" fill="#3b2a1e"/><rect x="360" y="100" width="4" height="96" fill="#3b2a1e"/><path d="M346 100 h32 l-8 -26 h-16z" fill="#f3d27a"/><rect x="24" y="168" width="34" height="36" fill="#c49a6c"/><circle cx="41" cy="152" r="20" fill="#4f8a5b"/><circle cx="28" cy="160" r="13" fill="#5c9a63"/>` };
  }
  function cozinha(r) {
    const par = pick(r, PAREDES), ac = pick(r, ACENTOS), m = pick(r, MADEIRA);
    let g = `<rect y="206" width="400" height="54" fill="#d6cbb8"/><rect x="30" y="40" width="340" height="56" fill="${ac}"/>`;
    for (let i = 0; i < 5; i++) g += `<line x1="${30 + i * 68}" y1="40" x2="${30 + i * 68}" y2="96" stroke="#00000033" stroke-width="2"/>`;
    g += `<rect x="30" y="140" width="340" height="66" fill="${m}"/><rect x="24" y="132" width="352" height="10" fill="#e8e4dc"/><rect x="170" y="116" width="60" height="16" fill="#2a2a2a" opacity=".8"/>`;
    for (let i = 0; i < 4; i++) g += `<line x1="${110 + i * 60}" y1="0" x2="${110 + i * 60}" y2="${i % 2 ? 20 : 14}" stroke="#333"/>`;
    g += `<path d="M98 14 h24 l-4 14 h-16z M218 20 h24 l-4 14 h-16z" fill="#f3d27a"/><rect x="300" y="110" width="20" height="22" rx="4" fill="${pick(r, ACENTOS)}"/><circle cx="68" cy="122" r="9" fill="#4f8a5b"/><rect x="62" y="122" width="12" height="10" fill="#c8643b"/>`;
    for (let i = 0; i < 4; i++) g += `<rect x="${44 + i * 84}" y="160" width="62" height="34" fill="none" stroke="#00000030" stroke-width="2"/>`;
    return { bg: par, g };
  }
  function quarto(r) {
    const par = pick(r, PAREDES), ac = pick(r, ACENTOS), m = pick(r, MADEIRA);
    return { bg: par, g: `<rect y="200" width="400" height="60" fill="${m}"/><rect x="110" y="96" width="180" height="64" rx="10" fill="${pick(r, MADEIRA)}"/><rect x="96" y="150" width="208" height="58" rx="8" fill="#f7f4ee"/><rect x="96" y="176" width="208" height="34" rx="6" fill="${ac}"/><rect x="122" y="134" width="64" height="24" rx="10" fill="#fff"/><rect x="214" y="134" width="64" height="24" rx="10" fill="#fff"/><rect x="316" y="160" width="46" height="44" fill="${m}"/><path d="M326 160 l6 -28 h16 l6 28z" fill="#f3d27a"/><rect x="150" y="36" width="100" height="44" fill="#fff" stroke="${m}" stroke-width="4"/><polyline points="156,74 186,52 206,66 224,48 244,74" fill="none" stroke="${ac}" stroke-width="3"/><rect x="30" y="150" width="46" height="54" fill="${m}" opacity=".8"/>` };
  }
  function banheiro(r) {
    const ac = pick(r, ACENTOS);
    let g = '';
    for (let y = 0; y < 200; y += 24) for (let x = 0; x < 400; x += 24) g += `<rect x="${x + 1}" y="${y + 1}" width="22" height="22" fill="#ffffff" opacity="${(x + y) % 48 ? .35 : .55}"/>`;
    g += `<rect y="200" width="400" height="60" fill="#c9c3b8"/><rect x="60" y="40" width="96" height="72" rx="36" fill="#d8ecf3" stroke="#bfb8aa" stroke-width="4"/><rect x="50" y="136" width="116" height="66" fill="${ac}"/><rect x="44" y="128" width="128" height="10" fill="#f2f2f2"/><ellipse cx="108" cy="133" rx="26" ry="5" fill="#dfe8ec"/><rect x="230" y="30" width="130" height="172" fill="#d5ecf5" opacity=".6" stroke="#a6b5ba" stroke-width="3"/><circle cx="300" cy="54" r="10" fill="#bfb8aa"/><line x1="300" y1="30" x2="300" y2="44" stroke="#bfb8aa" stroke-width="4"/><circle cx="196" cy="170" r="12" fill="#4f8a5b"/>`;
    return { bg: pick(r, ['#bfd9d6', '#e3d5c8', '#cfd6e6', '#d9e3cf']), g };
  }
  function varanda(r) {
    let g = montanhas(r, 170) + `<rect y="170" width="400" height="90" fill="#b5916b"/><rect y="150" width="400" height="6" fill="#4a3a2c"/>`;
    for (let x = 10; x < 400; x += 22) g += `<rect x="${x}" y="150" width="4" height="40" fill="#4a3a2c"/>`;
    g += `<rect y="188" width="400" height="5" fill="#4a3a2c"/><rect x="120" y="196" width="60" height="10" rx="4" fill="${pick(r, ACENTOS)}"/><rect x="124" y="206" width="5" height="26" fill="#3b2a1e"/><rect x="171" y="206" width="5" height="26" fill="#3b2a1e"/><rect x="230" y="196" width="60" height="10" rx="4" fill="${pick(r, ACENTOS)}"/><rect x="234" y="206" width="5" height="26" fill="#3b2a1e"/><rect x="281" y="206" width="5" height="26" fill="#3b2a1e"/><rect x="40" y="200" width="30" height="34" fill="#c8643b"/><circle cx="55" cy="190" r="20" fill="#4f8a5b"/>` + pinheiro(350, 160, 1.2);
    return { bg: pick(r, CEUS), g };
  }
  const AMB = [['Fachada', null], ['Sala de estar', sala], ['Cozinha', cozinha], ['Quarto', quarto], ['Banheiro', banheiro], ['Varanda', varanda]];
  function legendas(im) { return AMB.filter((a, i) => !(i === 5 && im.area < 50)).slice(0, 5).map((a) => a[0]); }
  function foto(im, k = 0, comRotulo = false) {
    const nomes = legendas(im);
    const nome = nomes[k % nomes.length];
    const amb = AMB.find((a) => a[0] === nome);
    const r = rng(hashStr(im.id + ':' + k));
    const res = amb[1] ? amb[1](r) : fachada(im, r);
    return svg(res.g, comRotulo ? esc(`${nome} ilustrada do imóvel ${im.titulo}`) : '', res.bg);
  }
  return { foto, legendas, hashStr };
})();
