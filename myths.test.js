const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const vm = require("node:vm");

const ctx = {};
vm.createContext(ctx);
vm.runInContext(`${fs.readFileSync(__dirname + "/myths.js", "utf8")}; this.api = { mythAnswer, mythNext, mythBuildDeck, mythStanding };`, ctx);
const { mythAnswer, mythNext, mythBuildDeck, mythStanding } = ctx.api;

const q = (n, extra = {}) => ({ q: `Question ${n}?`, options: [`right ${n}`, `wrong a ${n}`, `wrong b ${n}`, `wrong c ${n}`], answer: 0, explain: `Because ${n}.`, ...extra });

test("trade decks mix levels 1-4, are half facts and half fakes, and skip vague options", () => {
  const lvl = (l) => Array.from({ length: 5 }, (_, i) => q(`L${l}-${i}`));
  const bank = { 1: lvl(1), 2: lvl(2), 3: lvl(3), 4: lvl(4) };
  bank[2].push(q("vague", { options: ["x", "y", "z", "All of the above"] }));
  const deck = mythBuildDeck(bank);
  assert.strictEqual(deck.length, 10);
  assert.strictEqual(deck.filter((c) => c.fact).length, 5);
  assert.deepStrictEqual([1, 2, 3, 4].map((l) => deck.filter((c) => c.level === l).length), [2, 3, 3, 2]);
  for (const card of deck) {
    assert.ok(!/vague/.test(card.ask));
    assert.strictEqual(card.text.startsWith("right"), card.fact);
    if (!card.fact) assert.match(card.why, /^The right answer is: right /);
  }
  assert.strictEqual(mythBuildDeck({ 1: [q(1)] }).length, 0);
});

test("standing is the highest level passed with every level below it", () => {
  const deck = [1, 1, 2, 2, 2, 3, 3, 3, 4, 4].map((level) => ({ level }));
  const results = [true, true, true, true, false, false, false, true, true, true];
  const { solid, byLevel } = mythStanding(deck, results);
  assert.strictEqual(solid, 2);
  assert.deepStrictEqual({ ...byLevel[3] }, { right: 1, total: 3 });
});

test("myth answers count once per card and need an answer before moving on", () => {
  const state = { deck: [{ fact: false }, { fact: true }], index: 0, right: 0, answered: false };
  mythNext(state);
  assert.strictEqual(state.index, 0);
  assert.strictEqual(mythAnswer(state, false), true);
  assert.strictEqual(mythAnswer(state, true), null);
  mythNext(state);
  assert.strictEqual(mythAnswer(state, false), false);
  mythNext(state);
  assert.deepStrictEqual([state.index, state.right, mythAnswer(state, true)], [2, 1, null]);
});
