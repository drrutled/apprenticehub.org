const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const appSource = fs.readFileSync(`${__dirname}/app.js`, "utf8");
const knownTradeIds = [...appSource.match(/const tradeGroupOf = \{([\s\S]*?)\n\};/)[1].matchAll(/"?([a-z0-9-]+)"?:\s*"/g)].map((m) => m[1]);

function loadExplore() {
  const context = vm.createContext({
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/explore.js`, "utf8"), context);
  return {
    context,
    exploreFamilies: vm.runInContext("exploreFamilies", context),
    renderExplore: (...args) => vm.runInContext("renderExplore", context)(...args),
    bindExplore: (...args) => vm.runInContext("bindExplore", context)(...args)
  };
}


function fakeTrade(id) {
  return { id, name: `Name ${id}`, icon: `<svg data-icon="${id}"></svg>` };
}

test("every trade is in exactly one explore family and no unknown ids appear", () => {
  const { exploreFamilies } = loadExplore();
  const ids = exploreFamilies.flatMap((family) => family.trades);
  assert.equal(new Set(ids).size, ids.length, "a trade appears in two families");
  assert.deepEqual([...new Set(ids)].sort(), [...knownTradeIds].sort());
});

test("each family's try-it answer is a valid option", () => {
  const { exploreFamilies } = loadExplore();
  for (const family of exploreFamilies) {
    assert.ok(family.challenge.answer >= 0 && family.challenge.answer < family.challenge.options.length, family.id);
  }
});

test("explore page links only to trades that exist and escapes text", () => {
  const context = loadExplore();
  const known = new Map([["carpenter", fakeTrade("carpenter")]]);
  let html = "";
  const root = { set innerHTML(value) { html = value; } };
  context.renderExplore(root, (id) => known.get(id));
  assert.match(html, /href="#trade\/carpenter"/);
  assert.doesNotMatch(html, /href="#trade\/welder"/);
  assert.match(html, /Build the places we live/);
});

test("answering a try-it question marks the right option and explains it", () => {
  const context = loadExplore();
  const family = context.exploreFamilies.find((item) => item.id === "power");
  const handlers = [];
  const buttons = family.challenge.options.map((_, index) => {
    const button = { dataset: { choice: String(index) }, disabled: false };
    button.classList = { toggle(name, on) { button[name] = on; } };
    return button;
  });

  const result = { textContent: "" };
  const box = {
    dataset: { family: "power" },
    querySelectorAll: () => buttons,
    querySelector: () => result
  };
  const root = { addEventListener: (_, handler) => handlers.push(handler) };
  context.bindExplore(root);
  handlers[0]({ target: { closest: () => ({ dataset: { choice: "1" }, closest: () => box }) } });
  assert.equal(buttons.every((button) => button.disabled), true);
  assert.equal(buttons[1]["is-wrong"], true);
  assert.equal(buttons[0]["is-correct"], true);
  assert.match(result.textContent, /^Not quite\./);
});
