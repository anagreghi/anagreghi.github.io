/* Morada Serra — dados de exemplo (cidades, bairros e imóveis fictícios) */
window.MORADA_DADOS = (() => {
  // preço médio de venda por m² em cada bairro (base da estimativa do anúncio)
  const cidades = {
    'Vale das Araucárias': {
      'Centro Histórico': { m2: 7800, x: 200, y: 300 },
      'Jardim dos Pinhais': { m2: 9200, x: 135, y: 160 },
      'Alto da Neblina': { m2: 11500, x: 305, y: 130 },
      'Vila Ferroviária': { m2: 5600, x: 225, y: 445 },
    },
    'Pedra Azul da Serra': {
      'Mirante': { m2: 10400, x: 825, y: 125 },
      'Recanto das Águas': { m2: 8300, x: 620, y: 205 },
      'Bosque Sereno': { m2: 6900, x: 760, y: 262 },
    },
    'Campo Alto': {
      'Centro': { m2: 5200, x: 655, y: 455 },
      'Parque das Hortênsias': { m2: 6100, x: 805, y: 422 },
      'Colina Verde': { m2: 7400, x: 878, y: 535 },
    },
  };
  const tipos = ['apartamento', 'casa', 'sobrado', 'studio', 'cobertura', 'chalé'];
  const VA = 'Vale das Araucárias', PA = 'Pedra Azul da Serra', CA = 'Campo Alto';
  // [id, op, tipo, título, cidade, bairro, preço, área, quartos, banheiros, vagas, pet, mobiliado, condomínio, IPTU anual, x, y, anunciado, extras, descrição]
  const L = [
    ['MS-101', 'venda', 'apartamento', 'Apartamento com vista para o vale', VA, 'Centro Histórico', 640000, 78, 2, 2, 1, 1, 0, 720, 2400, 205, 290, '2026-12-18', ['Varanda', 'Elevador', 'Portaria 24h'], 'Sala integrada à varanda com vista para o vale, cozinha planejada e suíte com closet. A duas quadras da praça da matriz.'],
    ['MS-102', 'venda', 'casa', 'Casa térrea com quintal e pomar', VA, 'Jardim dos Pinhais', 1480000, 160, 3, 2, 2, 1, 0, 0, 4200, 118, 172, '2026-11-30', ['Pomar', 'Churrasqueira', 'Lareira'], 'Casa térrea em terreno de 600 m² com pomar formado, varanda coberta e lareira na sala de estar.'],
    ['MS-103', 'venda', 'cobertura', 'Cobertura duplex com lareira', VA, 'Alto da Neblina', 2650000, 210, 4, 4, 3, 1, 1, 1850, 9800, 312, 118, '2026-12-10', ['Lareira', 'Terraço', 'Spa', 'Elevador'], 'Duplex no ponto mais alto do bairro, terraço com spa aquecido, lareira e entrega mobiliada por marcenaria local.'],
    ['MS-104', 'aluguel', 'apartamento', 'Apartamento compacto perto da estação', VA, 'Vila Ferroviária', 1650, 48, 1, 1, 0, 0, 1, 380, 720, 232, 440, '2026-12-20', ['Mobiliado', 'Bicicletário'], 'Prático e iluminado, a cinco minutos a pé da antiga estação, com móveis novos e armários embutidos.'],
    ['MS-105', 'aluguel', 'casa', 'Casa de vila restaurada', VA, 'Centro Histórico', 2900, 95, 2, 1, 1, 1, 0, 0, 1500, 183, 322, '2026-12-05', ['Quintal', 'Piso de madeira'], 'Casa geminada de 1938 restaurada, com piso de peroba original, quintal com jabuticabeira e vaga coberta.'],
    ['MS-106', 'venda', 'sobrado', 'Sobrado com ateliê e jardim de inverno', VA, 'Jardim dos Pinhais', 1690000, 185, 3, 3, 2, 1, 0, 0, 5100, 152, 142, '2026-10-28', ['Ateliê', 'Jardim de inverno', 'Aquecimento solar'], 'Três suítes, ateliê com claraboia no pavimento superior e jardim de inverno que integra sala e cozinha.'],
    ['MS-107', 'venda', 'studio', 'Studio no casarão reformado', VA, 'Centro Histórico', 298000, 34, 1, 1, 0, 0, 1, 410, 960, 222, 306, '2026-12-14', ['Mobiliado', 'Pé-direito alto'], 'Studio com pé-direito de 4 metros em casarão tombado, entregue mobiliado. Ótimo para morar ou alugar.'],
    ['MS-108', 'aluguel', 'apartamento', 'Apartamento com varanda gourmet', VA, 'Alto da Neblina', 5200, 112, 3, 2, 2, 1, 0, 1100, 3600, 284, 148, '2026-11-22', ['Varanda gourmet', 'Piscina aquecida', 'Academia'], 'Varanda gourmet com churrasqueira, três dormitórios e condomínio com piscina aquecida e academia.'],
    ['MS-109', 'venda', 'chalé', 'Chalé de madeira entre araucárias', PA, 'Bosque Sereno', 980000, 120, 2, 2, 2, 1, 1, 450, 2800, 772, 248, '2026-12-01', ['Lareira', 'Deck', 'Condomínio fechado'], 'Chalé em madeira tratada com deck suspenso entre araucárias, lareira e mezanino. Condomínio com trilhas.'],
    ['MS-110', 'aluguel', 'chalé', 'Chalé mobiliado para temporada longa', PA, 'Mirante', 3400, 70, 1, 1, 1, 1, 1, 300, 1200, 832, 108, '2026-12-16', ['Mobiliado', 'Lareira', 'Vista da serra'], 'Chalé aconchegante com banheira, lareira e janela panorâmica para a serra. Contratos a partir de 12 meses.'],
    ['MS-111', 'venda', 'casa', 'Casa de pedra com vista da serra', PA, 'Mirante', 2380000, 240, 4, 3, 3, 1, 0, 0, 8600, 806, 138, '2026-11-12', ['Lareira', 'Adega', 'Vista da serra', 'Horta'], 'Construída em pedra da região, com adega, lareira dupla e vista desimpedida para o pico da Pedra Azul.'],
    ['MS-112', 'venda', 'apartamento', 'Apartamento à beira do lago', PA, 'Recanto das Águas', 720000, 86, 2, 2, 1, 0, 0, 650, 2300, 612, 190, '2026-12-08', ['Vista do lago', 'Elevador', 'Salão de festas'], 'Dois dormitórios com vista para o lago, cozinha americana e prédio com salão de festas e deck.'],
    ['MS-113', 'aluguel', 'apartamento', 'Garden com quintal privativo', PA, 'Recanto das Águas', 3800, 92, 2, 2, 1, 1, 0, 690, 1900, 642, 218, '2026-12-03', ['Quintal privativo', 'Pet place'], 'Térreo com quintal privativo de 40 m², ideal para quem tem pet. Condomínio com pet place e bicicletário.'],
    ['MS-114', 'venda', 'sobrado', 'Sobrado em condomínio com trilha', PA, 'Bosque Sereno', 1250000, 175, 3, 3, 2, 1, 0, 780, 3900, 744, 274, '2026-10-20', ['Condomínio fechado', 'Trilha', 'Churrasqueira'], 'Sobrado com três suítes em condomínio com trilha ecológica, portaria e área de lazer com fogo de chão.'],
    ['MS-115', 'aluguel', 'studio', 'Studio mobiliado com coworking', PA, 'Recanto das Águas', 1900, 30, 1, 1, 0, 0, 1, 450, 600, 598, 212, '2026-12-19', ['Mobiliado', 'Coworking', 'Lavanderia'], 'Studio completo para morar e trabalhar, com coworking e lavanderia compartilhada no térreo.'],
    ['MS-116', 'venda', 'cobertura', 'Cobertura com terraço panorâmico', PA, 'Mirante', 1990000, 168, 3, 3, 2, 0, 1, 1500, 7200, 848, 144, '2026-11-26', ['Terraço', 'Vista da serra', 'Mobiliado'], 'Terraço de 60 m² com vista de 270 graus, cozinha gourmet e três suítes, entregue mobiliada.'],
    ['MS-117', 'venda', 'casa', 'Casa térrea acessível', CA, 'Centro', 560000, 120, 3, 2, 2, 1, 0, 0, 1800, 656, 444, '2026-12-12', ['Acessível', 'Quintal'], 'Toda térrea, com portas largas, banheiro adaptado e rampa de acesso. Perto do posto de saúde e do mercado.'],
    ['MS-118', 'aluguel', 'casa', 'Casa com edícula e horta', CA, 'Parque das Hortênsias', 2600, 140, 3, 2, 3, 1, 0, 0, 1400, 788, 410, '2026-11-18', ['Edícula', 'Horta', 'Quintal'], 'Casa ampla com edícula para escritório, horta montada e garagem para três carros.'],
    ['MS-119', 'venda', 'apartamento', 'Apartamento novo com lazer completo', CA, 'Centro', 365000, 64, 2, 1, 1, 1, 0, 420, 1100, 672, 468, '2026-12-21', ['Piscina', 'Playground', 'Elevador'], 'Primeira locação em prédio com piscina, playground e salão de jogos. Aceita financiamento.'],
    ['MS-120', 'venda', 'sobrado', 'Sobrado geminado com garagem dupla', CA, 'Parque das Hortênsias', 690000, 118, 3, 2, 2, 1, 0, 0, 1900, 818, 436, '2026-11-05', ['Garagem dupla', 'Churrasqueira'], 'Sobrado com suíte, área gourmet nos fundos e garagem dupla coberta, em rua tranquila.'],
    ['MS-121', 'aluguel', 'apartamento', 'Apartamento térreo perto do mercado', CA, 'Centro', 1350, 55, 2, 1, 1, 1, 0, 280, 540, 638, 472, '2026-12-09', ['Térreo', 'Portaria'], 'Térreo de fácil acesso, a uma quadra do mercado municipal, com vaga demarcada.'],
    ['MS-122', 'venda', 'casa', 'Casa de campo com lago e pomar', CA, 'Colina Verde', 1850000, 320, 5, 4, 4, 1, 0, 0, 4800, 886, 522, '2026-10-15', ['Lago', 'Pomar', 'Lareira', 'Casa de hóspedes'], 'Propriedade de 5.000 m² com lago, pomar, casa de hóspedes e lareira. A dez minutos do centro.'],
    ['MS-123', 'aluguel', 'sobrado', 'Sobrado mobiliado em rua arborizada', CA, 'Colina Verde', 3900, 150, 3, 3, 2, 0, 1, 0, 1700, 868, 548, '2026-11-28', ['Mobiliado', 'Varanda'], 'Totalmente mobiliado e equipado, com varanda voltada para a mata e escritório no mezanino.'],
    ['MS-124', 'aluguel', 'cobertura', 'Cobertura com jacuzzi e churrasqueira', VA, 'Alto da Neblina', 8900, 180, 3, 3, 3, 1, 1, 1700, 6400, 328, 142, '2026-12-17', ['Jacuzzi', 'Churrasqueira', 'Mobiliado', 'Elevador'], 'Cobertura mobiliada com jacuzzi no terraço, churrasqueira e três vagas. Vista para a neblina da manhã.'],
  ];
  const imoveis = L.map((r) => ({
    id: r[0], op: r[1], tipo: r[2], titulo: r[3], cidade: r[4], bairro: r[5], preco: r[6], area: r[7],
    quartos: r[8], banheiros: r[9], vagas: r[10], pet: !!r[11], mobiliado: !!r[12], condominio: r[13], iptuAnual: r[14],
    x: r[15], y: r[16], desde: r[17], extras: r[18], desc: r[19], oculto: false,
  }));
  return { cidades, tipos, imoveis };
})();
