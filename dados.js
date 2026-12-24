// =====================================================================
//  EDITE AQUI — todo o conteúdo do portfólio vem deste arquivo.
//  Itens marcados com "TODO" precisam ser trocados pelos seus dados.
// =====================================================================

const DADOS = {
  idioma: "pt-BR",
  // Textos fixos usados pelo script.js e pelo gerar.mjs.
  rotulos: { verOnline: "Ver online ↗", codigo: "Código ↗", fotoDe: "Foto de" },
  nome: "Ana Paula Mourão Greghi",
  cargo: "Desenvolvedora Full Stack",
  resumo:
    "Engenheira de Software formada pela UTFPR. Construo APIs e interfaces web responsivas " +
    "com C#/.NET, JavaScript e PHP, do back-end à tela que o usuário vê.",

  // O que aparece no Google, nas respostas de IA e ao compartilhar o link.
  busca: {
    endereco: "https://anagreghi.github.io/",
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

  // Os melhores primeiro: a ordem aqui é a ordem na página.
  projetos: [
    {
      titulo: "Grão Norte · E-commerce completo com clube de assinatura",
      descricao:
        "Loja fictícia de cafés especiais de ponta a ponta: cadastro com validação de CPF e senha guardada só como " +
        "hash, login e recuperação de senha, carrinho por usuário com cupons e frete por CEP, checkout em etapas " +
        "com Pix, cartão e boleto simulados, estoque por variação, pedidos com acompanhamento e cancelamento, " +
        "clube de assinatura com área exclusiva para assinantes (pausar, pular, trocar de plano com valor " +
        "proporcional, cancelar) e painel administrativo de vendas com indicadores, MRR, gráfico, gestão de " +
        "pedidos e produtos e exportação em CSV.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "Hash routing"],
      demo: "projetos/cafe/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/cafe",
      imagem: "assets/cafe.svg",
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
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/curso",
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
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/delivery",
      imagem: "assets/delivery.svg",
    },
    {
      titulo: "Morada Serra · Site de imobiliária",
      descricao:
        "Imobiliária fictícia com busca por vários filtros guardados no link, mapa com pinos ligados à lista, " +
        "favoritos e comparador, página do imóvel com galeria, simulador de financiamento SAC e Price, agendamento " +
        "de visita com horários ocupados, anúncio de imóvel em etapas com estimativa de valor, alertas de busca e " +
        "área do corretor com leads e cadastro de imóveis.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG"],
      demo: "projetos/morada-serra/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/morada-serra",
      imagem: "assets/morada-serra.svg",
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
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/tribuna",
      imagem: "assets/tribuna.jpg",
    },
    {
      titulo: "Enseada · Imobiliária em três idiomas",
      descricao:
        "Site de uma imobiliária fictícia em português, inglês e espanhol: busca por mapa interativo de bairros, filtros de compra e aluguel, imóveis favoritos e simulador de financiamento que compara SAC e Price.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "Intl"],
      demo: "projetos/imobiliaria/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/imobiliaria",
      imagem: "assets/imobiliaria.jpg",
    },
    {
      titulo: "Caixa Certa · Catálogo B2B com planilha",
      descricao:
        "Catálogo de uma empresa fictícia de embalagens: encontra a menor caixa para a medida do produto, desenha cada caixa em escala, calcula preço por quantidade e monta orçamento. A planilha do fornecedor é validada e comparada com o catálogo antes de publicar.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "CSV"],
      demo: "projetos/embalagens/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/embalagens",
      imagem: "assets/embalagens.jpg",
    },
    {
      titulo: "Balancete · Painel financeiro",
      descricao:
        "Painel para pequenos negócios com dados fictícios: resultado comparado ao período anterior, entradas e saídas por mês, despesas por categoria, contas a receber, importação e exportação de CSV e tema claro e escuro. Os gráficos funcionam pelo teclado.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "CSV"],
      demo: "projetos/painel/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/painel",
      imagem: "assets/painel.jpg",
    },
    {
      titulo: "Telhado Claro · Landing page de energia solar",
      descricao:
        "Landing page de captação de uma empresa fictícia: simulador que transforma a conta de luz em placas desenhadas no telhado, economia e prazo de retorno, e formulário em etapas com máscaras, validação, consentimento LGPD e origem da campanha.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "projetos/energia-solar/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/energia-solar",
      imagem: "assets/energia-solar.jpg",
    },
    {
      titulo: "Tacacá da Vila · Cardápio e reservas",
      descricao:
        "Cardápio digital de um restaurante amazônico fictício: filtros por restrição alimentar, comanda atualizada a cada item, retirada ou entrega com taxa por bairro e reserva de mesa com horários livres.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      demo: "projetos/restaurante/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/restaurante",
      imagem: "assets/restaurante.jpg",
    },
    {
      titulo: "Folha Alta · Quiz de plantas",
      descricao:
        "Quiz de recomendação para uma loja fictícia de plantas: quatro perguntas em etapas, pontuação de " +
        "compatibilidade em porcentagem e alerta das espécies tóxicas para gatos e cães. A ilustração da " +
        "janela muda conforme as respostas.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "projetos/plantas/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/plantas",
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
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/loja",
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
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/ladrilho",
      imagem: "assets/ladrilho.jpg",
    },
    {
      titulo: "Acolher · Clínica de Psicologia",
      descricao:
        "Site one page para uma clínica de psicologia fictícia, com agendamento online em etapas: " +
        "horários calculados pelo expediente de cada profissional, feriados nacionais (inclusive os móveis), " +
        "antecedência mínima, validação de formulário e consentimento LGPD. A reserva é gravada na API do projeto " +
        "e aparece no painel da equipe, protegido por senha. Regras cobertas por testes " +
        "automatizados e publicação contínua via GitHub Actions.",
      tecnologias: ["C#", ".NET 10", "Blazor WebAssembly", "xUnit", "CSS", "GitHub Actions"],
      demo: "https://anagreghi.github.io/clinica-psicologia/",
      codigo: "https://github.com/anagreghi/clinica-psicologia",
      imagem: "assets/clinica-psicologia.jpg",
    },
    {
      titulo: "Acolher · API de agendamento",
      descricao:
        "API REST que é o back-end de agendamento da clínica: disponibilidade de horários, criação, consulta " +
        "e cancelamento de sessões. Banco com EF Core e migrations, proteção contra reserva dupla (inclusive " +
        "concorrente), código de acesso guardado como hash, erros em Problem Details, rate limiting, " +
        "documentação OpenAPI e testes de integração.",
      tecnologias: ["C#", "ASP.NET Core", "EF Core", "SQLite", "OpenAPI", "xUnit", "Docker"],
      demo: "https://acolher-api-ze21.onrender.com/docs", // plano grátis: o primeiro acesso pode levar 1 minuto
      codigo: "https://github.com/anagreghi/clinica-api",
      imagem: "assets/clinica-api.jpg",
    },
    {
      titulo: "Ateliê Cedro · Configurador de violão",
      descricao:
        "Site de uma luthieria fictícia com configurador de produto: o visitante escolhe modelo, madeiras, " +
        "roseta e acabamento, e o violão desenhado em SVG, o preço e o prazo mudam na hora. Inclui etapas " +
        "da construção em gráfico de barras e fila de encomendas por trimestre.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "projetos/luthier/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/luthier",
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
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/tipografia",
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
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/meliponario",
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
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/piano",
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
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/cogumelos",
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
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/festival",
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
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/relojoaria",
      imagem: "assets/relojoaria.jpg",
    },
    {
      titulo: "OWASP Top 10 em C#",
      descricao:
        "Guia de segurança em aplicações web: para cada item do OWASP Top 10, um exemplo de código " +
        "vulnerável em C#, a versão corrigida e a explicação do risco, de controle de acesso e injeção a SSRF.",
      tecnologias: ["C#", "ASP.NET", "Segurança", "OWASP"],
      demo: "",
      codigo: "https://github.com/anagreghi/OWASP2023",
      imagem: "",
    },
    {
      titulo: "Gestão de alunos com CQRS",
      descricao:
        "API e cliente desktop para matrícula, transferência e cancelamento de alunos, separando comandos e " +
        "consultas (CQRS), com decorators de auditoria e de nova tentativa no banco e base própria para leitura.",
      tecnologias: ["C#", "ASP.NET Core", "CQRS", "NHibernate", "Dapper", "WPF", "SQL Server"],
      demo: "",
      codigo: "https://github.com/anagreghi/StudentManagementCQRS",
      imagem: "",
    },
    {
      titulo: "Refatoração de modelo de domínio anêmico",
      descricao:
        "API de uma locadora de filmes online refatorada passo a passo de um modelo anêmico para um domínio " +
        "rico: Value Objects, regras de negócio movidas dos serviços para as entidades e camada de aplicação organizada.",
      tecnologias: ["C#", "ASP.NET Core", "DDD", "NHibernate"],
      demo: "",
      codigo: "https://github.com/anagreghi/AnemicDomainModel",
      imagem: "",
    },
    {
      titulo: "Este portfólio",
      descricao:
        "Site pessoal estático e responsivo, em português e inglês, com tema claro/escuro e conteúdo " +
        "separado do código (um arquivo de dados por idioma). Feito sem frameworks.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      demo: "https://anagreghi.github.io",
      codigo: "https://github.com/anagreghi/anagreghi.github.io",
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
    github: "https://github.com/anagreghi",
    linkedin: "", // TODO: https://www.linkedin.com/in/SEU-PERFIL
  },
};
