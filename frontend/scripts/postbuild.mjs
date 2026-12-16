import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";
import { publicRoutes, renderPageHead } from "../src/lib/pageMetadata.js";

const frontend = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const dist = resolve(frontend, "dist");
const configuredUrl = loadEnv("production", frontend, "VITE_").VITE_SITE_URL?.trim();
let origin = "";
if (configuredUrl) {
  const url = new URL(configuredUrl);
  if (!["http:", "https:"].includes(url.protocol) || url.pathname !== "/" || url.username || url.password || url.search || url.hash) {
    throw new Error("Set VITE_SITE_URL to the site's HTTP or HTTPS origin, for example https://your-domain.tld.");
  }
  origin = url.origin;
}

const template = readFileSync(resolve(dist, "index.html"), "utf8");
const headSection = /<!-- page metadata -->[\s\S]*?<!-- end page metadata -->/;
if (!headSection.test(template)) throw new Error("Missing page metadata section in index.html.");

for (const route of [...publicRoutes, "/admin", "/404"]) {
  const metadata = `<!-- page metadata -->\n    ${renderPageHead(route, origin)}\n    <!-- end page metadata -->`;
  const filename = route === "/" ? "index.html" : `${route.slice(1)}.html`;
  writeFileSync(resolve(dist, filename), template.replace(headSection, () => metadata));
}

const robots = ["User-agent: *", "Allow: /", "Disallow: /admin"];
const sitemapPath = resolve(dist, "sitemap.xml");
if (origin) {
  const urls = publicRoutes.map((route) => `  <url><loc>${origin}${route}</loc></url>`).join("\n");
  writeFileSync(sitemapPath, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  robots.push("", `Sitemap: ${origin}/sitemap.xml`);
} else {
  rmSync(sitemapPath, { force: true });
  console.warn("VITE_SITE_URL is unset. Using relative page URLs. Set the production origin to generate a sitemap.");
}
writeFileSync(resolve(dist, "robots.txt"), robots.join("\n") + "\n");
