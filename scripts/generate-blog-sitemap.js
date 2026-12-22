
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const publicApiBaseUrl = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://live.fanith.com/api/v1/"
).replace(/\/+$/, "");

const SITE_URL = "https://www.fanith.com";
const BLOG_PAGE_SIZE = 100;
const MAX_BLOG_PAGES = 1000;

async function fetchPublicBlogs() {
  const blogs = [];

  for (let page = 1; page <= MAX_BLOG_PAGES; page += 1) {
    const response = await fetch(
      `${publicApiBaseUrl}/public/blogs?page=${page}&limit=${BLOG_PAGE_SIZE}`
    );

    if (!response.ok) {
      throw new Error(
        `Blog sitemap fetch failed on page ${page}: HTTP ${response.status}`
      );
    }

    const payload = await response.json();
    const pageBlogs = payload?.data?.data;
    const meta = payload?.data?.meta;

    if (!Array.isArray(pageBlogs)) {
      throw new Error(`Invalid blog API response on page ${page}`);
    }

    blogs.push(...pageBlogs);

    const hasNext =
      meta?.hasNext ??
      (Number.isInteger(meta?.totalPages)
        ? page < meta.totalPages
        : pageBlogs.length === BLOG_PAGE_SIZE);

    if (!hasNext) return blogs;
  }

  throw new Error("Blog sitemap exceeded the page safety limit");
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function generateBlogSitemap() {
  const blogs = await fetchPublicBlogs();

  const urls = blogs
    .filter((blog) => blog.slug)
    .map((blog) => {
      const lastmod = blog.publishedAt
        ? new Date(blog.publishedAt).toISOString()
        : null;

      return `
  <url>
    <loc>${escapeXml(`${SITE_URL}/blog/${blog.slug}`)}</loc>
    ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}
  </url>`;
    })
    .join("");

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  // const outputPath = path.join(process.cwd(), "public", "blog-sitemap.xml");
  const outputPath = path.join(__dirname, "..", "public", "blog-sitemap.xml");

  fs.writeFileSync(outputPath, sitemap.trim() + "\n", "utf8");

  console.log(`Blog sitemap generated with ${blogs.length} blogs.`);
}

generateBlogSitemap().catch((error) => {
  console.error("Blog sitemap generation failed:", error);
  process.exit(1);
});
