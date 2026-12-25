// =====================================================================
//  English version of the portfolio content (page: en/index.html).
//  Same structure as ../dados.js. Local paths start with "../" because
//  this page lives in the en/ folder.
// =====================================================================

const DADOS = {
  idioma: "en",
  rotulos: { verOnline: "Live demo ↗", codigo: "Code ↗", fotoDe: "Photo of", maisProjetos: "See more projects" },
  nome: "Ana Paula Mourão Greghi",
  cargo: "Full Stack Developer",
  resumo:
    "Software Engineer with a degree from UTFPR (Federal University of Technology – Paraná, Brazil). " +
    "I build APIs and responsive web interfaces with C#/.NET, JavaScript and PHP, from the back end to the screen the user sees.",

  busca: {
    endereco: "https://greghiapm.github.io/en/",
    titulo: "Ana Paula Mourão Greghi | Full Stack Developer (C#/.NET), Brazil",
    descricao:
      "Software Engineer from UTFPR, Brazil. I build websites, online stores, admin dashboards, " +
      "web systems and APIs with C#/.NET, PHP and JavaScript. Available for remote work.",
    cidade: "Piraju",
    estado: "SP",
  },

  foto: "../assets/foto.jpg",
  curriculo: "",

  sobre: [
    "I am a full stack developer with a Bachelor's degree in Software Engineering from UTFPR (2023). " +
      "I enjoy working on both ends of a system: designing well-structured APIs and building " +
      "responsive interfaces that are clear and easy to use.",
    "As a full stack developer, I designed and implemented APIs connecting front end and back end, and " +
      "built interfaces with C#, HTML, CSS and JavaScript. I also have experience with mobile development, " +
      "agile methodologies and software testing, on both Windows and Linux.",
    "For my final-year project, I built a web application for UTFPR in PHP with Laravel, exploring Virtual " +
      "Reality and Artificial Intelligence. During my degree, I was part of the leadership of student " +
      "associations, which strengthened my organization and teamwork skills.",
  ],

  habilidades: {
    "Front end": ["HTML", "CSS", "JavaScript", "Responsive design"],
    "Back end": ["C#", ".NET", "Blazor", "PHP", "Laravel", "REST APIs"],
    "Practices": ["Agile methodologies", "Software testing", "Mobile development"],
    "Tools": ["Wix Headless", "Wix CMS", "Git", "GitHub", "Windows", "Linux"],
  },

  // The project demos themselves are in Portuguese.
  projetos: [
    {
      destaque: true,
      titulo: "Grão Norte · Full e-commerce with a subscription club",
      descricao: "Fictional specialty coffee shop with cart, shipping by postal code, simulated checkout, subscription club and sales dashboard.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "Hash routing"],
      demo: "../projetos/cafe/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/cafe",
      imagem: "../assets/cafe.svg",
    },
    {
      destaque: true,
      titulo: "Morada Serra · Real estate website",
      descricao: "Fictional real estate agency with filtered search, map, comparison tool, mortgage simulator and visit booking.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG"],
      demo: "../projetos/morada-serra/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/morada-serra",
      imagem: "../assets/morada-serra.svg",
    },
    {
      destaque: true,
      titulo: "Brasa & Massa · Digital menu and delivery",
      descricao: "Online menu for a fictional pizzeria: half-and-half pizzas, delivery fee by area, WhatsApp orders and a kitchen dashboard.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Storage events", "SVG"],
      demo: "../projetos/delivery/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/delivery",
      imagem: "../assets/delivery.svg",
    },
    {
      destaque: true,
      titulo: "Acolher · Clinic with online booking",
      descricao: "Fictional psychology clinic: patients book online with no double booking, and staff follow everything on a dashboard.",
      tecnologias: ["C#", ".NET 10", "Blazor WebAssembly", "ASP.NET Core", "EF Core", "xUnit", "Docker"],
      demo: "https://greghiapm.github.io/clinic-site/",
      codigo: "https://github.com/greghiapm/clinic-site",
      links: [
        { texto: "API docs ↗", url: "https://acolher-api-en.onrender.com/docs" },
        { texto: "API code ↗", url: "https://github.com/greghiapm/clinic-api" },
      ],
      aviso: "Free hosting: the API may take about a minute to answer on the first visit.",
      imagem: "../assets/clinica-psicologia.jpg",
    },
    {
      destaque: true,
      titulo: "Trilha Aquarela · Course landing page and members area",
      descricao: "Sales page for a fictional course, with simulated checkout and a members area with lessons, quizzes and a certificate.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "PDF"],
      demo: "../projetos/curso/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/curso",
      imagem: "../assets/curso.svg",
    },
    {
      destaque: true,
      titulo: "Telhado Claro · Solar energy landing page",
      descricao: "Lead page for a fictional company: estimates panels, savings and payback from the electricity bill and takes quote requests.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/energia-solar/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/energia-solar",
      imagem: "../assets/energia-solar.jpg",
    },
    {
      titulo: "Queiroga & Amarante · Law firm website",
      descricao: "Fictional law firm: visitors learn in three steps which documents to bring and book the right lawyer. In Portuguese.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Content Security Policy"],
      demo: "../projetos/advocacia/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/advocacia",
      imagem: "../assets/advocacia.jpg",
    },
    {
      titulo: "Pousada Remanso · Room rates and booking requests",
      descricao: "Fictional inn with an availability calendar, seasonal prices and booking requests via WhatsApp. In Portuguese.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "Content Security Policy"],
      demo: "../projetos/pousada/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/pousada",
      imagem: "../assets/pousada.jpg",
    },
    {
      titulo: "Jatobá Bar e Quintal · Weekly events page",
      descricao: "Fictional bar with today's event up front. Owner mode edits the week and generates text for WhatsApp. In Portuguese.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Content Security Policy"],
      demo: "../projetos/agenda/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/agenda",
      imagem: "../assets/agenda.jpg",
    },
    {
      titulo: "Digital wallet · Transfers API",
      descricao: "API to hold a balance, transfer between users and read statements, with no repeated charges or double spending.",
      tecnologias: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "OpenAPI", "GitHub Actions"],
      demo: "https://api-carteira-1q2a.onrender.com/docs",
      codigo: "https://github.com/greghiapm/api-carteira",
      aviso: "Free hosting: the first load may take about a minute.",
      imagem: "../assets/api-carteira.jpg",
    },
    {
      titulo: "Papelada · Receipts, proposals and contracts in PDF",
      descricao: "API that takes the data, validates Brazilian tax IDs, calculates totals and returns a finished PDF in the brand's color.",
      tecnologias: ["Rust", "Typst", "OpenAPI", "Docker"],
      demo: "",
      codigo: "https://github.com/greghiapm/papelada",
      imagem: "../assets/papelada.jpg",
    },
    {
      titulo: "Restinga · WooCommerce online store",
      descricao: "Fictional beachwear store with its own theme and plugin, filters, shipping by postal code and coupons. Simulated payments.",
      tecnologias: ["WordPress", "WooCommerce", "PHP", "JavaScript", "CSS"],
      demo: "https://playground.wordpress.net/?mode=seamless&blueprint-url=https://raw.githubusercontent.com/greghiapm/loja-restinga/main/blueprint.json",
      codigo: "https://github.com/greghiapm/loja-restinga",
      aviso: "The store is built in your browser: the first load takes about a minute.",
      imagem: "../assets/restinga.jpg",
    },
    {
      titulo: "Tribuna · Speaker search on Wix",
      descricao: "Fictional agency with speaker search by topic, audience and month, speaker profiles and a shareable shortlist.",
      tecnologias: ["Wix Headless", "Wix CMS", "JavaScript", "HTML", "CSS"],
      demo: "https://headless-kthfjzqcqji-greghiapm-1409.wix-site-host.com",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/tribuna",
      imagem: "../assets/tribuna.jpg",
    },
    {
      titulo: "Caixa Certa · B2B catalog with spreadsheet import",
      descricao: "Catalog for a fictional packaging company: finds the smallest box for a product, calculates the price and builds a quote.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "CSV"],
      demo: "../projetos/embalagens/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/embalagens",
      imagem: "../assets/embalagens.jpg",
    },
    {
      titulo: "Balancete · Financial dashboard",
      descricao: "Dashboard for small businesses, with fictional data: income, expenses by category and receivables.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "CSV"],
      demo: "../projetos/painel/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/painel",
      imagem: "../assets/painel.jpg",
    },
    {
      titulo: "Folha Alta · Plant quiz",
      descricao: "Quiz for a fictional shop that suggests the right plant in four questions and flags species toxic to cats and dogs.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/plantas/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/plantas",
      imagem: "../assets/plantas.jpg",
    },
    {
      titulo: "Novelo · Yarn e-commerce",
      descricao: "Fictional knitting and crochet yarn store with filters, a yarn calculator, cart and multi-step checkout.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "<dialog>", "SVG"],
      demo: "../projetos/loja/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/loja",
      imagem: "../assets/loja.jpg",
    },
    {
      titulo: "Oficina Ladrilho · Before and after gallery",
      descricao: "Portfolio for a fictional restoration workshop, with a before/after slider and a filterable gallery.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "clip-path"],
      demo: "../projetos/ladrilho/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/ladrilho",
      imagem: "../assets/ladrilho.jpg",
    },
    {
      titulo: "Ateliê Cedro · Guitar configurator",
      descricao: "Website for a fictional luthier: customers build a guitar and see the drawing, price and lead time change instantly.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/luthier/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/luthier",
      imagem: "../assets/luthier.jpg",
    },
    {
      titulo: "Prensa · Print customizer",
      descricao: "Fictional letterpress studio: customers type their text, choose typefaces, ink and paper, and see the proof instantly.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Container queries"],
      demo: "../projetos/tipografia/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/tipografia",
      imagem: "../assets/tipografia.jpg",
    },
    {
      titulo: "Guaraipo · Native honey shop",
      descricao: "Fictional shop for honey from stingless bees, with an illustrated shelf, flavor profiles, cart and harvest calendar.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "<dialog>"],
      demo: "../projetos/meliponario/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/meliponario",
      imagem: "../assets/meliponario.jpg",
    },
    {
      titulo: "Lá 440 · Piano tuner booking",
      descricao: "Online booking for a fictional piano tuner, with open days and times and a travel fee by region.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Audio API"],
      demo: "../projetos/piano/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/piano",
      imagem: "../assets/piano.jpg",
    },
    {
      titulo: "Micélio · Growing magazine",
      descricao: "Fictional online magazine about growing mushrooms, with search, topic filter and a read-later list.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Hash routing"],
      demo: "../projetos/cogumelos/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/cogumelos",
      imagem: "../assets/cogumelos.jpg",
    },
    {
      titulo: "Ponteio · Festival website",
      descricao: "Fictional Brazilian viola festival with a schedule by stage, a personal agenda and simulated ticket sales.",
      tecnologias: ["HTML", "CSS Grid", "JavaScript", "localStorage", "SVG"],
      demo: "../projetos/festival/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/festival",
      imagem: "../assets/festival.jpg",
    },
    {
      titulo: "Ponteiro · Customer portal",
      descricao: "Portal for a fictional watch repair shop: customers track the repair and approve the quote item by item.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/relojoaria/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/relojoaria",
      imagem: "../assets/relojoaria.jpg",
    },
    {
      titulo: "OWASP Top 10 in C#",
      descricao: "Web security guide: for each OWASP Top 10 item, vulnerable C# code, the fix and the risk explained.",
      tecnologias: ["C#", "ASP.NET", "Security", "OWASP"],
      demo: "",
      codigo: "https://github.com/greghiapm/OWASP2023",
      imagem: "",
    },
    {
      titulo: "This portfolio",
      descricao: "Responsive personal website in Portuguese and English, with light and dark themes, built without frameworks.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      demo: "https://greghiapm.github.io/en/",
      codigo: "https://github.com/greghiapm/greghiapm.github.io",
      imagem: "",
    },
  ],

  experiencia: [
    {
      periodo: "Completed in 2023",
      cargo: "Bachelor's degree in Software Engineering",
      empresa: "UTFPR",
      descricao:
        "Final-year project: a web application for UTFPR in PHP/Laravel, exploring Virtual Reality and Artificial " +
        "Intelligence. Leadership roles in student associations during the degree.",
    },
    {
      periodo: "2019 — 2020",
      cargo: "Full Stack Developer",
      empresa: "",
      descricao:
        "Designed and implemented APIs connecting front end and back end. Built responsive interfaces with C#, HTML, " +
        "CSS and JavaScript.",
    },
  ],

  contato: {
    email: "greghiapm@gmail.com",
    telefone: "(14) 99804-3007",
    github: "https://github.com/greghiapm",
    linkedin: "",
  },
};
