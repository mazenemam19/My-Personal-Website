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

const EXCLUDED = ["/for-llms"];

exports.onPostBuild = ({ reporter }) => {
  const sitemap = path.join(process.cwd(), "public", "sitemap-0.xml");
  if (!fs.existsSync(sitemap)) return;
  const xml = fs.readFileSync(sitemap, "utf8");

  const out = xml.replace(/<url>[\s\S]*?<\/url>/g, (block) => {
    const m = block.match(/<loc>([^<]+)<\/loc>/);
    if (!m) return block;
    let locPath = m[1].replace(/^https?:\/\/[^/]+/, "").split("?")[0];
    if (locPath.length > 1) locPath = locPath.replace(/\/+$/, "");
    return EXCLUDED.some((p) => locPath === p) ? "" : block;
  });

  if (out !== xml) {
    fs.writeFileSync(sitemap, out);
    reporter.info(`sitemap: removed ${EXCLUDED.join(", ")} entries from sitemap-0.xml`);
  }
};
