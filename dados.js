// =====================================================================
//  EDITE AQUI — todo o conteúdo do portfólio vem deste arquivo.
//  Itens marcados com "TODO" precisam ser trocados pelos seus dados.
// =====================================================================

const DADOS = {
  idioma: "pt-BR",
  // Textos fixos usados pelo script.js e pelo gerar.mjs.
  rotulos: { verOnline: "Ver online ↗", codigo: "Código ↗", fotoDe: "Foto de", maisProjetos: "Ver mais projetos" },
  nome: "Ana Paula Mourão Greghi",
  cargo: "Desenvolvedora Full Stack",
  resumo:
    "Engenheira de Software formada pela UTFPR. Construo APIs e interfaces web responsivas " +
    "com C#/.NET, JavaScript e PHP, do back-end à tela que o usuário vê.",

  // O que aparece no Google, nas respostas de IA e ao compartilhar o link.
  busca: {
    endereco: "https://greghiapm.github.io/",
    titulo: "Ana Paula Mourão Greghi | Desenvolvedora Full Stack em Piraju, SP",
    descricao:
      "Engenheira de Software formada pela UTFPR. Crio sites, lojas virtuais, painéis administrativos, " +
      "sistemas web e APIs com C#/.NET, PHP e JavaScript. Atendimento remoto.",
    cidade: "Piraju",
    estado: "SP",
  },

  foto: "assets/foto.jpg", // opcional: "assets/foto.jpg" (quadrada, ~400x400). Vazio = mostra as iniciais.
  curriculo: "", // opcional: "assets/curriculo.pdf"

  sobre: [
    "Sou desenvolvedora full stack, formada em Engenharia de Software pela UTFPR (2023). " +
      "Gosto de trabalhar nas duas pontas do sistema: desenhar APIs bem estruturadas e " +
      "construir interfaces responsivas, claras e fáceis de usar.",
    "Como desenvolvedora full stack, projetei e implementei APIs de integração entre front-end e " +
      "back-end e desenvolvi interfaces com C#, HTML, CSS e JavaScript. Também tenho experiência com " +
      "desenvolvimento mobile, metodologias ágeis e testes de software, em ambientes Windows e Linux.",
    "No TCC, desenvolvi uma aplicação web para a UTFPR em PHP com Laravel, explorando Realidade " +
      "Virtual e Inteligência Artificial. Na graduação, participei da liderança de diretórios " +
      "estudantis, o que fortaleceu minha organização e comunicação em equipe.",
  ],

  habilidades: {
    "Front-end": ["HTML", "CSS", "JavaScript", "Design responsivo"],
    "Back-end": ["C#", ".NET", "Blazor", "PHP", "Laravel", "APIs REST"],
    "Práticas": ["Metodologias ágeis", "Testes de software", "Desenvolvimento mobile"],
    "Ferramentas": ["Wix Headless", "Wix CMS", "Git", "GitHub", "Windows", "Linux"],
  },

  // "destaque: true" aparece primeiro; os outros ficam em "Ver mais projetos". "links" e "aviso" são opcionais.
  projetos: [
    {
      destaque: true,
      titulo: "Grão Norte · E-commerce completo com clube de assinatura",
      descricao: "Loja fictícia de cafés especiais com carrinho, frete por CEP, checkout simulado, clube de assinatura e painel de vendas.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "Hash routing"],
      demo: "projetos/cafe/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/cafe",
      imagem: "assets/cafe.svg",
    },
    {
      destaque: true,
      titulo: "Morada Serra · Site de imobiliária",
      descricao: "Imobiliária fictícia com busca por filtros, mapa, comparador, simulador de financiamento e agendamento de visita.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG"],
      demo: "projetos/morada-serra/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/morada-serra",
      imagem: "assets/morada-serra.svg",
    },
    {
      destaque: true,
      titulo: "Brasa & Massa · Cardápio digital e delivery",
      descricao: "Cardápio online de uma pizzaria fictícia: pizza meio a meio, taxa por bairro, pedido pelo WhatsApp e painel da cozinha.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Storage events", "SVG"],
      demo: "projetos/delivery/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/delivery",
      imagem: "assets/delivery.svg",
    },
    {
      destaque: true,
      titulo: "Acolher · Clínica com agendamento online",
      descricao: "Clínica de psicologia fictícia: o paciente agenda pelo site, sem horário duplicado, e a equipe acompanha tudo em um painel.",
      tecnologias: ["C#", ".NET 10", "Blazor WebAssembly", "ASP.NET Core", "EF Core", "xUnit", "Docker"],
      demo: "https://greghiapm.github.io/clinica-psicologia/",
      codigo: "https://github.com/greghiapm/clinica-psicologia",
      links: [
        { texto: "Documentação da API ↗", url: "https://acolher-api-ze21.onrender.com/docs" },
        { texto: "Código da API ↗", url: "https://github.com/greghiapm/clinica-api" },
      ],
      aviso: "Hospedagem gratuita: a API pode levar cerca de 1 minuto para responder na primeira visita.",
      imagem: "assets/clinica-psicologia.jpg",
    },
    {
      destaque: true,
      titulo: "Trilha Aquarela · Landing page de curso e área de membros",
      descricao: "Página de vendas de um curso fictício, com checkout simulado e área de membros com aulas, quiz e certificado.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "PDF"],
      demo: "projetos/curso/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/curso",
      imagem: "assets/curso.svg",
    },
    {
      destaque: true,
      titulo: "Telhado Claro · Landing page de energia solar",
      descricao: "Página de captação de uma empresa fictícia: simula placas, economia e retorno pela conta de luz e recebe o pedido de proposta.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "projetos/energia-solar/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/energia-solar",
      imagem: "assets/energia-solar.jpg",
    },
    {
      titulo: "Queiroga & Amarante · Site de escritório de advocacia",
      descricao: "Escritório fictício: o visitante descobre em três passos quais documentos levar e agenda com o advogado da área.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Content Security Policy"],
      demo: "projetos/advocacia/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/advocacia",
      imagem: "assets/advocacia.jpg",
    },
    {
      titulo: "Pousada Remanso · Diárias e pedido de reserva",
      descricao: "Pousada fictícia com calendário de datas livres, preço por temporada e pedido de reserva pelo WhatsApp.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "Content Security Policy"],
      demo: "projetos/pousada/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/pousada",
      imagem: "assets/pousada.jpg",
    },
    {
      titulo: "Jatobá Bar e Quintal · Agenda da semana",
      descricao: "Bar fictício com o evento de hoje em destaque. No modo dono, dá para editar a semana e gerar o texto para o WhatsApp.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Content Security Policy"],
      demo: "projetos/agenda/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/agenda",
      imagem: "assets/agenda.jpg",
    },
    {
      titulo: "Carteira digital · API de transferências",
      descricao: "API para guardar saldo, transferir entre usuários e consultar extrato, sem cobrança repetida nem saldo gasto duas vezes.",
      tecnologias: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "OpenAPI", "GitHub Actions"],
      demo: "https://api-carteira-1q2a.onrender.com/docs",
      codigo: "https://github.com/greghiapm/api-carteira",
      aviso: "Hospedagem gratuita: a primeira abertura pode levar cerca de 1 minuto.",
      imagem: "assets/api-carteira.jpg",
    },
    {
      titulo: "Papelada · Recibos, propostas e contratos em PDF",
      descricao: "API que recebe os dados, confere CPF e CNPJ, calcula os totais e devolve o PDF pronto na cor da marca.",
      tecnologias: ["Rust", "Typst", "OpenAPI", "Docker"],
      demo: "",
      codigo: "https://github.com/greghiapm/papelada",
      imagem: "assets/papelada.jpg",
    },
    {
      titulo: "Restinga · Loja virtual em WooCommerce",
      descricao: "Loja fictícia de moda praia com tema e plugin próprios, filtros, frete por CEP, cupom e desconto no Pix. Pagamentos simulados.",
      tecnologias: ["WordPress", "WooCommerce", "PHP", "JavaScript", "CSS"],
      demo: "https://playground.wordpress.net/?mode=seamless&blueprint-url=https://raw.githubusercontent.com/greghiapm/loja-restinga/main/blueprint.json",
      codigo: "https://github.com/greghiapm/loja-restinga",
      aviso: "A loja é montada no seu navegador: a primeira abertura leva cerca de 1 minuto.",
      imagem: "assets/restinga.jpg",
    },
    {
      titulo: "Tribuna · Busca de palestrantes em Wix",
      descricao: "Agência fictícia com busca de palestrantes por tema, público e mês, perfis e lista de interesse para compartilhar.",
      tecnologias: ["Wix Headless", "Wix CMS", "JavaScript", "HTML", "CSS"],
      demo: "https://headless-kthfjzqcqji-greghiapm-1409.wix-site-host.com",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/tribuna",
      imagem: "assets/tribuna.jpg",
    },
    {
      titulo: "Caixa Certa · Catálogo B2B com planilha",
      descricao: "Catálogo de uma empresa fictícia de embalagens: encontra a menor caixa para o produto, calcula o preço e monta o orçamento.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "CSV"],
      demo: "projetos/embalagens/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/embalagens",
      imagem: "assets/embalagens.jpg",
    },
    {
      titulo: "Balancete · Painel financeiro",
      descricao: "Painel para pequenos negócios, com dados fictícios: entradas, saídas, despesas por categoria e contas a receber.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "CSV"],
      demo: "projetos/painel/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/painel",
      imagem: "assets/painel.jpg",
    },
    {
      titulo: "Folha Alta · Quiz de plantas",
      descricao: "Quiz de uma loja fictícia que indica a planta ideal em quatro perguntas e avisa quais são tóxicas para gatos e cães.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "projetos/plantas/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/plantas",
      imagem: "assets/plantas.jpg",
    },
    {
      titulo: "Novelo · E-commerce de fios",
      descricao: "Loja fictícia de fios para tricô e crochê, com filtros, calculadora de novelos, carrinho e checkout em etapas.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "<dialog>", "SVG"],
      demo: "projetos/loja/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/loja",
      imagem: "assets/loja.jpg",
    },
    {
      titulo: "Oficina Ladrilho · Galeria de antes e depois",
      descricao: "Portfólio de uma oficina fictícia de restauro, com comparador de antes e depois e galeria de obras com filtros.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "clip-path"],
      demo: "projetos/ladrilho/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/ladrilho",
      imagem: "assets/ladrilho.jpg",
    },
    {
      titulo: "Ateliê Cedro · Configurador de violão",
      descricao: "Site de uma luthieria fictícia: o cliente monta o violão e vê o desenho, o preço e o prazo mudarem na hora.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "projetos/luthier/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/luthier",
      imagem: "assets/luthier.jpg",
    },
    {
      titulo: "Prensa · Personalizador de impressão",
      descricao: "Oficina fictícia de letterpress: o cliente digita o texto, escolhe tipos, tinta e papel e vê a prova na hora.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Container queries"],
      demo: "projetos/tipografia/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/tipografia",
      imagem: "assets/tipografia.jpg",
    },
    {
      titulo: "Guaraipo · Loja de mel nativo",
      descricao: "Loja fictícia de mel de abelhas sem ferrão, com prateleira ilustrada, perfil de sabor, sacola e calendário de colheita.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "<dialog>"],
      demo: "projetos/meliponario/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/meliponario",
      imagem: "assets/meliponario.jpg",
    },
    {
      titulo: "Lá 440 · Agendamento de afinador",
      descricao: "Agendamento online de um afinador de pianos fictício, com dias e horários livres e taxa por região.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Audio API"],
      demo: "projetos/piano/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/piano",
      imagem: "assets/piano.jpg",
    },
    {
      titulo: "Micélio · Revista de cultivo",
      descricao: "Revista online fictícia sobre cultivo de cogumelos, com busca, filtro por assunto e lista para ler depois.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Hash routing"],
      demo: "projetos/cogumelos/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/cogumelos",
      imagem: "assets/cogumelos.jpg",
    },
    {
      titulo: "Ponteio · Site de festival",
      descricao: "Festival fictício de viola caipira com programação por palco, agenda pessoal e venda de ingressos simulada.",
      tecnologias: ["HTML", "CSS Grid", "JavaScript", "localStorage", "SVG"],
      demo: "projetos/festival/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/festival",
      imagem: "assets/festival.jpg",
    },
    {
      titulo: "Ponteiro · Área do cliente",
      descricao: "Portal de uma relojoaria fictícia: o cliente acompanha o conserto e aprova o orçamento item a item.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "projetos/relojoaria/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/relojoaria",
      imagem: "assets/relojoaria.jpg",
    },
    {
      titulo: "OWASP Top 10 em C#",
      descricao: "Guia de segurança web: para cada item do OWASP Top 10, o código vulnerável em C#, a correção e o risco.",
      tecnologias: ["C#", "ASP.NET", "Segurança", "OWASP"],
      demo: "",
      codigo: "https://github.com/greghiapm/OWASP2023",
      imagem: "",
    },
    {
      titulo: "Este portfólio",
      descricao: "Site pessoal responsivo, em português e inglês, com tema claro e escuro, feito sem frameworks.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      demo: "https://greghiapm.github.io",
      codigo: "https://github.com/greghiapm/greghiapm.github.io",
      imagem: "",
    },
  ],

  // Experiência profissional e formação, da mais recente para a mais antiga.
  experiencia: [
    {
      periodo: "Concluído em 2023",
      cargo: "Bacharelado em Engenharia de Software",
      empresa: "UTFPR",
      descricao:
        "TCC: aplicação web para a UTFPR em PHP/Laravel, explorando Realidade Virtual e Inteligência " +
        "Artificial. Liderança em diretórios estudantis durante a graduação.",
    },
    {
      periodo: "2019 — 2020",
      cargo: "Desenvolvedora Full Stack",
      empresa: "", // vazio = não mostra a empresa
      descricao:
        "Design e implementação de APIs para integrar front-end e back-end. Desenvolvimento de " +
        "interfaces responsivas com C#, HTML, CSS e JavaScript.",
    },
  ],

  contato: {
    email: "greghiapm@gmail.com",
    telefone: "(14) 99804-3007", // vira botão de WhatsApp e link para ligar; vazio = não aparece
    github: "https://github.com/greghiapm",
    linkedin: "", // TODO: https://www.linkedin.com/in/SEU-PERFIL
  },
};
