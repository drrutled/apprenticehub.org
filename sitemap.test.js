const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("every sitemap URL for a guide has a generated guide page, and robots.txt points at the sitemap", () => {
  const sitemap = fs.readFileSync(path.join(__dirname, "sitemap.xml"), "utf8");
  const guideUrls = [...sitemap.matchAll(/<loc>https:\/\/apprenticehub\.org\/guides\/([a-z0-9-]+)\.html<\/loc>/g)].map((m) => m[1]);
  assert.equal(guideUrls.length, 54);
  for (const id of guideUrls) {
    const guidePath = path.join(__dirname, "guides", `${id}.html`);
    assert.ok(fs.existsSync(guidePath), id);
    const guide = fs.readFileSync(guidePath, "utf8");
    assert.match(guide, /src="\/analytics\.js\?v=counts2"/, id);
    assert.match(guide, /class="amazon-tool-link" href="https:\/\/www\.amazon\.ca\/s\?/, id);
    assert.match(guide, /tag=apprenticeh0f-20/, id);
    assert.match(guide, /class="fine-print affiliate-disclosure"/, id);
    assert.match(guide, /class="amazon-site-link store-button" href="https:\/\/www\.amazon\.ca\/\?tag=apprenticeh0f-20"/, id);
    assert.match(guide, /Affiliate proceeds help pay for hosting, site improvements, and attending future trade events/, id);
  }
  assert.match(fs.readFileSync(path.join(__dirname, "robots.txt"), "utf8"), /Sitemap: https:\/\/apprenticehub\.org\/sitemap\.xml/);
});
