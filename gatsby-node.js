const fs = require("fs");
const path = require("path");

exports.onCreatePage = ({ page, actions }) => {
  if (page.path !== "/blog") return;
  const articles = page.context && page.context.articles;
  if (!Array.isArray(articles) || articles.length === 0) return;
  if (!("body" in articles[0])) return;
  page.context = {
    ...page.context,
    // Same article objects feed each Article page's context; never mutate in place.
    articles: articles.map(({ body, ...rest }) => rest),
  };
  actions.createPage(page);
};

const { execSync } = require("child_process");

const EXCLUDED = ["/for-llms"];

function lastModifiedMap() {
  const map = new Map();
  const base = process.cwd();
  const articlesDir = path.join(base, "content", "articles");
  if (!fs.existsSync(articlesDir)) return map;
  const { globSync } = require("fs");
  for (const md of globSync("*/index.md", { cwd: articlesDir })) {
    const rel = path.posix.join("content/articles", md.replace(/\\/g, "/"));
    const slug = md.split("/")[0].split("\\")[0];
    let iso = "";
    try {
      const out = execSync(`git log -1 --format=%cI -- "${rel}"`, { cwd: base, encoding: "utf8" }).trim();
      if (out) iso = out;
    } catch {
      // untracked post; fall through to frontmatter date
    }
    if (!iso) {
      try {
        const raw = fs.readFileSync(path.join(articlesDir, md), "utf8");
        const m = raw.match(/^date:\s*"?(\d{4}-\d{2}-\d{2})"?/m);
        if (m) iso = m[1] + "T00:00:00+00:00";
      } catch {
        // unreadable post; no lastmod
      }
    }
    if (iso) map.set("/blog/" + slug, iso.slice(0, 10));
  }
  const gitDate = (rel) => {
    try {
      const out = execSync(`git log -1 --format=%cI -- "${rel}"`, { cwd: base, encoding: "utf8" }).trim();
      return out ? out.slice(0, 10) : null;
    } catch {
      return null;
    }
  };
  const imprint = gitDate("content/imprint.md") ?? gitDate("content");
  if (imprint) map.set("/imprint", imprint);
  const home = [gitDate("src/pages/index.js"), gitDate("content/sections"), gitDate("content/settings.json")]
    .filter(Boolean)
    .sort();
  if (home.length) map.set("/", home[home.length - 1]);
  const listing = [gitDate("src/templates/BlogListing"), gitDate("content/articles")].filter(Boolean).sort();
  if (listing.length) map.set("/blog", listing[listing.length - 1]);
  return map;
}

exports.onPostBuild = ({ reporter }) => {
  const sitemap = path.join(process.cwd(), "public", "sitemap-0.xml");
  if (!fs.existsSync(sitemap)) return;
  const xml = fs.readFileSync(sitemap, "utf8");
  const dates = lastModifiedMap();

  const out = xml
    .replace(/<url>[\s\S]*?<\/url>/g, (block) => {
      const m = block.match(/<loc>([^<]+)<\/loc>/);
      if (!m) return block;
      let locPath = m[1].replace(/^https?:\/\/[^/]+/, "").split("?")[0];
      if (locPath.length > 1) locPath = locPath.replace(/\/+$/, "");
      if (EXCLUDED.some((p) => locPath === p)) return "";
      const date = dates.get(locPath);
      if (!date || /<lastmod>/.test(block)) return block;
      return block.replace("</loc>", `</loc><lastmod>${date}</lastmod>`);
    });

  if (out !== xml) {
    fs.writeFileSync(sitemap, out);
    reporter.info(`sitemap: removed ${EXCLUDED.join(", ")} entries from sitemap-0.xml`);
  }

  // The theme's prism.css @imports Fira Code from fonts.googleapis.com, which is
  // render-blocking (~750ms on throttled mobile). Fira Code is self-hosted via
  // @fontsource in gatsby-browser.js, so the remote import is dropped here.
  const publicDir = path.join(process.cwd(), "public");
  for (const file of fs.readdirSync(publicDir)) {
    if (!file.endsWith(".css")) continue;
    const cssPath = path.join(publicDir, file);
    const css = fs.readFileSync(cssPath, "utf8");
    const stripped = css.replace(/@import\s+url\(['"]?https?:\/\/fonts\.googleapis\.com[^'")]*['"]?\);?/g, "");
    if (stripped !== css) {
      fs.writeFileSync(cssPath, stripped);
      reporter.info(`css: stripped render-blocking Google Fonts import from ${file}`);
    }
  }
};
