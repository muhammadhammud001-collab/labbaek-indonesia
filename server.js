const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  const pathname = decodeURIComponent(parsedUrl.pathname);
  const search = parsedUrl.search || "";

  // Canonicalize directory routes without trailing slash (matches GitHub Pages)
  const dirRoutes = [
    "/destination",
    "/destination/santorini-private-escape",
    "/package",
    "/package/7-day-bali-wellness-journey",
    "/about",
    "/contact"
  ];
  if (dirRoutes.includes(pathname)) {
    res.writeHead(301, { Location: `${pathname}/${search}` });
    res.end();
    return;
  }

  // Handle dynamic /destination/:slug or /package/:slug gracefully
  const destSlugMatch = pathname.match(/^\/destination\/([^/]+)\/?$/);
  if (destSlugMatch && destSlugMatch[1] !== "santorini-private-escape") {
    res.writeHead(302, { Location: `/destination/santorini-private-escape/?slug=${encodeURIComponent(destSlugMatch[1])}` });
    res.end();
    return;
  }
  const pkgSlugMatch = pathname.match(/^\/package\/([^/]+)\/?$/);
  if (pkgSlugMatch && pkgSlugMatch[1] !== "7-day-bali-wellness-journey") {
    res.writeHead(302, { Location: `/package/7-day-bali-wellness-journey/?slug=${encodeURIComponent(pkgSlugMatch[1])}` });
    res.end();
    return;
  }

  let targetPath = path.join(ROOT, pathname);
  if (pathname.endsWith("/")) {
    targetPath = path.join(targetPath, "index.html");
  }

  if (!targetPath.startsWith(ROOT)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }

  fs.stat(targetPath, (err, stats) => {
    if (!err && stats.isDirectory()) {
      res.writeHead(301, { Location: `${pathname}/${search}` });
      res.end();
      return;
    }
    if (err || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }

    const ext = path.extname(targetPath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      "Cache-Control": "no-cache"
    });
    fs.createReadStream(targetPath).pipe(res);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Labbaek Indonesia server running at http://localhost:${PORT}`);
});
