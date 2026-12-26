// =====================================================================
//  English version of the portfolio content (page: en/index.html).
//  Same structure as ../dados.js. Local paths start with "../" because
//  this page lives in the en/ folder.
// =====================================================================

const DADOS = {
  idioma: "en",
  rotulos: { verOnline: "Live demo ↗", codigo: "Code ↗", fotoDe: "Photo of", maisProjetos: "See more projects", queroUm: "I want one like this" },
  nome: "Ana Paula Mourão Greghi",
  cargo: "Full Stack Developer",
  oferta: "Software engineer · Brazil", // linha ao lado da foto
  chamada: "Websites, online stores and web systems for small businesses",
  resumo:
    "Pick a model close to your business and I adapt it to your brand, your products and the way you work. I am a software engineer with a degree from UTFPR, Brazil, and I work remotely.",

  mensagens: {
    geral: "Hi, Ana Paula! I saw your website and would like to talk about a project.",
    modelo: "Hi, Ana Paula! I saw your model: {modelo}. I would like a quote.",
  },

  busca: {
    endereco: "https://greghiapm.github.io/en/",
    titulo: "Websites and online stores for small businesses | Ana Paula Greghi",
    descricao:
      "Websites, online stores, digital menus, booking and web systems for small businesses. Try the live models and ask for yours on WhatsApp. Remote work.",
    cidade: "Piraju",
    estado: "SP",
  },

  foto: "../assets/foto.jpg",
  curriculo: "",

  sobre: [
    "I build websites, online stores and web systems for people who run their own business and want a good website without the technical jargon.",
    "You tell me how your business works today. I send a written proposal with what is included, the timeline and the price. Then you follow the progress on a test link and ask for changes, and the site only goes live once you approve it.",
    "You talk directly to me from start to finish. I have a degree in Software Engineering from UTFPR, Brazil (2023), and I take care of both what your customers see and what runs behind it, such as orders, bookings and dashboards.",
  ],

  habilidades: {
    "What I build": ["Business websites", "Online stores", "Digital menus", "Online booking"],
    "What you get": ["A site that works on phones", "Direct contact via WhatsApp", "A look that fits your brand"],
    "How I work": ["Written proposal", "Test link to follow along", "Live only once you approve"],
  },

  // "principais" fica sempre à vista; "grupos" abre no botão. Em "já usei", só o que aparece em algum projeto publicado.
  tecnologias: {
    titulo: "Technologies",
    principais: ["HTML", "CSS", "JavaScript", "C#", ".NET", "PHP", "Laravel", "Wix"],
    verTodas: "See all",
    grupos: {
      "Used in my projects": ["TypeScript", "Node.js", "Fastify", "ASP.NET Core", "Blazor", "EF Core", "PostgreSQL", "SQLite", "WordPress", "WooCommerce", "Rust", "Typst", "SVG", "OpenAPI", "Docker", "Git", "GitHub Actions", "Render"],
      "Also available for your project": ["React", "Next.js", "Vue", "Astro", "Tailwind CSS", "Bootstrap", "Python", "MySQL", "Supabase", "Firebase", "Shopify", "Vercel"],
    },
  },

  // The project demos themselves are in Portuguese.
  projetos: [
    {
      destaque: true,
      titulo: "Grão Norte · Full e-commerce with a subscription club",
      modelo: "online store with subscriptions",
      descricao:
        "Sell online and earn monthly from subscribers. Customers buy or subscribe on their own, and you follow orders and sales in a dashboard. Fictional coffee shop.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "Hash routing"],
      demo: "../projetos/cafe/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/cafe",
      imagem: "../assets/cafe.svg",
    },
    {
      destaque: true,
      titulo: "Morada Serra · Real estate website",
      modelo: "real estate website",
      descricao:
        "Clients find a property by map and filters, simulate the mortgage and book a visit. Leads reach the agent already organized. Fictional agency.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG"],
      demo: "../projetos/morada-serra/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/morada-serra",
      imagem: "../assets/morada-serra.svg",
    },
    {
      destaque: true,
      titulo: "Brasa & Massa · Digital menu and delivery",
      modelo: "digital menu with delivery",
      descricao:
        "Get each order ready on WhatsApp, with delivery fee and change worked out, instead of writing it down item by item. The kitchen follows it all on a board. Fictional pizzeria.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Storage events", "SVG"],
      demo: "../projetos/delivery/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/delivery",
      imagem: "../assets/delivery.svg",
    },
    {
      destaque: true,
      titulo: "Acolher · Clinic with online booking",
      modelo: "clinic website with booking",
      descricao:
        "Patients book on their own and two never land on the same slot. The team sees the schedule in a dashboard with a separate login for each professional. Fictional clinic.",
      tecnologias: ["C#", ".NET 10", "Blazor WebAssembly", "ASP.NET Core", "EF Core", "xUnit", "Docker"],
      demo: "https://greghiapm.github.io/clinic-site/",
      codigo: "https://github.com/greghiapm/clinic-site",
      links: [
        { texto: "API docs ↗", url: "https://acolher-api-en-7ucm.onrender.com/docs" },
        { texto: "API code ↗", url: "https://github.com/greghiapm/clinic-api" },
      ],
      aviso: "Free hosting: the API may take about a minute to answer on the first visit.",
      imagem: "../assets/clinica-psicologia.jpg",
    },
    {
      destaque: true,
      titulo: "Trilha Aquarela · Course landing page and members area",
      modelo: "course page with a members area",
      descricao:
        "One page to sell your course and an area where students watch lessons, track progress and get a certificate. Demo course and payments.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Crypto", "localStorage", "SVG", "PDF"],
      demo: "../projetos/curso/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/curso",
      imagem: "../assets/curso.svg",
    },
    {
      destaque: true,
      titulo: "Telhado Claro · Solar energy landing page",
      modelo: "lead generation page",
      descricao:
        "Visitors run the numbers with their own bill and leave their contact details. You receive a request with the details you need to reply. Fictional solar company.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/energia-solar/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/energia-solar",
      imagem: "../assets/energia-solar.jpg",
    },
    {
      titulo: "Queiroga & Amarante · Law firm website",
      modelo: "law firm website",
      descricao:
        "Clients reach the first meeting knowing which documents to bring, with the day and time already chosen. Fictional firm, in Portuguese.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Content Security Policy"],
      demo: "../projetos/advocacia/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/advocacia",
      imagem: "../assets/advocacia.jpg",
    },
    {
      titulo: "Pousada Remanso · Room rates and booking requests",
      modelo: "inn website with booking requests",
      descricao:
        "Guests see the available dates, know what they will pay and send a ready-made booking request on WhatsApp. Fictional inn, in Portuguese.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "Content Security Policy"],
      demo: "../projetos/pousada/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/pousada",
      imagem: "../assets/pousada.jpg",
    },
    {
      titulo: "Jatobá Bar e Quintal · Weekly events page",
      modelo: "weekly events page for a bar",
      descricao:
        "Visitors see what is on today. You change the schedule from your phone and get the text ready for WhatsApp. Fictional bar, in Portuguese.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Content Security Policy"],
      demo: "../projetos/agenda/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/agenda",
      imagem: "../assets/agenda.jpg",
    },
    {
      titulo: "Bancada · Service orders and inventory",
      modelo: "service order and inventory system",
      descricao:
        "The repair shop logs each device, follows the repair and deducts parts from stock. Each technician has their own sign-in, on mobile too. Fictional shop and data, in Portuguese.",
      tecnologias: ["TypeScript", "Next.js", "React", "PostgreSQL", "Playwright"],
      demo: "https://demo-assistencia.onrender.com/login",
      codigo: "",
      aviso: "Sign in with admin@demo.local, password demo1234. The first load may take about a minute.",
      imagem: "../assets/assistencia.jpg",
    },
    {
      titulo: "Digital wallet · Transfers API",
      descricao: "API to hold a balance, transfer between users and read statements, with no repeated charges or double spending.",
      tecnologias: ["TypeScript", "Node.js", "Fastify", "PostgreSQL", "OpenAPI", "GitHub Actions"],
      demo: "https://api-carteira-cqqv.onrender.com/docs",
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
      modelo: "WooCommerce store",
      descricao:
        "A WordPress clothing store you can update yourself: color and size filters, delivery by postal code and an instant-payment discount. Fictional store, simulated payments.",
      tecnologias: ["WordPress", "WooCommerce", "PHP", "JavaScript", "CSS"],
      demo: "https://playground.wordpress.net/?mode=seamless&blueprint-url=https://raw.githubusercontent.com/greghiapm/loja-restinga/main/blueprint.json",
      codigo: "https://github.com/greghiapm/loja-restinga",
      aviso: "The store is built in your browser: the first load takes about a minute.",
      imagem: "../assets/restinga.jpg",
    },
    {
      titulo: "Tribuna · Speaker search on Wix",
      modelo: "agency website with search",
      descricao:
        "Clients describe the event and get the best-matching names, with a list they can share. Content is edited in Wix. Fictional speaker agency.",
      tecnologias: ["Wix Headless", "Wix CMS", "JavaScript", "HTML", "CSS"],
      demo: "https://headless-kthfjzqcqji-greghiapm-1409.wix-site-host.com",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/tribuna",
      imagem: "../assets/tribuna.jpg",
    },
    {
      titulo: "Caixa Certa · B2B catalog with spreadsheet import",
      modelo: "product catalog",
      descricao:
        "Clients enter a size, find the right product and build their own quote. You update the catalog with a spreadsheet. Fictional packaging company.",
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
      modelo: "website with a recommendation quiz",
      descricao:
        "A four-question quiz points undecided visitors to the right product. Fictional plant shop.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/plantas/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/plantas",
      imagem: "../assets/plantas.jpg",
    },
    {
      titulo: "Novelo · Yarn e-commerce",
      modelo: "online store",
      descricao:
        "A complete store, from search to order confirmation, with a calculator that tells how much to buy for each project. Fictional yarn shop.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "<dialog>", "SVG"],
      demo: "../projetos/loja/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/loja",
      imagem: "../assets/loja.jpg",
    },
    {
      titulo: "Oficina Ladrilho · Before and after gallery",
      modelo: "website with a before and after gallery",
      descricao:
        "Show the results of your work: visitors drag the image to compare each job before and after. Fictional restoration workshop.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "clip-path"],
      demo: "../projetos/ladrilho/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/ladrilho",
      imagem: "../assets/ladrilho.jpg",
    },
    {
      titulo: "Ateliê Cedro · Guitar configurator",
      modelo: "website for made-to-order products",
      descricao:
        "Clients build the product their way and see the drawing, price and lead time change right away. Fictional guitar workshop.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG"],
      demo: "../projetos/luthier/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/luthier",
      imagem: "../assets/luthier.jpg",
    },
    {
      titulo: "Prensa · Print customizer",
      modelo: "website for custom products",
      descricao:
        "Clients type their text, see how the piece will look and leave with a quote for the quantity. Fictional print shop.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Container queries"],
      demo: "../projetos/tipografia/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/tipografia",
      imagem: "../assets/tipografia.jpg",
    },
    {
      titulo: "Guaraipo · Native honey shop",
      modelo: "online store for handmade products",
      descricao:
        "A showcase for a few products with a story: each has its own profile, and customers fill the bag on the same page. Fictional honey producer.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SVG", "<dialog>"],
      demo: "../projetos/meliponario/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/meliponario",
      imagem: "../assets/meliponario.jpg",
    },
    {
      titulo: "Lá 440 · Piano tuner booking",
      modelo: "website with booking",
      descricao:
        "Clients pick an available day and time and see the price including travel to their home. Fictional piano tuner.",
      tecnologias: ["HTML", "CSS", "JavaScript", "Web Audio API"],
      demo: "../projetos/piano/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/piano",
      imagem: "../assets/piano.jpg",
    },
    {
      titulo: "Micélio · Mushroom growing magazine",
      modelo: "blog or online magazine",
      descricao:
        "Organize your articles so readers can find a topic, save it for later and come back. Fictional magazine.",
      tecnologias: ["HTML", "CSS", "JavaScript", "localStorage", "Hash routing"],
      demo: "../projetos/cogumelos/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/cogumelos",
      imagem: "../assets/cogumelos.jpg",
    },
    {
      titulo: "Ponteio · Festival website",
      modelo: "event website",
      descricao:
        "Schedule by stage, a personal agenda that warns when two shows clash and ticket sales on the same page. Fictional festival, simulated sales.",
      tecnologias: ["HTML", "CSS Grid", "JavaScript", "localStorage", "SVG"],
      demo: "../projetos/festival/index.html",
      codigo: "https://github.com/greghiapm/greghiapm.github.io/tree/main/projetos/festival",
      imagem: "../assets/festival.jpg",
    },
    {
      titulo: "Ponteiro · Customer portal",
      modelo: "customer area for a repair shop",
      descricao:
        "Customers follow the repair by code and approve the quote item by item, without having to call. Fictional watch repair shop.",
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
