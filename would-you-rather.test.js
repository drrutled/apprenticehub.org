const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function loadRather() {
  const context = vm.createContext({
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/would-you-rather.js`, "utf8"), context);
  return context;
}

test("the shortlist keeps the two families picked most often, in order of count", () => {
  const { shortlistFamilies } = loadRather();
  // Outside, fix it, big machines, things, puzzle: machines and heavy both gain in most picks.
  assert.deepEqual([...shortlistFamilies([0, 1, 0, 1, 0])], ["heavy", "build"]);
  assert.deepEqual([...shortlistFamilies([1, 0, 1, 0, 1])], ["power", "food-growing"]);
});

test("each prompt offers two options that point to real explore families", () => {
  const context = loadRather();
  const known = new Set(["build", "power", "water-air", "metal", "machines", "heavy", "food-growing"]);
  for (const prompt of vm.runInContext("ratherPrompts", context)) {
    assert.equal(prompt.options.length, 2);
    for (const option of prompt.options) {
      for (const id of option.families) assert.ok(known.has(id), id);
    }
  }
});

test("picking all five answers shows the shortlist with explore and swipe links", () => {
  const context = loadRather();
  const families = [{ id: "build", title: "Build the places we live", trades: [] }, { id: "heavy", title: "Heavy machines and big sites", trades: [] }];
  let html = "";
  const root = { set innerHTML(value) { html = value; } };
  context.renderRather(root, 5, [0, 0, 0, 0, 0], families);
  assert.match(html, /href="#explore"/);
  assert.match(html, /href="#swipe"/);
  assert.match(html, /Start with/);
});
