/* =========================================================
   Local web server for the A&U Digital Labs website.
   No packages to install, only Node.js.

   npm start            serve the source files in public/ (for editing)
   npm run preview      build, then serve dist/ (exactly what Vercel deploys)
   Options: PORT=4000 npm start      use another port
            NO_OPEN=1 npm start      don't open the browser
   ========================================================= */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { exec } = require("child_process");

const DIR = process.argv.includes("--dist") ? "dist" : "public";
const ROOT = path.join(__dirname, "..", DIR);
if (!fs.existsSync(ROOT)) { console.error(`Folder "${DIR}" not found. Run "npm run build" first.`); process.exit(1); }
const START_PORT = Number(process.env.PORT) || 3000;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".pdf": "application/pdf"
};

function send(res, status, file) {
  const type = TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
  res.writeHead(status, { "Content-Type": type, "Cache-Control": "no-cache" });
  fs.createReadStream(file).pipe(res);
}

function notFound(res) {
  const page = path.join(ROOT, "404.html");
  if (fs.existsSync(page)) return send(res, 404, page);
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("404 Not Found");
}

const server = http.createServer((req, res) => {
  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    res.writeHead(400); return res.end("Bad request");
  }
  if (urlPath.endsWith("/")) urlPath += "index.html";

  const file = path.normalize(path.join(ROOT, urlPath));
  const rel = path.relative(ROOT, file);

  // Block anything outside the site folder, hidden files and project files.
  if (rel.startsWith("..") || path.isAbsolute(rel) || rel.split(path.sep).some((p) => p.startsWith("."))) {
    return notFound(res);
  }

  fs.stat(file, (err, stat) => {
    if (!err && stat.isFile()) return send(res, 200, file);
    // Pretty URLs: /about -> about.html
    const html = file + ".html";
    if (!path.extname(file) && fs.existsSync(html)) return send(res, 200, html);
    notFound(res);
  });
});

function openBrowser(url) {
  if (process.env.NO_OPEN) return;
  const cmd = process.platform === "darwin" ? `open "${url}"`
    : process.platform === "win32" ? `start "" "${url}"`
    : `xdg-open "${url}"`;
  exec(cmd, () => {});
}

function listen(port, triesLeft) {
  server.once("error", (err) => {
    if (err.code === "EADDRINUSE" && triesLeft > 0) return listen(port + 1, triesLeft - 1);
    console.error(err.message);
    process.exit(1);
  });
  server.listen(port, () => {
    const url = `http://localhost:${port}`;
    console.log(`\n  A&U Digital Labs website is running:\n\n    ${url}\n\n  Press Ctrl+C to stop.\n`);
    openBrowser(url);
  });
}

listen(START_PORT, 10);
