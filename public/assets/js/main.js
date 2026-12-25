/* =========================================================
   MAIN SCRIPT — layout, renderers & interactions.
   Content comes from data.js (SITE object).
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = (n) => SITE.currency + Number(n).toLocaleString();
  // Current page as a clean path: "/", "/about", "/service" … (works with or without ".html")
  const page = (() => {
    const last = location.pathname.split("/").pop().toLowerCase().replace(/\.html$/, "");
    return !last || last === "index" ? "/" : "/" + last;
  })();

  /* ---------------- Icons (inline SVG) ---------------- */
  const svg = (p, vb = "0 0 24 24") =>
    `<svg viewBox="${vb}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const ICONS = {
    code: svg('<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>'),
    phone: svg('<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>'),
    pen: svg('<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/>'),
    megaphone: svg('<path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M16 8a5 5 0 0 1 0 8M19 5a9 9 0 0 1 0 14"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>'),
    share: svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'),
    target: svg('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'),
    camera: svg('<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'),
    server: svg('<rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/>'),
    play: svg('<rect x="2" y="4" width="20" height="16" rx="4"/><path d="m10 9 5 3-5 3z"/>'),
    window: svg('<rect x="2" y="3" width="20" height="18" rx="2.5"/><path d="M2 8h20M6 5.5h.01M9 5.5h.01M7 13l-2 2 2 2M17 13l2 2-2 2M13 12l-2 6"/>'),
    monitor: svg('<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'),
    cart: svg('<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/>'),
    database: svg('<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>'),
    brain: svg('<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>'),
    robot: svg('<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 8V4M9 4h6M9 13h.01M15 13h.01M9 17h6M2 13v2M22 13v2"/>'),
    cloud: svg('<path d="M17.5 19H7a5 5 0 1 1 1.1-9.9A6 6 0 0 1 19.6 11 4 4 0 0 1 17.5 19z"/>'),
    shield: svg('<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>'),
    layout: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>'),
    phoneDesign: svg('<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M9 7h6M9 11h6M9 15h3"/>'),
    layers: svg('<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 12 10 5 10-5M2 17l10 5 10-5"/>'),
    briefcase: svg('<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M2 13h20"/>'),
    print: svg('<path d="M6 9V2h12v7"/><rect x="2" y="9" width="20" height="9" rx="2"/><path d="M6 14h12v8H6z"/>'),
    grid: svg('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    box: svg('<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>'),
    video: svg('<rect x="2" y="5" width="14" height="14" rx="2"/><path d="m16 10 6-4v12l-6-4"/>'),
    motion: svg('<circle cx="15" cy="12" r="6"/><path d="M2 8h5M1 12h6M2 16h5"/>'),
    image: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>'),
    presentation: svg('<path d="M2 3h20M4 3v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3M12 16v5M8 21h8"/><path d="m8 11 3-3 2 2 3-3"/>'),
    billboard: svg('<rect x="2" y="3" width="20" height="12" rx="1.5"/><path d="M7 15v7M17 15v7M6 9h8"/>'),
    click: svg('<path d="m9 9 5 12 1.8-5.2L21 14z"/><path d="M7.2 2.2 8 5.1M5.1 8 2.2 7.2M14 4.1 12 6.2M6.2 12l-2.1 2"/>'),
    check: svg('<path d="M20 6 9 17l-5-5"/>'),
    arrow: svg('<path d="M5 12h14M13 5l7 7-7 7"/>'),
    arrowLeft: svg('<path d="M19 12H5M11 5l-7 7 7 7"/>'),
    mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>'),
    call: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
    pin: svg('<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/></svg>',
    chevron: svg('<path d="m6 9 6 6 6-6"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>'),
    spark: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0z"/></svg>',
    // socials
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8V6c0-.9.6-1 1-1h3V1h-4c-4 0-5 3-5 5v2H6v4h3v11h5V12h3.6l.4-4z"/></svg>',
    instagram: svg('<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'),
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-7-6.1 7H1.4l7.9-9L1 2h7l4.8 6.4zm-1.2 18h1.9L7.1 4H5.1z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 1 0 5.4 6.3V8.7a8 8 0 0 0 4.4 1.3V6.6a4.5 4.5 0 0 1-4.4-4.6z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15V9l5.8 3z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.5.8.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4 0-.2-.2-.3-.5-.4zM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm8.4-18.2A11.8 11.8 0 0 0 1.7 17.8L0 24l6.3-1.7A11.8 11.8 0 0 0 24 12a11.7 11.7 0 0 0-3.6-8.4z"/></svg>'
  };
  const icon = (n) => ICONS[n] || ICONS.spark;

  /* ---------------- Services catalogue (from services.js) ---------------- */
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const slug = (t) => String(t).toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const pad = (n) => String(n).padStart(2, "0");
  const GROUPS = (SITE.serviceGroups || [])
    .filter((g) => !g.hidden)
    .map((g) => ({ ...g, services: (g.services || []).filter((s) => !s.hidden) }))
    .filter((g) => g.services.length);
  GROUPS.forEach((g) => g.services.forEach((s) => { s.group = g; s.items = s.items || []; }));
  SITE.services = GROUPS.flatMap((g) => g.services);
  const FEATURED = SITE.services.some((s) => s.featured) ? SITE.services.filter((s) => s.featured) : SITE.services.slice(0, 10);
  const TOTAL_ITEMS = SITE.services.reduce((a, s) => a + s.items.length, 0);
  const groupItemCount = (g) => g.services.reduce((a, s) => a + s.items.length, 0);
  const findService = (id) => SITE.services.find((s) => s.id === ((SITE.serviceAliases || {})[id] || id));
  const itemAnchor = (item) => "i-" + slug(item);
  const serviceURL = (s, item) => `/service?id=${s.id}${item ? "#" + itemAnchor(item) : ""}`;
  const quoteURL = (s, item) => `/contact?service=${encodeURIComponent(s.title)}${item ? "&item=" + encodeURIComponent(item) : ""}`;
  const roundDown = (n) => (n >= 100 ? Math.floor(n / 50) * 50 : n);

  const idOf = (x) => x.id || slug(x.title);
  // Hide the whole section (or a given wrapper) when its data is empty.
  const hideBlock = (el, sel = "section, .clients-wrap") => { const b = el.closest(sel) || el; b.hidden = true; };
  const visible = (x) => !x.draft && (!x.sample || SITE.showSamples);
  const PROJECTS = (SITE.portfolio || []).filter(visible);
  const CLIENTS = (SITE.clients || []).filter(visible);
  const conceptBadge = (x) => (x.sample ? `<span class="concept-badge">Concept</span>` : "");
  const SOCIALS = Object.entries(SITE.socials || {}).filter(([, url]) => url && url !== "#");
  const caseURL = (p) => `/case-study?id=${idOf(p)}`;
  const postURL = (b) => `/post?id=${idOf(b)}`;
  const param = (k) => new URLSearchParams(location.search).get(k);

  const waLink = (text = "") =>
    `https://wa.me/${SITE.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;
  const telLink = (p) => "tel:" + p.replace(/[^\d+]/g, "");

  /* ---------------- Layout: header ---------------- */
  const NAV = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about",
      children: () => [
        { label: "Our Team", href: "/team" },
        { label: "Careers", href: "/careers" },
        { label: "Message From CEO", href: "/ceo-message" }
      ] },
    { label: "Services", href: "/services", dropdown: true },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Pricing", href: "/pricing" },
    ...((SITE.blog || []).length ? [{ label: "Blog", href: "/blog" }] : []),
    { label: "Contact", href: "/contact" }
  ];
  // Inner pages highlight their parent menu item
  const PARENT = { "/service": "/services", "/post": "/blog", "/case-study": "/portfolio",
    "/team": "/about", "/careers": "/about", "/ceo-message": "/about" };
  const isActive = (href) => (href === page || href === PARENT[page] ? "active" : "");
  const kids = (n) => (n.children ? n.children() : []);

  function logoHTML() {
    const mark = SITE.logoImage
      ? `<img src="${SITE.logoImage}" alt="${SITE.name} logo">`
      : `<span class="logo-mark">${SITE.logoText}</span>`;
    return `<a href="/" class="logo" aria-label="${SITE.name} home">${mark}<span class="logo-text">${SITE.shortName}</span></a>`;
  }

  function renderHeader() {
    const host = $("#site-header");
    if (!host) return;
    // Mega menu: one column per group; big groups get two link columns.
    const cols = (g) => (g.services.length > 10 ? 2 : 1);
    const dropdown = `<div class="dropdown mega">
        <div class="mega-grid" style="grid-template-columns:${GROUPS.map((g) => cols(g) + "fr").join(" ")}">
          ${GROUPS.map((g) => `
            <div class="mega-col">
              <a href="/services#${g.id}" class="mega-title">${g.title}</a>
              <div class="mega-links" style="--cols:${cols(g)}">${g.services
                .map((s) => `<a href="${serviceURL(s)}"><span class="dd-icon">${icon(s.icon)}</span>${s.title}</a>`)
                .join("")}</div>
            </div>`).join("")}
        </div>
        <div class="mega-foot"><span>${roundDown(TOTAL_ITEMS)}+ services across ${SITE.services.length} categories</span><a href="/services">View all services ${icon("arrow")}</a></div>
      </div>`;
    const links = NAV.map((n) => {
      const sub = kids(n);
      const hasSub = n.dropdown || sub.length;
      const menu = n.dropdown ? dropdown
        : sub.length ? `<div class="dropdown simple">${sub.map((k) => `<a href="${k.href}" class="${isActive(k.href)}">${k.label}</a>`).join("")}</div>` : "";
      return `<li class="${n.dropdown ? "has-dropdown has-mega" : sub.length ? "has-dropdown" : ""}"><a href="${n.href}" class="${isActive(n.href)}">${n.label}${hasSub ? `<span class="caret">${icon("chevron")}</span>` : ""}</a>${menu}</li>`;
    }).join("");

    host.innerHTML = `
      <header class="site-header">
        <div class="container nav-wrap">
          ${logoHTML()}
          <nav class="main-nav" aria-label="Main"><ul>${links}</ul></nav>
          <div class="nav-actions">
            <a href="/contact" class="btn btn-primary btn-sm hide-mobile">Start a Project</a>
            <button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
          </div>
        </div>
      </header>
      <div class="mobile-menu" aria-hidden="true">
        <div class="mobile-menu-inner">
          <div class="mobile-top">${logoHTML()}<button class="menu-close" aria-label="Close menu">&times;</button></div>
          <ul>
            ${NAV.map((n) =>
              !n.dropdown && kids(n).length
                ? `<li><button class="mobile-sub-toggle">${n.label}<span class="caret">${icon("chevron")}</span></button>
                    <ul class="mobile-sub"><li><a href="${n.href}">${n.label}</a></li>${kids(n).map((k) => `<li><a href="${k.href}">${k.label}</a></li>`).join("")}</ul></li>`
                : n.dropdown
                ? `<li><button class="mobile-sub-toggle">${n.label}<span class="caret">${icon("chevron")}</span></button>
                    <ul class="mobile-sub"><li><a href="/services">All Services</a></li>${GROUPS.map((g) =>
                      `<li class="mobile-sub-head">${g.title}</li>${g.services.map((s) => `<li><a href="${serviceURL(s)}">${s.title}</a></li>`).join("")}`).join("")}</ul></li>`
                : `<li><a href="${n.href}" class="${isActive(n.href)}">${n.label}</a></li>`
            ).join("")}
          </ul>
          <a href="/contact" class="btn btn-primary btn-block">Start a Project</a>
          ${SITE.email || SITE.phones.length ? `<div class="mobile-contact">
            ${SITE.email ? `<a href="mailto:${SITE.email}">${SITE.email}</a>` : ""}
            ${SITE.phones[0] ? `<a href="${telLink(SITE.phones[0])}">${SITE.phones[0]}</a>` : ""}
          </div>` : ""}
        </div>
      </div>`;

    const header = $(".site-header");
    const menu = $(".mobile-menu");
    const toggle = $(".menu-toggle");
    const setMenu = (open) => {
      menu.classList.toggle("open", open);
      menu.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("no-scroll", open);
    };
    toggle.addEventListener("click", () => setMenu(true));
    $(".menu-close").addEventListener("click", () => setMenu(false));
    menu.addEventListener("click", (e) => { if (e.target === menu) setMenu(false); });
    $$(".mobile-sub-toggle").forEach((b) => b.addEventListener("click", (e) => e.currentTarget.parentElement.classList.toggle("open")));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------- Layout: footer + floating buttons ---------------- */
  function socialLinks() {
    return SOCIALS
      .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${k}">${icon(k)}</a>`)
      .join("");
  }

  function renderFooter() {
    const host = $("#site-footer");
    if (!host) return;
    const year = new Date().getFullYear();
    host.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-cta reveal">
            <h2>Let's build something <span class="grad-text">great together.</span></h2>
            <div class="footer-cta-actions">
              <a href="/contact" class="btn btn-primary">Start a Project ${icon("arrow")}</a>
              ${SITE.whatsapp ? `<a href="${waLink("Hi! I'd like to discuss a project.")}" target="_blank" rel="noopener" class="btn btn-ghost">${icon("whatsapp")} WhatsApp Us</a>` : ""}
            </div>
          </div>
          <div class="footer-grid">
            <div class="footer-brand">
              ${logoHTML()}
              <p>${SITE.tagline} Websites, apps, software, AI and creative design, built with clarity and care.</p>
              ${SOCIALS.length ? `<div class="socials">${socialLinks()}</div>` : ""}
            </div>
            <div>
              <h4>Company</h4>
              <ul>${NAV.filter((n) => !n.dropdown).map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}<li><a href="/team">Our Team</a></li><li><a href="/careers">Careers</a></li></ul>
            </div>
            <div>
              <h4>Services</h4>
              <ul>${FEATURED.slice(0, 7).map((s) => `<li><a href="${serviceURL(s)}">${s.title}</a></li>`).join("")}<li><a href="/services">All services &rarr;</a></li></ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul class="footer-contact">
                ${SITE.address ? `<li>${icon("pin")}<span>${SITE.address}</span></li>` : ""}
                ${SITE.phones.map((p) => `<li>${icon("call")}<a href="${telLink(p)}">${p}</a></li>`).join("")}
                ${SITE.email ? `<li>${icon("mail")}<a href="mailto:${SITE.email}">${SITE.email}</a></li>` : ""}
                ${SITE.hours ? `<li>${icon("clock")}<span>${SITE.hours}</span></li>` : ""}
                <li>${icon("arrow")}<a href="/contact">Send us a message</a></li>
              </ul>
              ${!SITE.email && !SITE.phones.length && !SITE.address ? `<p class="footer-note">Have a project in mind? Tell us about it and we'll get back to you to discuss the right approach.</p>
              <a href="/contact" class="btn btn-ghost btn-sm">Start a Project ${icon("arrow")}</a>` : ""}
            </div>
          </div>
          <div class="footer-bottom">
            <p>&copy; ${year} ${SITE.name}. All rights reserved.</p>
            <p class="footer-tagline">${SITE.tagline}</p>
          </div>
          <div class="footer-wordmark" aria-hidden="true">${SITE.name}</div>
        </div>
      </footer>
      ${SITE.whatsapp ? `<a href="${waLink("Hi! I found you through your website.")}" class="whatsapp-float" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icon("whatsapp")}<span>WhatsApp us</span></a>` : ""}
      <button class="back-to-top" aria-label="Back to top">${icon("arrow")}</button>`;

    const top = $(".back-to-top");
    window.addEventListener("scroll", () => top.classList.toggle("show", window.scrollY > 600), { passive: true });
    top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------------- Renderers (data-render="...") ---------------- */
  const avatar = (p) =>
    p.photo ? `<img src="${p.photo}" alt="${p.name}${p.role ? ", " + p.role : ""}" loading="lazy" width="600" height="600">` : `<span>${p.initials || p.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span>`;

  const thumb = (item, label) =>
    item.image
      ? `<img src="${item.image}" alt="${item.title}" loading="lazy">`
      : `<div class="thumb-placeholder" style="--c:${item.color || "#7c5cff"}"><span>${label || item.category}</span></div>`;

  const R = {
    "site-name": (el) => (el.textContent = SITE.name),
    "founded": (el) => (SITE.founded ? (el.textContent = SITE.founded) : (el.hidden = true)),
    "story": (el) => (el.textContent = SITE.story || ""),
    "mission": (el) => (el.textContent = SITE.mission || ""),
    "vision": (el) => (el.textContent = SITE.vision || ""),
    "values": (el) => {
      el.innerHTML = (SITE.values || []).map((v, i) => `
        <div class="process-step reveal" style="--d:${i * 100}ms"><span class="step-num">${pad(i + 1)}</span><h3>${v.title}</h3><p>${v.text}</p></div>`).join("");
    },

    "clients-marquee": (el) => {
      if (!CLIENTS.length) return hideBlock(el);
      // Honest heading: only say "Our clients" when real (non-sample) clients are listed.
      const label = el.parentElement.querySelector(".clients-label");
      if (label) label.textContent = CLIENTS.some((c) => !c.sample) ? "Our clients" : "Concept brands we've designed";
      const items = [...CLIENTS, ...CLIENTS, ...CLIENTS]
        .map((c) => `<div class="client">${c.logo ? `<img src="${c.logo}" alt="${c.name}">` : `<span>${icon("spark")} ${c.name}</span>`}</div>`)
        .join("");
      el.innerHTML = `<div class="marquee-track">${items}${items}</div>`;
    },

    "text-marquee": (el) => {
      const text = el.dataset.text || "Let's work together";
      const one = Array(6).fill(`<span>${text}</span><i>${icon("spark")}</i>`).join("");
      el.innerHTML = `<div class="marquee-track">${one}${one}</div>`;
    },

    "services-carousel": (el) => {
      el.innerHTML = `
        <div class="carousel-stage"><div class="carousel-ring">
          ${FEATURED.map((s, i) => `
            <a href="${serviceURL(s)}" class="carousel-card" style="--i:${i}">
              <span class="card-num">${String(i + 1).padStart(2, "0")}</span>
              <span class="card-icon">${icon(s.icon)}</span>
              <h3>${s.title}</h3>
              <p>${s.short}</p>
              <span class="card-link">Learn more ${icon("arrow")}</span>
            </a>`).join("")}
        </div></div>
        <div class="carousel-controls">
          <button class="circle-btn" data-dir="-1" aria-label="Previous">${icon("arrowLeft")}</button>
          <span class="carousel-count"><b>01</b> / ${pad(FEATURED.length)}</span>
          <button class="circle-btn" data-dir="1" aria-label="Next">${icon("arrow")}</button>
        </div>`;
      initCarousel(el);
    },

    "services-grid": (el) => {
      el.innerHTML = FEATURED.map((s, i) => categoryCard(s, i)).join("");
    },

    "services-catalog": (el) => renderCatalog(el),

    "tech-marquee": (el) => {
      const list = SITE.techStack || [];
      if (!list.length) return hideBlock(el);
      const shift = el.dataset.offset ? Math.floor(list.length / 2) : 0;
      const row = [...list.slice(shift), ...list.slice(0, shift)].map((t) => `<span class="tech-chip">${icon("spark")}${t}</span>`).join("");
      el.innerHTML = `<div class="marquee-track">${row}${row}</div>`;
    },
    // Real numbers derived from the site's own data (no invented stats).
    "capabilities": (el) => {
      const items = [
        { value: TOTAL_ITEMS, suffix: "+", label: "Services offered" },
        { value: SITE.services.length, suffix: "", label: "Service categories" },
        { value: (SITE.techStack || []).length, suffix: "+", label: "Technologies & tools" }
      ];
      el.classList.add("three");
      el.innerHTML = items.map((s, i) => `
        <div class="stat reveal" style="--d:${i * 100}ms">
          <strong><span class="counter" data-target="${s.value}">0</span><em>${s.suffix}</em></strong>
          <span>${s.label}</span>
        </div>`).join("");
    },
    "services-count": (el) => (el.textContent = roundDown(TOTAL_ITEMS) + "+"),

    "portfolio-grid": (el) => {
      if (!PROJECTS.length) {
        if (el.dataset.empty === "message") {
          el.outerHTML = `<div class="results-empty"><h3>Case studies coming soon</h3><p>We're preparing detailed write-ups of our projects. In the meantime, tell us about yours.</p><a href="/contact" class="btn btn-primary">Start a Project ${icon("arrow")}</a></div>`;
          return;
        }
        return hideBlock(el);
      }
      const limit = Number(el.dataset.limit) || PROJECTS.length;
      el.innerHTML = PROJECTS.slice(0, limit).map((p, i) => `
        <article class="project-card reveal" data-category="${p.category}" style="--d:${(i % 3) * 80}ms">
          <a href="${caseURL(p)}" class="project-thumb" tabindex="-1" aria-hidden="true">${thumb(p)}${conceptBadge(p)}</a>
          <div class="project-body">
            <span class="project-tags">${p.tags}</span>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <a href="${caseURL(p)}" class="card-link">View Case Study ${icon("arrow")}</a>
          </div>
        </article>`).join("");
    },

    "portfolio-filters": (el) => {
      const used = new Set(PROJECTS.map((p) => p.category));
      if (used.size < 2) { el.hidden = true; return; }
      el.innerHTML = SITE.portfolioCategories.filter((c) => c === "All" || used.has(c))
        .map((c, i) => `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${c}">${c}</button>`)
        .join("");
      el.addEventListener("click", (e) => {
        const btn = e.target.closest(".filter-btn");
        if (!btn) return;
        $$(".filter-btn", el).forEach((b) => b.classList.toggle("active", b === btn));
        const f = btn.dataset.filter;
        $$(".project-card").forEach((card) => {
          card.classList.toggle("hidden", f !== "All" && card.dataset.category !== f);
        });
      });
    },

    "stats": (el) => {
      if (!SITE.stats.length) return hideBlock(el, el.dataset.hide || "section");
      el.innerHTML = SITE.stats.map((s) => `
        <div class="stat reveal">
          <strong><span class="counter" data-target="${s.value}">0</span><em>${s.suffix}</em></strong>
          <span>${s.label}</span>
        </div>`).join("");
    },

    /* ---- Home: bento grid of core services, each with a photo ---- */
    // Photos live in /assets/images/home/ (see design/photo-credits.md). Swap in your own with the same names.
    "bento": (el) => {
      const tiles = [
        ["website-development", "web", "web-development.webp", "Laptop on a desk showing website code"],
        ["ai-machine-learning", "ai", "ai-solutions.webp", "Glowing 3D letters spelling AI"],
        ["mobile-app-development", "app", "mobile-apps.webp", "Hand holding a smartphone with apps"],
        ["graphic-design-branding", "brand", "branding.webp", "Colour swatches and brand design work"],
        ["ui-ux-design", "ux", "ui-ux.webp", "Designer sketching app wireframes on paper"],
        ["software-development", "soft", "software.webp", "Code editor open on a laptop"]
      ].map(([id, area, img, alt]) => ({ sv: findService(id), area, img, alt })).filter((t) => t.sv);
      if (!tiles.length) return hideBlock(el);
      el.innerHTML = tiles.map((t, i) => `
        <a class="bento-tile spot reveal" href="${serviceURL(t.sv)}" style="grid-area:${t.area};--d:${(i % 3) * 90}ms">
          <div class="tile-visual photo">
            <img src="/assets/images/home/${t.img}" alt="${t.alt}" loading="lazy" decoding="async">
            <span class="tile-chip" aria-hidden="true">${icon(t.sv.icon)}</span>
          </div>
          <div class="tile-body">
            <div><h3>${t.sv.title}</h3><p>${t.sv.short}</p></div>
            <span class="tile-more">${t.sv.items.length} services ${icon("arrow")}</span>
          </div>
        </a>`).join("");
    },

    /* ---- Home: founders line under the manifesto ---- */
    "founders-inline": (el) => {
      const t = (SITE.team || []).slice(0, 2);
      if (!t.length) return hideBlock(el);
      el.innerHTML = `<div class="avatars">${t.map((m) => `<span class="avatar">${avatar(m)}</span>`).join("")}</div>
        <div><b>${t.map((m) => m.name).join(" &amp; ")}</b><small>Co-founders, ${SITE.shortName}</small></div>`;
    },

    /* ---- Home: horizontal process panels ---- */
    "process-panels": (el) => {
      const STEP_PHOTOS = [
        ["step-discover.webp", "Team workshop with sticky notes on the wall"],
        ["step-plan.webp", "Planning a project on a whiteboard"],
        ["step-build.webp", "Team working together on laptops"],
        ["step-launch.webp", "Colleagues celebrating with a high five"]
      ];
      const steps = SITE.process || [];
      if (!steps.length) return hideBlock(el, ".hscroll");
      el.innerHTML = steps.map((p, i) => `
        <article class="hpanel spot">
          <div class="hpanel-top"><span class="hpanel-num">0${i + 1}</span><span class="hpanel-of">Step ${i + 1} of ${steps.length}</span></div>
          <div class="hpanel-photo"><img src="/assets/images/home/${STEP_PHOTOS[i % 4][0]}" alt="${STEP_PHOTOS[i % 4][1]}" loading="lazy" decoding="async"></div>
          <div class="hpanel-body"><h3>${p.title}</h3><p>${p.text}</p></div>
        </article>`).join("") + `
        <article class="hpanel hpanel-cta">
          <span class="eyebrow">Ready when you are</span>
          <h3>Let's start with a conversation.</h3>
          <a href="/contact" class="btn btn-primary">Start a Project ${icon("arrow")}</a>
        </article>`;
    },

    /* ---- Home: stacking case-study cards ---- */
    "work-stack": (el) => {
      if (!PROJECTS.length) return hideBlock(el, ".work-section");
      const list = PROJECTS.slice(0, Number(el.dataset.limit) || 3);
      el.innerHTML = list.map((p, i) => `
        <article class="stack-card" style="--i:${i};--c:${p.color || "#8B5CF6"}">
          <div class="stack-inner">
            <div class="stack-info">
              <span class="stack-index">0${i + 1} <em>/ 0${list.length}</em></span>
              <span class="project-tags">${p.tags}</span>
              <h3>${p.title}</h3>
              <p>${p.desc}</p>
              ${(p.results || []).length ? `<ul class="stack-metrics">${p.results.map((r) => `<li><b>${r.value}</b><span>${r.label}</span></li>`).join("")}</ul>` : ""}
              <a href="${caseURL(p)}" class="btn btn-ghost btn-sm">View Case Study ${icon("arrow")}</a>
            </div>
            <a href="${caseURL(p)}" class="stack-media" tabindex="-1" aria-hidden="true">${thumb(p)}${conceptBadge(p)}</a>
          </div>
        </article>`).join("");
    },

    "process": (el) => {
      el.innerHTML = SITE.process.map((p, i) => `
        <div class="process-step reveal" style="--d:${i * 100}ms">
          <span class="step-num">0${i + 1}</span>
          <h3>${p.title}</h3>
          <p>${p.text}</p>
        </div>`).join("");
    },

    "testimonials": (el) => {
      if (!SITE.testimonials.length) return hideBlock(el);
      el.innerHTML = SITE.testimonials.map((t, i) => `
        <figure class="testimonial reveal" style="--d:${i * 100}ms">
          <div class="stars">${ICONS.star.repeat(t.rating)}</div>
          <blockquote>“${t.text}”</blockquote>
          <figcaption><span class="avatar sm">${avatar(t)}</span><div><b>${t.name}</b><small>${t.role}</small></div></figcaption>
        </figure>`).join("");
    },

    "packages": (el) => {
      el.innerHTML = SITE.packages.map((p, i) => `
        <div class="price-card reveal ${p.featured ? "featured" : ""}" style="--d:${i * 100}ms">
          ${p.badge ? `<span class="badge-pop">${p.badge}</span>` : ""}
          <span class="price-label">${p.label}</span>
          <h3>${p.name}</h3>
          <div class="price">${p.price ? `<small>Starting at</small>${money(p.price)}<em>${p.period}</em>` : `<span class="price-custom">Custom quote</span>`}</div>
          <ul>${p.features.map((f) => `<li>${icon("check")}${f}</li>`).join("")}</ul>
          <a href="/contact?package=${encodeURIComponent(p.name)}" class="btn ${p.featured ? "btn-primary" : "btn-ghost"} btn-block">${p.price ? "Get Started" : "Request a Quote"}</a>
        </div>`).join("");
    },

    "faq": (el) => {
      el.innerHTML = SITE.faqs.map((f, i) => `
        <div class="faq-item ${i === 0 ? "open" : ""}">
          <button class="faq-q" aria-expanded="${i === 0}">${f.q}<span class="faq-icon">${icon("plus")}</span></button>
          <div class="faq-a"><div><p>${f.a}</p></div></div>
        </div>`).join("");
      el.addEventListener("click", (e) => {
        const q = e.target.closest(".faq-q");
        if (!q) return;
        const item = q.parentElement;
        const open = !item.classList.contains("open");
        $$(".faq-item", el).forEach((it) => { it.classList.remove("open"); $(".faq-q", it).setAttribute("aria-expanded", "false"); });
        item.classList.toggle("open", open);
        q.setAttribute("aria-expanded", String(open));
      });
    },

    "blog-grid": (el) => {
      el.innerHTML = SITE.blog.map((b, i) => `
        <article class="blog-card reveal" style="--d:${(i % 3) * 80}ms">
          <div class="project-thumb">${thumb(b, b.category)}</div>
          <div class="project-body">
            <span class="project-tags">${b.category} · ${b.date}</span>
            <h3>${b.title}</h3>
            <p>${b.excerpt}</p>
            <a href="${postURL(b)}" class="card-link">Read Article ${icon("arrow")}</a>
          </div>
        </article>`).join("");
    },

    "contact-info": (el) => {
      const cards = [
        SITE.phones.length && `<a class="info-card" href="${telLink(SITE.phones[0])}"><span class="card-icon">${icon("call")}</span><div><small>Call us</small>${SITE.phones.map((p) => `<b>${p}</b>`).join("")}</div></a>`,
        SITE.email && `<a class="info-card" href="mailto:${SITE.email}"><span class="card-icon">${icon("mail")}</span><div><small>Email us</small><b>${SITE.email}</b></div></a>`,
        SITE.whatsapp && `<a class="info-card" href="${waLink()}" target="_blank" rel="noopener"><span class="card-icon">${icon("whatsapp")}</span><div><small>WhatsApp</small><b>Chat with us</b></div></a>`,
        SITE.address && `<div class="info-card"><span class="card-icon">${icon("pin")}</span><div><small>Visit us</small><b>${SITE.address}</b></div></div>`,
        SITE.hours && `<div class="info-card"><span class="card-icon">${icon("clock")}</span><div><small>Working hours</small><b>${SITE.hours}</b></div></div>`
      ].filter(Boolean);
      el.innerHTML = cards.length ? cards.join("")
        : `<ol class="next-steps">
            <li><span>01</span><div><b>Send your brief</b><p>Share your idea, goals and any references using the form.</p></div></li>
            <li><span>02</span><div><b>We review it</b><p>The founders read every enquiry and come back with questions or next steps.</p></div></li>
            <li><span>03</span><div><b>Scope &amp; quotation</b><p>We agree the scope, timeline and a clear quotation before work begins.</p></div></li>
          </ol>`;
    },
    "map": (el) => {
      if (!SITE.mapEmbedQuery && !SITE.address) return hideBlock(el, ".map-embed");
      el.innerHTML = `<iframe title="Office location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(SITE.mapEmbedQuery || SITE.address)}&output=embed"></iframe>`;
    },

    "service-options": (el) => {
      el.innerHTML = `<option value="">Select a service</option>` +
        GROUPS.map((g) => `<optgroup label="${esc(g.title)}">${g.services.map((s) => `<option>${esc(s.title)}</option>`).join("")}</optgroup>`).join("") +
        `<option>Other</option>`;
      const params = new URLSearchParams(location.search);
      const pre = params.get("service");
      if (pre) el.value = pre;
      const pkg = params.get("package");
      const item = params.get("item");
      const msg = $("#message");
      if (pkg && msg) msg.value = `I'm interested in the "${pkg}" package.`;
      if (item && msg) msg.value = `I'm interested in: ${item}${pre ? ` (${pre})` : ""}.\n\nProject details: `;
    },

    "service-detail": (el) => renderServiceDetail(el),

    /* ---- About ---- */
    "history": (el) => {
      if (!(SITE.history || []).length) return hideBlock(el);
      el.innerHTML = (SITE.history || []).map((h, i) => `
        <div class="timeline-item reveal" style="--d:${i * 100}ms">
          <span class="step-num">${pad(i + 1)}</span>
          <span class="timeline-year">${h.year}</span>
          <h3>${h.title}</h3>
          <p>${h.text}</p>
        </div>`).join("");
    },
    "reviews": (el) => {
      const r = SITE.reviews || {};
      const section = el.closest("section");
      if (!r.items || !r.items.length) { if (section) section.hidden = true; return; }
      el.innerHTML = `
        <div class="reviews-summary">
          <b>${Number(r.rating).toFixed(1)}</b>
          <div><div class="stars">${ICONS.star.repeat(Math.round(r.rating))}</div><span>Based on ${r.count} Google reviews</span></div>
          ${r.url ? `<a href="${r.url}" target="_blank" rel="noopener" class="btn btn-ghost btn-sm">See all reviews</a>` : ""}
        </div>
        <div class="testimonials-grid">${r.items.map((t, i) => `
          <figure class="testimonial reveal" style="--d:${(i % 3) * 100}ms">
            <div class="stars">${ICONS.star.repeat(t.rating || 5)}</div>
            <blockquote>“${t.text}”</blockquote>
            <figcaption><span class="avatar sm">${avatar(t)}</span><div><b>${t.name}</b><small>${t.date || "Google review"}</small></div></figcaption>
          </figure>`).join("")}</div>`;
    },

    /* ---- Team ---- */
    "team": (el) => {
      const people = (SITE.team || []).slice(0, Number(el.dataset.limit) || undefined);
      const more = el.parentElement.querySelector(".team-more");
      if (more && people.length >= (SITE.team || []).length) more.hidden = true;
      el.innerHTML = people.map((m, i) => `
        <div class="team-card reveal" style="--d:${(i % 4) * 80}ms">
          <div class="avatar lg">${avatar(m)}</div>
          <h3>${m.name}</h3>
          <span class="team-role">${m.role}</span>
          ${m.bio ? `<p>${m.bio}</p>` : ""}
          ${(m.linkedin && m.linkedin !== "#") || m.email ? `<div class="socials">
            ${m.linkedin && m.linkedin !== "#" ? `<a href="${m.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon("linkedin")}</a>` : ""}
            ${m.email ? `<a href="mailto:${m.email}" aria-label="Email ${m.name}">${icon("mail")}</a>` : ""}</div>` : ""}
        </div>`).join("");
    },

    /* ---- CEO message ---- */
    "ceo-message": (el) => {
      const m = SITE.ceoMessage || {};
      const f = SITE.team[m.memberIndex || 0] || SITE.team[0];
      el.innerHTML = `
        <div class="ceo-layout">
          <div class="ceo-card reveal">
            <div class="avatar xl">${avatar(f)}</div>
            <h3>${f.name}</h3>
            <span class="team-role">${f.role}</span>
            <div class="socials">
              ${f.linkedin && f.linkedin !== "#" ? `<a href="${f.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${icon("linkedin")}</a>` : ""}
              ${f.email ? `<a href="mailto:${f.email}" aria-label="Email">${icon("mail")}</a>` : ""}
            </div>
          </div>
          <div class="ceo-text reveal" style="--d:120ms">
            <span class="eyebrow">A note from our CEO</span>
            <h2 class="ceo-quote">“${m.headline || ""}”</h2>
            ${(m.paragraphs || []).map((p) => `<p class="lead">${p}</p>`).join("")}
            <p class="ceo-sign">${f.name}<small>${f.role}, ${SITE.name}</small></p>
          </div>
        </div>`;
    },

    /* ---- Careers ---- */
    "perks": (el) => {
      // No perks listed yet: show the company values instead (real, from the brief).
      const perks = ((SITE.careers || {}).perks || []);
      const list = perks.length ? perks : (SITE.values || []).map((v) => `<b>${v.title}</b> &mdash; ${v.text}`);
      if (!list.length) return hideBlock(el);
      el.innerHTML = list.map((p) => `<li>${icon("check")}<span>${p}</span></li>`).join("");
    },
    "jobs": (el) => {
      const jobs = (SITE.careers || {}).jobs || [];
      if (!jobs.length) { el.innerHTML = `<div class="results-empty"><h3>No open positions at the moment</h3><p>We'll post new roles here when they open. Please check back later.</p></div>`; return; }
      el.innerHTML = jobs.map((j, i) => `
        <div class="job faq-item ${i === 0 ? "open" : ""}">
          <button class="faq-q" aria-expanded="${i === 0}">
            <span class="job-head"><b>${j.title}</b><span class="job-meta"><span>${j.type}</span><span>${j.location}</span><span>${j.experience}</span></span></span>
            <span class="faq-icon">${icon("plus")}</span>
          </button>
          <div class="faq-a"><div>
            <p>${j.summary}</p>
            <ul class="check-list compact">${j.requirements.map((r) => `<li>${icon("check")}${r}</li>`).join("")}</ul>
            <a href="#apply" class="btn btn-primary btn-sm" data-apply="${esc(j.title)}">Apply for this role ${icon("arrow")}</a>
          </div></div>
        </div>`).join("");
      el.addEventListener("click", (e) => {
        const q = e.target.closest(".faq-q");
        if (q) {
          const item = q.parentElement, open = !item.classList.contains("open");
          item.classList.toggle("open", open);
          q.setAttribute("aria-expanded", String(open));
        }
        const apply = e.target.closest("[data-apply]");
        if (apply) { const sel = $("#position"); if (sel) sel.value = apply.dataset.apply; }
      });
    },
    "apply": (el) => { if (!(SITE.careers || {}).acceptingApplications) hideBlock(el); },
    "job-options": (el) => {
      el.innerHTML = `<option value="">Select a position</option>` +
        ((SITE.careers || {}).jobs || []).map((j) => `<option>${esc(j.title)}</option>`).join("") + `<option>General application</option>`;
    },

    /* ---- Portfolio extras ---- */
    /* ---- Service bucket: tags that fall, stack and can be thrown (physics in effects.js) ---- */
    "service-bucket": (el) => {
      const tags = (SITE.serviceBucket || []).map(([label, id]) => ({ label, s: findService(id) })).filter((t) => t.s);
      if (!tags.length) return hideBlock(el);
      const tone = (i) => (i % 6 === 2 ? " navy" : i % 5 === 4 ? " lilac" : "");
      el.innerHTML = `
        <div class="bucket-light" aria-hidden="true"><i></i><i></i><i></i></div>
        <div class="bucket-copy">
          <span class="eyebrow light">What we do</span>
          <h3 class="bucket-title">Imagine.<br>Create.<br><em>Evolve.</em></h3>
          <p>Websites, apps, software, AI and design, all from one team. Go on, grab a tag and throw it.</p>
          <a href="/services" class="btn btn-light btn-sm">Explore All Services ${icon("arrow")}</a>
        </div>
        <button class="bucket-reset" type="button" aria-label="Drop the tags again" title="Drop again">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>
        </button>
        <div class="bucket-stage" aria-hidden="true">${tags.map((t, i) =>
          `<a class="bucket-pill${tone(i)}" href="${serviceURL(t.s)}" tabindex="-1" draggable="false">${t.label}</a>`).join("")}</div>
        <ul class="visually-hidden">${tags.map((t) => `<li><a href="${serviceURL(t.s)}">${t.label}</a></li>`).join("")}</ul>`;
    },

    "what-we-do": (el) => {
      el.innerHTML = (SITE.whatWeDo || []).map((t) => `<li>${t}</li>`).join("");
    },
    "case-study": (el) => renderCaseStudy(el),

    /* ---- Blog ---- */
    "blog-list": (el) => renderBlogList(el),
    "post": (el) => renderPost(el),
    "calculator": (el) => renderCalculator(el),
    "email": (el) => {
      if (!SITE.email) return hideBlock(el, el.dataset.hide || "p");
      el.textContent = SITE.email; if (el.tagName === "A") el.href = "mailto:" + SITE.email;
    },
    "whatsapp-link": (el) => {
      if (!SITE.whatsapp) { el.hidden = true; return; }
      el.href = waLink("Hi! I'd like to discuss a project.");
    }
  };

  /* ---------------- Service cards & catalogue (/services) ---------------- */
  function categoryCard(s, i) {
    const preview = s.items.slice(0, 4);
    const more = s.items.length - preview.length;
    return `
      <a href="${serviceURL(s)}" class="service-card reveal" style="--d:${(i % 3) * 80}ms">
        <span class="card-num">${pad(i + 1)}</span>
        <span class="card-icon">${icon(s.icon)}</span>
        <h3>${s.title}</h3>
        <p>${s.short}</p>
        ${s.items.length ? `<ul class="chip-list">${preview.map((it) => `<li>${it}</li>`).join("")}${more > 0 ? `<li class="more">+${more} more</li>` : ""}</ul>` : ""}
        <span class="card-link">${s.items.length ? `View all ${s.items.length} services` : "Explore service"} ${icon("arrow")}</span>
      </a>`;
  }

  function renderCatalog(el) {
    el.innerHTML = `
      <div class="catalog-toolbar">
        <div class="filters" role="group" aria-label="Filter by group">
          <button class="filter-btn active" data-group="all" aria-pressed="true">All <small>${SITE.services.length}</small></button>
          ${GROUPS.map((g) => `<button class="filter-btn" data-group="${g.id}" aria-pressed="false">${g.title} <small>${g.services.length}</small></button>`).join("")}
        </div>
        <label class="catalog-search">${icon("search")}
          <input type="search" placeholder="Search ${roundDown(TOTAL_ITEMS)}+ services, e.g. logo, Shopify, chatbot" aria-label="Search all services" autocomplete="off">
        </label>
      </div>
      <div class="catalog-results" aria-live="polite" hidden></div>
      ${GROUPS.map((g) => `
        <div class="catalog-group" id="${g.id}" data-group="${g.id}">
          <div class="section-head row">
            <div><span class="eyebrow">${g.eyebrow || g.title}</span><h2>${g.title}</h2>${g.intro ? `<p class="lead">${g.intro}</p>` : ""}</div>
            <span class="group-count">${g.services.length} categories · ${groupItemCount(g)} services</span>
          </div>
          <div class="services-grid">${g.services.map((s, i) => categoryCard(s, i)).join("")}</div>
        </div>`).join("")}`;

    const input = $(".catalog-search input", el);
    const results = $(".catalog-results", el);
    const groupsEls = $$(".catalog-group", el);
    let group = "all";

    const showGroup = (id) => {
      group = GROUPS.some((g) => g.id === id) ? id : "all";
      $$(".filter-btn", el).forEach((b) => {
        const on = b.dataset.group === group;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      search();
    };

    const search = () => {
      const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      const searching = words.join("").length >= 2;
      groupsEls.forEach((g) => (g.hidden = searching || (group !== "all" && g.dataset.group !== group)));
      results.hidden = !searching;
      if (!searching) return;

      const pool = GROUPS.filter((g) => group === "all" || g.id === group).flatMap((g) => g.services);
      const match = (text) => words.every((w) => text.toLowerCase().includes(w));
      let total = 0;
      const blocks = pool.map((s) => {
        const catHit = match(s.title + " " + s.group.title);
        const hits = s.items.filter((it) => match(it + " " + s.title));
        if (!hits.length && !catHit) return "";
        total += hits.length || 1;
        return `
          <div class="result-block">
            <a href="${serviceURL(s)}" class="result-head"><span class="dd-icon">${icon(s.icon)}</span><span><b>${s.title}</b><small>${s.group.title}</small></span>${icon("arrow")}</a>
            ${hits.length ? `<ul class="chip-list links">${hits.map((it) => `<li><a href="${serviceURL(s, it)}">${it}</a></li>`).join("")}</ul>` : ""}
          </div>`;
      }).join("");

      results.innerHTML = total
        ? `<p class="results-count">${total} result${total === 1 ? "" : "s"} for “${esc(input.value.trim())}”</p><div class="results-grid">${blocks}</div>`
        : `<div class="results-empty"><h3>No exact match for “${esc(input.value.trim())}”</h3>
             <p>Tell us what you need and we'll let you know whether it's something we can help with.</p>
             <a href="/contact?item=${encodeURIComponent(input.value.trim())}" class="btn btn-primary">Ask about it ${icon("arrow")}</a></div>`;
    };

    $(".filters", el).addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (btn) showGroup(btn.dataset.group);
    });
    input.addEventListener("input", search);

    // Deep links: /services#design  or  /services?q=logo
    const q = new URLSearchParams(location.search).get("q");
    if (q) input.value = q;
    const hash = location.hash.slice(1);
    if (GROUPS.some((g) => g.id === hash)) showGroup(hash); else search();
    window.addEventListener("hashchange", () => {
      const h = location.hash.slice(1);
      if (GROUPS.some((g) => g.id === h)) { input.value = ""; showGroup(h); el.scrollIntoView({ behavior: "smooth" }); }
    });
  }

  /* ---------------- Service detail page ---------------- */
  function renderServiceDetail(el) {
    const s = findService(new URLSearchParams(location.search).get("id"));
    if (!s) { location.replace("/services"); return; }
    const g = s.group;
    document.title = `${s.title} | ${SITE.name}`;
    const siblings = g.services.filter((x) => x.id !== s.id);

    el.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb"><a href="/">Home</a> / <a href="/services">Services</a> / <a href="/services#${g.id}">${g.title}</a> / <span>${s.title}</span></nav>
          <span class="hero-icon">${icon(s.icon)}</span>
          <h1>${s.title}</h1>
          <p class="lead">${s.short}</p>
          <div class="hero-actions">
            <a href="${quoteURL(s)}" class="btn btn-primary">Request a Quote ${icon("arrow")}</a>
            ${s.items.length ? `<a href="#all-services" class="btn btn-ghost">View all ${s.items.length} services</a>` : ""}
            ${s.price ? `<span class="from-price">Starting from <b>${money(s.price)}</b></span>` : ""}
          </div>
        </div>
      </section>
      <section class="section">
        <div class="container split">
          <div class="reveal">
            <span class="eyebrow">Overview</span>
            <h2>What we deliver</h2>
            <p class="lead">${s.description || s.short}</p>
            ${s.features ? `<ul class="check-list">${s.features.map((f) => `<li>${icon("check")}${f}</li>`).join("")}</ul>` : ""}
          </div>
          <div class="detail-visual reveal" style="--d:120ms">
            <div class="glass-card big">
              <img class="detail-illustration" src="/assets/images/illustrations/${g.id === "design" ? "design" : "development"}.svg" alt="" width="600" height="420" loading="lazy">
              <span class="card-icon xl">${icon(s.icon)}</span>
              <h3>Why choose us for ${s.title}?</h3>
              <ul class="mini-list">
                <li>${icon("check")}Clear scope and quotation before work begins</li>
                <li>${icon("check")}Direct communication with the founders</li>
                <li>${icon("check")}Progress shared along the way</li>
                <li>${icon("check")}Support options agreed upfront</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      ${s.items.length ? `
      <section class="section alt" id="all-services">
        <div class="container">
          <div class="section-head row">
            <div><span class="eyebrow">${s.items.length} services</span><h2>Everything in <span class="grad-text">${s.title}</span></h2></div>
            ${s.items.length > 8 ? `<label class="catalog-search sm">${icon("search")}<input type="search" placeholder="Filter these services" aria-label="Filter ${esc(s.title)} services" autocomplete="off"></label>` : ""}
          </div>
          <div class="item-grid">${s.items.map((it, i) => `
            <div class="item-card" id="${itemAnchor(it)}" data-name="${esc(it.toLowerCase())}">
              <span class="item-num">${pad(i + 1)}</span>
              <h3>${it}</h3>
              <a href="${quoteURL(s, it)}" class="card-link">Get a quote ${icon("arrow")}</a>
            </div>`).join("")}</div>
          <div class="results-empty" hidden>
            <h3>Not listed?</h3>
            <p>Send us the details and we'll let you know whether it's something we can help with.</p>
            <a href="${quoteURL(s)}" class="btn btn-primary">Ask about it ${icon("arrow")}</a>
          </div>
        </div>
      </section>` : ""}
      <section class="section">
        <div class="container">
          <div class="section-head center"><span class="eyebrow">Our Process</span><h2>How we work</h2></div>
          <div class="process-grid" data-render="process"></div>
        </div>
      </section>
      ${siblings.length ? `
      <section class="section alt">
        <div class="container">
          <div class="section-head row"><div><span class="eyebrow">Explore more</span><h2>More in ${g.title}</h2></div><a href="/services" class="btn btn-ghost">All services</a></div>
          <div class="sibling-grid">${siblings.map((o) => `
            <a href="${serviceURL(o)}" class="sibling-link"><span class="dd-icon">${icon(o.icon)}</span><span><b>${o.title}</b><small>${o.items.length} services</small></span>${icon("arrow")}</a>`).join("")}</div>
        </div>
      </section>` : ""}`;

    // Item filter
    const filter = $("#all-services input", el);
    if (filter) {
      const cards = $$(".item-card", el);
      const empty = $("#all-services .results-empty", el);
      filter.addEventListener("input", () => {
        const words = filter.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
        let shown = 0;
        cards.forEach((c) => {
          const ok = words.every((w) => c.dataset.name.includes(w));
          c.hidden = !ok;
          if (ok) shown++;
        });
        empty.hidden = shown > 0;
      });
    }

    // Jump to & highlight a specific service (/service?id=x#i-item)
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target && target.classList.contains("item-card")) {
      target.classList.add("highlight");
      requestAnimationFrame(() => target.scrollIntoView({ block: "center" }));
    }
  }

  /* ---------------- Case study page ---------------- */
  function renderCaseStudy(el) {
    const list = PROJECTS;
    const i = list.findIndex((p) => idOf(p) === param("id"));
    if (i < 0) { location.replace("/portfolio"); return; }
    const p = list[i], next = list[(i + 1) % list.length];
    document.title = `${p.title} | Case Study | ${SITE.name}`;
    el.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <nav class="breadcrumb"><a href="/">Home</a> / <a href="/portfolio">Portfolio</a> / <span>${p.title}</span></nav>
          <span class="eyebrow">${p.category} · ${p.sample ? "Concept project" : "Case Study"}</span>
          <h1>${p.title}</h1>
          <p class="lead">${p.desc}</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="case-cover reveal img-reveal">${thumb(p, p.client || p.title)}${conceptBadge(p)}</div>
          ${p.sample ? `<p class="concept-note">This is a concept project created to demonstrate our design and development approach. It is not client work.</p>` : ""}
          <div class="case-meta reveal">
            <div><small>${p.sample ? "Brand" : "Client"}</small><b>${p.client || p.title}</b></div>
            <div><small>Services</small><b>${p.tags}</b></div>
            ${p.year ? `<div><small>Year</small><b>${p.year}</b></div>` : ""}
            ${p.duration ? `<div><small>Timeline</small><b>${p.duration}</b></div>` : ""}
          </div>
          ${p.results ? `<div class="stats-grid case-results">${p.results.map((r) => `<div class="stat reveal"><strong>${r.value}</strong><span>${r.label}</span></div>`).join("")}</div>` : ""}
          <div class="case-body">
            ${p.challenge ? `<div class="reveal"><span class="eyebrow">The Challenge</span><p class="lead">${p.challenge}</p></div>` : ""}
            ${p.solution ? `<div class="reveal" style="--d:120ms"><span class="eyebrow">Our Solution</span><p class="lead">${p.solution}</p></div>` : ""}
          </div>
          <div class="case-actions">
            ${p.link && p.link !== "#" ? `<a href="${p.link}" target="_blank" rel="noopener" class="btn btn-ghost">Visit live site ${icon("arrow")}</a>` : ""}
            <a href="/contact?item=${encodeURIComponent("A project like " + p.title)}" class="btn btn-primary">Start a similar project ${icon("arrow")}</a>
          </div>
        </div>
      </section>
      ${list.length > 1 ? `
      <section class="section alt">
        <div class="container">
          <a href="${caseURL(next)}" class="next-case"><small>Next case study</small><b>${next.title}</b>${icon("arrow")}</a>
        </div>
      </section>` : ""}`;
  }

  /* ---------------- Blog list + single post ---------------- */
  function blogCard(b, i) {
    return `
      <article class="blog-card reveal in" style="--d:${(i % 2) * 80}ms">
        <a href="${postURL(b)}" class="project-thumb" tabindex="-1" aria-hidden="true">${thumb(b, b.category)}</a>
        <div class="project-body">
          <span class="project-tags">${b.category} · ${b.date}</span>
          <h3><a href="${postURL(b)}">${b.title}</a></h3>
          <p>${b.excerpt}</p>
          <a href="${postURL(b)}" class="card-link">Read Article ${icon("arrow")}</a>
        </div>
      </article>`;
  }
  const blogCategories = () => [...new Set(SITE.blog.map((b) => b.category))];
  function blogSidebar(current) {
    return `
      <aside class="blog-sidebar">
        <form class="widget blog-search" action="/blog">
          <label class="catalog-search">${icon("search")}<input type="search" name="q" placeholder="Search articles" aria-label="Search articles" value="${esc(param("q") || "")}"></label>
        </form>
        <div class="widget"><h4>Categories</h4><ul class="widget-list">
          ${blogCategories().map((c) => `<li><a href="/blog?category=${encodeURIComponent(c)}" class="${c === current ? "active" : ""}">${c}<span>${SITE.blog.filter((b) => b.category === c).length}</span></a></li>`).join("")}
        </ul></div>
        <div class="widget"><h4>Recent Posts</h4><ul class="widget-list recent">
          ${SITE.blog.slice(0, 4).map((b) => `<li><a href="${postURL(b)}"><b>${b.title}</b><small>${b.date}</small></a></li>`).join("")}
        </ul></div>
        <div class="widget widget-cta"><h4>Have a project in mind?</h4><p>Tell us about it and we'll discuss the right approach and a quotation.</p><a href="/contact" class="btn btn-primary btn-sm btn-block">Start a Project</a></div>
      </aside>`;
  }
  function renderBlogList(el) {
    if (!SITE.blog.length) {
      el.innerHTML = `<div class="results-empty"><h3>Articles coming soon</h3><p>We're working on our first articles about websites, software, AI and design. Check back soon.</p><a href="/services" class="btn btn-ghost">Explore our services</a></div>`;
      return;
    }
    const PER_PAGE = 6;
    const q = (param("q") || "").toLowerCase().trim();
    const cat = param("category") || "";
    let posts = SITE.blog.filter((b) => !cat || b.category === cat);
    if (q) posts = posts.filter((b) => (b.title + " " + b.excerpt + " " + b.category + " " + (b.body || []).join(" ")).toLowerCase().includes(q));
    const pages = Math.max(1, Math.ceil(posts.length / PER_PAGE));
    const pageNo = Math.min(pages, Math.max(1, Number(param("page")) || 1));
    const shown = posts.slice((pageNo - 1) * PER_PAGE, pageNo * PER_PAGE);
    const link = (n) => `/blog?${new URLSearchParams({ ...(q && { q }), ...(cat && { category: cat }), page: n })}`;
    el.innerHTML = `
      <div class="blog-layout">
        <div>
          <div class="filters left">
            <a href="/blog" class="filter-btn ${!cat ? "active" : ""}">All</a>
            ${blogCategories().map((c) => `<a href="/blog?category=${encodeURIComponent(c)}" class="filter-btn ${c === cat ? "active" : ""}">${c}</a>`).join("")}
          </div>
          ${q ? `<p class="results-count">${posts.length} result${posts.length === 1 ? "" : "s"} for “${esc(param("q"))}” · <a href="/blog">Clear</a></p>` : ""}
          ${shown.length ? `<div class="blog-grid">${shown.map(blogCard).join("")}</div>`
            : `<div class="results-empty"><h3>No articles found</h3><p>Try another search or browse all articles.</p><a href="/blog" class="btn btn-ghost">All articles</a></div>`}
          ${pages > 1 ? `<nav class="pagination" aria-label="Pages">${Array.from({ length: pages }, (_, k) => `<a href="${link(k + 1)}" class="${k + 1 === pageNo ? "active" : ""}">${k + 1}</a>`).join("")}</nav>` : ""}
        </div>
        ${blogSidebar(cat)}
      </div>`;
  }
  function renderPost(el) {
    const i = SITE.blog.findIndex((b) => idOf(b) === param("id"));
    if (i < 0) { location.replace("/blog"); return; }
    const b = SITE.blog[i];
    document.title = `${b.title} | ${SITE.name}`;
    const related = SITE.blog.filter((x, k) => k !== i && x.category === b.category).concat(SITE.blog.filter((x, k) => k !== i && x.category !== b.category)).slice(0, 2);
    const body = (b.body || [b.excerpt]).map((t) => (t.startsWith("## ") ? `<h2>${t.slice(3)}</h2>` : `<p>${t}</p>`)).join("");
    el.innerHTML = `
      <section class="page-hero post-hero">
        <div class="container">
          <nav class="breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog</a> / <a href="/blog?category=${encodeURIComponent(b.category)}">${b.category}</a></nav>
          <h1>${b.title}</h1>
          <p class="post-meta">${b.author ? `By <b>${b.author}</b> · ` : ""}${b.date} · ${Math.max(1, Math.round(body.split(" ").length / 200))} min read</p>
        </div>
      </section>
      <section class="section">
        <div class="container blog-layout">
          <article class="post">
            <div class="case-cover">${thumb(b, b.category)}</div>
            <div class="post-body">${body}</div>
            <div class="post-share">
              <span>Share:</span>
              <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.href)}" target="_blank" rel="noopener" aria-label="Share on Facebook">${icon("facebook")}</a>
              <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(location.href)}" target="_blank" rel="noopener" aria-label="Share on LinkedIn">${icon("linkedin")}</a>
              <a href="https://wa.me/?text=${encodeURIComponent(b.title + " " + location.href)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp">${icon("whatsapp")}</a>
            </div>
            ${related.length ? `<h3 class="related-title">Keep reading</h3><div class="blog-grid">${related.map(blogCard).join("")}</div>` : ""}
          </article>
          ${blogSidebar(b.category)}
        </div>
      </section>`;
  }

  /* ---------------- Pricing calculator / service enquiry ---------------- */
  // Prices are shown only for categories with a real `price`. With no prices, this works
  // as a service-selection enquiry (no totals). Bundle discount only if SITE.bundleDiscount is set.
  function renderCalculator(el) {
    const disc = SITE.bundleDiscount;
    const anyPrice = SITE.services.some((s) => s.price);
    el.innerHTML = `
      <div class="calc-services">
        ${GROUPS.map((g) => `<h4 class="calc-group">${g.title}</h4>${g.services.map((s) => `
          <label class="calc-option">
            <input type="checkbox" value="${s.id}" data-price="${s.price || 0}" data-title="${esc(s.title)}">
            <span class="calc-box">
              <span class="card-icon">${icon(s.icon)}</span>
              <span class="calc-text"><b>${s.title}</b><small>${s.price ? "from " + money(s.price) : "Custom quote"}</small></span>
              <span class="calc-check">${icon("check")}</span>
            </span>
          </label>`).join("")}`).join("")}
      </div>
      <aside class="calc-summary">
        ${disc && anyPrice ? `<span class="badge-pop static">${disc.percent}% OFF on ${disc.minServices}+ services</span>` : ""}
        <h3>${anyPrice ? "Your Estimate" : "Your Selection"}</h3>
        <ul class="calc-lines"><li class="muted">No services selected yet.</li></ul>
        ${anyPrice ? `
        <div class="calc-row"><span>Subtotal</span><b data-sub>${money(0)}</b></div>
        ${disc ? `<div class="calc-row discount"><span>Bundle savings</span><b data-disc>-${money(0)}</b></div>` : ""}
        <div class="calc-row total"><span>Estimated total</span><b data-total>${money(0)}</b></div>
        <p class="muted small">Starting prices. Final quote depends on your requirements.</p>`
        : `<p class="muted small">Every project is quoted individually. Select the services you need and we'll review your requirements and send a quotation.</p>`}
        <form class="calc-form" novalidate>
          <input type="text" name="name" placeholder="Full name" required aria-label="Full name">
          <input type="email" name="email" placeholder="Email address" required aria-label="Email address">
          <input type="text" name="business" placeholder="Business name (optional)" aria-label="Business name">
          <textarea name="message" rows="3" placeholder="Brief: what do you need?" required aria-label="Project brief"></textarea>
          <input type="text" name="budget" placeholder="Budget range (optional)" aria-label="Budget range">
          <input type="text" name="timeline" placeholder="Timeline (optional)" aria-label="Timeline">
          <input type="hidden" name="services">
          <input type="hidden" name="_subject" value="New service enquiry">
          <button class="btn btn-primary btn-block" type="submit">Send Enquiry ${icon("arrow")}</button>
          <p class="form-status" role="status"></p>
        </form>
      </aside>`;

    const update = () => {
      const picked = $$("input[type=checkbox]:checked", el);
      const sub = picked.reduce((a, c) => a + Number(c.dataset.price), 0);
      const off = disc && picked.length >= disc.minServices ? Math.round((sub * disc.percent) / 100) : 0;
      $(".calc-lines", el).innerHTML = picked.length
        ? picked.map((c) => `<li><span>${c.dataset.title}</span><b>${Number(c.dataset.price) ? money(c.dataset.price) : "Quote"}</b></li>`).join("")
        : `<li class="muted">No services selected yet.</li>`;
      if (anyPrice) {
        $("[data-sub]", el).textContent = money(sub);
        if (disc) { $("[data-disc]", el).textContent = "-" + money(off); $(".calc-row.discount", el).classList.toggle("on", off > 0); }
        $("[data-total]", el).textContent = money(sub - off);
      }
      $("input[name=services]", el).value = picked.map((c) => c.dataset.title).join(", ") + (anyPrice && picked.length ? ` | Est. ${money(sub - off)}` : "");
    };
    el.addEventListener("change", update);
    handleForm($(".calc-form", el), "Enquiry received! We'll review your requirements and get back to you.");
  }

  /* ---------------- Forms ---------------- */
  function handleForm(form, successMsg) {
    if (!form) return;
    // Spam trap: real people never fill this hidden field (Formspree ignores submissions that do).
    if (!form.querySelector("[name=_gotcha]")) form.insertAdjacentHTML("beforeend", `<input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" class="hp-field">`);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const status = $(".form-status", form);
      const invalid = $$("[required]", form).find((f) => !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value)));
      if (invalid) {
        status.className = "form-status error";
        status.textContent = "Please fill in all required fields with valid details.";
        invalid.focus();
        return;
      }
      if (!SITE.formEndpoint) {
        status.className = "form-status error";
        status.textContent = "This form isn't connected yet, so messages can't be sent. (Setup pending: add formEndpoint in data.js.)";
        return;
      }
      const btn = $("button[type=submit]", form);
      btn.disabled = true;
      status.className = "form-status";
      status.textContent = "Sending…";
      try {
        const res = await fetch(SITE.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
        if (!res.ok) throw new Error("Request failed");
        status.className = "form-status success";
        status.textContent = successMsg;
        form.reset();
      } catch (err) {
        status.className = "form-status error";
        status.innerHTML = SITE.email ? `Something went wrong. Please email us at <a href="mailto:${SITE.email}">${SITE.email}</a>.` : "Something went wrong. Please try again later.";
      } finally {
        btn.disabled = false;
      }
    });
  }

  /* ---------------- 3D carousel ---------------- */
  function initCarousel(root) {
    const ring = $(".carousel-ring", root);
    const cards = $$(".carousel-card", root);
    const count = $(".carousel-count b", root);
    const n = cards.length;
    const step = 360 / n;
    let index = 0, timer;

    const layout = () => {
      const w = cards[0].offsetWidth || 300;
      const radius = Math.round(w / 2 / Math.tan(Math.PI / n)) + 40;
      cards.forEach((c, i) => (c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`));
      ring.style.setProperty("--radius", radius + "px");
      go(index);
    };
    const go = (i) => {
      index = i;
      ring.style.transform = `translateZ(calc(var(--radius) * -1)) rotateY(${-index * step}deg)`;
      const active = ((index % n) + n) % n;
      cards.forEach((c, k) => c.classList.toggle("active", k === active));
      count.textContent = String(active + 1).padStart(2, "0");
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => go(index + 1), 3500); };

    $$(".circle-btn", root).forEach((b) => b.addEventListener("click", () => { go(index + Number(b.dataset.dir)); auto(); }));
    root.addEventListener("mouseenter", () => clearInterval(timer));
    root.addEventListener("mouseleave", auto);

    // swipe support
    let x0 = null;
    root.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    root.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); auto(); }
      x0 = null;
    });

    window.addEventListener("resize", layout);
    requestAnimationFrame(layout);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) auto();
  }

  /* ---------------- Scroll reveal & counters ---------------- */
  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add("in");
        $$(".counter", en.target).forEach(animateCounter);
        if (en.target.classList.contains("counter")) animateCounter(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal, .counter").forEach((el) => io.observe(el));
  }
  function animateCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = 1;
    const target = Number(el.dataset.target);
    const dur = 1600, t0 = performance.now();
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ---------------- Boot ---------------- */
  function renderAll(root = document) {
    $$("[data-render]", root).forEach((el) => {
      if (el.dataset.rendered) return;
      const fn = R[el.dataset.render];
      if (fn) { el.dataset.rendered = 1; fn(el); renderAll(el); }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderAll();
    renderFooter();
    handleForm($("#contact-form"), "Thank you! Your message has been sent. We'll get back to you soon.");
    handleForm($("#career-form"), "Application received! If your profile is a good fit, we'll be in touch.");
    initReveal();
    if (!document.title.includes(SITE.name)) document.title = document.title.replace("{{site}}", SITE.name);
  });
})();
