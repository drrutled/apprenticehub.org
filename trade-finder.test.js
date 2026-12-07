const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const context = vm.createContext({});
vm.runInContext(fs.readFileSync(`${__dirname}/trade-finder.js`, "utf8"), context);
const { findTrades } = context;

const sample = [
  { id: "electrician", name: "Electrician", category: "Power", summary: "Wires buildings.", aliases: "sparky" },
  { id: "plumbing", name: "Plumbing", category: "Pipes", summary: "Water systems." },
  { id: "welder", name: "Welder", category: "Metal", summary: "Joins steel, sometimes near electrical gear." }
];

test("name matches come before alias and summary matches", () => {
  assert.deepEqual(Array.from(findTrades(sample, "electric"), (t) => t.id), ["electrician", "welder"]);
});

test("aliases and the plumber nickname are found", () => {
  assert.equal(findTrades(sample, "sparky")[0].id, "electrician");
  assert.equal(findTrades(sample, "plumber")[0].id, "plumbing");
});

test("empty or unmatched searches return nothing", () => {
  assert.equal(findTrades(sample, "  ").length, 0);
  assert.equal(findTrades(sample, "zzz").length, 0);
});
