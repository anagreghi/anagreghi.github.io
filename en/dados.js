// =====================================================================
//  English version of the portfolio content (page: en/index.html).
//  Same structure as ../dados.js. Local paths start with "../" because
//  this page lives in the en/ folder.
// =====================================================================

const DADOS = {
  idioma: "en",
  rotulos: { verOnline: "Live demo ↗", codigo: "Code ↗", fotoDe: "Photo of" },
  nome: "Ana Paula Mourão Greghi",
  cargo: "Full Stack Developer",
  resumo:
    "Software Engineer with a degree from UTFPR (Federal University of Technology – Paraná, Brazil). " +
    "I build APIs and responsive web interfaces with C#/.NET, JavaScript and PHP, from the back end to the screen the user sees.",

  busca: {
    endereco: "https://anagreghi.github.io/en/",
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
      titulo: "Acolher · Booking API",
      descricao:
        "REST API behind the clinic's booking: slot availability and creating, viewing and cancelling sessions. " +
        "Database with EF Core and migrations, protection against double booking (including concurrent requests), " +
        "access codes stored as hashes, errors as Problem Details, rate limiting, OpenAPI documentation and integration tests.",
      tecnologias: ["C#", "ASP.NET Core", "EF Core", "SQLite", "OpenAPI", "xUnit", "Docker"],
      demo: "https://acolher-api-ze21.onrender.com/docs",
      codigo: "https://github.com/anagreghi/clinica-api",
      imagem: "../assets/clinica-api.jpg",
    },
    {
      titulo: "Student management with CQRS",
      descricao:
        "API and desktop client for enrolling, transferring and withdrawing students, separating commands and queries " +
        "(CQRS), with audit and database retry decorators and a dedicated read database.",
      tecnologias: ["C#", "ASP.NET Core", "CQRS", "NHibernate", "Dapper", "WPF", "SQL Server"],
      demo: "",
      codigo: "https://github.com/anagreghi/StudentManagementCQRS",
      imagem: "",
    },
    {
      titulo: "Refactoring an anemic domain model",
      descricao:
        "API for an online movie rental store refactored step by step from an anemic model to a rich domain: Value " +
        "Objects, business rules moved from services into entities and a well-organized application layer.",
      tecnologias: ["C#", "ASP.NET Core", "DDD", "NHibernate"],
      demo: "",
      codigo: "https://github.com/anagreghi/AnemicDomainModel",
      imagem: "",
    },
    {
      titulo: "Grão Norte · Full e-commerce with a subscription club",
      descricao:
        "End-to-end fictional specialty coffee store: sign-up with Brazilian tax ID (CPF) validation and passwords " +
        "stored only as hashes, login and password recovery, per-user cart with coupons and shipping by postal code, " +
        "multi-step checkout with simulated Pix, card and bank slip payments, stock per variant, orders with tracking " +
        "and cancellation, a subscription club with a members-only area (pause, skip, switch plans with prorated " +
        "pricing, cancel) and a sales admin dashboard with KPIs, MRR, charts, order and product management and CSV export.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "Hash routing"],
      demo: "../projetos/cafe/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/cafe",
      imagem: "../assets/cafe.svg",
    },
    {
      titulo: "Trilha Aquarela · Course landing page and members area",
      descricao:
        "Sales page for a fictional online course, with an intro video, accordion syllabus with computed course hours, " +
        "testimonials, batch countdown, lead capture with a privacy (LGPD) notice and a PDF guide generated in the browser, " +
        "simulated checkout with coupon and installments, and a members area with progress, lessons, notes, comments, " +
        "downloads, a quiz per module, a bonus unlocked at 50% and a certificate with the student's name.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "PDF"],
      demo: "../projetos/curso/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/curso",
      imagem: "../assets/curso.svg",
    },
    {
      titulo: "Brasa & Massa · Digital menu and delivery",
      descricao:
        "Online menu for a fictional pizzeria: open or closed by each day's hours, scheduled orders while closed, " +
        "half-and-half pizzas, add-ons with limits, minimum order, coupons, fee and time per neighborhood or pickup, " +
        "change for cash, order sent to WhatsApp already formatted, real-time tracking and a kitchen dashboard " +
        "with an order board, sold-out items, store pause and a daily summary.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Storage events", "SVG"],
      demo: "../projetos/delivery/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/delivery",
      imagem: "../assets/delivery.svg",
    },
    {
      titulo: "Morada Serra · Real estate website",
      descricao:
        "Fictional real estate agency with multi-filter search saved in the URL, a map with pins linked to the list, " +
        "favorites and a comparison tool, property pages with a gallery, a mortgage simulator (SAC and Price), visit " +
        "booking with taken slots, a step-by-step listing form with a price estimate, search alerts and an " +
        "agent area with leads and property management.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG"],
      demo: "../projetos/morada-serra/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/morada-serra",
      imagem: "../assets/morada-serra.svg",
    },
    {
      titulo: "Tribuna · Speaker search on Wix",
      descricao:
        "Demo site for a fictional speakers agency, with content in Wix CMS: search by topic, audience and month, " +
        "ranking by fit, the agency's own roster kept apart from its partner network, a profile for each speaker, " +
        "a shareable shortlist, a pre-filled request when no one matches everything and a log of searches " +
        "with no results for the agency.",
      tecnologias: ["Wix Headless", "Wix CMS", "JavaScript", "HTML", "CSS"],
      demo: "https://headless-kthfjzqcqji-greghiapm-1409.wix-site-host.com",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/tribuna",
      imagem: "../assets/tribuna.jpg",
    },
    {
      titulo: "Enseada · Real estate in three languages",
      descricao:
        "Website for a fictional real estate agency in Portuguese, English and Spanish: search through an interactive " +
        "neighborhood map, buy and rent filters, favorite properties and a mortgage simulator comparing SAC and Price.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "Intl"],
      demo: "../projetos/imobiliaria/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/imobiliaria",
      imagem: "../assets/imobiliaria.jpg",
    },
    {
      titulo: "Caixa Certa · B2B catalog with spreadsheet import",
      descricao:
        "Catalog for a fictional packaging company: finds the smallest box for a product's size, draws each box to " +
        "scale, prices by quantity and builds a quote. The supplier's spreadsheet is validated and compared with the " +
        "catalog before publishing.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "CSV"],
      demo: "../projetos/embalagens/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/embalagens",
      imagem: "../assets/embalagens.jpg",
    },
    {
      titulo: "Balancete · Financial dashboard",
      descricao:
        "Dashboard for small businesses with fictional data: results compared with the previous period, monthly income " +
        "and expenses, expenses by category, receivables, CSV import and export and light and dark themes. The charts " +
        "work with the keyboard.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "CSV"],
      demo: "../projetos/painel/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/painel",
      imagem: "../assets/painel.jpg",
    },
    {
      titulo: "Telhado Claro · Solar energy landing page",
      descricao:
        "Lead generation page for a fictional company: a simulator that turns the electricity bill into panels drawn " +
        "on the roof, savings and payback time, and a multi-step form with input masks, validation, privacy (LGPD) " +
        "consent and campaign source tracking.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/energia-solar/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/energia-solar",
      imagem: "../assets/energia-solar.jpg",
    },
    {
      titulo: "Tacacá da Vila · Menu and reservations",
      descricao:
        "Digital menu for a fictional Amazonian restaurant: dietary restriction filters, an order ticket updated with " +
        "every item, pickup or delivery with a fee per neighborhood and table booking with open time slots.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      demo: "../projetos/restaurante/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/restaurante",
      imagem: "../assets/restaurante.jpg",
    },
    {
      titulo: "Folha Alta · Plant quiz",
      descricao:
        "Recommendation quiz for a fictional plant shop: four questions in steps, a percentage match score and a " +
        "warning for species toxic to cats and dogs. The window illustration changes with the answers.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/plantas/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/plantas",
      imagem: "../assets/plantas.jpg",
    },
    {
      titulo: "Novelo · Yarn e-commerce",
      descricao:
        "Fictional online store for knitting and crochet yarn: accent-insensitive search, filters by category, fiber, " +
        "weight and price, sorting, product pages with color and size variants, a yarn calculator per project, a cart " +
        "saved in the browser with coupon and shipping by postal code, and a multi-step checkout up to order confirmation.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "<dialog>", "SVG"],
      demo: "../projetos/loja/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/loja",
      imagem: "../assets/loja.jpg",
    },
    {
      titulo: "Oficina Ladrilho · Before and after gallery",
      descricao:
        "Project portfolio for a fictional restoration workshop: a draggable before/after slider that also works with " +
        "the keyboard, floors generated with SVG patterns, a filterable gallery and a modal view with navigation.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "clip-path"],
      demo: "../projetos/ladrilho/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/ladrilho",
      imagem: "../assets/ladrilho.jpg",
    },
    {
      titulo: "Acolher · Psychology clinic",
      descricao:
        "One-page website for a fictional psychology clinic, with step-by-step online booking: time slots computed " +
        "from each therapist's working hours, national holidays (including movable ones), minimum notice, form " +
        "validation and privacy (LGPD) consent. Bookings are stored by the project's API and show up on the staff " +
        "dashboard, which is password protected. Rules covered by automated tests, with continuous deployment via GitHub Actions.",
      tecnologias: ["C#", ".NET 10", "Blazor WebAssembly", "xUnit", "CSS", "GitHub Actions"],
      demo: "https://anagreghi.github.io/clinica-psicologia/",
      codigo: "https://github.com/anagreghi/clinica-psicologia",
      imagem: "../assets/clinica-psicologia.jpg",
    },
    {
      titulo: "Ateliê Cedro · Guitar configurator",
      descricao:
        "Website for a fictional luthier with a product configurator: visitors choose the model, woods, rosette and " +
        "finish, and the SVG guitar, price and lead time update instantly. Includes build stages in a bar chart and " +
        "an order queue by quarter.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/luthier/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/luthier",
      imagem: "../assets/luthier.jpg",
    },
    {
      titulo: "Prensa · Print customizer",
      descricao:
        "Fictional letterpress studio where visitors type their own text and choose typefaces, ink and paper, seeing " +
        "the printed proof and the mirrored type in the composing stick. Includes a quote calculator by print run and " +
        "number of colors, and a workshop calendar with the next dates computed.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Container queries"],
      demo: "../projetos/tipografia/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/tipografia",
      imagem: "../assets/tipografia.jpg",
    },
    {
      titulo: "Guaraipo · Native honey shop",
      descricao:
        "Fictional shop selling honey from stingless bees: an illustrated shelf navigable by keyboard, a flavor profile " +
        "for each honey, a modal cart with quantities and total, a harvest calendar and an illustrated cross-section of a hive.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "<dialog>"],
      demo: "../projetos/meliponario/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/meliponario",
      imagem: "../assets/meliponario.jpg",
    },
    {
      titulo: "Lá 440 · Piano tuner booking",
      descricao:
        "Online booking for a fictional piano tuner: a monthly calendar with open days and times, a travel fee by " +
        "region and an order summary. The keyboard at the top plays notes with the Web Audio API.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Audio API"],
      demo: "../projetos/piano/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/piano",
      imagem: "../assets/piano.jpg",
    },
    {
      titulo: "Micélio · Growing magazine",
      descricao:
        "Fictional online magazine about growing mushrooms: accent-insensitive search with highlighted results, topic " +
        "filter, a read-later list saved in the browser and a page for each article with its own route and reading time.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Hash routing"],
      demo: "../projetos/cogumelos/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/cogumelos",
      imagem: "../assets/cogumelos.jpg",
    },
    {
      titulo: "Ponteio · Festival website",
      descricao:
        "Fictional Brazilian viola festival with a countdown, a schedule grid by stage and time, a personal agenda saved " +
        "in the browser that warns about overlapping shows, and ticket sales with quantities and total.",
      tecnologias: ["HTML", "CSS Grid", "JavaScript", "localStorage", "SVG"],
      demo: "../projetos/festival/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/festival",
      imagem: "../assets/festival.jpg",
    },
    {
      titulo: "Ponteiro · Customer portal",
      descricao:
        "Portal for a fictional watch repair shop: service order lookup by code, a repair timeline, item-by-item quote " +
        "approval with a recalculated total and a chart of the watch's accuracy test.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/relojoaria/index.html",
      codigo: "https://github.com/anagreghi/anagreghi.github.io/tree/main/projetos/relojoaria",
      imagem: "../assets/relojoaria.jpg",
    },
    {
      titulo: "OWASP Top 10 in C#",
      descricao:
        "Web application security guide: for each OWASP Top 10 item, an example of vulnerable C# code, the fixed " +
        "version and an explanation of the risk, from access control and injection to SSRF.",
      tecnologias: ["C#", "ASP.NET", "Security", "OWASP"],
      demo: "",
      codigo: "https://github.com/anagreghi/OWASP2023",
      imagem: "",
    },
    {
      titulo: "This portfolio",
      descricao:
        "Static, responsive personal website in Portuguese and English, with light/dark themes and content kept " +
        "separate from code (everything comes from one data file per language). Built without frameworks.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      demo: "https://anagreghi.github.io/en/",
      codigo: "https://github.com/anagreghi/anagreghi.github.io",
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
    github: "https://github.com/anagreghi",
    linkedin: "",
  },
};
