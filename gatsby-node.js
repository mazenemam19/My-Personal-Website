const fs = require("fs");
const path = require("path");

// The theme registers gatsby-plugin-sitemap itself (without our excludes),
// and its instance writes sitemap-0.xml last. Deterministic cleanup:
// drop entries whose <loc> path is excluded, after build.
const EXCLUDED = ["/for-llms"];

exports.onPostBuild = ({ reporter }) => {
  const sitemap = path.join(process.cwd(), "public", "sitemap-0.xml");
  if (!fs.existsSync(sitemap)) return;
  const xml = fs.readFileSync(sitemap, "utf8");

  // Each entry ends with </url>; filter whole <url>...</url> blocks by their loc.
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
