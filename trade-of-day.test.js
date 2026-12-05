const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function loadTradeOfDay() {
  const context = vm.createContext({
    escapeHtml: (text) => String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
  });
  vm.runInContext(fs.readFileSync(`${__dirname}/trade-of-day.js`, "utf8"), context);
  return context;
}

test("the trade of the day changes each day and wraps around the list", () => {
  const { tradeOfDayIndex } = loadTradeOfDay();
  assert.equal(tradeOfDayIndex(0, 54), 0);
  assert.equal(tradeOfDayIndex(1, 54), 1);
  assert.equal(tradeOfDayIndex(54, 54), 0);
  assert.equal(tradeOfDayIndex(-1, 54), 53);
});

test("the same day shows the same trade and links to its guide", () => {
  const context = loadTradeOfDay();
  const trades = [
    { id: "welder", name: "Welder", summary: "Joins metal.", icon: "<svg></svg>", tools: ["Welding helmet"] },
    { id: "cook", name: "Cook", summary: "Cooks food.", icon: "<svg></svg>", tools: [] }
  ];
  const day = new Date(Date.UTC(2026, 11, 5, 12));
  let first = "";
  let second = "";
  context.renderTradeOfDay({ set innerHTML(value) { first = value; } }, trades, day);
  context.renderTradeOfDay({ set innerHTML(value) { second = value; } }, trades, new Date(Date.UTC(2026, 11, 5, 23)));
  assert.equal(first, second);
  assert.match(first, /href="#trade\/(welder|cook)"/);
});
