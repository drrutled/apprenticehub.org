const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("every sitemap URL for a guide has a generated guide page, and robots.txt points at the sitemap", () => {
  const sitemap = fs.readFileSync(path.join(__dirname, "sitemap.xml"), "utf8");
  const guideUrls = [...sitemap.matchAll(/<loc>https:\/\/apprenticehub\.org\/guides\/([a-z0-9-]+)\.html<\/loc>/g)].map((m) => m[1]);
  assert.equal(guideUrls.length, 54);
  for (const id of guideUrls) {
    assert.ok(fs.existsSync(path.join(__dirname, "guides", `${id}.html`)), id);
  }
  assert.match(fs.readFileSync(path.join(__dirname, "robots.txt"), "utf8"), /Sitemap: https:\/\/apprenticehub\.org\/sitemap\.xml/);
});
