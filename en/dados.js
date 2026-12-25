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
      titulo: "Acolher · Clinic with online booking",
      descricao:
        "Complete system for a fictional psychology clinic. On the website, patients choose service, psychologist, day and " +
        "time; the API saves the booking and prevents double booking, even with concurrent requests. Staff get a dashboard " +
        "with access per professional. Brazilian holidays, privacy consent and rules covered by tests.",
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
      titulo: "Digital wallet · Transfers API",
      descricao:
        "API to hold a balance, transfer between users and read statements, with simulated deposits. Money is never spent " +
        "twice even with simultaneous requests, a repeated request is not charged again, and every operation records a debit " +
        "and a credit that add up to zero.",
      tecnologias: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "OpenAPI", "GitHub Actions"],
      demo: "https://api-carteira-1q2a.onrender.com/docs",
      codigo: "https://github.com/greghiapm/api-carteira",
      aviso: "Free hosting: the first load may take about a minute.",
      imagem: "../assets/api-carteira.jpg",
    },
    {
      destaque: true,
      titulo: "Papelada · Receipts, proposals and contracts in PDF",
      descricao:
        "API that takes the data and returns a finished PDF in the brand's color. It validates Brazilian tax IDs, writes " +
        "amounts in words and calculates totals. When something is wrong, the response lists every field at once.",
      tecnologias: ["Rust", "Typst", "OpenAPI", "Docker"],
      demo: "",
      codigo: "https://github.com/greghiapm/papelada",
      imagem: "../assets/papelada.jpg",
    },
    {
      destaque: true,
      titulo: "Restinga · WooCommerce online store",
      descricao:
        "Fictional beachwear store with its own theme and plugin, no page builder: filters by item, color and size, delivery " +
        "calculated by postal code, coupon, free shipping, tax ID validation and an instant-payment discount. Payments are simulated.",
      tecnologias: ["WordPress", "WooCommerce", "PHP", "JavaScript", "CSS"],
      demo: "https://playground.wordpress.net/?mode=seamless&blueprint-url=https://raw.githubusercontent.com/greghiapm/loja-restinga/main/blueprint.json",
      codigo: "https://github.com/greghiapm/loja-restinga",
      aviso: "The store is built in your browser: the first load takes about a minute.",
      imagem: "../assets/restinga.jpg",
    },
    {
      destaque: true,
      titulo: "Grão Norte · Full e-commerce with a subscription club",
      descricao:
        "End-to-end fictional specialty coffee shop: sign-up, cart with coupons and shipping by postal code, checkout with " +
        "simulated payments, stock per variation and order tracking. It has a subscription club with a members area and a " +
        "sales dashboard with metrics, order management and CSV export.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "Hash routing"],
      demo: "../projetos/cafe/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/cafe",
      imagem: "../assets/cafe.svg",
    },
    {
      destaque: true,
      titulo: "Morada Serra · Real estate website",
      descricao:
        "Fictional real estate agency with multi-filter search saved in the URL, a map with pins linked to the list, " +
        "favorites and a comparison tool, property pages with a gallery, a mortgage simulator (SAC and Price), visit " +
        "booking with taken slots, a step-by-step listing form with a price estimate, search alerts and an " +
        "agent area with leads and property management.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG"],
      demo: "../projetos/morada-serra/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/morada-serra",
      imagem: "../assets/morada-serra.svg",
    },
    {
      titulo: "Queiroga & Amarante · Law firm website",
      descricao:
        "Fictional law firm where visitors answer a three-step intake and leave with the document list for their case. They then pick a topic, day, time and an in-person or video meeting with the lawyer for that area. In Portuguese.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Content Security Policy"],
      demo: "../projetos/advocacia/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/advocacia",
      imagem: "../assets/advocacia.jpg",
    },
    {
      titulo: "Pousada Remanso · Room rates and booking requests",
      descricao:
        "Fictional riverside inn with a calendar of free and taken dates, weekend and high-season prices, minimum stay, extra guest and a booking request composed as a WhatsApp message. In Portuguese.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "Content Security Policy"],
      demo: "../projetos/pousada/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/pousada",
      imagem: "../assets/pousada.jpg",
    },
    {
      titulo: "Jatobá Bar e Quintal · Weekly events page",
      descricao:
        "One-page site for a fictional bar whose headline is today's event. In owner mode you can add, edit and remove events, repeat the previous week and generate text ready for WhatsApp. In Portuguese.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Content Security Policy"],
      demo: "../projetos/agenda/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/agenda",
      imagem: "../assets/agenda.jpg",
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
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/curso",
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
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/delivery",
      imagem: "../assets/delivery.svg",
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
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/tribuna",
      imagem: "../assets/tribuna.jpg",
    },
    {
      titulo: "Caixa Certa · B2B catalog with spreadsheet import",
      descricao:
        "Catalog for a fictional packaging company: finds the smallest box for a product's size, draws each box to " +
        "scale, prices by quantity and builds a quote. The supplier's spreadsheet is validated and compared with the " +
        "catalog before publishing.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "CSV"],
      demo: "../projetos/embalagens/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/embalagens",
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
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/painel",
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
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/energia-solar",
      imagem: "../assets/energia-solar.jpg",
    },
    {
      titulo: "Folha Alta · Plant quiz",
      descricao:
        "Recommendation quiz for a fictional plant shop: four questions in steps, a percentage match score and a " +
        "warning for species toxic to cats and dogs. The window illustration changes with the answers.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/plantas/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/plantas",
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
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/loja",
      imagem: "../assets/loja.jpg",
    },
    {
      titulo: "Oficina Ladrilho · Before and after gallery",
      descricao:
        "Project portfolio for a fictional restoration workshop: a draggable before/after slider that also works with " +
        "the keyboard, floors generated with SVG patterns, a filterable gallery and a modal view with navigation.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "clip-path"],
      demo: "../projetos/ladrilho/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/ladrilho",
      imagem: "../assets/ladrilho.jpg",
    },
    {
      titulo: "Ateliê Cedro · Guitar configurator",
      descricao:
        "Website for a fictional luthier with a product configurator: visitors choose the model, woods, rosette and " +
        "finish, and the SVG guitar, price and lead time update instantly. Includes build stages in a bar chart and " +
        "an order queue by quarter.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/luthier/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/luthier",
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
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/tipografia",
      imagem: "../assets/tipografia.jpg",
    },
    {
      titulo: "Guaraipo · Native honey shop",
      descricao:
        "Fictional shop selling honey from stingless bees: an illustrated shelf navigable by keyboard, a flavor profile " +
        "for each honey, a modal cart with quantities and total, a harvest calendar and an illustrated cross-section of a hive.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "<dialog>"],
      demo: "../projetos/meliponario/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/meliponario",
      imagem: "../assets/meliponario.jpg",
    },
    {
      titulo: "Lá 440 · Piano tuner booking",
      descricao:
        "Online booking for a fictional piano tuner: a monthly calendar with open days and times, a travel fee by " +
        "region and an order summary. The keyboard at the top plays notes with the Web Audio API.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Audio API"],
      demo: "../projetos/piano/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/piano",
      imagem: "../assets/piano.jpg",
    },
    {
      titulo: "Micélio · Growing magazine",
      descricao:
        "Fictional online magazine about growing mushrooms: accent-insensitive search with highlighted results, topic " +
        "filter, a read-later list saved in the browser and a page for each article with its own route and reading time.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Hash routing"],
      demo: "../projetos/cogumelos/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/cogumelos",
      imagem: "../assets/cogumelos.jpg",
    },
    {
      titulo: "Ponteio · Festival website",
      descricao:
        "Fictional Brazilian viola festival with a countdown, a schedule grid by stage and time, a personal agenda saved " +
        "in the browser that warns about overlapping shows, and ticket sales with quantities and total.",
      tecnologias: ["HTML", "CSS Grid", "JavaScript", "localStorage", "SVG"],
      demo: "../projetos/festival/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/festival",
      imagem: "../assets/festival.jpg",
    },
    {
      titulo: "Ponteiro · Customer portal",
      descricao:
        "Portal for a fictional watch repair shop: service order lookup by code, a repair timeline, item-by-item quote " +
        "approval with a recalculated total and a chart of the watch's accuracy test.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/relojoaria/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/relojoaria",
      imagem: "../assets/relojoaria.jpg",
    },
    {
      titulo: "OWASP Top 10 in C#",
      descricao:
        "Web application security guide: for each OWASP Top 10 item, an example of vulnerable C# code, the fixed " +
        "version and an explanation of the risk, from access control and injection to SSRF.",
      tecnologias: ["C#", "ASP.NET", "Security", "OWASP"],
      demo: "",
      codigo: "https://github.com/greghiapm/OWASP2023",
      imagem: "",
    },
    {
      titulo: "This portfolio",
      descricao:
        "Static, responsive personal website in Portuguese and English, with light/dark themes and content kept " +
        "separate from code (everything comes from one data file per language). Built without frameworks.",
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
