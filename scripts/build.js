/* =========================================================
   Production build for the A&U Digital Labs website.
   No packages needed. Vercel runs this automatically (npm run build).

   public/  ->  dist/   and on the way:
   • adds canonical + social-share (Open Graph) tags with the real domain
   • versions CSS/JS links (style.css?v=abc123) so visitors never get stale files
   • writes sitemap.xml and robots.txt
   • warns about things still to do before launch

   Domain: set SITE_URL (e.g. https://audigitallabs.com) in Vercel →
   Project → Settings → Environment Variables. Without it, the Vercel
   production domain is used automatically.
   ========================================================= */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const SRC = path.join(ROOT, "public");
const OUT = path.join(ROOT, "dist");

const SITE_URL = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "")
).replace(/\/+$/, "");

const warnings = [];
const warn = (msg) => warnings.push(msg);

/* ---------- 1. Fresh copy of public/ ---------- */
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(SRC, OUT, { recursive: true, filter: (p) => !path.basename(p).startsWith(".") });

/* ---------- 2. Load the site data (same files the browser uses) ---------- */
const ctx = vm.createContext({ window: {}, console });
for (const f of ["data.js", "services.js"]) {
  vm.runInContext(fs.readFileSync(path.join(SRC, "assets/js", f), "utf8"), ctx, { filename: f });
}
const SITE = vm.runInContext("SITE", ctx);
const visible = (x) => !x.draft && (!x.sample || SITE.showSamples);
const idOf = (x) => x.id || x.slug;

/* ---------- 3. Version hashes for CSS/JS ---------- */
const hash = (rel) => crypto.createHash("sha1").update(fs.readFileSync(path.join(SRC, rel))).digest("hex").slice(0, 8);
const versioned = {};
for (const rel of ["assets/css/style.css", ...fs.readdirSync(path.join(SRC, "assets/js")).map((f) => `assets/js/${f}`)]) {
  versioned[`/${rel}`] = `/${rel}?v=${hash(rel)}`;
}

/* ---------- 4. Process every HTML page ---------- */
const DYNAMIC = new Set(["service", "case-study", "post"]);   // one template, many ?id= pages
const attr = (s) => String(s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g, "&amp;").replace(/"/g, "&quot;");
const pages = [];

for (const file of fs.readdirSync(OUT).filter((f) => f.endsWith(".html"))) {
  const name = file.replace(/\.html$/, "");
  const urlPath = name === "index" ? "/" : `/${name}`;
  const full = path.join(OUT, file);
  let html = fs.readFileSync(full, "utf8");

  for (const [plain, withVersion] of Object.entries(versioned)) {
    html = html.split(`"${plain}"`).join(`"${withVersion}"`);
  }

  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || SITE.name;
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  html = html.replace(/\s*<meta property="og:image"[^>]*>/, "");

  const abs = (p) => (SITE_URL ? SITE_URL + p : p);
  const tags = [
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${attr(title)}">`,
    desc && `<meta property="og:description" content="${attr(desc)}">`,
    `<meta property="og:image" content="${abs("/assets/images/og-image.png")}">`,
    `<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`,
    `<meta name="twitter:image" content="${abs("/assets/images/og-image.png")}">`,
    SITE_URL && !DYNAMIC.has(name) && name !== "404" && `<link rel="canonical" href="${abs(urlPath)}">`,
    SITE_URL && !DYNAMIC.has(name) && name !== "404" && `<meta property="og:url" content="${abs(urlPath)}">`,
    name === "404" && `<meta name="robots" content="noindex">`
  ].filter(Boolean).map((t) => `  ${t}\n`).join("");
  html = html.replace("</head>", `${tags}</head>`);

  fs.writeFileSync(full, html);
  if (!DYNAMIC.has(name) && name !== "404") pages.push(urlPath);
}

/* ---------- 5. sitemap.xml + robots.txt ---------- */
const hiddenNav = { blog: !(SITE.blog || []).some(visible) };
const urls = pages.filter((p) => !hiddenNav[p.slice(1)]);
for (const g of SITE.serviceGroups || []) {
  if (g.hidden) continue;
  for (const c of g.services || []) if (!c.hidden) urls.push(`/service?id=${c.id}`);
}
for (const p of SITE.portfolio || []) if (visible(p)) urls.push(`/case-study?id=${idOf(p)}`);
for (const b of SITE.blog || []) if (visible(b)) urls.push(`/post?id=${idOf(b)}`);

if (SITE_URL) {
  const today = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${SITE_URL}${u.replace(/&/g, "&amp;")}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`;
  fs.writeFileSync(path.join(OUT, "sitemap.xml"), xml);
}
fs.writeFileSync(
  path.join(OUT, "robots.txt"),
  `User-agent: *\nAllow: /\n${SITE_URL ? `\nSitemap: ${SITE_URL}/sitemap.xml\n` : ""}`
);

/* ---------- 6. Pre-launch checks ---------- */
if (!SITE_URL) warn("No SITE_URL set: share previews and the sitemap need the real domain.");
if (SITE.showSamples) warn("showSamples is ON: the demo clients and case studies (marked \"Concept\") are visible.");
if (!SITE.formEndpoint) warn("No formEndpoint: the contact and quote forms cannot send messages.");
if (!SITE.email) warn("No contact email set.");

const size = (dir) => fs.readdirSync(dir, { withFileTypes: true })
  .reduce((n, e) => n + (e.isDirectory() ? size(path.join(dir, e.name)) : fs.statSync(path.join(dir, e.name)).size), 0);

console.log(`\n✓ Built ${fs.readdirSync(OUT).filter((f) => f.endsWith(".html")).length} pages into dist/ (${(size(OUT) / 1024).toFixed(0)} KB)`);
console.log(`  Domain: ${SITE_URL || "(not set)"}`);
console.log(`  Sitemap: ${SITE_URL ? `${urls.length} URLs` : "skipped (no domain)"}`);
if (warnings.length) {
  console.log("\n⚠ Before launch:");
  warnings.forEach((w) => console.log(`  • ${w}`));
}
console.log("");
