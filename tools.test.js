const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const vm = require("node:vm");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(`${fs.readFileSync(__dirname + "/tools.js", "utf8")}; this.api = { toolGame, toolCredits, toolBuildDeck, toolTopTrades, toolVerdict };`, ctx);
const { toolGame, toolCredits, toolBuildDeck, toolTopTrades, toolVerdict } = ctx.api;
const tradeIds = new Set([...fs.readFileSync(__dirname + "/province-data.js", "utf8").matchAll(/"([a-z0-9-]+)":\{"cert"/g)].map((m) => m[1]));

test("every tool has a photo, credit, 4 distinct names and options, and real trades", () => {
  for (const t of toolGame) {
    assert.ok(fs.existsSync(`${__dirname}/images/tools/${t.id}.jpg`), t.id);
    assert.ok(toolCredits[t.id] && toolCredits[t.id].src && toolCredits[t.id].lic, t.id);
    assert.strictEqual(new Set([t.name, ...t.wrong]).size, 4, t.id);
    assert.strictEqual(new Set(t.options).size, 4, t.id);
    for (const id of t.trades) assert.ok(tradeIds.has(id), `${t.id} -> ${id}`);
  }
});

test("a selected trade only gets tools associated with that trade", () => {
  const tradeIds = new Set(toolGame.flatMap((tool) => tool.trades));
  for (const tradeId of tradeIds) {
    const deck = toolBuildDeck(tradeId);
    const matching = toolGame.filter((t) => t.trades.includes(tradeId));
    assert.strictEqual(deck.length, Math.min(10, matching.length), tradeId);
    assert.strictEqual(new Set(deck.map((c) => c.tool.id)).size, deck.length, tradeId);
    deck.forEach((c) => {
      assert.ok(c.tool.trades.includes(tradeId), `${tradeId}: ${c.tool.id}`);
      assert.ok(c.names.includes(c.tool.name));
      assert.ok(c.pro.includes(c.tool.options[0]));
    });
  }
  assert.strictEqual(toolBuildDeck("sheet-metal").length, 1);
  assert.strictEqual(toolBuildDeck("unknown-trade").length, 0);
});

test("every-trade decks remain capped at 10 unique tools", () => {
  const deck = toolBuildDeck("all");
  assert.strictEqual(deck.length, 10);
  assert.strictEqual(new Set(deck.map((c) => c.tool.id)).size, 10);
});

test("top trades only count tools that were named and answered right", () => {
  const deck = [{ tool: { trades: ["welder", "machinist"] } }, { tool: { trades: ["welder"] } }, { tool: { trades: ["cook"] } }];
  const top = toolTopTrades(deck, [{ name: true, pro: true }, { name: true, pro: true }, { name: true, pro: false }]);
  assert.deepStrictEqual([...top], ["welder", "machinist"]);
  assert.match(toolVerdict(20, 20)[0], /Shop-ready/);
  assert.match(toolVerdict(2, 20)[0], /Day one/);
});
