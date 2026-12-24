/* Grão Norte — dados de exemplo (marca fictícia). Tudo aqui é inventado para o demo. */
window.GN_DADOS = (function () {
  const v = (id, rotulo, preco, estoque) => ({ id, rotulo, preco, estoque });
  const cafes = [
    { id: 'alvorada', nome: 'Alvorada Amarela', tipo: 'cafe', origem: 'Sul de Minas', regiao: 'Sudeste', torra: 'media', processo: 'Natural', variedade: 'Bourbon Amarelo', altitude: '1.150 m', pontos: 86, cor: '#e0a526', notas: ['caramelo', 'laranja', 'chocolate ao leite'],
      descricao: 'Lote colhido no pico da maturação e seco em terreiro suspenso. Doce, redondo e fácil de gostar — o café que a gente serve para quem está começando.',
      variantes: [v('250', '250 g', 49.9, 24), v('500', '500 g', 89.9, 12), v('1000', '1 kg', 164.9, 6)] },
    { id: 'chapada', nome: 'Chapada Lavada', tipo: 'cafe', origem: 'Chapada Diamantina', regiao: 'Nordeste', torra: 'clara', processo: 'Lavado', variedade: 'Catuaí Vermelho', altitude: '1.250 m', pontos: 88, cor: '#d9534f', notas: ['frutas vermelhas', 'hibisco', 'acidez cítrica'],
      descricao: 'Acidez brilhante e corpo leve. Brilha no coador cônico com água a 92 °C e moagem média-fina.',
      variantes: [v('250', '250 g', 62.9, 15), v('500', '500 g', 114.9, 8), v('1000', '1 kg', 209.9, 3)] },
    { id: 'cerrado', nome: 'Cerrado Noturno', tipo: 'cafe', origem: 'Cerrado Mineiro', regiao: 'Sudeste', torra: 'escura', processo: 'Natural', variedade: 'Mundo Novo', altitude: '1.000 m', pontos: 84, cor: '#5b3a29', notas: ['cacau amargo', 'castanhas', 'melaço'],
      descricao: 'Corpo denso e final longo. Feito para quem gosta de café forte sem amargor queimado — excelente com leite.',
      variantes: [v('250', '250 g', 42.9, 30), v('500', '500 g', 79.9, 18), v('1000', '1 kg', 149.9, 10)] },
    { id: 'mogiana', nome: 'Mogiana Doce', tipo: 'cafe', origem: 'Alta Mogiana', regiao: 'Sudeste', torra: 'media', processo: 'Cereja descascado', variedade: 'Catuaí Amarelo', altitude: '1.100 m', pontos: 85, cor: '#c47a3a', notas: ['rapadura', 'avelã', 'baunilha'],
      descricao: 'Equilibrado do primeiro ao último gole. Funciona em qualquer método, da prensa à cafeteira italiana.',
      variantes: [v('250', '250 g', 46.9, 20), v('500', '500 g', 85.9, 10), v('1000', '1 kg', 159.9, 5)] },
    { id: 'caparao', nome: 'Caparaó Floral', tipo: 'cafe', origem: 'Caparaó', regiao: 'Sudeste', torra: 'clara', processo: 'Fermentado', variedade: 'Arara', altitude: '1.300 m', pontos: 89, cor: '#8e6bbf', notas: ['jasmim', 'pêssego', 'mel'],
      descricao: 'Microlote de fermentação controlada por 72 horas. Aroma floral intenso e doçura de fruta em calda.',
      variantes: [v('250', '250 g', 74.9, 9), v('500', '500 g', 139.9, 4), v('1000', '1 kg', 259.9, 0)] },
    { id: 'rondonia', nome: 'Matas Amazônicas', tipo: 'cafe', origem: 'Matas de Rondônia', regiao: 'Norte', torra: 'media', processo: 'Natural', variedade: 'Canéfora (robustas amazônicos)', altitude: '300 m', pontos: 84, cor: '#2f7d5b', notas: ['ameixa', 'especiarias', 'corpo alto'],
      descricao: 'Canéfora especial cultivado por famílias indígenas e ribeirinhas. Encorpado, com doçura de fruta escura.',
      variantes: [v('250', '250 g', 52.9, 14), v('500', '500 g', 97.9, 7), v('1000', '1 kg', 179.9, 4)] },
    { id: 'espresso', nome: 'Blend Espresso da Casa', tipo: 'cafe', origem: 'Sul de Minas + Cerrado', regiao: 'Sudeste', torra: 'escura', processo: 'Natural', variedade: 'Blend', altitude: '1.000–1.200 m', pontos: 83, cor: '#7a4a2a', notas: ['chocolate', 'nozes', 'crema espessa'],
      descricao: 'Pensado para máquina de espresso: crema persistente e doçura que aguenta leite vaporizado.',
      variantes: [v('250', '250 g', 44.9, 40), v('500', '500 g', 82.9, 22), v('1000', '1 kg', 154.9, 12)] },
    { id: 'sereno', nome: 'Sereno Descafeinado', tipo: 'cafe', origem: 'Sul de Minas', regiao: 'Sudeste', torra: 'media', processo: 'Descafeinado por água', variedade: 'Catuaí', altitude: '1.100 m', pontos: 82, cor: '#5d7f99', notas: ['biscoito', 'mel', 'leve'],
      descricao: 'Descafeinado sem solventes químicos, só água. Para a xícara das 22h sem culpa.',
      variantes: [v('250', '250 g', 54.9, 10), v('500', '500 g', 99.9, 5), v('1000', '1 kg', 184.9, 2)] },
  ];
  const acess = [
    { id: 'coador', nome: 'Coador Cônico de Cerâmica', tipo: 'acessorio', categoria: 'Preparo', cor: '#e8dccb', descricao: 'Cerâmica esmaltada que segura a temperatura. Usa filtro de papel cônico.',
      variantes: [v('01', 'Tamanho 01 (1–2 xícaras)', 89.9, 8), v('02', 'Tamanho 02 (2–4 xícaras)', 109.9, 6)] },
    { id: 'moedor', nome: 'Moedor Manual de Mós Cônicas', tipo: 'acessorio', categoria: 'Moagem', cor: '#9aa3a8', descricao: 'Mós de aço inox com 30 regulagens, do espresso à prensa. Corpo de alumínio.',
      variantes: [v('un', 'Unidade', 329.9, 5)] },
    { id: 'balanca', nome: 'Balança com Cronômetro', tipo: 'acessorio', categoria: 'Medição', cor: '#2b2b2b', descricao: 'Precisão de 0,1 g e cronômetro embutido para acertar a receita toda vez.',
      variantes: [v('un', 'Unidade', 189.9, 7)] },
    { id: 'prensa', nome: 'Prensa Francesa de Vidro', tipo: 'acessorio', categoria: 'Preparo', cor: '#b07d4f', descricao: 'Vidro borossilicato e filtro de malha dupla. Café encorpado em 4 minutos.',
      variantes: [v('350', '350 ml', 119.9, 9), v('600', '600 ml', 149.9, 0)] },
  ];
  const nomes = ['Marina C.', 'Rafael N.', 'Beatriz L.', 'Tiago A.', 'Helena P.', 'Júlio M.', 'Carla S.', 'Otávio R.'];
  const textos = [
    [5, 'Chegou fresquinho, data de torra de dois dias antes. Virou o café da casa.'],
    [5, 'As notas da embalagem aparecem mesmo na xícara. Impressionada.'],
    [4, 'Muito bom no coado; na prensa achei um pouco leve, mas gostei.'],
    [5, 'Embalagem com válvula e etiqueta com receita. Capricho total.'],
    [4, 'Ótimo custo-benefício para um especial. Vou recomprar.'],
    [3, 'Bom, mas eu prefiro torras mais escuras. Questão de gosto.'],
  ];
  const produtos = cafes.concat(acess).map((p, i) => {
    const n = 2 + (i % 3);
    p.avaliacoes = Array.from({ length: n }, (_, k) => { const t = textos[(i + k * 2) % textos.length]; return { autor: nomes[(i + k) % nomes.length], nota: t[0], texto: t[1], data: new Date(Date.now() - (k * 9 + i + 3) * 864e5).toISOString() }; });
    p.ativo = true;
    return p;
  });

  const ceps = {
    '01310100': { rua: 'Avenida Paulista', bairro: 'Bela Vista', cidade: 'São Paulo', uf: 'SP' },
    '04538132': { rua: 'Avenida Brigadeiro Faria Lima', bairro: 'Itaim Bibi', cidade: 'São Paulo', uf: 'SP' },
    '13010111': { rua: 'Rua Barão de Jaguara', bairro: 'Centro', cidade: 'Campinas', uf: 'SP' },
    '20040020': { rua: 'Avenida Rio Branco', bairro: 'Centro', cidade: 'Rio de Janeiro', uf: 'RJ' },
    '30130010': { rua: 'Avenida Afonso Pena', bairro: 'Centro', cidade: 'Belo Horizonte', uf: 'MG' },
    '40020000': { rua: 'Avenida Sete de Setembro', bairro: 'Centro', cidade: 'Salvador', uf: 'BA' },
    '50030230': { rua: 'Rua do Bom Jesus', bairro: 'Recife Antigo', cidade: 'Recife', uf: 'PE' },
    '69005070': { rua: 'Avenida Eduardo Ribeiro', bairro: 'Centro', cidade: 'Manaus', uf: 'AM' },
    '70040010': { rua: 'Esplanada dos Ministérios', bairro: 'Zona Cívico-Administrativa', cidade: 'Brasília', uf: 'DF' },
    '80010010': { rua: 'Rua XV de Novembro', bairro: 'Centro', cidade: 'Curitiba', uf: 'PR' },
    '90010150': { rua: 'Rua dos Andradas', bairro: 'Centro Histórico', cidade: 'Porto Alegre', uf: 'RS' },
  };
  // Frete por faixa do primeiro dígito do CEP
  const faixas = [
    { de: 0, ate: 1, nome: 'São Paulo', eco: [14.9, 5], exp: [24.9, 2] },
    { de: 2, ate: 3, nome: 'RJ, ES e MG', eco: [19.9, 6], exp: [32.9, 3] },
    { de: 4, ate: 6, nome: 'Nordeste e Norte', eco: [29.9, 10], exp: [49.9, 4] },
    { de: 7, ate: 7, nome: 'Centro-Oeste', eco: [24.9, 8], exp: [39.9, 3] },
    { de: 8, ate: 9, nome: 'Sul', eco: [22.9, 7], exp: [36.9, 3] },
  ];
  const cupons = {
    BEMVINDO10: { tipo: 'pct', valor: 10, minimo: 80, desc: '10% de desconto em compras a partir de R$ 80' },
    FRETEGRATIS: { tipo: 'frete', minimo: 120, desc: 'frete econômico grátis em compras a partir de R$ 120' },
    ASSINANTE15: { tipo: 'pct', valor: 15, minimo: 0, assinante: true, desc: '15% de desconto exclusivo para assinantes do clube' },
  };
  const planos = {
    mensal: { id: 'mensal', nome: 'Mensal', meses: 1, mensal: 79.9, desconto: 0, resumo: 'Cobrança todo mês, cancele quando quiser.' },
    trimestral: { id: 'trimestral', nome: 'Trimestral', meses: 3, mensal: 71.9, desconto: 10, resumo: '10% de desconto, cobrança a cada 3 meses.' },
    anual: { id: 'anual', nome: 'Anual', meses: 12, mensal: 63.9, desconto: 20, resumo: '20% de desconto, cobrança uma vez por ano.' },
  };
  const cafeDoMes = {
    nome: 'Geada de Inverno', origem: 'Serra da Mantiqueira', produtor: 'Sítio Pedra Branca (fictício)', processo: 'Natural com secagem lenta à sombra', altitude: '1.400 m',
    notas: ['tangerina', 'melado de cana', 'cacau'],
    texto: 'Colhido depois das primeiras geadas, quando os grãos amadurecem devagar e concentram açúcar. A secagem à sombra por 28 dias deixou um café doce, com acidez de tangerina e final de cacau. Rendeu só 18 sacas — todas vieram para o clube.',
    receita: 'Coador cônico: 15 g de café, 250 ml de água a 93 °C, moagem média-fina, 2 min 45 s de extração.',
  };
  const receitas = [
    { metodo: 'Coador cônico', proporcao: '1:16', passos: ['Escalde o filtro e descarte a água.', '15 g de café em moagem média-fina.', 'Pré-infusão com 40 ml por 30 s.', 'Despeje em espiral até 250 ml, terminando em 2:45.'] },
    { metodo: 'Prensa francesa', proporcao: '1:15', passos: ['30 g de café em moagem grossa.', '450 ml de água a 94 °C.', 'Mexa, tampe e espere 4 minutos.', 'Quebre a crosta, retire a espuma e prense devagar.'] },
    { metodo: 'Cafeteira italiana (moka)', proporcao: '1:7', passos: ['Água quente até a válvula.', 'Moagem fina, sem compactar.', 'Fogo baixo, tampa aberta.', 'Tire do fogo quando o fluxo ficar claro.'] },
    { metodo: 'Cold brew', proporcao: '1:8', passos: ['100 g de café em moagem grossa.', '800 ml de água filtrada fria.', '16 horas na geladeira.', 'Coe duas vezes e sirva com gelo.'] },
  ];
  const moagens = [
    { id: 'grao', rotulo: 'Em grão' }, { id: 'grossa', rotulo: 'Grossa (prensa)' }, { id: 'media', rotulo: 'Média (coado)' }, { id: 'fina', rotulo: 'Fina (espresso/moka)' },
  ];
  const clientesSeed = [
    { nome: 'Marina Costa', email: 'marina@exemplo.demo', cpf: '52998224725', tel: '11987654321', cep: '01310100', num: '1200' },
    { nome: 'Rafael Nogueira', email: 'rafael@exemplo.demo', cpf: '11144477735', tel: '21991234567', cep: '20040020', num: '45' },
    { nome: 'Beatriz Lima', email: 'beatriz@exemplo.demo', cpf: '39053344705', tel: '31988887777', cep: '30130010', num: '800' },
    { nome: 'Tiago Andrade', email: 'tiago@exemplo.demo', cpf: '15350946056', tel: '41999990000', cep: '80010010', num: '312' },
  ];
  return { produtos, ceps, faixas, cupons, planos, cafeDoMes, receitas, moagens, clientesSeed,
    admin: { email: 'admin@graonorte.demo', senha: 'mochila-abacate-quintal-onda', nome: 'Admin Grão Norte' }, senhaClientes: 'vela-folha-sereno-jangada',
    // Hash PBKDF2-SHA256 (600.000 iterações) das senhas de demonstração acima, calculados uma vez com
    // ../comum/seguranca.js (SegDemo.gerarHash) para a primeira carga não travar o navegador.
    // Se trocar uma senha de demonstração, gere o hash de novo e suba CRED_VERSAO em core.js.
    credenciais: {
      admin: { alg: 'pbkdf2-sha256', it: 600000, salt: '9ecf9e7eeab212b0e691d4e933904af7', hash: 'd943836e1197b82912e6e8a6019b4bed3e403fbc64f74f9b70c5354e406c1457' },
      clientes: [
        { alg: 'pbkdf2-sha256', it: 600000, salt: '64404409dfc5c84fe013f09f7b0ff581', hash: '6f2fba8b0c966f5ba9af0dbba613ab58307d906eb431de93f561ac3feaa3870c' },
        { alg: 'pbkdf2-sha256', it: 600000, salt: '8c90c421281b1a09626b44b6beee1a4d', hash: '31ad8b75502180a01a9e97e73e2787ad9fedfdfa605f61a3e1957bdc57f06bf7' },
        { alg: 'pbkdf2-sha256', it: 600000, salt: '41c3919a97dae288f4ad4a16b2a6feb4', hash: '31ee325468b5778c768b8371695dfe1040344d42e1e6e17fc59679a7e9add62b' },
        { alg: 'pbkdf2-sha256', it: 600000, salt: '078b7b1d5feb8bb14f3788be4484e1c6', hash: '15cd7a68b33aefa8fe226e6653e9af98017cae2b400ec2004763c95c82f306b0' },
      ],
    } };
})();
