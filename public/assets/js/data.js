/* =========================================================
   SITE DATA — edit this file to update the whole website.

   Content source: "Spikeora — Filled Website Requirements".
   Rules from that brief:
     • Never publish invented contact details, prices, history, statistics,
       clients, testimonials, reviews, job openings or guarantees.
     • Anything left EMPTY below is hidden on the website automatically
       (its section, button or icon disappears). Fill it in to show it.
     • Text marked  // DRAFT  is proposed copy: founders must approve it.
     • Items marked // PENDING still need founder input.
   ========================================================= */
const SITE = {
  /* ---------- Brand ---------- */
  name: "Spikeora",
  shortName: "Spikeora",
  logoText: "Spikeora",
  logoImage: "/assets/images/logo.jpeg",
  tagline: "Think Bigger. Build Smarter.",
  founded: "",                       // PENDING: year founded (do not guess)

  /* ---------- Contact (all PENDING: leave empty until confirmed) ---------- */
  email: "",                         // e.g. "hello@yourdomain.com"
  phones: [],                        // e.g. ["+92 3XX XXXXXXX"]
  whatsapp: "",                      // international format, no + or spaces, e.g. "923001234567"
  address: "",                       // full office address (one office only)
  mapEmbedQuery: "",                 // text for the Google map, e.g. "Office name, street, city"
  hours: "",                         // e.g. "Mon – Sat: 10:00 AM – 7:00 PM"
  // Formspree (or similar) form endpoint. Empty = forms show "not connected yet" and send nothing.
  formEndpoint: "",

  // Official profile URLs only. Empty = icon hidden.
  socials: {
    facebook: "",
    instagram: "",
    linkedin: "",
    twitter: "",
    tiktok: "",
    youtube: ""
  },

  /* ---------- Stats ---------- */
  // PENDING: only real, verifiable figures. Empty = stats hidden everywhere.
  // Example: { value: 25, suffix: "+", label: "Projects Delivered" }
  stats: [],

  /* ---------- Services ---------- */
  // All services, categories and starting prices live in assets/js/services.js
  currency: "Rs. ",                  // DRAFT: PKR recommended; confirm PKR vs USD. Only used once real prices are added.

  /* ---------- Process ---------- */
  process: [
    { title: "Discover", text: "We learn about your goals, requirements and what success looks like for you." },
    { title: "Plan", text: "We agree a clear scope, timeline and quotation before any work begins." },
    { title: "Build", text: "We design and develop your solution and share progress along the way." },
    { title: "Launch & Support", text: "We launch, hand over and agree any ongoing support you need." }
  ],

  /* ---------- SAMPLE CONTENT SWITCH ---------- */
  // Items marked `sample: true` are fictional demo content (concept clients and case studies)
  // so the site looks complete while real projects are collected. Case studies show a "Concept" badge.
  // IMPORTANT: set to false (or delete the samples) BEFORE LAUNCH — the requirements brief says
  // no invented clients or case studies may be published as real work.
  showSamples: true,

  /* ---------- Clients (logo strip) ---------- */
  // Real clients with permission only (sample ones are fictional). Empty = logo strip hidden.
  clients: [
    { name: "Crumbly Oven", logo: "/assets/images/clients/crumbly-oven.svg", sample: true },
    { name: "Carevia", logo: "/assets/images/clients/carevia.svg", sample: true },
    { name: "Ledgerloop", logo: "/assets/images/clients/ledgerloop.svg", sample: true }
  ],

  /* ---------- Technologies (home page marquee) ---------- */  // DRAFT: founders to confirm
  techStack: ["React", "Next.js", "TypeScript", "Node.js", "Express", "MongoDB", "PostgreSQL", "Python", "Flutter", "React Native",
              "Firebase", "WordPress", "Shopify", "Figma", "Tailwind CSS", "Docker", "Raspberry Pi", "Arduino", "OpenAI API"],

  /* ---------- Portfolio / case studies ---------- */
  // Each project gets a page: /case-study?id=<id>
  // draft: true = NOT shown on the website. Remove `draft` only after the project
  // is confirmed (status, dates, screenshots, ownership, permission).
  portfolioCategories: ["All", "Website", "Web App", "App", "Branding", "AI & Robotics"],
  portfolio: [
    /* ---- SAMPLE case studies (fictional, shown with a "Concept" badge) ---- */
    { id: "crumbly-oven-store", sample: true, title: "Crumbly Oven Online Store", client: "Crumbly Oven (concept)", category: "Website",
      tags: "E-commerce · Website · Mobile-first", color: "#F59E0B", image: "/assets/images/portfolio/crumbly-oven.svg", link: "", year: "2026", duration: "4 weeks",
      desc: "A warm, mobile-first online store concept for a neighbourhood bakery.",
      challenge: "A small bakery taking orders by phone and WhatsApp needs a simple way for customers to browse products and order online.",
      solution: "A clean storefront with product collections, a quick mobile checkout and an easy dashboard for updating daily items and prices.",
      results: [{ value: "12", label: "Pages designed" }, { value: "3", label: "Order flows" }, { value: "100%", label: "Mobile responsive" }] },
    { id: "carevia-clinic-app", sample: true, title: "Carevia Clinic Booking App", client: "Carevia (concept)", category: "App",
      tags: "Mobile App · UI/UX · Flutter", color: "#14B8A6", image: "/assets/images/portfolio/carevia-app.svg", link: "", year: "2026", duration: "8 weeks",
      desc: "A patient booking app concept for clinics, with appointments, reminders and records.",
      challenge: "Patients struggle to book clinic visits by phone, and receptionists spend hours managing appointments by hand.",
      solution: "A cross-platform app where patients pick a doctor and time slot, get reminders and see their visits, backed by a simple clinic admin panel.",
      results: [{ value: "2", label: "Platforms (iOS & Android)" }, { value: "18", label: "Screens designed" }, { value: "1", label: "Shared codebase" }] },
    { id: "ledgerloop-dashboard", sample: true, title: "Ledgerloop Finance Dashboard", client: "Ledgerloop (concept)", category: "Web App",
      tags: "SaaS · Dashboard · UI/UX", color: "#2563EB", image: "/assets/images/portfolio/ledgerloop-dashboard.svg", link: "", year: "2026", duration: "6 weeks",
      desc: "A clear, data-rich dashboard concept for a small-business finance tool.",
      challenge: "Small business owners need to see income, expenses and invoices at a glance without learning accounting software.",
      solution: "A SaaS dashboard with summary cards, cash-flow charts and invoice tracking, built on a reusable design system.",
      results: [{ value: "4", label: "Core modules" }, { value: "40+", label: "UI components" }, { value: "1", label: "Design system" }] },
    { id: "voltwise-brand", sample: true, title: "Voltwise Brand Identity", client: "Voltwise (concept)", category: "Branding",
      tags: "Logo · Brand Identity · Guidelines", color: "#7C3AED", image: "/assets/images/portfolio/voltwise-brand.svg", link: "", year: "2026", duration: "3 weeks",
      desc: "A bold, energetic identity concept for a smart-energy startup.",
      challenge: "A new energy-tech startup needs a memorable identity that feels modern, trustworthy and works on apps, cards and signage.",
      solution: "A lightning-bolt monogram, a vivid purple and lime palette, typography and a set of applications from app icon to business cards.",
      results: [{ value: "1", label: "Logo system" }, { value: "4", label: "Brand colours" }, { value: "6", label: "Applications" }] },

    /* ---- Founders' real project candidates (hidden until confirmed) ---- */
    { id: "personal-agent-robo", draft: true, title: "Personal Agent / Robo", client: "Internal project", category: "AI & Robotics",
      tags: "Robotics · AI · Software", color: "#8B5CF6", image: "", link: "", year: "", duration: "",
      desc: "A connected robotic platform combining remote control, camera streaming and assistant capabilities.",
      challenge: "", solution: "", results: [] },
    { id: "hey-robo", draft: true, title: "Hey Robo (experimental)", client: "Internal project", category: "AI & Robotics",
      tags: "AI · Speech Recognition", color: "#2563EB", image: "", link: "", year: "", duration: "",
      desc: "An experimental wake-word project exploring custom voice activation for a robotics assistant.",
      challenge: "", solution: "", results: [] },
    { id: "acadexa", draft: true, title: "Acadexa", client: "", category: "Web App",
      tags: "Education · Web Application", color: "#6366F1", image: "", link: "", year: "", duration: "",
      desc: "An education-focused portal concept for organizing institutional information and workflows.",
      challenge: "", solution: "", results: [] },
    { id: "saraiki-student-council", draft: true, title: "Saraiki Student Council Website", client: "Saraiki Student Council", category: "Website",
      tags: "Website · Community", color: "#0EA5E9", image: "", link: "", year: "", duration: "",
      desc: "A web presence designed to support the council's identity, information and community communication.",
      challenge: "", solution: "", results: [] }
  ],

  // "What We Do" tag cloud on the portfolio page
  whatWeDo: ["Website Development", "Web Applications", "Mobile Apps", "Software Development", "AI Solutions", "Automation",
             "Robotics & IoT", "E-commerce", "UI/UX Design", "Branding", "Graphic Design", "Video Editing", "Motion Graphics"],

  /* ---------- Service bucket (the falling tags on Home & Portfolio) ---------- */
  // [label shown on the tag, service id from services.js the tag links to]
  serviceBucket: [
    ["Website Development", "website-development"], ["Web Apps", "web-application-development"],
    ["Mobile Apps", "mobile-app-development"], ["Custom Software", "software-development"],
    ["E-commerce", "ecommerce-development"], ["AI Solutions", "ai-machine-learning"],
    ["AI Chatbots", "ai-machine-learning"], ["Automation", "automation-robotics"],
    ["Robotics & IoT", "automation-robotics"], ["APIs & Backend", "backend-api-database"],
    ["Cloud & Hosting", "cloud-deployment"], ["UI/UX Design", "ui-ux-design"],
    ["Branding", "graphic-design-branding"], ["Logo Design", "graphic-design-branding"],
    ["Social Media Design", "social-media-designing"], ["Packaging Design", "packaging-product-design"],
    ["Video Editing", "video-editing-creation"], ["Motion Graphics", "motion-graphics-animation"]
  ],

  /* ---------- Testimonials ---------- */
  // PENDING: real, approved quotes only. Empty = section hidden.
  // { name: "Client name", role: "Role, Company", text: "Quote", rating: 5 }
  testimonials: [],

  /* ---------- Pricing packages ---------- */
  // price: null = shows "Request a Quote". Add a number only after founders approve real rates.
  packages: [
    {
      name: "Essential", label: "For individuals & startups", price: null, period: "",   // DRAFT
      features: ["Discovery call", "Agreed scope", "Design / development of the selected deliverable", "Responsive implementation where relevant", "Basic QA & handover"],
      featured: false
    },
    {
      name: "Growth", label: "For growing businesses", price: null, period: "",          // DRAFT
      features: ["Discovery & planning", "Multi-page or multi-component scope", "Design & build", "Integrations where agreed", "QA & launch support"],
      featured: true
    },
    {
      name: "Custom Solution", label: "For tailored projects", price: null, period: "",  // DRAFT
      features: ["Tailored features & integrations", "AI & automation", "Ongoing collaboration", "Features defined after discovery"],
      featured: false
    }
  ],
  bundleDiscount: null,              // removed until founders approve a discount policy, e.g. { minServices: 3, percent: 20 }

  /* ---------- FAQ ---------- */  // DRAFT answers: founders to approve
  // Not yet published (PENDING): "Do you work with international clients?" and
  // "How do we start a project?" (add once forms / contact channels work).
  faqs: [
    { q: "How long does a project take?", a: "Timelines depend on the project scope, complexity, required content and feedback cycle. After understanding the requirements, we provide an estimated schedule before work begins." },
    { q: "How much do your services cost?", a: "Pricing depends on the deliverables and project requirements. Share your brief with us and we will review the scope and provide a quotation." },
    { q: "Do you provide support after delivery?", a: "Post-delivery support and maintenance can be discussed and defined in the project proposal. The scope, duration and any applicable charges are agreed before work starts." },
    { q: "Can I request a custom solution?", a: "Yes. Share the problem you want to solve, your goals and any important requirements. We will review the request and discuss a suitable approach." }
  ],

  /* ---------- Company story, mission, vision, values (About page) ---------- */  // DRAFT
  story: "Spikeora is a founder-led digital agency established by Uzair Anjum and Asad Ullah Sikandar. The agency brings together creative design and technology-focused development, with an ambition to help individuals and businesses turn ideas into practical digital solutions. Its service direction spans websites, applications, software, AI-related solutions, branding and digital creative work. The team's approach is to understand the need, plan the right solution and build with clarity and care.",
  mission: "To create practical, thoughtful digital solutions by combining creativity, technology and a clear understanding of each client's needs.",
  vision: "To grow into a trusted digital partner known for meaningful work, continuous innovation and lasting client relationships.",
  values: [
    { title: "Creativity", text: "Approach challenges with fresh thinking." },
    { title: "Integrity", text: "Communicate honestly and set realistic expectations." },
    { title: "Collaboration", text: "Work closely with clients and teammates." },
    { title: "Continuous Learning", text: "Keep improving skills, tools and solutions." }
  ],

  /* ---------- Company history (About page timeline) ---------- */
  // PENDING: 4 real milestones { year, title, text }. Empty = timeline hidden.
  history: [],

  /* ---------- Team ---------- */
  // Everyone on the team, in display order. photo: "/assets/images/team/name.jpg" (square, min 800×800)
  // The first 4 people also appear on the Home and About pages.
  team: [
    { name: "Uzair Anjum", role: "Co-Founder & CEO", initials: "UA", photo: "/assets/images/team/uzair.jpg",   // PENDING LinkedIn, email
      bio: "Uzair Anjum is Co-Founder & CEO of Spikeora, helping shape the agency's creative direction and digital service vision. He focuses on building thoughtful digital experiences and guiding projects from idea to delivery.",   // DRAFT
      linkedin: "", email: "" },
    { name: "Asad Ullah Sikandar", role: "Co-Founder & CTO", initials: "AS", photo: "/assets/images/team/asad.jpg",  // PENDING LinkedIn, email
      bio: "Asad Ullah Sikandar is Co-Founder & CTO of Spikeora, focused on technology, software development and AI-driven solutions. He is interested in turning practical problems into useful digital products through development, experimentation and innovation.",   // DRAFT
      linkedin: "", email: "" }
  ],

  /* ---------- Message from the CEO (/ceo-message) ---------- */  // DRAFT: Uzair to edit/approve
  ceoMessage: {
    memberIndex: 0,   // who signs the message: position in the team list (0 = Uzair Anjum, CEO)
    headline: "Building digital solutions with creativity, clarity and purpose.",
    paragraphs: [
      "At Spikeora, we believe technology is most valuable when it solves real problems and makes everyday work easier. Our goal is to bring creativity and technical thinking together to build useful digital experiences.",
      "We are building this agency around collaboration, continuous learning and a commitment to thoughtful work. From websites and software to design and AI-powered solutions, we want to understand each project before recommending the right approach.",
      "Thank you for considering Spikeora. We look forward to learning about your ideas and exploring how we can bring them to life."
    ]
  },

  /* ---------- Careers (/careers) ---------- */
  careers: {
    perks: [],                       // PENDING: real benefits only. Empty = hidden.
    jobs: [],                        // Empty = "No open positions at the moment."
    // { id: "frontend-developer", title: "...", type: "Full-time", location: "...", experience: "...", summary: "...", requirements: ["..."] }
    acceptingApplications: false     // true = show the application form (needs formEndpoint + a monitored inbox)
  },

  /* ---------- Google reviews (About page) ---------- */
  // PENDING: real Google rating and reviews. The section stays hidden while `items` is empty.
  reviews: {
    rating: 0, count: 0, url: "",
    items: []
  },

  /* ---------- Blog ---------- */
  // Each post gets a page: /post?id=<id>. In `body`, a line starting with "## " is a heading.
  // Empty = Blog shows "Articles coming soon" and is removed from the menu.
  // DRAFT categories: Web Development, Software & Apps, AI & Automation, UI/UX & Design, Branding & Creative.
  // DRAFT topic ideas (not articles): choosing the right website for a small business; website vs web application;
  // what makes good UI/UX; practical AI automation for businesses; preparing for a mobile app project; why responsive design matters.
  // { id: "my-post", title: "...", category: "...", author: "...", date: "Jan 1, 2027", color: "#8B5CF6", image: "", excerpt: "...", body: ["..."] }
  blog: []
};
