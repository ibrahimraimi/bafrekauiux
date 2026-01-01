import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseUrl = "https://bafrekauiux.studio21.studio";

// Static routes
const staticRoutes = ["/", "/about", "/contact"];

// Dynamic project routes (0 to 11 based on projectDetails array)
const projectRoutes = Array.from({ length: 12 }, (_, i) => `/project/${i}`);

// Combine all routes
const allRoutes = [...staticRoutes, ...projectRoutes];

// Generate sitemap XML
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (route) => `
  <url>
    <loc>${baseUrl}${route}</loc>
    <changefreq>monthly</changefreq>
    <priority>${route === "/" ? "1.0" : "0.8"}</priority>
  </url>
`
  )
  .join("")}
</urlset>`;

// Write to public/sitemap.xml
fs.writeFileSync(path.join(__dirname, "public", "sitemap.xml"), sitemap);

console.log("Sitemap generated successfully at public/sitemap.xml");
