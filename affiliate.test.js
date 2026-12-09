const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function affiliateConfig() {
  const context = vm.createContext({
    URLSearchParams,
    window: { APPRENTICEHUB_AMAZON_TAG: "" },
    document: { getElementById: () => null }
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/affiliate-config.js`, "utf8"), context);
  return context.window;
}

test("Amazon search URLs encode the item and include the configured Associates tag", () => {
  const affiliate = affiliateConfig();
  affiliate.APPRENTICEHUB_AMAZON_TAG = "apprenticehub-20";
  const url = new URL(affiliate.amazonSearchUrl("tape measure & square"));
  assert.equal(url.origin, "https://www.amazon.ca");
  assert.equal(url.searchParams.get("k"), "tape measure & square");
  assert.equal(url.searchParams.get("tag"), "apprenticehub-20");
  assert.equal(new URL(affiliate.amazonHomeUrl()).searchParams.get("tag"), "apprenticehub-20");
});

test("Amazon search URLs remain usable without adding a tracking tag", () => {
  const affiliate = affiliateConfig();
  affiliate.APPRENTICEHUB_AMAZON_TAG = "";
  const url = new URL(affiliate.amazonSearchUrl("hand seamer"));
  assert.equal(url.searchParams.get("k"), "hand seamer");
  assert.equal(url.searchParams.has("tag"), false);
  assert.equal(new URL(affiliate.amazonHomeUrl()).searchParams.has("tag"), false);
  assert.equal(affiliate.hasAmazonAssociateTag(), false);
});
