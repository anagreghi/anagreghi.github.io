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
      titulo: "Acolher · Clínica com agendamento online",
      descricao:
        "Sistema completo de uma clínica de psicologia fictícia. No site, o paciente escolhe serviço, profissional, dia e " +
        "horário; na API, a reserva é gravada com proteção contra horário duplicado, mesmo com pedidos simultâneos. A equipe " +
        "tem um painel com acesso por profissional. Feriados nacionais, consentimento LGPD e regras cobertas por testes.",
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
      titulo: "Carteira digital · API de transferências",
      descricao:
        "API para guardar saldo, transferir entre usuários e consultar extrato, com depósitos simulados. O saldo não é gasto " +
        "duas vezes mesmo com pedidos ao mesmo tempo, um pedido repetido não cobra de novo e cada operação grava débito e " +
        "crédito que somam zero.",
      tecnologias: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "OpenAPI", "GitHub Actions"],
      demo: "https://api-carteira-1q2a.onrender.com/docs",
      codigo: "https://github.com/greghiapm/api-carteira",
      aviso: "Hospedagem gratuita: a primeira abertura pode levar cerca de 1 minuto.",
      imagem: "assets/api-carteira.jpg",
    },
    {
      destaque: true,
      titulo: "Papelada · Recibos, propostas e contratos em PDF",
      descricao:
        "API que recebe os dados e devolve o PDF pronto, na cor da marca. Confere CPF e CNPJ, inclusive o CNPJ com letras, " +
        "escreve o valor por extenso e calcula os totais. Quando algo está errado, a resposta lista todos os campos de uma vez.",
      tecnologias: ["Rust", "Typst", "OpenAPI", "Docker"],
      demo: "",
      codigo: "https://github.com/greghiapm/papelada",
      imagem: "assets/papelada.jpg",
    },
    {
      destaque: true,
      titulo: "Restinga · Loja virtual em WooCommerce",
      descricao:
        "Loja fictícia de moda praia com tema e plugin próprios, sem construtor de páginas: filtro por peça, cor e tamanho, " +
        "entrega calculada pelo CEP, cupom, frete grátis, CPF validado e desconto no Pix. Os pagamentos são simulados.",
      tecnologias: ["WordPress", "WooCommerce", "PHP", "JavaScript", "CSS"],
      demo: "https://playground.wordpress.net/?mode=seamless&blueprint-url=https://raw.githubusercontent.com/greghiapm/loja-restinga/main/blueprint.json",
      codigo: "https://github.com/greghiapm/loja-restinga",
      aviso: "A loja é montada no seu navegador: a primeira abertura leva cerca de 1 minuto.",
      imagem: "assets/restinga.jpg",
    },
    {
      destaque: true,
      titulo: "Grão Norte · E-commerce completo com clube de assinatura",
      descricao:
        "Loja fictícia de cafés especiais de ponta a ponta: cadastro, carrinho com cupom e frete por CEP, checkout com Pix, " +
        "cartão e boleto simulados, estoque por variação e acompanhamento do pedido. Tem clube de assinatura com área " +
        "exclusiva e painel de vendas com indicadores, gestão de pedidos e exportação em CSV.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "Hash routing"],
      demo: "projetos/cafe/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/cafe",
      imagem: "assets/cafe.svg",
    },
    {
      destaque: true,
      titulo: "Morada Serra · Site de imobiliária",
      descricao:
        "Imobiliária fictícia com busca por vários filtros guardados no link, mapa com pinos ligados à lista, " +
        "favoritos e comparador, página do imóvel com galeria, simulador de financiamento SAC e Price, agendamento " +
        "de visita com horários ocupados, anúncio de imóvel em etapas com estimativa de valor, alertas de busca e " +
        "área do corretor com leads e cadastro de imóveis.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG"],
      demo: "projetos/morada-serra/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/morada-serra",
      imagem: "assets/morada-serra.svg",
    },
    {
      titulo: "Queiroga & Amarante · Site de escritório de advocacia",
      descricao:
        "Escritório fictício em que o visitante responde a três passos e sai com a lista de documentos do caso dele. Depois escolhe assunto, dia, horário e atendimento presencial ou por vídeo, já com o advogado da área.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Content Security Policy"],
      demo: "projetos/advocacia/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/advocacia",
      imagem: "assets/advocacia.jpg",
    },
    {
      titulo: "Pousada Remanso · Diárias e pedido de reserva",
      descricao:
        "Pousada fictícia com calendário de datas livres e ocupadas, preço de fim de semana e de alta temporada, mínimo de noites, hóspede extra e pedido de reserva montado como mensagem de WhatsApp.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "Content Security Policy"],
      demo: "projetos/pousada/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/pousada",
      imagem: "assets/pousada.jpg",
    },
    {
      titulo: "Jatobá Bar e Quintal · Agenda da semana",
      descricao:
        "Página única de um bar fictício em que o título é o evento de hoje. No modo dono, dá para incluir, editar e tirar eventos, repetir a semana anterior e gerar o texto pronto para o WhatsApp.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Content Security Policy"],
      demo: "projetos/agenda/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/agenda",
      imagem: "assets/agenda.jpg",
    },
    {
      titulo: "Trilha Aquarela · Landing page de curso e área de membros",
      descricao:
        "Página de vendas de um curso online fictício, com vídeo de apresentação, conteúdo em acordeão com carga " +
        "horária calculada, depoimentos, contagem de lote, captura de leads com aviso LGPD e guia em PDF gerado no " +
        "navegador, checkout simulado com cupom e parcelas, e área de membros com progresso, aulas, anotações, " +
        "comentários, materiais para baixar, quiz por módulo, bônus liberado aos 50% e certificado com o nome do aluno.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "PDF"],
      demo: "projetos/curso/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/curso",
      imagem: "assets/curso.svg",
    },
    {
      titulo: "Brasa & Massa · Cardápio digital e delivery",
      descricao:
        "Cardápio online de uma pizzaria fictícia: aberto ou fechado pelo horário de cada dia, agendamento quando " +
        "está fechado, pizza meio a meio, adicionais com limite, pedido mínimo, cupons, taxa e tempo por bairro ou " +
        "retirada, troco, pedido enviado ao WhatsApp já formatado, acompanhamento em tempo real e painel da cozinha " +
        "com quadro de pedidos, item esgotado, pausa da loja e resumo do dia.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Storage events", "SVG"],
      demo: "projetos/delivery/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/delivery",
      imagem: "assets/delivery.svg",
    },
    {
      titulo: "Tribuna · Busca de palestrantes em Wix",
      descricao:
        "Site demonstrativo de uma agência fictícia, com o conteúdo no Wix CMS: busca por tema, público e mês, " +
        "classificação por aderência, carteira própria separada da rede, perfil de cada palestrante, lista de " +
        "interesse com link para compartilhar, pedido já preenchido quando ninguém atende a tudo e registro " +
        "das buscas sem resultado para a agência.",
      tecnologias: ["Wix Headless", "Wix CMS", "JavaScript", "HTML", "CSS"],
      demo: "https://headless-kthfjzqcqji-greghiapm-1409.wix-site-host.com",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/tribuna",
      imagem: "assets/tribuna.jpg",
    },
    {
      titulo: "Caixa Certa · Catálogo B2B com planilha",
      descricao:
        "Catálogo de uma empresa fictícia de embalagens: encontra a menor caixa para a medida do produto, desenha cada caixa em escala, calcula preço por quantidade e monta orçamento. A planilha do fornecedor é validada e comparada com o catálogo antes de publicar.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "CSV"],
      demo: "projetos/embalagens/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/embalagens",
      imagem: "assets/embalagens.jpg",
    },
    {
      titulo: "Balancete · Painel financeiro",
      descricao:
        "Painel para pequenos negócios com dados fictícios: resultado comparado ao período anterior, entradas e saídas por mês, despesas por categoria, contas a receber, importação e exportação de CSV e tema claro e escuro. Os gráficos funcionam pelo teclado.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "CSV"],
      demo: "projetos/painel/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/painel",
      imagem: "assets/painel.jpg",
    },
    {
      titulo: "Telhado Claro · Landing page de energia solar",
      descricao:
        "Landing page de captação de uma empresa fictícia: simulador que transforma a conta de luz em placas desenhadas no telhado, economia e prazo de retorno, e formulário em etapas com máscaras, validação, consentimento LGPD e origem da campanha.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "projetos/energia-solar/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/energia-solar",
      imagem: "assets/energia-solar.jpg",
    },
    {
      titulo: "Folha Alta · Quiz de plantas",
      descricao:
        "Quiz de recomendação para uma loja fictícia de plantas: quatro perguntas em etapas, pontuação de " +
        "compatibilidade em porcentagem e alerta das espécies tóxicas para gatos e cães. A ilustração da " +
        "janela muda conforme as respostas.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "projetos/plantas/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/plantas",
      imagem: "assets/plantas.jpg",
    },
    {
      titulo: "Novelo · E-commerce de fios",
      descricao:
        "Loja virtual fictícia de fios para tricô e crochê: catálogo com busca sem acento, filtros por " +
        "categoria, fibra, espessura e preço, ordenação, página de produto com variações de cor e tamanho, " +
        "calculadora de novelos por projeto, carrinho salvo no navegador com cupom e frete por CEP, e " +
        "checkout em etapas até a confirmação do pedido.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "<dialog>", "SVG"],
      demo: "projetos/loja/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/loja",
      imagem: "assets/loja.jpg",
    },
    {
      titulo: "Oficina Ladrilho · Galeria de antes e depois",
      descricao:
        "Portfólio de obras de uma oficina fictícia de restauro: comparador de antes e depois arrastável e " +
        "acessível por teclado, pisos gerados com padrões SVG, galeria filtrável e obra ampliada em modal " +
        "com navegação.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "clip-path"],
      demo: "projetos/ladrilho/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/ladrilho",
      imagem: "assets/ladrilho.jpg",
    },
    {
      titulo: "Ateliê Cedro · Configurador de violão",
      descricao:
        "Site de uma luthieria fictícia com configurador de produto: o visitante escolhe modelo, madeiras, " +
        "roseta e acabamento, e o violão desenhado em SVG, o preço e o prazo mudam na hora. Inclui etapas " +
        "da construção em gráfico de barras e fila de encomendas por trimestre.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "projetos/luthier/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/luthier",
      imagem: "assets/luthier.jpg",
    },
    {
      titulo: "Prensa · Personalizador de impressão",
      descricao:
        "Oficina fictícia de letterpress em que o visitante digita o próprio texto e escolhe tipos, tinta e " +
        "papel, vendo a prova impressa e os tipos espelhados no componedor. Tem calculadora de orçamento por " +
        "tiragem e número de cores e agenda de oficinas com as próximas datas calculadas.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Container queries"],
      demo: "projetos/tipografia/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/tipografia",
      imagem: "assets/tipografia.jpg",
    },
    {
      titulo: "Guaraipo · Loja de mel nativo",
      descricao:
        "Loja fictícia de mel de abelhas sem ferrão: prateleira ilustrada e navegável por teclado, perfil de " +
        "sabor de cada mel, sacola em modal com quantidades e total, calendário de colheita e corte " +
        "ilustrado de uma caixa de abelhas.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "<dialog>"],
      demo: "projetos/meliponario/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/meliponario",
      imagem: "assets/meliponario.jpg",
    },
    {
      titulo: "Lá 440 · Agendamento de afinador",
      descricao:
        "Agendamento online para um afinador de pianos fictício: calendário mensal com dias e horários " +
        "livres, taxa de deslocamento por região e resumo do pedido. O teclado do topo toca as notas com " +
        "Web Audio API.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Audio API"],
      demo: "projetos/piano/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/piano",
      imagem: "assets/piano.jpg",
    },
    {
      titulo: "Micélio · Revista de cultivo",
      descricao:
        "Revista online fictícia sobre cultivo de cogumelos: busca sem acento com destaque nos resultados, " +
        "filtro por assunto, lista para ler depois salva no navegador e página de cada artigo com rota " +
        "própria e tempo de leitura.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Hash routing"],
      demo: "projetos/cogumelos/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/cogumelos",
      imagem: "assets/cogumelos.jpg",
    },
    {
      titulo: "Ponteio · Site de festival",
      descricao:
        "Festival fictício de viola caipira com contagem regressiva, programação em grade por palco e " +
        "horário, agenda pessoal salva no navegador com aviso de shows no mesmo horário e venda de " +
        "ingressos com quantidades e total.",
      tecnologias: ["HTML", "CSS Grid", "JavaScript", "localStorage", "SVG"],
      demo: "projetos/festival/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/festival",
      imagem: "assets/festival.jpg",
    },
    {
      titulo: "Ponteiro · Área do cliente",
      descricao:
        "Portal de uma relojoaria fictícia: consulta da ordem de serviço por código, linha do tempo do " +
        "conserto, aprovação do orçamento item a item com total recalculado e gráfico do teste de precisão " +
        "do relógio.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "projetos/relojoaria/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/relojoaria",
      imagem: "assets/relojoaria.jpg",
    },
    {
      titulo: "OWASP Top 10 em C#",
      descricao:
        "Guia de segurança em aplicações web: para cada item do OWASP Top 10, um exemplo de código " +
        "vulnerável em C#, a versão corrigida e a explicação do risco, de controle de acesso e injeção a SSRF.",
      tecnologias: ["C#", "ASP.NET", "Segurança", "OWASP"],
      demo: "",
      codigo: "https://github.com/greghiapm/OWASP2023",
      imagem: "",
    },
    {
      titulo: "Este portfólio",
      descricao:
        "Site pessoal estático e responsivo, em português e inglês, com tema claro/escuro e conteúdo " +
        "separado do código (um arquivo de dados por idioma). Feito sem frameworks.",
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
